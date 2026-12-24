"""Motor dos ícones: lê build/icones.json ({nome no app: nome no Lucide}), baixa o lucide-static (npm pack, só no build)
e gera icones.js com window.Icone(nome, classe). Rodar de novo ao acrescentar um nome em icones.json.
Uso: python3 build/gerar_icones.py   (imprime só um resumo)"""
import glob, json, os, re, subprocess, tarfile, tempfile

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)


def miolo(svg):
    """Só os filhos do <svg> (sem comentários nem espaços entre tags)."""
    corpo = re.search(r'<svg[^>]*>(.*)</svg>', svg, re.S).group(1)
    corpo = re.sub(r'<!--.*?-->', '', corpo, flags=re.S)
    return re.sub(r'>\s+<', '><', corpo).strip()


def main():
    nomes = json.load(open(os.path.join(AQUI, 'icones.json'), encoding='utf-8'))
    with tempfile.TemporaryDirectory() as t:
        subprocess.run(['npm', 'pack', '-s', 'lucide-static'], cwd=t, check=True, capture_output=True)
        tgz = glob.glob(os.path.join(t, '*.tgz'))[0]
        with tarfile.open(tgz) as tar:
            tar.extractall(t, filter='data')
        pasta = os.path.join(t, 'package', 'icons')
        versao = json.load(open(os.path.join(t, 'package', 'package.json')))['version']
        desenhos = {n: miolo(open(os.path.join(pasta, l + '.svg'), encoding='utf-8').read()) for n, l in nomes.items()}
    linhas = ['/* Ícones desenhados do app. GERADO por build/gerar_icones.py (não editar à mão; nomes em build/icones.json).',
              f' * Desenhos: Lucide {versao} (https://lucide.dev), licença ISC: Copyright (c) for portions of Lucide are held by',
              ' * Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.',
              ' * Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted,',
              ' * provided that the above copyright notice and this permission notice appear in all copies. */',
              '(function () {',
              '  var D = {']
    linhas += ['    %s: %s,' % (json.dumps(n), json.dumps(d, ensure_ascii=False)) for n, d in desenhos.items()]
    linhas += ['  };',
               '  /* Icone("fogo") devolve o SVG do ícone (cor = currentColor); nome desconhecido devolve "" e avisa no console. */',
               '  function Icone(nome, classe) {',
               '    if (!D[nome]) {',
               '      console.warn("ícone desconhecido: " + nome);',
               '      return "";',
               '    }',
               '    return \'<svg class="ic\' + (classe ? " " + classe : "") + \'" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">\' + D[nome] + "</svg>";',
               '  }',
               '  Icone.nomes = Object.keys(D);',
               '  window.Icone = Icone;',
               '  /* no HTML fixo: <span data-ic="nome"></span> recebe o ícone ao carregar */',
               '  function preencher(raiz) {',
               '    (raiz || document).querySelectorAll("[data-ic]").forEach(function (e) {',
               '      if (!e.firstElementChild) e.insertAdjacentHTML("afterbegin", Icone(e.getAttribute("data-ic")));',
               '    });',
               '  }',
               '  Icone.preencher = preencher;',
               '  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { preencher(); });',
               '  else preencher();',
               '})();']
    open(os.path.join(RAIZ, 'icones.js'), 'w', encoding='utf-8').write('\n'.join(linhas) + '\n')
    print('icones.js: %d ícones (Lucide %s)' % (len(desenhos), versao))


if __name__ == '__main__':
    main()
