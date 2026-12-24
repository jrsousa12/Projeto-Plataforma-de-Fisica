#!/usr/bin/env python3
"""Cria a peça de gráfico com eixos (gx/gy/path) no kit de animação.
Esta peça é copiada 5× em figuras-fenomeno-*.js; centraliza no kit.
Gera o código para adicionar em figuras-anim-kit.js.
"""
import sys, os, re
from pathlib import Path

AQUI = Path(__file__).parent
APP = AQUI.parent

KIT = APP / "figuras-anim-kit.js"

# Código da peça de gráfico com eixos
CODIGO_GRAFICO = '''
  /* Gráfico com eixos (x, y) e curva; retorna SVG do gráfico completo.
     Uso: N.grafico({x0, y0, w, h, xMin, xMax, yMin, yMax, curva, titulo, legX, legY, grade})
     curva: função fn(u) com u de 0 a 1, retorna valor y normalizado (0 a 1).
     Ex.: N.grafico({x0:50, y0:200, w:300, h:150, xMin:0, xMax:10, yMin:0, yMax:20,
       curva: u => u*u, titulo:"y = x²", legX:"t (s)", legY:"v (m/s)"})
  '''
N.grafico = function(opts) {
  var o = Object.assign({
    x0: 50, y0: 200, w: 300, h: 150,
    xMin: 0, xMax: 10, yMin: 0, yMax: 20,
    curva: function(u){ return u; },
    titulo: "", legX: "", legY: "",
    grade: true, cor: "currentColor", corGrade: "currentColor"
  }, opts);
  
  // Funções de conversão
  var gx = function(q) { return o.x0 + o.w * q; };
  var gy = function(v) { return o.y0 - o.h * (v - o.yMin) / (o.yMax - o.yMin); };
  
  var svg = "";
  
  // Grade
  if (o.grade) {
    var nx = 10, ny = 10;
    for (var i = 1; i < nx; i++) {
      var x = gx(i / nx);
      svg += '<line x1="' + x + '" y1="' + o.y0 + '" x2="' + x + '" y2="' + (o.y0 - o.h) +
        '" stroke="' + o.corGrade + '" stroke-opacity="0.15" stroke-width="1" stroke-dasharray="4 4"/>';
    }
    for (var j = 1; j < ny; j++) {
      var y = gy(o.yMin + (o.yMax - o.yMin) * j / ny);
      svg += '<line x1="' + o.x0 + '" y1="' + y + '" x2="' + (o.x0 + o.w) + '" y2="' + y +
        '" stroke="' + o.corGrade + '" stroke-opacity="0.15" stroke-width="1" stroke-dasharray="4 4"/>';
    }
  }
  
  // Eixos
  svg += '<line x1="' + o.x0 + '" y1="' + o.y0 + '" x2="' + o.x0 + '" y2="' + (o.y0 - o.h) +
    '" stroke="' + o.cor + '" stroke-width="2"/>';
  svg += '<line x1="' + o.x0 + '" y1="' + o.y0 + '" x2="' + (o.x0 + o.w) + '" y2="' + o.y0 +
    '" stroke="' + o.cor + '" stroke-width="2"/>';
  
  // Setas nos eixos
  var h = 6;
  svg += '<path d="M' + o.x0 + ' ' + (o.y0 - o.h) + 'L' + (o.x0 - h) + ' ' + (o.y0 - o.h + h) +
    'L' + (o.x0 + h) + ' ' + (o.y0 - o.h + h) + 'Z" fill="' + o.cor + '"/>';
  svg += '<path d="M' + (o.x0 + o.w) + ' ' + o.y0 + 'L' + (o.x0 + o.w - h) + ' ' + (o.y0 - h) +
    'L' + (o.x0 + o.w - h) + ' ' + (o.y0 + h) + 'Z" fill="' + o.cor + '"/>';
  
  // Rótulos dos eixos
  if (o.legX) {
    svg += '<text x="' + (o.x0 + o.w / 2) + '" y="' + (o.y0 + 24) + '" text-anchor="middle" font-size="11" fill="' + o.cor + '">' + o.legX + '</text>';
  }
  if (o.legY) {
    svg += '<text x="' + (o.x0 - 16) + '" y="' + (o.y0 - o.h / 2) + '" text-anchor="middle" font-size="11" fill="' + o.cor + '" transform="rotate(-90 ' + (o.x0 - 16) + ' ' + (o.y0 - o.h / 2) + ')">' + o.legY + '</text>';
  }
  
  // Título
  if (o.titulo) {
    svg += '<text x="' + (o.x0 + o.w / 2) + '" y="' + (o.y0 - o.h - 12) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="' + o.cor + '">' + o.titulo + '</text>';
  }
  
  // Marcas e valores nos eixos (5 marcas cada)
  var nx = 5, ny = 5;
  for (var i = 0; i <= nx; i++) {
    var x = gx(i / nx);
    var val = o.xMin + (o.xMax - o.xMin) * i / nx;
    svg += '<line x1="' + x + '" y1="' + o.y0 + '" x2="' + x + '" y2="' + (o.y0 + 5) +
      '" stroke="' + o.cor + '" stroke-width="1.5"/>';
    svg += '<text x="' + x + '" y="' + (o.y0 + 18) + '" text-anchor="middle" font-size="9" fill="' + o.cor + '">' + val.toFixed(i === 0 || i === nx ? 0 : 1) + '</text>';
  }
  for (var j = 0; j <= ny; j++) {
    var y = gy(o.yMin + (o.yMax - o.yMin) * j / ny);
    var val = o.yMin + (o.yMax - o.yMin) * j / ny;
    svg += '<line x1="' + (o.x0 - 5) + '" y1="' + y + '" x2="' + o.x0 + '" y2="' + y +
      '" stroke="' + o.cor + '" stroke-width="1.5"/>';
    svg += '<text x="' + (o.x0 - 10) + '" y="' + (y + 3) + '" text-anchor="end" font-size="9" fill="' + o.cor + '">' + val.toFixed(j === 0 || j === ny ? 0 : 1) + '</text>';
  }
  
  // Curva
  var d = "", n = 60;
  for (var k = 0; k <= n; k++) {
    var u = k / n;
    var x = gx(u);
    var y = gy(o.yMin + (o.yMax - o.yMin) * o.curva(u));
    d += (k ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
  }
  svg += '<path d="' + d + '" fill="none" stroke="' + o.cor + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
  
  // Ponto final
  var xf = gx(1), yf = gy(o.yMin + (o.yMax - o.yMin) * o.curva(1));
  svg += '<circle cx="' + xf + '" cy="' + yf + '" r="4" fill="' + o.cor + '"/>';
  
  return '<g class="grafico-kit">' + svg + '</g>';
};

/* Versão simplificada: apenas eixos + path (para usar com N.curva ou N.onda)
   Uso: N.eixos({x0, y0, w, h, xMin, xMax, yMin, yMax, legX, legY, titulo})
   Retorna {svg: string, gx: function, gy: function} para desenhar a curva depois.
*/
N.eixos = function(opts) {
  var o = Object.assign({
    x0: 50, y0: 200, w: 300, h: 150,
    xMin: 0, xMax: 10, yMin: 0, yMax: 20,
    legX: "", legY: "", titulo: "",
    grade: true, cor: "currentColor", corGrade: "currentColor"
  }, opts);
  
  var gx = function(q) { return o.x0 + o.w * q; };
  var gy = function(v) { return o.y0 - o.h * (v - o.yMin) / (o.yMax - o.yMin); };
  
  var svg = "";
  
  if (o.grade) {
    for (var i = 1; i < 10; i++) {
      var x = gx(i / 10);
      svg += '<line x1="' + x + '" y1="' + o.y0 + '" x2="' + x + '" y2="' + (o.y0 - o.h) +
        '" stroke="' + o.corGrade + '" stroke-opacity="0.15" stroke-width="1" stroke-dasharray="4 4"/>';
    }
    for (var j = 1; j < 10; j++) {
      var y = gy(o.yMin + (o.yMax - o.yMin) * j / 10);
      svg += '<line x1="' + o.x0 + '" y1="' + y + '" x2="' + (o.x0 + o.w) + '" y2="' + y +
        '" stroke="' + o.corGrade + '" stroke-opacity="0.15" stroke-width="1" stroke-dasharray="4 4"/>';
    }
  }
  
  svg += '<line x1="' + o.x0 + '" y1="' + o.y0 + '" x2="' + o.x0 + '" y2="' + (o.y0 - o.h) +
    '" stroke="' + o.cor + '" stroke-width="2"/>';
  svg += '<line x1="' + o.x0 + '" y1="' + o.y0 + '" x2="' + (o.x0 + o.w) + '" y2="' + o.y0 +
    '" stroke="' + o.cor + '" stroke-width="2"/>';
  
  var h = 6;
  svg += '<path d="M' + o.x0 + ' ' + (o.y0 - o.h) + 'L' + (o.x0 - h) + ' ' + (o.y0 - o.h + h) +
    'L' + (o.x0 + h) + ' ' + (o.y0 - o.h + h) + 'Z" fill="' + o.cor + '"/>';
  svg += '<path d="M' + (o.x0 + o.w) + ' ' + o.y0 + 'L' + (o.x0 + o.w - h) + ' ' + (o.y0 - h) +
    'L' + (o.x0 + o.w - h) + ' ' + (o.y0 + h) + 'Z" fill="' + o.cor + '"/>';
  
  if (o.legX) svg += '<text x="' + (o.x0 + o.w / 2) + '" y="' + (o.y0 + 24) + '" text-anchor="middle" font-size="11" fill="' + o.cor + '">' + o.legX + '</text>';
  if (o.legY) svg += '<text x="' + (o.x0 - 16) + '" y="' + (o.y0 - o.h / 2) + '" text-anchor="middle" font-size="11" fill="' + o.cor + '" transform="rotate(-90 ' + (o.x0 - 16) + ' ' + (o.y0 - o.h / 2) + ')">' + o.legY + '</text>';
  if (o.titulo) svg += '<text x="' + (o.x0 + o.w / 2) + '" y="' + (o.y0 - o.h - 12) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="' + o.cor + '">' + o.titulo + '</text>';
  
  for (var i = 0; i <= 5; i++) {
    var x = gx(i / 5);
    var val = o.xMin + (o.xMax - o.xMin) * i / 5;
    svg += '<line x1="' + x + '" y1="' + o.y0 + '" x2="' + x + '" y2="' + (o.y0 + 5) + '" stroke="' + o.cor + '" stroke-width="1.5"/>';
    svg += '<text x="' + x + '" y="' + (o.y0 + 18) + '" text-anchor="middle" font-size="9" fill="' + o.cor + '">' + val.toFixed(i === 0 || i === 5 ? 0 : 1) + '</text>';
  }
  for (var j = 0; j <= 5; j++) {
    var y = gy(o.yMin + (o.yMax - o.yMin) * j / 5);
    var val = o.yMin + (o.yMax - o.yMin) * j / 5;
    svg += '<line x1="' + (o.x0 - 5) + '" y1="' + y + '" x2="' + o.x0 + '" y2="' + y + '" stroke="' + o.cor + '" stroke-width="1.5"/>';
    svg += '<text x="' + (o.x0 - 10) + '" y="' + (y + 3) + '" text-anchor="end" font-size="9" fill="' + o.cor + '">' + val.toFixed(j === 0 || j === 5 ? 0 : 1) + '</text>';
  }
  
  return {svg: '<g class="eixos-kit">' + svg + '</g>', gx: gx, gy: gy};
};
'''

def main():
    print("=== Criando peça de gráfico com eixos no kit ===\n")
    
    # Lê o kit atual
    if not KIT.exists():
        print(f"Erro: {KIT} não encontrado", file=sys.stderr)
        sys.exit(1)
    
    conteudo = KIT.read_text(encoding="utf-8")
    
    # Verifica se já existe
    if "N.grafico" in conteudo or "N.eixos" in conteudo:
        print("A peça de gráfico já existe no kit.")
        return
    
    # Encontra onde inserir (antes do fechamento do IIFE)
    # Procura por "})();" no final
    m = re.search(r'\)\s*;\s*$', conteudo, re.M)
    if not m:
        print("Não achou o final do arquivo para inserir", file=sys.stderr)
        sys.exit(1)
    
    pos = m.start()
    novo = conteudo[:pos] + "\n" + CODIGO_GRAFICO + "\n" + conteudo[pos:]
    
    # Backup
    backup = KIT.with_suffix(".js.bak")
    backup.write_text(conteudo, encoding="utf-8")
    print(f"Backup: {backup}")
    
    # Grava
    KIT.write_text(novo, encoding="utf-8")
    print(f"Adicionado em: {KIT}")
    
    # Mostra como usar
    print("\n=== Como usar nas figuras-fenomeno-*.js ===")
    print("""
// Opção 1: gráfico completo (eixos + grade + curva)
var g = N.grafico({
  x0: 50, y0: 200, w: 300, h: 150,
  xMin: 0, xMax: 10, yMin: 0, yMax: 20,
  curva: function(u){ return u*u; },  // y = x²
  titulo: "Movimento uniformemente variado",
  legX: "t (s)", legY: "s (m)"
});
svg += g;

// Opção 2: só eixos (para desenhar a curva com N.curva ou N.onda)
var ex = N.eixos({
  x0: 50, y0: 200, w: 300, h: 150,
  xMin: 0, xMax: 10, yMin: 0, yMax: 20,
  legX: "t (s)", legY: "v (m/s)", titulo: "v × t"
});
svg += ex.svg;
// depois usa ex.gx(u) e ex.gy(v) para a curva
var d = N.curva(ex.gx(0), 300, ex.gy(0), 100, function(u){ return u*u; });
svg += '<path d="' + d + '" fill="none" stroke="var(--acc)" stroke-width="2.5"/>';
""")
    
    print("\nPróximos passos:")
    print("1. Revise o código em figuras-anim-kit.js")
    print("2. Substitua as 5 cópias em figuras-fenomeno-*.js por chamadas a N.grafico ou N.eixos")
    print("3. Rode: node catalogo_cenas.js (para conferir que o visual não mudou)")
    print("4. Rode: node validar-banco.js && cd build && python3 testes.py --mudou")

if __name__ == "__main__":
    main()