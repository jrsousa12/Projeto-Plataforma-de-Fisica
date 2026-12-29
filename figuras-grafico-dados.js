/* Dados das figuras estáticas de gráfico, gravados por build/grafico.py: não edite à mão.
   Cada item: {key:"graf_<id>", alt, x:[rótulo, máx], y:[rótulo, máx], curvas:[{pontos:[[x,y],...], cor:"acc"|"neg"}],
   marcas:[[x,y]], guias, area}. O desenho fica em figuras-grafico.js. */
window.GRAF=/*GRAF:BEGIN*/[
{"key":"graf_licao_ro","alt":"Gráfico da tensão U em função da corrente i num resistor ôhmico de 10 ohms: uma reta que sai da origem; com 1 A a tensão é 10 V","x":["i (A)",2],"y":["U (V)",20],"curvas":[{"pontos":[[0,0],[2,20]],"cor":"acc"}],"marcas":[[1,10]],"guias":true,"area":false},
{"key":"graf_licao_ge","alt":"Gráfico da tensão U nos terminais de uma bateria em função da corrente i: reta que desce de 12 V (sem corrente) até 0 em 6 A; com 2 A a tensão é 8 V","x":["i (A)",6],"y":["U (V)",12],"curvas":[{"pontos":[[0,12],[6,0]],"cor":"acc"}],"marcas":[[2,8]],"guias":true,"area":false}
]/*GRAF:END*/;
