/* Efeitos: som opcional, vibração e confete. Tudo respeita "reduzir movimento". */
(function () {
  "use strict";
  var KEY = "eletriz:snd",
    on = true,
    vib = true,
    ctx = null;
  try {
    on = localStorage.getItem(KEY) !== "false"; /* som começa ligado; quem desligou continua sem som */
    vib = localStorage.getItem("eletriz:vib") !== "false";
  } catch (e) {}
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function audio() {
    if (!ctx) {
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {
        ctx = null;
      }
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function tone(f, d, type, at, vol) {
    var c = audio();
    if (!c) return;
    var t = c.currentTime + (at || 0),
      o = c.createOscillator(),
      g = c.createGain();
    o.type = type || "sine";
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.18, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + d + 0.02);
  }
  function buzz(ms) {
    try {
      if (navigator.vibrate) navigator.vibrate(ms);
    } catch (e) {}
  }
  function confetti(n, cores) {
    if (reduce) return;
    var cv = document.createElement("canvas");
    cv.setAttribute("aria-hidden", "true");
    cv.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:200";
    var w = (cv.width = window.innerWidth),
      h = (cv.height = window.innerHeight),
      x = cv.getContext("2d");
    if (!x) return;
    document.body.appendChild(cv);
    var cols = cores || ["#5b3df5", "#ffc233", "#16a34a", "#e11d48", "#3b82f6", "#f97316"],
      P = [];
    for (var i = 0; i < n; i++)
      P.push({
        x: w / 2 + (Math.random() - 0.5) * 80,
        y: h * 0.35,
        vx: (Math.random() - 0.5) * 11,
        vy: -Math.random() * 11 - 3,
        s: 5 + Math.random() * 6,
        c: cols[i % cols.length],
        r: Math.random() * 6,
        vr: (Math.random() - 0.5) * 0.4,
      });
    var t0 = Date.now();
    (function f() {
      var t = Date.now() - t0;
      x.clearRect(0, 0, w, h);
      P.forEach(function (p) {
        p.vy += 0.35;
        p.x += p.vx;
        p.y += p.vy;
        p.r += p.vr;
        x.save();
        x.translate(p.x, p.y);
        x.rotate(p.r);
        x.fillStyle = p.c;
        x.globalAlpha = Math.max(0, 1 - t / 2400);
        x.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * 0.6);
        x.restore();
      });
      if (t < 2400) requestAnimationFrame(f);
      else cv.remove();
    })();
  }
  window.FX = {
    hit: function (ok) {
      if (ok) {
        if (vib) buzz([40, 60, 40]);
        if (on) {
          tone(660, 0.14, "triangle", 0);
          tone(880, 0.2, "triangle", 0.1);
        }
      } else {
        if (vib) buzz(120);
        if (on) tone(180, 0.28, "sawtooth", 0, 0.12);
      }
    },
    end: function (p) {
      if (p === 1 && window.FX.perfeito) return window.FX.perfeito();
      if (p >= 0.8) {
        confetti(90);
        if (on) {
          [523, 659, 784, 1047].forEach(function (f, k) {
            tone(f, 0.22, "triangle", k * 0.12);
          });
        }
      } else if (on) {
        tone(392, 0.25, "sine", 0);
        tone(330, 0.35, "sine", 0.18);
      }
    },
    /* meta do dia fechada: três notas curtas subindo */
    meta: function () {
      if (on)
        [784, 988, 1319].forEach(function (f, k) {
          tone(f, 0.16, "triangle", 0.25 + k * 0.09, 0.14);
        });
    },
    /* 100%: confete dourado maior (~2 s) e fanfarra própria */
    perfeito: function () {
      confetti(200, ["#FBBF24", "#F59E0B", "#FDE68A", "#FFFFFF", "#D97706"]);
      if (on)
        [523, 659, 784, 1047, 784, 1047, 1319].forEach(function (f, k) {
          tone(f, k > 4 ? 0.4 : 0.16, "triangle", k * 0.11 + (k > 4 ? 0.12 : 0), 0.16);
        });
    },
    confetti: confetti,
  };
  function paint(b) {
    b.innerHTML = Icone(on ? "som" : "mudo") + " Som";
    b.setAttribute("aria-pressed", on ? "true" : "false");
  }
  function paintV(b) {
    b.innerHTML = Icone("vibrar") + " Vibração";
    b.setAttribute("aria-pressed", vib ? "true" : "false");
  }
  function guardar(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  }
  /* botões de Perfil > Preferências: Som (#snd) e Vibração (#vib) */
  function ligar() {
    var b = document.getElementById("snd"),
      v = document.getElementById("vib");
    if (b && !b.onclick) {
      paint(b);
      b.onclick = function () {
        on = !on;
        guardar(KEY, on);
        paint(b);
        if (on) tone(660, 0.12, "triangle", 0);
      };
    }
    if (v && !v.onclick) {
      paintV(v);
      v.onclick = function () {
        vib = !vib;
        guardar("eletriz:vib", vib);
        paintV(v);
        if (vib) buzz(40);
      };
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ligar);
  else ligar();
})();
