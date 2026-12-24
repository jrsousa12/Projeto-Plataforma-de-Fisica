"""Motor: junta as 12 peças de build/selos/ (5 molduras + 7 centros, SVG 400x400) em selos.js (window.SELOS).
Cada peça ganha prefixo nos ids (m1-, c-termo-...) para várias peças conviverem na mesma página sem trocar gradientes.
Rodar depois de mudar qualquer SVG de build/selos/: python3 build/gerar_selos.py"""
import json, os, re

AQUI = os.path.dirname(os.path.abspath(__file__))
PASTA, SAIDA = os.path.join(AQUI, 'selos'), os.path.join(AQUI, '..', 'selos.js')
CENTROS = {'eletro': 'eletrostatica', 'fluidos': 'fluidos', 'termo': 'termologia', 'onda': 'som',
           'optica': 'optica', 'mec': 'mecanica', 'edin': 'eletrodinamica'}
MOLDURAS = ['1-bronze', '2-prata', '3-ouro', '4-cristal', '5-lendario']


def peca(nome, pre):
    s = open(os.path.join(PASTA, nome + '.svg'), encoding='utf-8').read()
    ids = set(re.findall(r'\bid="([^"]+)"', s))
    for i in sorted(ids, key=len, reverse=True):
        s = re.sub(r'\bid="%s"' % re.escape(i), 'id="%s%s"' % (pre, i), s)
        s = re.sub(r'(url\(#|href="#)%s([)"])' % re.escape(i), r'\g<1>%s%s\2' % (pre, i), s)
    attrs = re.match(r'<svg([^>]*)>', s).group(1)
    corpo = s[s.index('>') + 1:s.rindex('</svg>')]
    extra = ' '.join(a for a in re.findall(r'(stroke-\w+="[^"]*")', attrs))
    return ('<g %s>' % extra if extra else '<g>') + re.sub(r'>\s+<', '><', corpo.strip()) + '</g>'


def main():
    d = {'moldura': [peca('moldura-' + m, 'm%s-' % m[0]) for m in MOLDURAS],
         'centro': {q: peca('centro-' + f, 'c%s-' % q) for q, f in CENTROS.items()}}
    js = ('/* Gerado por build/gerar_selos.py a partir de build/selos/*.svg: não editar à mão. */\n'
          'window.SELOS=' + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';\n')
    open(SAIDA, 'w', encoding='utf-8').write(js)
    print('selos.js: %d molduras, %d centros, %d KB' % (len(d['moldura']), len(d['centro']), len(js) // 1024))


if __name__ == '__main__':
    main()
