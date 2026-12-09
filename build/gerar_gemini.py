"""Gera GEMINI.md (para a Antigravity / Gemini) a partir de cada CLAUDE.md do projeto.
Uso: python3 gerar_gemini.py              grava os GEMINI.md
     python3 gerar_gemini.py --verificar  não grava; sai com erro se algum GEMINI.md estiver desatualizado
As regras valem para os dois agentes; só troca o que é próprio do Claude Code (comandos, travas).
Para mudar uma regra: editar o CLAUDE.md e rodar este script (o tudo.sh já roda)."""
import os, re, sys
APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
PARES = ["CLAUDE.md", "build/CLAUDE.md"]  # cada um vira GEMINI.md na mesma pasta
AVISO = ("> Gerado por `build/gerar_gemini.py` a partir do `CLAUDE.md` desta pasta. Não editar à mão:\n"
         "> mude o `CLAUDE.md` e rode `python3 build/gerar_gemini.py`. As regras valem para os dois agentes.\n")
TROCAS = [  # (texto do CLAUDE.md, texto no GEMINI.md); aplicadas em ordem
    ("é gerado do `CLAUDE.md` por `build/gerar_gemini.py`: mudou um `CLAUDE.md`, rodar o script (o CI confere).",
     "é gerado do `@CL@` por `build/gerar_gemini.py`: não editar à mão; mudar o `@CL@` e rodar o script (o CI confere)."),
    ("plano de uso do Claude", "plano de uso do Gemini"),
    ("O Claude deve", "O agente deve"),
    ("lembre-o de usar o comando `/clear` para zerar o contexto e economizar cota (só o usuário pode executar `/clear` e `/compact`).",
     "lembre-o de abrir uma conversa nova para zerar o contexto e economizar cota."),
    ("sugira o uso de `/compact` com um direcionamento (ex: `/compact mantenha as decisões de arquitetura e os arquivos alterados`).",
     "sugira abrir uma conversa nova, levando um resumo curto das decisões e dos arquivos alterados."),
    ("`/compact` com direcionamento.", "conversa nova com um resumo curto."),
    ("→ `/clear`.", "→ conversa nova."),
    ("`/clear` ao trocar de assunto", "conversa nova ao trocar de assunto"),
    ("e rodar `/fewer-permission-prompts`.", "e, no Claude Code, rodar `/fewer-permission-prompts`."),
    ("`/protocolo-token` (`.claude/skills/protocolo-token/`)",
     "`/protocolo-token` (`.agents/workflows/protocolo-token.md`; receitas em `.claude/skills/protocolo-token/`)"),
    ("barra mostra % do contexto; `session-start.sh` confere Playwright e TypeScript na nuvem).",
     "barra mostra % do contexto; `session-start.sh` confere Playwright e TypeScript na nuvem). "
     "Só funcionam no Claude Code: na Antigravity, seguir a trava à mão (nunca abrir nem dar `grep` nos `perguntas-*.js`)."),
]
def gemini(txt):
    for a, b in TROCAS: txt = txt.replace(a, b)
    txt = re.sub(r"\bCLAUDE\.md\b", "GEMINI.md", txt).replace("@CL@", "CLAUDE.md")  # @CL@: fica CLAUDE.md
    linhas = txt.split("\n", 1)  # aviso logo abaixo do título
    return linhas[0] + "\n\n" + AVISO + (linhas[1] if len(linhas) > 1 else "")
erro = False
for rel in PARES:
    with open(os.path.join(APP, rel), encoding="utf-8") as f: novo = gemini(f.read())
    destino = os.path.join(APP, os.path.dirname(rel), "GEMINI.md")
    atual = open(destino, encoding="utf-8").read() if os.path.exists(destino) else None
    if atual == novo: continue
    if "--verificar" in sys.argv:
        print("DESATUALIZADO (rode python3 build/gerar_gemini.py):", os.path.relpath(destino, APP)); erro = True
    else:
        with open(destino, "w", encoding="utf-8") as f: f.write(novo)
        print("gravado:", os.path.relpath(destino, APP))
sys.exit(1 if erro else 0)
