/* Biblioteca de textos: filtros e busca, pronta para receber o acervo.
   Integra com o sistema de abas do app. */
window.AppTextos = function (c) {
  "use strict";
  var $ = c.$;
  var textos = [];
  var filtro = "todos";
  var lista = $("txtresultados");
  var btnAtual = null;

  function mostrar() {
    var termo = $("txtbusca").value.trim().toLocaleLowerCase("pt-BR");
    var encontrados = textos.filter(function (t) {
      var alvo = [t.titulo, t.assunto, t.resumo, (t.tags || []).join(" ")].join(" ").toLocaleLowerCase("pt-BR");
      return (filtro === "todos" || t.quiz === filtro) && (!termo || alvo.indexOf(termo) >= 0);
    });
    lista.textContent = "";
    if (!encontrados.length) {
      var vazio = document.createElement("p");
      vazio.className = "txt-vazio";
      vazio.textContent =
        "Ainda não há textos publicados neste assunto. Este espaço reunirá explicações para apoiar seus estudos.";
      lista.appendChild(vazio);
      return;
    }
    encontrados.forEach(function (t) {
      var artigo = document.createElement("details");
      artigo.className = "txt-artigo";
      var resumo = document.createElement("summary");
      resumo.textContent = t.titulo;
      var assunto = document.createElement("small");
      assunto.textContent = t.assunto;
      var corpo = document.createElement("p");
      corpo.textContent = t.conteudo;
      artigo.appendChild(resumo);
      artigo.appendChild(assunto);
      artigo.appendChild(corpo);
      lista.appendChild(artigo);
    });
  }
  function selecionar(id) {
    filtro = id;
    $("txtfiltros").querySelectorAll("button").forEach(function (b) {
      var ativo = b.getAttribute("data-quiz") === id;
      b.classList.toggle("on", ativo);
      b.setAttribute("aria-pressed", ativo ? "true" : "false");
    });
    mostrar();
  }
  function adicionarFiltro(id, nome) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "chip2";
    b.textContent = nome;
    b.setAttribute("data-quiz", id);
    b.setAttribute("aria-pressed", "false");
    b.onclick = function () {
      selecionar(id);
    };
    $("txtfiltros").appendChild(b);
  }
  adicionarFiltro("todos", "Todos os assuntos");
  c.lista.forEach(function (q) {
    adicionarFiltro(q.id, q.nome);
  });
  $("txtbusca").addEventListener("input", mostrar);
  function abrir(id) {
    selecionar(id && c.lista.some(function (q) { return q.id === id; }) ? id : "todos");
  }
  selecionar("todos");
  return {
    abrir: abrir,
    atualizarLista: function (novaLista) {
      textos = [];
      $("txtfiltros").innerHTML = "";
      adicionarFiltro("todos", "Todos os assuntos");
      novaLista.forEach(function (q) {
        adicionarFiltro(q.id, q.nome);
      });
      selecionar("todos");
    },
    adicionarTexto: function (texto) {
      textos.push(texto);
      mostrar();
    },
  };
};
