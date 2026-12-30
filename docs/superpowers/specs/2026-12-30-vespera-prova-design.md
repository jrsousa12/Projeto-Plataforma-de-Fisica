# Véspera da prova — desenho (item 8 do plano "App de estudo")

Aprovado pelo dono em 30/12/2026.

## Para que serve
Quando a prova está perto, o aluno segue um roteiro curto: ficha-resumo → treino dos erros → simulado curto, para chegar ao dia da prova tendo revisado o que mais precisa.

## Decisões do dono
- **Quem marca a data e os temas: o próprio aluno, no app** (a nuvem ainda não está ligada). Quando o Painel do professor estiver na nuvem, a data do professor poderá valer por cima (fora desta tarefa).

## Como fica (proposta aceita)
- Cartão **"Prova chegando?"** na tela do assunto (abaixo da missão e do reforço): o aluno marca a data e os temas que caem (todos marcados de início). Pode trocar ou apagar.
- Faltando **3 dias ou menos** (incluindo o próprio dia), o cartão vira **"Véspera da prova — faltam N dias"** com os 3 passos, cada um com sinal de feito:
  1. **Ficha-resumo**: a Colinha (`Formulas`/resumo da lição) só dos temas da prova.
  2. **Treino dos erros**: até 10 questões dos temas da prova erradas antes ou vencidas na revisão espaçada; se faltarem, completa com as dos temas de menor acerto.
  3. **Simulado curto**: 10 questões dos temas da prova, com tempo, do fácil ao difícil, nota no fim (reaproveita o modo `simulado`).
- Depois do dia da prova, o cartão volta ao "Prova chegando?" (a prova marcada some).
- Tudo guardado só no aparelho, por assunto (`<prefixo>prova` = {data, temas, feitos}).

## Abordagens consideradas
- (a) Aluno marca a data no app — **escolhida**: funciona já.
- (b) Só o professor, pelo Painel — parada até o Firebase ser ligado.

## Fora
- Data vinda da nuvem/professor; aviso por notificação; simulado em PDF.

## Para o construtor
- Módulo novo `app-vespera.js` (contas puras separadas da tela, como `Missao.planejar`/`Reforco.planejar`); visual no CSS existente do início; teste `build/t_vespera.py` + entrada em `build/testes_mudou.py`; `sw.js` via `build/versao.py`.
- Gancho no `finish` do `script.js` (como `Missao.terminou`) para marcar os passos 2 e 3.
