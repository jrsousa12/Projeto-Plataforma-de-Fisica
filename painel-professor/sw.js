/* Painel do professor: guarda os arquivos para abrir sem internet (os dados dos alunos sempre vêm da nuvem). */
var V = "painel-v1",
  ARQ = ["./", "index.html", "estilo-painel.css", "painel-calculo.js", "painel-codigos.js", "painel-nuvem.js", "painel-questoes.js",
    "painel-turmas.js", "painel-turma.js", "painel-aluno.js", "painel-app.js", "manifest.webmanifest",
    "../estilo-fontes.css", "../estilo-tokens.css", "../quizzes.js", "../icones.js", "../firebase-config.js", "../icon.svg"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(ARQ); }));
  self.skipWaiting();
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (k) {
    return Promise.all(k.filter(function (n) { return n.indexOf("painel-") === 0 && n !== V; }).map(function (n) { return caches.delete(n); }));
  }));
});
/* arquivos do site: rede primeiro (versão nova chega logo), cache se estiver sem internet */
self.addEventListener("fetch", function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) {
    var c = r.clone();
    caches.open(V).then(function (k) { k.put(e.request, c); });
    return r;
  }).catch(function () { return caches.match(e.request); }));
});
