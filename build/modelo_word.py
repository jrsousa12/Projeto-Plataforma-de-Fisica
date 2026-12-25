"""Gera build/exemplos/modelo-word.docx: o modelo do Word para o professor copiar e preencher.

Uso: python3 build/modelo_word.py [saida.docx]
Também usado por t_converter.py (as 3 questões precisam passar no conversor).
"""
import io, os, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
FONTE = "Fonte: https://www.todamateria.com.br/movimento-uniforme/"
PALAVRAS = "Palavras: movimento uniforme, velocidade constante"

LINHAS = [
    "Modelo de questões para o conversor (apague estas instruções e escreva as suas).",
    "Regras: título ## com a área e o nível; questão numerada; a) a d); Gabarito; Explicação.",
    "Opcionais: Dica, Erro a (por que a alternativa a está errada), Fonte, Palavras, figura.",
    "Cálculo: escreva Dados, Conta (e Conta 2, outro caminho) e Unidade para o app conferir a conta.",
    "Figura para virar desenho no estilo do app: escreva [redesenhar] no enunciado.",
    "## Movimento uniforme – nível 1",
    "1. Um ciclista pedala numa ciclovia reta e o velocímetro marca sempre o mesmo valor. Como se chama esse movimento?",
    "a) Movimento uniforme", "b) Movimento uniformemente variado", "c) Queda livre", "d) Movimento circular",
    "Gabarito: a",
    "Dica: Pense no que acontece com a velocidade ao longo do tempo.",
    "Explicação: No movimento uniforme a velocidade é constante: o móvel percorre distâncias iguais em tempos iguais.",
    "Erro b: No movimento uniformemente variado a velocidade muda; aqui ela não muda.",
    "Erro c: Na queda livre a velocidade aumenta a cada segundo.",
    "Erro d: A ciclovia é reta, então não há movimento circular.",
    FONTE, PALAVRAS,
    "2. Um ônibus percorre 120 km em 2 h numa estrada. Qual foi a velocidade média dele?",
    "a) 60 km/h", "b) 240 km/h", "c) 30 km/h", "d) 122 km/h",
    "Gabarito: a",
    "Explicação: vm = Δs / Δt = 120 / 2 = 60 km/h.",
    "Erro b: Multiplicou a distância pelo tempo.",
    "Erro c: Dividiu o resultado por 2 mais uma vez.",
    "Erro d: Somou a distância e o tempo.",
    "Dados: ds = 120 km; dt = 2 h", "Conta: ds/dt", "Conta 2: ds*(1/dt)", "Unidade: km/h",
    FONTE, PALAVRAS,
    "3. [redesenhar] No gráfico, a posição do carro cresce em linha reta com o tempo. Então a velocidade do carro é constante.",
    "FIGURA",
    "a) Verdadeiro", "b) Falso",
    "Gabarito: a",
    "Explicação: Reta no gráfico posição × tempo quer dizer que a posição muda igual a cada segundo: velocidade constante.",
    "Erro b: Se a posição sobe em linha reta, ela muda o mesmo tanto a cada segundo.",
    FONTE, PALAVRAS,
]


def figura_png():
    """Gráfico simples (reta subindo) para o exemplo da figura."""
    from PIL import Image, ImageDraw
    im = Image.new("RGB", (240, 140), "white"); g = ImageDraw.Draw(im)
    g.line((30, 120, 230, 120), fill="black", width=2); g.line((30, 120, 30, 10), fill="black", width=2)
    g.line((30, 115, 210, 25), fill="blue", width=3)
    b = io.BytesIO(); im.save(b, "PNG"); b.seek(0)
    return b


def gerar(saida):
    from docx import Document
    from docx.shared import Cm
    doc = Document()
    for l in LINHAS:
        if l == "FIGURA":
            doc.add_picture(figura_png(), width=Cm(6))
        else:
            doc.add_paragraph(l)
    doc.save(saida)
    return saida


if __name__ == "__main__":
    print(gerar(sys.argv[1] if len(sys.argv) > 1 else os.path.join(AQUI, "exemplos", "modelo-word.docx")))
