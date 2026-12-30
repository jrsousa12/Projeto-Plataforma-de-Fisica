/* Service worker: deixa o quiz funcionar sem internet depois da primeira visita. */
var VERSAO = "1.0.0"; /* número que o aluno vê (build/versao.py) */
var CACHE = "quiz-fisica-1c4de2af";
/* Arquivos gerais; os de cada quiz vêm da lista única em quizzes.js. */
var BASE = [
  "./",
  "index.html",
  "style.css",
  "estilo-escolar.css",
  "estilo-extras.css",
  "estilo-telas.css",
  "estilo-lab.css",
  "estilo-abas.css",
  "estilo-inicio.css",
  "estilo-pergunta.css",
  "estilo-selos.css",
  "estilo-resultado.css",
  "estilo-largas.css",
  "estilo-licao.css",
  "estilo-fontes.css",
  "estilo-tokens.css",
  "fontes/jakarta-600.woff2",
  "fontes/jakarta-800.woff2",
  "fontes/atkinson-400.woff2",
  "fontes/atkinson-700.woff2",
  "icones.js",
  "app-meta.js",
  "app-abas.js",
  "app-aneis.js",
  "app-sugestao.js",
  "app-assunto.js",
  "app-painel.js",
  "selos.js",
  "app-selos.js",
  "app-conquistas.js",
  "app-projetor.js",
  "app-acolhida.js",
  "app-perfil-aba.js",
  "app-instalar.js",
  "leitura-areas.js",
  "app-leitura.js",
  "app-licao.js",
  "app-tema.js",
  "app-formulas.js",
  "app-busca.js",
  "app-glossario.js",
  "app-espacada.js",
  "app-missao.js",
  "app-reforco.js",
  "app-vespera.js",
  "app-vespera-tela.js",
  "app-revisar.js",
  "app-desempenho.js",
  "app-graficos.js",
  "app-historico.js",
  "app-folha.js",
  "app-relatorio.js",
  "app-cartoes.js",
  "app-caderno.js",
  "app-validacao.js",
  "app-armazenamento.js",
  "app-sorteio.js",
  "app-revisao.js",
  "app-sessao.js",
  "app-lab-audio.js",
  "app-lab.js",
  "app-lab-paineis.js",
  "app-lab-figuras.js",
  "app-lab-eletro.js",
  "app-lab-fluidos-experimento.js",
  "app-lab-termo.js",
  "app-lab-optica.js",
  "app-lab-mecanica.js",
  "app-lab-eletrodinamica.js",
  "app-lab-ondulatoria.js",
  "app-lab-osciloscopio.js",
  "app-lab-meios.js",
  "app-lab-ressonancia.js",
  "app-lab-fenomeno.js",
  "app-lab-microfone.js",
  "app-lab-diario.js",
  "app-telas.js",
  "app-relogio.js",
  "app-resultado.js",
  "app-animacao.js",
  "app-numeros.js",
  "app-retorno.js",
  "app-ajuda.js",
  "app-perfil.js",
  "app-compartilhar.js",
  "script.js",
  "app-nav.js",
  "app-escolha.js",
  "app-versao.js",
  "app-subscritos.js",
  "app-sombra.js",
  "fx.js",
  "eq.js",
  "banco-proprio.js",
  "banco-extra.js",
  "firebase-config.js",
  "nuvem.js",
  "perfil.js",
  "fontes.js",
  "editor.html",
  "editor.js",
  "editor.css",
  "manifest.webmanifest",
  "icon.svg",
  "icon-192.png",
  "icon-512.png",
  "quizzes.js",
  "imagens.js",
];
importScripts("quizzes.js", "imagens.js");
var ARQUIVOS = BASE.concat(self.QuizLista.todosArquivos(), self.IMAGENS || []);
/* O app pergunta o número da versão (app-versao.js) e mostra para o aluno. */
self.addEventListener("message", function (e) {
  if (e.data === "versao" && e.ports && e.ports[0]) e.ports[0].postMessage(VERSAO);
});
/* Instala cada arquivo separadamente: se um falhar, o resto continua disponível offline. */
self.addEventListener("install", function (e) {
  e.waitUntil(
    caches
      .open(CACHE)
      .then(function (c) {
        return Promise.all(
          ARQUIVOS.map(function (u) {
            return c.add(new Request(u, { cache: "reload" })).catch(function () {});
          })
        );
      })
      .then(function () {
        return self.skipWaiting();
      })
  );
});
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches
      .keys()
      .then(function (ks) {
        return Promise.all(
          ks
            .filter(function (k) {
              return k !== CACHE;
            })
            .map(function (k) {
              return caches.delete(k);
            })
        );
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});
function comTempo(p, ms) {
  return new Promise(function (ok, no) {
    var t = setTimeout(function () {
      no(new Error("tempo"));
    }, ms);
    p.then(
      function (r) {
        clearTimeout(t);
        ok(r);
      },
      function (x) {
        clearTimeout(t);
        no(x);
      }
    );
  });
}
self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  if (r.mode === "navigate") {
    /* Páginas: tenta a rede por 3 s; sem rede (ou rede lenta) usa a cópia guardada, mesmo com ?q=... na URL. */
    e.respondWith(
      comTempo(fetch(r), 3000)
        .then(function (res) {
          var cp = res.clone();
          caches.open(CACHE).then(function (c) {
            c.put(r, cp);
          });
          return res;
        })
        .catch(function () {
          return caches.match(r, { ignoreSearch: true }).then(function (m) {
            return m || caches.match("index.html", { ignoreSearch: true }) || caches.match("./");
          });
        })
    );
    return;
  }
  /* Demais arquivos: responde na hora com a cópia guardada e atualiza em segundo plano. */
  e.respondWith(
    caches.match(r).then(function (m) {
      var rede = fetch(r)
        .then(function (res) {
          if (res && res.ok) {
            var cp = res.clone();
            caches.open(CACHE).then(function (c) {
              c.put(r, cp);
            });
          }
          return res;
        })
        .catch(function () {
          return m;
        });
      return m || rede;
    })
  );
});
