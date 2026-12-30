/* Fontes de referência do quiz: lista curada, usada no botão FONTE, na tela Fontes e no item Fonte do menu.
   Só entram páginas de sites confiáveis (ver build/fontes_confiaveis.json). Para acrescentar uma fonte, crie o item em "itens"
   e inclua o id em "principais" (as 4 do quadro pequeno) e/ou em "todas" (tela completa). */
(function(){"use strict";
var I={
 "tm":{n:"Toda Matéria · Física",u:"https://www.todamateria.com.br/fisica/",d:"Resumos e exercícios com gabarito, em português",s:"Toda Matéria"},
 "os":{n:"OpenStax",u:"https://openstax.org/",d:"Livros-texto universitários gratuitos de Física",s:"OpenStax"},
 "ph":{n:"PhET · Simulações",u:"https://phet.colorado.edu/pt_BR/",d:"Simulações interativas em português",s:"PhET, Univ. do Colorado"},
 "hp":{n:"HyperPhysics",u:"https://hyperphysics.phy-astr.gsu.edu/hbase/hframe.html",d:"Mapa de conceitos de Física",s:"HyperPhysics, Georgia State"},
 "is":{n:"InfoEscola · Física",u:"https://www.infoescola.com/fisica/",d:"Artigos de Física em português",s:"InfoEscola"},
 "gr":{n:"GREF/USP · Leituras de Física",u:"https://fep.if.usp.br/~profis/gref.html",d:"Leituras de Física para o aluno",s:"GREF, Instituto de Física da USP"},
 "lt":{n:"LibreTexts · Física",u:"https://phys.libretexts.org/",d:"Livros abertos de Física",s:"LibreTexts"},
 "tm-eletro":{n:"Toda Matéria · Eletrostática",u:"https://www.todamateria.com.br/eletrostatica/",d:"Resumo, fórmulas e exercícios com gabarito",s:"Toda Matéria"},
 "tm-fluidos":{n:"Toda Matéria · Hidrostática",u:"https://www.todamateria.com.br/hidrostatica/",d:"Densidade, pressão, empuxo e exercícios",s:"Toda Matéria"},
 "tm-termo":{n:"Toda Matéria · Termologia",u:"https://www.todamateria.com.br/fisica/termologia/",d:"Temperatura, calor e dilatação, com exercícios",s:"Toda Matéria"},
 "tm-onda":{n:"Toda Matéria · Ondas sonoras",u:"https://www.todamateria.com.br/ondas-sonoras/",d:"O som como onda: propriedades e exercícios",s:"Toda Matéria"},
 "tm-optica":{n:"Toda Matéria · Luz",u:"https://www.todamateria.com.br/luz-refracao-reflexao-e-meios-de-propagacao/",d:"Fontes de luz, propagação, reflexão e refração",s:"Toda Matéria"},
 "tm-mec":{n:"Toda Matéria · Cinemática",u:"https://www.todamateria.com.br/cinematica/",d:"Conceitos e fórmulas do movimento",s:"Toda Matéria"},
 "tm-newton":{n:"Toda Matéria · Leis de Newton",u:"https://www.todamateria.com.br/leis-de-newton/",d:"As três leis de Newton, com exercícios",s:"Toda Matéria"},
 "tm-edin":{n:"Toda Matéria · Eletrodinâmica",u:"https://www.todamateria.com.br/eletrodinamica/",d:"Corrente, resistência e circuitos, com exercícios",s:"Toda Matéria"},
 "is-eletro":{n:"InfoEscola · Eletrostática",u:"https://www.infoescola.com/fisica/eletrostatica/",d:"Artigo em português",s:"InfoEscola"},
 "is-fluidos":{n:"InfoEscola · Hidrostática",u:"https://www.infoescola.com/fisica/hidrostatica/",d:"Conceitos, fórmulas e exercícios",s:"InfoEscola"},
 "is-termo":{n:"InfoEscola · Termologia",u:"https://www.infoescola.com/fisica/termologia/",d:"Artigo em português",s:"InfoEscola"},
 "is-onda":{n:"InfoEscola · Acústica",u:"https://www.infoescola.com/fisica/acustica/",d:"Estudo do som, em português",s:"InfoEscola"},
 "is-optica":{n:"InfoEscola · Óptica",u:"https://www.infoescola.com/optica/",d:"Artigos de óptica em português",s:"InfoEscola"},
 "is-mec":{n:"InfoEscola · Cinemática",u:"https://www.infoescola.com/mecanica/cinematica/",d:"Artigos de cinemática em português",s:"InfoEscola"},
 "is-dinamica":{n:"InfoEscola · Dinâmica",u:"https://www.infoescola.com/fisica/dinamica/",d:"Forças e leis de Newton, em português",s:"InfoEscola"},
 "is-edin":{n:"InfoEscola · Corrente elétrica",u:"https://www.infoescola.com/fisica/corrente-eletrica/",d:"Artigo em português",s:"InfoEscola"},
 "gr-mec":{n:"GREF/USP · Leituras de Mecânica",u:"https://fep.if.usp.br/~profis/gref.html",d:"Na página, aba “Leituras de Mecânica”",s:"GREF, Instituto de Física da USP"},
 "gr-termo":{n:"GREF/USP · Leituras de Física Térmica",u:"https://fep.if.usp.br/~profis/gref.html",d:"Na página, aba “Leituras de Física Térmica”",s:"GREF, Instituto de Física da USP"},
 "gr-optica":{n:"GREF/USP · Leituras de Óptica",u:"https://fep.if.usp.br/~profis/gref.html",d:"Na página, aba “Leituras de Óptica”",s:"GREF, Instituto de Física da USP"},
 "gr-eletro":{n:"GREF/USP · Leituras de Eletromagnetismo",u:"https://fep.if.usp.br/~profis/gref.html",d:"Na página, aba “Leituras de Eletromagnetismo”",s:"GREF, Instituto de Física da USP"},
 "x-3cae83":{n:"PrePara Enem",u:"https://www.preparaenem.com/",d:"",s:"PrePara Enem"}
};
var A={
 eletro:{nome:"Eletrostática",p:["tm-eletro","is-eletro","gr-eletro","ph"],t:["tm-eletro","os","ph","hp","is-eletro","gr-eletro","lt","x-3cae83","tm","is"]},
 fluidos:{nome:"Mecânica dos Fluidos",p:["tm-fluidos","is-fluidos","gr","ph"],t:["tm-fluidos","os","ph","hp","is-fluidos","gr","lt","tm"]},
 termo:{nome:"Termologia",p:["tm-termo","is-termo","gr-termo","ph"],t:["tm-termo","os","ph","hp","is-termo","gr-termo","lt"]},
 onda:{nome:"Ondulatória: Som",p:["tm-onda","is-onda","gr","ph"],t:["tm-onda","os","ph","hp","is-onda","gr","lt","x-3cae83","tm"]},
 optica:{nome:"Óptica Geométrica",p:["tm-optica","is-optica","gr-optica","ph"],t:["tm-optica","os","ph","hp","is-optica","gr-optica","lt","tm","is"]},
 mec:{nome:"Mecânica: Cinemática e Dinâmica",p:["tm-mec","is-mec","gr-mec","ph"],t:["tm-mec","tm-newton","os","ph","hp","is-mec","is-dinamica","gr-mec","lt","x-3cae83","tm","is"]},
 edin:{nome:"Eletrodinâmica",p:["tm-edin","is-edin","gr-eletro","ph"],t:["tm-edin","os","ph","hp","is-edin","gr-eletro","lt","x-3cae83","tm"]}
};
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function link(id,full){var f=I[id],a=el("a","flk");a.href=f.u;a.target="_blank";a.rel="noopener noreferrer";
 a.appendChild(el("b","",f.n));if(full){a.appendChild(el("span","fd",f.d));a.appendChild(el("span","fs",f.s))}else a.appendChild(el("span","fs",f.s));
 a.setAttribute("aria-label",f.n+" (abre em outra aba)");return a}
function listaDe(area,full){return (A[area]||A.eletro)[full?"t":"p"]}
/* Quadro pequeno do botão FONTE: as 4 principais e, no fim, três pontinhos para a tela com todas. */
function quadro(box,area,onAll){
 box.textContent="";box.appendChild(el("div","fph","Fontes de referência deste assunto"));
 listaDe(area).forEach(function(id){box.appendChild(link(id,false))});
 var m=el("button","fmais","⋯");m.type="button";m.setAttribute("aria-label","Ver todas as fontes");m.title="Ver todas as fontes";m.onclick=function(e){e.stopPropagation();onAll()};box.appendChild(m)}
/* Tela completa. Mostra primeiro a área atual (se houver) e depois as outras. Cada área abre e fecha
   (details); a área atual já vem aberta. O botão do topo mostra ou esconde todas de uma vez. */
function tela(body,area){
 body.textContent="";var ks=Object.keys(A);if(area&&A[area])ks=[area].concat(ks.filter(function(k){return k!==area}));
 var tg=el("button","btn alt ftodas","Mostrar todas");tg.type="button";body.appendChild(tg);
 var ds=[];
 function rot(){var t=ds.every(function(d){return d.open});tg.textContent=t?"Esconder todas":"Mostrar todas";tg.setAttribute("aria-expanded",t?"true":"false")}
 ks.forEach(function(k){var s=el("section","fsec"),d=el("details"),sm=el("summary"),l=listaDe(k,true);
  sm.appendChild(el("h3","",A[k].nome+(k===area?" (assunto atual)":"")));sm.appendChild(el("small","fqt",l.length+(l.length===1?" fonte":" fontes")));
  d.appendChild(sm);l.forEach(function(id){d.appendChild(link(id,true))});d.open=k===area;d.addEventListener("toggle",rot);
  ds.push(d);s.appendChild(d);body.appendChild(s)});
 tg.onclick=function(){var abrir=!ds.every(function(d){return d.open});ds.forEach(function(d){d.open=abrir});rot()};rot();
 body.appendChild(el("p","fnote","Os links abrem em outra aba. As questões foram elaboradas a partir de conteúdos desses materiais e de livros-texto de Física do ensino médio e superior. Confira sempre o enunciado e a unidade."))}
window.Fontes={dados:{itens:I,areas:A},quadro:quadro,tela:tela,
 /* Tela de escolha do quiz (nenhum quiz carregado): abre a lista completa no lugar da escolha. */
 abrirEscolha:function(){var l=document.getElementById("landing"),f=document.getElementById("fontes");if(!f)return;if(l)l.classList.add("hidden");f.classList.remove("hidden");tela(document.getElementById("fbody"),null);var v=document.getElementById("fvolta");if(v)v.classList.add("hidden");window.scrollTo(0,0)}};
var fb=document.getElementById("fback");
if(fb)fb.onclick=function(){if(window.QzFonte){window.QzFonte.voltar()}else{var l=document.getElementById("landing"),f=document.getElementById("fontes");if(f)f.classList.add("hidden");if(l)l.classList.remove("hidden");window.scrollTo(0,0)}};
})();
