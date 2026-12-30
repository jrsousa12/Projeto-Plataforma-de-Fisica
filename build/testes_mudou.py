"""Escolhe só os testes ligados aos arquivos alterados (usado por: testes.py --mudou [ref]).
Alterados = git diff contra `ref` (padrão HEAD) + arquivos novos ainda não registrados no Git."""
import glob, os, re, subprocess

TODOS = None   # sinal de "mudou algo de que todos os testes dependem"
BASICOS = ['t_flow.py', 't_ui.py']   # rodada completa (http, arquivo único, prévia) + tema/menu

# (padrão do caminho, testes). Caminhos relativos à raiz do projeto.
REGRAS = [
    (r'\.(md|txt|png|svg|webmanifest)$|^\.gitignore$|^build/(novas|exemplos)/', []),  # textos e dados de rascunho
    (r'^build/(navegador\.py|run2\.sh|mockfb\.py|testes(_mudou)?\.py|lista_quizzes\.py)$', TODOS),
    (r'^build/(novas|fichas/|importar_app|importar_tipos)', ['t_novas.py']),
    (r'^(app-passeio\.js|build/t_passeio\.py)$', ['t_passeio.py']),
    (r'^build/(bundle|compactar)\.py$', ['t_flow.py', 't_estilo.py']),
    (r'^build/(converter.*|modelo_word)\.py$', ['t_converter.py']),
    (r'^build/catalogo_pecas\.py$', ['t_catalogo_pecas.py']),
    (r'^build/corrigir_teoria_lote\.py$', ['t_corrigir_lote.py']),
    (r'^(perguntas-|banco-|quizzes\.js|validar-banco\.js)', ['t_valida.py', 't_lazy.py', 't_questao.py']),
    (r'^build/(t_)?questao\.py$', ['t_questao.py']),
    (r'^estilo-tokens\.css$', ['t_tokens.py', 't_estilo.py']),
    (r'^(icones\.js|build/(gerar_icones\.py|icones\.json))$', ['t_icones.py']),
    (r'^app-revisar\.js$', ['t_revisar.py']),
    (r'^app-(aneis|meta)\.js$', ['t_aneis.py', 't_novo2.py']),
    (r'^app-sugestao\.js$', ['t_sugestao.py']),
    (r'^app-assunto\.js$', ['t_assunto.py']),
    (r'^(app-painel|app-retorno|fx|app-relogio)\.js$|^estilo-pergunta\.css$', ['t_painel.py', 't_retorno.py', 't_som.py']),
    (r'^(selos|app-selos)\.js$|^estilo-selos\.css$|^build/selos/|^build/gerar_selos\.py$', ['t_selos.py']),
    (r'^app-resultado\.js$|^estilo-resultado\.css$', ['t_resultado.py']),
    (r'^estilo-largas\.css$', ['t_largas.py', 't_projetor.py']),
    (r'^app-acolhida\.js$', ['t_acolhida.py']),
    (r'^(app-versao\.js|app-notificacao\.js|sw\.js|versao\.json|build/versao\.py)$', ['t_versao.py']),
    (r'^build/textos_telas\.py$|^build/importar_estudo\.py$|^build/textos/', ['t_textos.py']),
    (r'^app-projetor\.js$|^app-painel\.js$', ['t_projetor.py', 't_painel.py']),
    (r'^app-conquistas\.js$|^nuvem\.js$', ['t_conquistas.py', 't_nuvem.py']),
    (r'^estilo-inicio\.css$', ['t_icones.py', 't_estilo.py']),
    (r'^app-(desempenho|historico)\.js$', ['t_desempenho.py', 't_hist.py', 't_perfil.py']),
    (r'^(app-abas|app-perfil-aba|app-nav|app-telas)\.js$|^estilo-abas\.css$', ['t_abas.py']),
    (r'^(app-instalar\.js|manifest\.webmanifest)$', ['t_instalar.py']),
    (r'^fontes\.js$|^estilo-telas\.css$', ['t_fonte.py']),
    (r'^(app-leitura|leitura-.*)\.js$|^estilo-inicio\.css$', ['t_leitura.py']),
    (r'\.css$', ['t_estilo.py']),
    (r'^fontes/|^build/baixar_fontes\.sh$', ['t_estilo.py']),
    (r'^app-ajuda\.js$', ['t_ajuda.py']),
    (r'^(app-licao\.js|app-tema\.js|app-missao\.js|app-espacada\.js|app-formulas\.js|app-reforco\.js|app-vespera\.js|app-vespera-tela\.js|app-busca\.js|app-glossario\.js|estilo-licao\.css|licao-.*\.js|formulas-.*\.js|glossario-.*\.js)$', ['t_licao.py', 't_tema.py', 't_missao.py', 't_espacada.py', 't_formulas.py', 't_reforco.py', 't_vespera.py', 't_busca.py', 't_glossario.py']),  # lições em telas
    (r'^(figuras-anim-kit|figuras-grafico.*)\.js$|^build/grafico.*\.py$', ['t_grafico.py', 't_anim.py', 't_figs2.py']),  # peças de gráfico
    (r'^figuras', ['t_anim.py', 't_figs2.py']),
    (r'^(eq\.js|app-subscritos\.js)', ['t_eq.py']),
    (r'^(nuvem\.js|firebase-config\.js)', ['t_nuvem.py', 't_painel_professor.py']),
    (r'^painel-professor/|^perfil\.js$', ['t_painel_professor.py', 't_espacada.py']),
    (r'^editor\.', ['t_cod.py', 't_novo.py', 't_editor.py']),
    (r'^fx\.js$', ['t_fx.py']),
    (r'^fontes\.js', ['t_fonte.py']),
    (r'^(leitura-|build/importar_leitura)', ['t_menu3.py', 't_novas.py']),
    (r'^app-textos\.js$', BASICOS + ['t_ui.py']),
    (r'^app-lab.*\.js$|^estilo-lab\.css$', BASICOS + ['t_lab.py', 't_estilo.py']),
    (r'^(script\.js|index\.html|sw\.js)', BASICOS + ['t_multi.py', 't_novo2.py', 't_menu3.py', 't_sw.py', 't_lab.py', 't_png_support.py', 't_abas.py']),
]


def alterados(ref='HEAD'):
    """Lista os arquivos alterados (caminhos relativos à raiz do projeto)."""
    git = lambda *a: subprocess.run(['git', *a], capture_output=True, text=True, check=True).stdout.split('\n')
    lst = git('diff', '--name-only', ref) + git('ls-files', '--others', '--exclude-standard', '--full-name', ':/')
    return sorted({x for x in lst if x})


def citam(nome):
    """Testes cujo código cita o nome do arquivo (ex.: app-relogio.js aparece no t_relogio.py)."""
    pad = re.compile(r'(?<![\w-])' + re.escape(nome) + r'(?![\w-])')
    return [t for t in sorted(glob.glob('t_*.py')) if pad.search(open(t, encoding='utf-8').read())]


def escolher(arquivos):
    """Devolve (testes, motivos). testes=None quer dizer rodar todos."""
    sel, motivos = [], {}
    def por(ts, arq):
        for t in ts:
            if os.path.exists(t) and t not in sel: sel.append(t)
            motivos.setdefault(t, arq)
    for arq in arquivos:
        nome = os.path.basename(arq)
        if re.match(r'^build/t_\w+\.py$', arq): por([nome], arq); continue
        regra = next((ts for pad, ts in REGRAS if re.search(pad, arq)), 'nenhuma')
        if regra is TODOS: return None, {'todos': arq}
        if regra == []: continue   # textos: nenhum teste
        cit = [] if nome == 'index.html' else citam(nome)
        if regra == 'nenhuma': regra = [] if arq.startswith('build/') or cit else BASICOS
        por(regra + cit, arq)
    return sel, motivos
