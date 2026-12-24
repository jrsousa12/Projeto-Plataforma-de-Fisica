/* Experimento "Diário" do LAB de Ondulatória (app-lab-ondulatoria.js): o aluno anota sons do dia a dia (onde, que som, altura, intensidade, timbre).
   Fica só neste aparelho (localStorage "onda:diario"); não vai para a nuvem. */
window.AppLabExperimentos = window.AppLabExperimentos || {};
window.AppLabExperimentos.diario = function (area) {
    "use strict";
    var CH = "onda:diario";
    var esc = function (t) {
      return String(t || "").replace(/[&<>"]/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
      });
    };
    function ler() {
      try {
        var l = JSON.parse(localStorage.getItem(CH) || "[]");
        return Array.isArray(l) ? l : [];
      } catch (e) {
        return [];
      }
    }
    function gravar(l) {
      try {
        localStorage.setItem(CH, JSON.stringify(l.slice(-200)));
        return true;
      } catch (e) {
        return false;
      }
    }
    var opc = function (id, rot, lista) {
      return (
        '<label class="nl" for="' + id + '">' + rot + '</label><select class="fld" id="' + id + '"><option value="">(escolha)</option>' +
        lista.map(function (o) {
          return "<option>" + o + "</option>";
        }).join("") +
        "</select>"
      );
    };
    function tela() {
      var l = ler().slice().reverse();
      area.innerHTML =
        '<p class="lab-txt">Anote sons que você ouviu hoje e classifique cada um. Fica <b>só neste aparelho</b>.</p>' +
        '<form class="lab-form" id="lab-dform"><label class="nl" for="lab-dsom">Que som você ouviu?</label>' +
        '<input class="fld" id="lab-dsom" maxlength="120" required placeholder="Ex.: buzina de moto">' +
        '<label class="nl" for="lab-dlocal">Onde?</label><input class="fld" id="lab-dlocal" maxlength="60" placeholder="Ex.: ponto de ônibus">' +
        opc("lab-dalt", "Altura (agudo ou grave)", ["Bem agudo", "Agudo", "Médio", "Grave", "Bem grave"]) +
        opc("lab-dint", "Intensidade (forte ou fraco)", ["Muito forte", "Forte", "Média", "Fraca", "Muito fraca"]) +
        '<label class="nl" for="lab-dtim">Timbre (como ele "soa")</label><input class="fld" id="lab-dtim" maxlength="60" placeholder="Ex.: metálico, abafado">' +
        '<button type="submit" class="btn">Salvar no diário</button></form>' +
        '<p class="lab-leg" id="lab-dmsg" role="status" aria-live="polite"></p>' +
        '<h4 class="lab-sub">Meus registros (' + l.length + ")</h4>" +
        (l.length
          ? l.map(function (r) {
              return (
                '<div class="lab-reg"><b>' + esc(r.som) + "</b><span>" + esc([r.local, new Date(r.quando).toLocaleDateString("pt-BR")].filter(Boolean).join(" · ")) +
                "</span><span>" + esc([r.altura, r.intensidade, r.timbre].filter(Boolean).join(" · ") || "sem classificação") +
                '</span><button type="button" class="lab-apagar" data-del="' + esc(r.id) + '" aria-label="Apagar registro">Apagar</button></div>'
              );
            }).join("")
          : '<p class="lab-leg">Nenhum registro ainda. Comece por um som que chamou sua atenção hoje.</p>');
      var $ = function (id) {
        return area.querySelector("#" + id);
      };
      $("lab-dform").onsubmit = function (e) {
        e.preventDefault();
        var som = $("lab-dsom").value.trim();
        if (!som) return;
        var lista = ler();
        lista.push({
          id: "r" + Date.now().toString(36),
          quando: new Date().toISOString(),
          som: som,
          local: $("lab-dlocal").value.trim(),
          altura: $("lab-dalt").value,
          intensidade: $("lab-dint").value,
          timbre: $("lab-dtim").value.trim(),
        });
        var ok = gravar(lista);
        tela();
        $("lab-dmsg").textContent = ok ? "Registro salvo." : "Não deu para salvar neste aparelho (modo anônimo?).";
      };
      area.querySelectorAll("[data-del]").forEach(function (b) {
        b.onclick = function () {
          if (!window.confirm("Apagar este registro?")) return;
          var id = b.getAttribute("data-del");
          gravar(ler().filter(function (r) {
            return r.id !== id;
          }));
          tela();
        };
      });
    }
    tela();
    return function () {};
};
