> **Atualização (24/12/2026):** os selos são definitivos em SVG (`build/selos/`): molduras da coleção de referência + 7 centros desenhados pelo Claude. Os pedidos ao Gemini ficam só como referência de ajustes.

# Selos de conquista: a ideia completa

Parte do planejamento do visual premium (`2026-12-24-visual-premium-design.md`, bloco 4). Decidido com o dono em 24/12/2026. Itens marcados **(decisão do Claude)** podem ser trocados pelo dono.

Prévia na página do visual novo, seção "Selos": https://claude.ai/artifact/MVNYzAojSPst63TAjJVcsx (as molduras de lá são provisórias).

## Para que servem
- Premiar a rodada perfeita (100%) e guardar essa conquista, não só comemorar na hora.
- Dar ao aluno um motivo para voltar a cada assunto e um mapa visual do que já domina.
- Ser bonitos de colecionar: **podem ser exagerados**, ricos em detalhe e brilho; cada nível mais lindo que o anterior.

## Regras
- **Rodada perfeita** = rodada terminada com 100% de acerto.
- A contagem é **por assunto** (7 assuntos hoje). Cada assunto tem sua coleção de 5 selos.
- Ganha-se um selo ao atingir:

| Nível | Nome | Rodadas perfeitas no assunto | Movimento |
|---|---|---|---|
| 1 | Bronze | 1 (a primeira) | parado |
| 2 | Prata | 10 | parado |
| 3 | Ouro | 25 | brilho que atravessa a moldura |
| 4 | Cristal | 50 | brilho + aura que "respira" |
| 5 | Lendário | 100 | brilho + aura + raios girando + estrelinhas + flutuação leve |

- Valem os três modos: estudo, cronometrado e simulado (decisão do dono).
- Total da coleção: 7 assuntos × 5 níveis = **35 selos**.

## Como o selo é montado (opção A, escolhida pelo dono)
O app combina duas peças desenhadas pelo Gemini:
- **5 molduras**, uma por nível (bronze, prata, ouro, cristal, lendário), com o centro vazio.
- **7 ilustrações de centro**, uma por assunto (ex.: termômetro com chamas e vapor em Termologia; raio com faíscas em Eletrostática; onda sonora vibrando em Som).
- 12 imagens montam os 35 selos. Um assunto novo no futuro pede só 1 ilustração.
- O **movimento** é feito pelo app, em camadas por cima das imagens paradas (CSS): leve, liso em qualquer celular e funciona sem internet.

### Especificação das imagens (decisão do Claude)
- Formato: PNG com **fundo transparente**; o app converte para WebP para ficar leve.
- Molduras: 1024 × 1024 px, centro vazio num círculo de ~45% do diâmetro, para o centro encaixar.
- Centros: 1024 × 1024 px, desenho dentro de um círculo, fundo transparente.
- Mesmo estilo em todas: mesma luz (de cima à esquerda), mesmo traço, mesma paleta-base.
- Nomes: `selos/moldura-1-bronze.png` … `moldura-5-lendario.png`; `selos/centro-<quiz>.png` (ex.: `centro-termo.png`).
- Se o Gemini não entregar fundo transparente, o fundo é removido por um script antes de entrar no app.

## Onde os selos aparecem
1. **No resultado:** ao ganhar um selo, aparece o cartão "Novo selo: Perfeito em Termologia" (já desenhado na prévia). No 100%, junto com a comemoração especial: anel dourado, confete maior, fanfarra e ilustração "Perfeito!".
2. **Na aba Perfil, área "Conquistas":** a coleção completa, organizada por assunto.
   - Selo ganho: colorido, com o movimento do nível.
   - Próximo selo: em silhueta, com a contagem ("7 de 10 perfeitas") **(decisão do Claude)**.
   - Tocar num selo abre-o grande, com nome, data em que foi ganho e o que falta para o próximo **(decisão do Claude)**.

## Movimento: detalhes
- Ouro: faixa de luz atravessa a moldura a cada ~4 s.
- Cristal: o mesmo brilho + aura azulada que cresce e diminui devagar (~3 s).
- Lendário: brilho + aura lilás + raios dourados girando devagar atrás (~26 s por volta) + 5 estrelinhas piscando em tempos diferentes + o selo flutuando 6 px para cima e para baixo.
- Nada de efeitos com filtro ou desfoque animados (travam celulares fracos).
- Com "reduzir movimento" ativado no celular, todos os selos ficam parados, sem perder nada.

## Onde a contagem fica guardada
- No aparelho, junto com o histórico do aluno, e incluída na sincronização com a nuvem que o app já tem, para não se perder ao trocar de celular (a confirmar na implementação).
- Rodadas 100% que já estão no histórico **entram na contagem** (decisão do dono). Os selos já merecidos abrem como **recompensa retroativa**: na primeira vez que o aluno abrir o app com os selos, aparece um painel (o mesmo que sobe de baixo) com "Você já tinha conquistado estes selos!", mostrando cada selo ganho, um de cada vez, com a animação do nível.

## Pedidos ao Gemini
Os pedidos prontos para copiar e colar, com o que fazer e o que não fazer, estão em `docs/gemini/pedidos-selos.md`. Resumo:
- **Moldura (um pedido por nível):** "Moldura de medalha de conquista para um app educativo de física, estilo ilustração de jogo premium, nível <bronze/prata/ouro/cristal/lendário>, rica em detalhes, brilho metálico e pedras; centro circular vazio e transparente ocupando 45% do diâmetro; fitas embaixo; vista de frente; luz de cima à esquerda; fundo transparente; 1024 × 1024; sem texto."
  - Subir a riqueza a cada nível: bronze simples e robusto; prata com relevos; ouro com louros; cristal com facetas e transparência; lendário com asas ou coroa, pedras coloridas e raios.
- **Centro (um pedido por assunto):** "Ilustração circular para o centro de uma medalha, tema <assunto: ex. Termologia, termômetro com chamas e vapor>, cores <cor do assunto>, mesmo estilo de ilustração premium de jogo, luz de cima à esquerda, fundo transparente, 1024 × 1024, sem texto."
- Conferir cada imagem antes de entrar no app: estilo igual entre as peças, encaixe do centro, nitidez, fundo transparente.

## Em aberto
- Nada por enquanto.
