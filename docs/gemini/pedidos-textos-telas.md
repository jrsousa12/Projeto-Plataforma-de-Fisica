# Pedido ao Gemini: textos das telas

Gerado por `build/textos_telas.py gerar` (não editar à mão). Copie o bloco abaixo inteiro no Gemini.
Quando ele responder, salve a resposta num arquivo `.txt` e me mande; eu aplico com `textos_telas.py aplicar`.

```
Você vai reescrever os textos curtos de um app de quiz de física para o ensino médio. O público é amplo:
alunos que nunca viram o professor que fez o app.

FAÇA:
- Tom próximo e direto, com um pouco de humor. Trate a pessoa por "você".
- Português do Brasil, neutro quanto a gênero (nada de "bem-vindo/bem-vinda"; prefira "Que bom ter você aqui").
- Humor leve, de preferência com física, e a física sempre certa, até na piada.
- Frases curtas. Respeite o tamanho máximo de cada texto (em letras, contando espaços).
- Responda SÓ com as linhas, no mesmo formato e na mesma ordem: id: texto novo
- Se um texto já estiver bom, repita-o.

NÃO FAÇA:
- Gírias (como "bora", "galera", "mano"), regionalismos, ironia ou piada interna.
- Humor às custas de quem errou.
- Emojis.
- Mudar o sentido do texto ou o id da linha.

Exemplos aprovados (o tom certo):
- Isso! Resposta certa.
- Em sequência! Nem a inércia te para.
- Quase! A certa é a B. Veja por quê:
- Perfeito! Rendimento de 100%, coisa que nenhuma máquina térmica consegue.
- Toda grande descoberta começou com muitas tentativas. Vamos revisar?
- Nenhum erro guardado. Por enquanto, tudo em equilíbrio.
- Sem internet, mas tudo continua funcionando.

Onde cada texto aparece e o tamanho máximo:
- fb_certo: Título do painel quando a resposta está certa (máximo 30 letras)
- fb_certo_dica: Título do painel: acertou usando a dica no modo cronometrado (vale meio ponto) (máximo 45 letras)
- fb_tempo: Título do painel quando o tempo da pergunta acaba (máximo 30 letras)
- fb_errado: Título do painel quando a resposta está errada (máximo 30 letras)
- res_100: Título do resultado com 100% de acerto (máximo 24 letras)
- res_90: Título do resultado com 90% a 99% (máximo 24 letras)
- res_70: Título do resultado com 70% a 89% (máximo 24 letras)
- res_40: Título do resultado com 40% a 69% (máximo 24 letras)
- res_0: Título do resultado abaixo de 40% (máximo 24 letras)
- sug_novo: Sugestão do dia: assunto que a pessoa nunca abriu (máximo 80 letras)
- sug_meta: Sugestão do dia: falta pouco para a meta de hoje (máximo 50 letras)
- sug_fim: Sugestão do dia: meta de hoje já cumprida (máximo 50 letras)
- rev_vazio: Aba Revisar sem nenhum erro guardado (máximo 70 letras)
- rev_vazio_assunto: Aba Revisar, dentro de um assunto sem erros (máximo 70 letras)
- des_vazio: Aba Desempenho antes da primeira rodada (máximo 70 letras)
- perfil_vazio: Perfil antes de responder questões (máximo 70 letras)
- conq_vazio: Conquistas sem nenhum selo (máximo 80 letras)
- conq_completa: Conquistas: todos os 5 selos de um assunto (máximo 30 letras)
- selret: Painel que mostra os selos ganhos antes desta versão (máximo 60 letras)
- sync_ok: Perfil: entrou na conta da turma (máximo 60 letras)
- sync_falha: Perfil: a nuvem não respondeu (máximo 60 letras)
- bemvindo: Boas-vindas na primeira vez que abre o app (máximo 80 letras)
- offline: Aviso no alto da tela quando cai a internet (máximo 60 letras)

Textos atuais:
fb_certo: Correto!
fb_certo_dica: Correto, com dica! (meio ponto)
fb_tempo: Tempo esgotado.
fb_errado: Não foi dessa vez.
res_100: Perfeito!
res_90: Excelente
res_70: Muito bom
res_40: No caminho certo
res_0: Hora de revisar
sug_novo: Você ainda não respondeu nada deste assunto. Comece pela missão de hoje.
sug_meta: Uma rodada rápida resolve.
sug_fim: Quer mais? Escolha um assunto abaixo.
rev_vazio: Nenhum erro guardado. Por enquanto, tudo em equilíbrio.
rev_vazio_assunto: Nenhum erro guardado neste assunto. Tudo em equilíbrio.
des_vazio: Termine uma rodada e sua evolução aparece aqui.
perfil_vazio: Responda algumas questões e sua sequência aparece aqui.
conq_vazio: Seus selos aparecem aqui quando você fechar uma rodada sem erros.
conq_completa: Coleção completa!
selret: Você já tinha conquistado estes selos!
sync_ok: Conectado! Seu histórico está sincronizado.
sync_falha: Não foi possível sincronizar agora.
bemvindo: Que bom ter você aqui. Vamos colocar a física em movimento?
offline: Sem internet, mas tudo continua funcionando.
```

## Lista para conferir

| id | onde aparece | máximo |
|---|---|---|
| `fb_certo` | Título do painel quando a resposta está certa | 30 |
| `fb_certo_dica` | Título do painel: acertou usando a dica no modo cronometrado (vale meio ponto) | 45 |
| `fb_tempo` | Título do painel quando o tempo da pergunta acaba | 30 |
| `fb_errado` | Título do painel quando a resposta está errada | 30 |
| `res_100` | Título do resultado com 100% de acerto | 24 |
| `res_90` | Título do resultado com 90% a 99% | 24 |
| `res_70` | Título do resultado com 70% a 89% | 24 |
| `res_40` | Título do resultado com 40% a 69% | 24 |
| `res_0` | Título do resultado abaixo de 40% | 24 |
| `sug_novo` | Sugestão do dia: assunto que a pessoa nunca abriu | 80 |
| `sug_meta` | Sugestão do dia: falta pouco para a meta de hoje | 50 |
| `sug_fim` | Sugestão do dia: meta de hoje já cumprida | 50 |
| `rev_vazio` | Aba Revisar sem nenhum erro guardado | 70 |
| `rev_vazio_assunto` | Aba Revisar, dentro de um assunto sem erros | 70 |
| `des_vazio` | Aba Desempenho antes da primeira rodada | 70 |
| `perfil_vazio` | Perfil antes de responder questões | 70 |
| `conq_vazio` | Conquistas sem nenhum selo | 80 |
| `conq_completa` | Conquistas: todos os 5 selos de um assunto | 30 |
| `selret` | Painel que mostra os selos ganhos antes desta versão | 60 |
| `sync_ok` | Perfil: entrou na conta da turma | 60 |
| `sync_falha` | Perfil: a nuvem não respondeu | 60 |
| `bemvindo` | Boas-vindas na primeira vez que abre o app | 80 |
| `offline` | Aviso no alto da tela quando cai a internet | 60 |
