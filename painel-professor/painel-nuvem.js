/* Painel do professor: conversa com o Firebase por REST (sem SDK), como o nuvem.js do app do aluno.
   O professor entra com e-mail e senha; as regras do README só deixam essa conta ler os alunos. */
(function () {
  "use strict";
  var C = window.NUVEM_CONFIG || {},
    KS = "painel:sessao",
    AUTH = C.authBase || "https://identitytoolkit.googleapis.com/v1",
    TOK = C.tokenBase || "https://securetoken.googleapis.com/v1",
    FS = C.fsBase || "https://firestore.googleapis.com/v1";
  function docs() {
    return FS + "/projects/" + C.projectId + "/databases/(default)/documents";
  }
  function ler() {
    try {
      return JSON.parse(localStorage.getItem(KS) || "null");
    } catch (e) {
      return null;
    }
  }
  function gravar(s) {
    localStorage.setItem(KS, JSON.stringify(s));
  }
  function erro(m) {
    return new Error(m);
  }
  /* fetch que traduz falhas: sem rede → "sem internet"; 403 → "sem permissão" */
  function pedir(url, op) {
    return fetch(url, op).then(
      function (r) {
        return r.json().then(
          function (j) {
            return { status: r.status, j: j };
          },
          function () {
            return { status: r.status, j: {} };
          },
        );
      },
      function () {
        throw erro("sem internet");
      },
    );
  }
  function renovar() {
    var s = ler();
    if (!s) return Promise.reject(erro("sem sessão"));
    return pedir(TOK + "/token?key=" + C.apiKey, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(s.refresh),
    }).then(function (r) {
      if (r.status >= 300) throw erro("sessão expirada");
      s.tok = r.j.id_token;
      s.refresh = r.j.refresh_token || s.refresh;
      s.exp = Date.now() + (+r.j.expires_in || 3600) * 1000 - 60000;
      gravar(s);
      return s.tok;
    });
  }
  function token() {
    var s = ler();
    if (!s) return Promise.reject(erro("sem sessão"));
    return s.tok && Date.now() < s.exp ? Promise.resolve(s.tok) : renovar();
  }
  /* pedido ao Firestore com o token; 401 → renova e repete uma vez; 404 → null */
  function fs(url, metodo, corpo, repetiu) {
    return token().then(function (t) {
      var op = { method: metodo || "GET", headers: { "Content-Type": "application/json", Authorization: "Bearer " + t } };
      if (corpo) op.body = JSON.stringify(corpo);
      return pedir(url, op).then(function (r) {
        if (r.status === 401 && !repetiu)
          return renovar().then(function () {
            return fs(url, metodo, corpo, true);
          });
        if (r.status === 403) throw erro("sem permissão");
        if (r.status === 404) return null;
        if (r.status >= 300) throw erro("erro na nuvem");
        return r.j;
      });
    });
  }
  function texto(f, k) {
    return f && f[k] && f[k].stringValue;
  }
  window.PainelNuvem = {
    configurada: function () {
      return !!(C.apiKey && C.projectId);
    },
    sessao: function () {
      var s = ler();
      return s ? { email: s.email, uid: s.uid } : null;
    },
    entrar: function (email, senha) {
      return pedir(AUTH + "/accounts:signInWithPassword?key=" + C.apiKey, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, password: senha, returnSecureToken: true }),
      }).then(function (r) {
        if (r.status >= 300) {
          var m = (r.j.error && r.j.error.message) || "";
          throw erro(/TOO_MANY/.test(m) ? "muitas tentativas" : "senha");
        }
        var s = { email: email, uid: r.j.localId, tok: r.j.idToken, refresh: r.j.refreshToken };
        s.exp = Date.now() + (+r.j.expiresIn || 3600) * 1000 - 60000;
        gravar(s);
        return { email: email, uid: s.uid };
      });
    },
    sair: function () {
      localStorage.removeItem(KS);
    },
    /* {codigo: {uid, dados, ts}}; documentos sem código (contas antigas) ou com dados ruins ficam de fora */
    listarAlunos: function () {
      var A = {};
      function pagina(pt) {
        return fs(docs() + "/alunos?pageSize=300" + (pt ? "&pageToken=" + encodeURIComponent(pt) : "")).then(function (j) {
          ((j && j.documents) || []).forEach(function (d) {
            var c = texto(d.fields, "codigo"),
              s = texto(d.fields, "dados");
            if (!c || !s) return;
            try {
              var dados = JSON.parse(s);
            } catch (e) {
              return;
            }
            A[c] = { uid: d.name.split("/").pop(), dados: dados, ts: +((d.fields.ts && d.fields.ts.integerValue) || 0) };
          });
          return j && j.nextPageToken ? pagina(j.nextPageToken) : A;
        });
      }
      return pagina("");
    },
    lerTurmas: function () {
      return fs(docs() + "/professores/" + ler().uid).then(function (j) {
        var s = j && texto(j.fields, "turmas");
        try {
          return s ? JSON.parse(s) : [];
        } catch (e) {
          return [];
        }
      });
    },
    gravarTurmas: function (turmas) {
      return fs(docs() + "/professores/" + ler().uid + "?updateMask.fieldPaths=turmas", "PATCH", {
        fields: { turmas: { stringValue: JSON.stringify(turmas) } },
      });
    },
  };
})();
