"""Motor dos selos: gera os 7 centros (SVG 400x400, disco em 200,185 r94) no estilo da coleção. Saída definitiva em build/selos/centro-*.svg; molduras em build/selos/moldura-*.svg.
e monta index.html reaproveitando molduras, CSS e script de ref.html."""
import base64, math, re

OUT = '#2a1206'  # contorno escuro

def base(p, c1, c2, c3):
    """Disco de fundo com degradê da cor do assunto, raios suaves e anel claro."""
    raios = ''.join(
        f'<path d="M200 185l{89.8*math.cos(a-0.07):.1f} {89.8*math.sin(a-0.07):.1f} {89.8*(math.cos(a+0.07)-math.cos(a-0.07)):.1f} {89.8*(math.sin(a+0.07)-math.sin(a-0.07)):.1f}z" fill="#fff" opacity=".055"/>'
        for a in [i*math.pi/8 for i in range(16)])
    return (f'<radialGradient id="{p}f" cx="0.42" cy="0.36" r="0.72"><stop offset="0" stop-color="{c1}"/>'
            f'<stop offset="0.55" stop-color="{c2}"/><stop offset="1" stop-color="{c3}"/></radialGradient>'
            f'<linearGradient id="{p}o" x1="0.15" y1="0.08" x2="0.85" y2="0.92"><stop offset="0" stop-color="#fffbd0"/>'
            f'<stop offset="0.35" stop-color="#ffd23f"/><stop offset="0.7" stop-color="#e08f0c"/><stop offset="1" stop-color="#9a4b00"/></linearGradient>'
            f'<linearGradient id="{p}s" x1="0.15" y1="0.08" x2="0.85" y2="0.92"><stop offset="0" stop-color="#000" stop-opacity="0.6"/>'
            f'<stop offset="0.45" stop-color="#000" stop-opacity="0.2"/><stop offset="0.7" stop-color="#000" stop-opacity="0"/></linearGradient>'
            f'<radialGradient id="{p}b" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff" stop-opacity="0.85"/>'
            f'<stop offset="0.35" stop-color="#fff6c0" stop-opacity="0.35"/><stop offset="1" stop-color="#fff6c0" stop-opacity="0"/></radialGradient>',
            f'<circle cx="200" cy="185" r="94" fill="url(#{p}f)"/>{raios}'
            f'<circle cx="200" cy="185" r="83" fill="none" stroke="#fff" stroke-width="1.6" opacity=".28"/>')

def fim(p, bx, by):
    return (f'<circle cx="200" cy="185" r="89" fill="none" stroke="url(#{p}s)" stroke-width="10"/>'
            f'<circle cx="{bx}" cy="{by}" r="9.9" fill="url(#{p}b)"/>'
            f'<path d="M{bx} {by-11}Q{bx+1.1} {by-1.1} {bx+11} {by}Q{bx+1.1} {by+1.1} {bx} {by+11}Q{bx-1.1} {by+1.1} {bx-11} {by}Q{bx-1.1} {by-1.1} {bx} {by-11}z" fill="#fff"/>')

def lin(p, nome, cores):
    st = ''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in cores)
    return f'<linearGradient id="{p}{nome}" x1="0.15" y1="0.08" x2="0.85" y2="0.92">{st}</linearGradient>'

def rad(p, nome, cores):
    st = ''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in cores)
    return f'<radialGradient id="{p}{nome}" cx="0.35" cy="0.3" r="0.8">{st}</radialGradient>'

def svg(defs, corpo):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" stroke-linejoin="round" stroke-linecap="round">'
            f'<defs>{defs}</defs>{corpo}</svg>')

def eletrostatica():
    p = 'q'; d, b = base(p, '#ffd84a', '#c98a00', '#4a2c00')
    d += rad(p, 'm', [(0, '#ffffff'), (0.3, '#e8eefa'), (0.7, '#8fa3c8'), (1, '#3d4c74')])
    d += lin(p, 'r', [(0, '#ffffff'), (0.4, '#e8f8ff'), (1, '#8fe3ff')])
    raio = 'M178 150L206 176L194 182L224 214L188 194L200 188z'
    c = (b + '<ellipse cx="200" cy="250" rx="70" ry="8" fill="#2a1500" opacity=".45"/>'
         # hastes e bases
         + ''.join(f'<path d="M{x-4} 196h8v46h-8z" fill="url(#{p}o)" stroke="{OUT}" stroke-width="3"/>'
                   f'<path d="M{x-20} 242h40q6 0 6 6v4h-52v-4q0-6 6-6z" fill="url(#{p}o)" stroke="{OUT}" stroke-width="3"/>' for x in (156, 244))
         # esferas metálicas
         + ''.join(f'<circle cx="{x}" cy="170" r="25" fill="url(#{p}m)" stroke="#1d2748" stroke-width="3.5"/>'
                   f'<ellipse cx="{x-10}" cy="158" rx="10" ry="6" fill="#fff" opacity=".9" transform="rotate(-30 {x-10} 158)"/>' for x in (156, 244))
         # faísca entre as esferas
         + f'<path d="M182 168L196 156L193 170L208 160L205 175L218 168" fill="none" stroke="#fff6a0" stroke-width="11" opacity=".45"/>'
         + f'<path d="M182 168L196 156L193 170L208 160L205 175L218 168" fill="none" stroke="#3a2200" stroke-width="7"/>'
         + f'<path d="M182 168L196 156L193 170L208 160L205 175L218 168" fill="none" stroke="url(#{p}r)" stroke-width="3.6"/>'
         # faisquinhas
         + ''.join(f'<path d="M{x} {y}l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fffbe0" stroke="{OUT}" stroke-width="1.6"/>'
                   for x, y in ((200, 122), (128, 128), (272, 126), (200, 208)))
         + fim(p, 150, 112))
    return svg(d, c)

def fluidos():
    p = 'f'; d, b = base(p, '#5fd0ff', '#0a78c2', '#03284f')
    d += lin(p, 'v', [(0, '#ffffff'), (1, '#cfeeff')])
    d += lin(p, 'a', [(0, '#7fe0ff'), (0.5, '#1ba9ef'), (1, '#0563a8')])
    d += lin(p, 'w', [(0, '#ffd59a'), (0.45, '#d8893f'), (1, '#7a3d12')])
    c = (b + '<ellipse cx="200" cy="258" rx="60" ry="8" fill="#021a33" opacity=".5"/>'
         # água dentro do copo
         + f'<path d="M148 186Q174 180 200 186T252 186V244q0 10-10 10h-84q-10 0-10-10z" fill="url(#{p}a)"/>'
         # cubo de madeira: parte acima e parte abaixo da superfície
         + f'<path d="M176 162h40v42h-40z" fill="url(#{p}w)" stroke="{OUT}" stroke-width="3"/>'
         + f'<path d="M176 162l10-9h40l-10 9z" fill="#ffe2b5" stroke="{OUT}" stroke-width="3"/>'
         + f'<path d="M216 162l10-9v42l-10 9z" fill="#8a4a1a" stroke="{OUT}" stroke-width="3"/>'
         + f'<path d="M182 172h28M182 182h20M184 194h24" stroke="#6b3410" stroke-width="2" opacity=".6"/>'
         # superfície translúcida por cima da parte submersa
         + f'<path d="M150 188Q174 182 200 188T250 188V244q0 8-8 8h-84q-8 0-8-8z" fill="#2fb8f5" opacity=".38"/>'
         + f'<path d="M150 188Q174 182 200 188T250 188" fill="none" stroke="#e8fbff" stroke-width="3"/>'
         # copo de vidro
         + f'<path d="M144 132V246q0 12 12 12h88q12 0 12-12V132" fill="none" stroke="#123a66" stroke-width="7"/>'
         + f'<path d="M144 132V246q0 12 12 12h88q12 0 12-12V132" fill="none" stroke="url(#{p}v)" stroke-width="3.5"/>'
         + f'<path d="M152 142V238" stroke="#fff" stroke-width="4" opacity=".75"/>'
         # bolhas e gota
         + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#dff6ff" stroke="#0b4a80" stroke-width="1.6" opacity=".9"/>' for x, y, r in ((236, 236, 5), (230, 218, 3.5), (166, 230, 4), (240, 204, 2.6)))
         + f'<path d="M200 102q12 16 12 24a12 12 0 0 1-24 0q0-8 12-24z" fill="url(#{p}a)" stroke="#06305a" stroke-width="3"/>'
         + f'<ellipse cx="195" cy="124" rx="3" ry="5" fill="#fff" opacity=".9"/>'
         + fim(p, 152, 116))
    return svg(d, c)

def termologia():
    p = 't'; d, b = base(p, '#ffa659', '#d9540c', '#5a1a03')
    d += lin(p, 'v', [(0, '#ffffff'), (0.5, '#eaf6ff'), (1, '#a9c6e0')])
    d += lin(p, 'l', [(0, '#ff8a8a'), (0.5, '#ef2a2a'), (1, '#9c0b0b')])
    d += '<linearGradient id="tc" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff3d00"/><stop offset="0.5" stop-color="#ff9a00"/><stop offset="1" stop-color="#ffe45a"/></linearGradient>'
    chama = lambda x, s: (f'<path d="M{x} {262-44*s}C{x+18*s} {262-24*s} {x+22*s} {262-8*s} {x} 262C{x-22*s} {262-8*s} {x-18*s} {262-24*s} {x} {262-44*s}z" '
                          f'fill="url(#tc)" stroke="#6a1200" stroke-width="2.6"/>')
    c = (b + chama(170, .8) + chama(230, .8) + chama(200, 1.15)
         # tubo do termômetro
         + f'<rect x="188" y="100" width="24" height="124" rx="12" fill="url(#{p}v)" stroke="#1d2748" stroke-width="3.5"/>'
         + f'<rect x="195" y="134" width="10" height="96" rx="5" fill="url(#{p}l)"/>'
         + f'<circle cx="200" cy="230" r="20" fill="url(#{p}l)" stroke="#1d2748" stroke-width="3.5"/>'
         + f'<ellipse cx="193" cy="223" rx="5" ry="7" fill="#fff" opacity=".8"/>'
         + f'<path d="M193 110v100" stroke="#fff" stroke-width="3" opacity=".85"/>'
         + ''.join(f'<path d="M212 {y}h7" stroke="#1d2748" stroke-width="2.4"/>' for y in (118, 134, 150, 166, 182, 198))
         # vapor
         + ''.join(f'<path d="M{x} 132q-8-10 0-20t0-20" fill="none" stroke="#fff3e6" stroke-width="4" opacity=".7"/>' for x in (158, 244))
         + fim(p, 150, 120))
    return svg(d, c)

def som():
    p = 's'; d, b = base(p, '#b48cff', '#6a2fd6', '#25075c')
    d += lin(p, 'm', [(0, '#ffffff'), (0.4, '#e3e9f6'), (0.75, '#8fa1c4'), (1, '#45557c')])
    arcos = ''.join(
        f'<path d="M{200+s*r*math.cos(math.radians(40))} {150-r*math.sin(math.radians(40))}A{r} {r} 0 0 {1 if s>0 else 0} {200+s*r*math.cos(math.radians(40))} {150+r*math.sin(math.radians(40))}" '
        f'fill="none" stroke="#f3e9ff" stroke-width="{5-i}" opacity="{.95-i*.22}"/>'
        for s in (1, -1) for i, r in enumerate((40, 56, 72)))
    c = (b + arcos
         + '<ellipse cx="200" cy="258" rx="30" ry="6" fill="#14033a" opacity=".5"/>'
         # diapasão: duas hastes em U, cabo e base
         + f'<path d="M184 104V160q0 16 16 16t16-16V104" fill="none" stroke="#1d2748" stroke-width="15"/>'
         + f'<path d="M184 104V160q0 16 16 16t16-16V104" fill="none" stroke="url(#{p}m)" stroke-width="9"/>'
         + f'<path d="M181 108V158" stroke="#fff" stroke-width="2.6" opacity=".9"/>'
         + f'<path d="M195 176h10v60h-10z" fill="url(#{p}m)" stroke="#1d2748" stroke-width="3"/>'
         + f'<path d="M184 236h32q6 0 6 6v10h-44v-10q0-6 6-6z" fill="url(#{p}o)" stroke="{OUT}" stroke-width="3"/>'
         # linhas de vibração nas pontas
         + ''.join(f'<path d="M{x} 100l{dx} -6M{x} 112l{dx} 0" stroke="#fff" stroke-width="2.4" opacity=".9"/>' for x, dx in ((172, -8), (228, 8)))
         + fim(p, 152, 128))
    return svg(d, c)

def optica():
    p = 'o'; d, b = base(p, '#4fe0cc', '#0d8f80', '#02332e')
    d += lin(p, 'v', [(0, '#ffffff'), (0.5, '#d8fff8'), (1, '#7fd9cc')])
    fx = 262  # foco
    raios = ''
    for y in (155, 185, 215):
        raios += (f'<path d="M118 {y}H200L{fx} 185" fill="none" stroke="#fff7b0" stroke-width="7" opacity=".35"/>'
                  f'<path d="M118 {y}H200L{fx} 185" fill="none" stroke="#fffbe6" stroke-width="3"/>'
                  f'<path d="M150 {y}l-7-4v8z" fill="#fffbe6"/>')
    c = (b + raios
         # lente convergente (biconvexa), vista de lado
         + f'<path d="M200 128Q240 185 200 242Q160 185 200 128z" fill="url(#{p}v)" fill-opacity=".85" stroke="#06403a" stroke-width="3.5"/>'
         + f'<path d="M190 146Q176 185 190 224" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/>'
         # eixo e foco
         + f'<path d="M116 185H284" stroke="#bff5ec" stroke-width="1.6" stroke-dasharray="4 5" opacity=".7"/>'
         + f'<circle cx="{fx}" cy="185" r="14" fill="#fff6a0" opacity=".45"/>'
         + f'<circle cx="{fx}" cy="185" r="6.5" fill="#fff" stroke="#8a5a00" stroke-width="2"/>'
         + fim(p, 150, 120))
    return svg(d, c)

def mecanica():
    p = 'm'; d, b = base(p, '#ff7a7a', '#c81e1e', '#4f0606')
    d += lin(p, 'c', [(0, '#ffffff'), (0.5, '#eef1f8'), (1, '#9aa6c0')])
    d += lin(p, 'r', [(0, '#ff9b9b'), (0.5, '#ef4444'), (1, '#a51010')])
    d += '<linearGradient id="mf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe45a"/><stop offset="0.5" stop-color="#ff9a00"/><stop offset="1" stop-color="#ff3d00" stop-opacity="0"/></linearGradient>'
    # foguete desenhado apontando para a direita e girado; chama sai da traseira (lado oposto ao movimento)
    fog = (f'<path d="M148 185q-34-12-54 0q20 12 54 0z" fill="url(#mf)"/>'
           f'<path d="M150 185q-20-7-32 0q12 7 32 0z" fill="#fffbe0"/>'
           f'<path d="M160 168l-18-14 6 22zM160 202l-18 14 6-22z" fill="url(#{p}r)" stroke="{OUT}" stroke-width="3"/>'
           f'<path d="M150 172h70q30 0 46 13q-16 13-46 13h-70z" fill="url(#{p}c)" stroke="#1d2748" stroke-width="3.5"/>'
           f'<path d="M248 174q14 3 18 11q-4 8-18 11z" fill="url(#{p}r)" stroke="#1d2748" stroke-width="3"/>'
           f'<circle cx="214" cy="185" r="8" fill="#5fd0ff" stroke="#1d2748" stroke-width="3"/>'
           f'<circle cx="211.5" cy="182.5" r="2.6" fill="#fff"/>'
           f'<path d="M150 172v26" stroke="#1d2748" stroke-width="3"/>'
           f'<path d="M160 177h52" stroke="#fff" stroke-width="2.6" opacity=".9"/>')
    c = (b + '<path d="M112 250Q140 200 190 182" fill="none" stroke="#ffe0e0" stroke-width="3" stroke-dasharray="6 7" opacity=".85"/>'
         + f'<g transform="rotate(-35 205 185) translate(5 0)">{fog}</g>'
         + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#f4e6e6" opacity=".55"/>' for x, y, r in ((128, 236, 8), (116, 250, 6), (140, 226, 5)))
         + fim(p, 152, 122))
    return svg(d, c)

def eletrodinamica():
    p = 'e'; d, b = base(p, '#6aa0ff', '#1d4fd0', '#06164f')
    d += rad(p, 'g', [(0, '#ffffff'), (0.35, '#fff7b0'), (0.75, '#ffd23f'), (1, '#e08f0c')])
    d += lin(p, 'p', [(0, '#5a5f6e'), (1, '#1f2230')])
    d += lin(p, 'k', [(0, '#ffd08a'), (0.5, '#e07a2a'), (1, '#8a3a0a')])
    d += '<radialGradient id="eh" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff6a0" stop-opacity=".9"/><stop offset="1" stop-color="#fff6a0" stop-opacity="0"/></radialGradient>'
    # circuito fechado: lâmpada em cima, pilha embaixo, fios dos dois lados
    fio = 'M186 182V196H134V240H176M224 240H266V196H214V182'
    c = (b + f'<path d="{fio}" fill="none" stroke="#3a1400" stroke-width="8"/>'
         + f'<path d="{fio}" fill="none" stroke="url(#{p}k)" stroke-width="4"/>'
         # pilha (sem sinais)
         + f'<rect x="174" y="228" width="52" height="24" rx="5" fill="url(#{p}p)" stroke="#0b0d18" stroke-width="3"/>'
         + f'<rect x="174" y="228" width="16" height="24" rx="4" fill="url(#{p}o)" stroke="#0b0d18" stroke-width="3"/>'
         + f'<rect x="226" y="235" width="6" height="10" rx="2" fill="#c9ced9" stroke="#0b0d18" stroke-width="2.4"/>'
         + f'<path d="M180 233h40" stroke="#fff" stroke-width="2" opacity=".5"/>'
         # brilho e lâmpada acesa
         + f'<circle cx="200" cy="140" r="62" fill="url(#eh)"/>'
         + ''.join(f'<path d="M{200+46*math.cos(a):.1f} {140+46*math.sin(a):.1f}L{200+58*math.cos(a):.1f} {140+58*math.sin(a):.1f}" stroke="#fff6a0" stroke-width="4"/>'
                   for a in [math.radians(t) for t in (-160, -125, -90, -55, -20)])
         + f'<path d="M186 162q-20-10-20-30a34 34 0 0 1 68 0q0 20-20 30z" fill="url(#{p}g)" stroke="#6a4200" stroke-width="3.5"/>'
         + f'<path d="M190 160q-4-22 4-30l6 12 6-12q8 8 4 30" fill="none" stroke="#c15a00" stroke-width="2.6"/>'
         + f'<ellipse cx="184" cy="122" rx="7" ry="11" fill="#fff" opacity=".85" transform="rotate(25 184 122)"/>'
         + f'<path d="M186 162h28v8h-28zM188 170h24v8h-24zM191 178h18v6h-18z" fill="#c9ced9" stroke="#1d2748" stroke-width="2.6"/>'
         + fim(p, 152, 104))
    return svg(d, c)

AREAS = [
    ('Eletrostática', 'Duas esferas metálicas com uma faísca saltando entre elas.', eletrostatica),
    ('Mecânica dos Fluidos', 'Cubo de madeira flutuando na água: parte acima, parte abaixo da superfície.', fluidos),
    ('Termologia', 'Termômetro com o líquido subindo, chamas na base e vapor.', termologia),
    ('Ondulatória: Som', 'Diapasão vibrando e ondas sonoras se espalhando.', som),
    ('Óptica Geométrica', 'Lente convergente: os raios paralelos se encontram no foco.', optica),
    ('Mecânica', 'Foguete subindo na trajetória; a chama sai da traseira.', mecanica),
    ('Eletrodinâmica', 'Lâmpada acesa num circuito fechado com uma pilha.', eletrodinamica),
]

if __name__ == '__main__':
    h = open('ref.html', encoding='utf-8').read()
    for i, (_, _, f) in enumerate(AREAS):
        open(f'c{i}.svg', 'w').write(f())
    # tira os centros antigos (c0..c4) e põe os 7 novos
    h = re.sub(r'--c\d:url\("data:image/svg\+xml;base64,[^"]+"\);?', '', h)
    novos = ''.join(f'--c{i}:url("data:image/svg+xml;base64,{base64.b64encode(f().encode()).decode()}");' for i, (_, _, f) in enumerate(AREAS))
    h = h.replace(':root{', ':root{' + novos, 1)
    h = h.replace('Coleção dos 25 selos', 'Coleção dos 35 selos de física').replace('A coleção dos 25 selos', 'A coleção dos 35 selos')
    h = re.sub(r'<meta name="claude:search" content="[^"]*">', '<meta name="claude:search" content="Prévia animada dos 35 selos de conquista do Quiz de Física: sete assuntos, cinco níveis, de bronze a lendário. Toca-se num selo para vê-lo grande com o movimento.">', h)
    h = re.sub(r'<section><h2>O que mudou.*?</section>', '<section><h2>Sobre esta prévia</h2><p class="s">As molduras são as mesmas da coleção de Matemática. Os centros são desenhos provisórios de cada assunto de física; os definitivos virão do Gemini.</p></section>', h, flags=re.S)
    h = re.sub(r"const N=\[.*?\]\],A=\[.*?\]\];", "const N=[['Bronze',1],['Prata',10],['Ouro',25],['Cristal',50],['Lendário',100]],A="
               + str([[a, b] for a, b, _ in AREAS]).replace("', '", "','") + ";", h, count=1, flags=re.S)
    h = h.replace('ver(2,5)', 'ver(4,5)')
    open('index.html', 'w', encoding='utf-8').write(h)
    print('ok', len(h))
