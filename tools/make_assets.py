#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif (820x460) do ARA 929 com PIL.

Cena: sala de controle de observatório — cúpula estrelada no topo e o
painel sinóptico com as 29 placas 900–928 (lâmpadas acendendo em
sequência no GIF), coloridas por linguagem como no gráfico real.
"""
import math
import os
import random

from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(__file__), "..")
FONTE = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
FONTE_R = "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"
MONO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"
CORES = [(92, 200, 215), (122, 162, 247), (242, 201, 76), (224, 122, 79)]  # Go TS Py Rust
NOMES = ["Go", "TypeScript", "Python", "Rust"]


def fonte(caminho, tamanho):
    return ImageFont.truetype(caminho, tamanho)


def cena(quadro=0, total=12):
    img = Image.new("RGB", (820, 460), (10, 15, 30))
    d = ImageDraw.Draw(img, "RGBA")
    # cúpula
    d.rectangle([0, 0, 820, 158], fill=(20, 34, 66))
    d.arc([-160, -260, 980, 300], 0, 180, fill=(61, 90, 150), width=3)
    rng = random.Random(929)
    for _ in range(110):
        x, y = rng.random() * 820, rng.random() * 128
        brilho = 140 + int(115 * abs(math.sin(quadro / total * math.pi + x)))
        r = rng.choice([1, 1, 2])
        d.ellipse([x, y, x + r, y + r], fill=(brilho, brilho, 255))
    # fenda e telescópio
    d.polygon([(398, 0), (446, 0), (470, 132), (420, 132)], fill=(6, 10, 24),
              outline=(61, 90, 150))
    d.line([372, 138, 452, 74], fill=(201, 214, 242), width=13)
    d.line([372, 138, 452, 74], fill=(61, 90, 150), width=5)
    d.line([386, 128, 368, 156], fill=(147, 165, 201), width=5)
    d.line([386, 128, 404, 156], fill=(147, 165, 201), width=5)
    d.line([0, 158, 820, 158], fill=(61, 90, 150), width=3)

    d.text((36, 172), "ARA 929 — Central de Inteligência", font=fonte(FONTE, 25),
           fill=(201, 214, 242))
    d.text((36, 204), "painel sinóptico da família 9xx · 29 agentes (900–928)",
           font=fonte(FONTE_R, 15), fill=(147, 165, 201))

    # placas 900–928: 10 colunas, lâmpada acende em sequência
    acesas = int((quadro + 1) / total * 29)
    for i in range(29):
        numero = 900 + i
        col, lin = i % 10, i // 10
        x, y = 42 + col * 74, 238 + lin * 58
        cor = CORES[i % 4]
        d.rounded_rectangle([x, y, x + 64, y + 50], 8, fill=(22, 32, 58),
                            outline=cor, width=2)
        lampada = (143, 209, 79) if i < acesas else (58, 74, 110)
        if i < acesas:
            d.ellipse([x + 24, y + 4, x + 40, y + 20], fill=(143, 209, 79, 70))
        d.ellipse([x + 27, y + 7, x + 37, y + 17], fill=lampada)
        d.text((x + 32, y + 38), str(numero), font=fonte(MONO, 15),
               fill=(230, 237, 251), anchor="ma")

    x = 42
    for cor, nome, n in zip(CORES, NOMES, [8, 7, 7, 7]):
        d.rectangle([x, 420, x + 14, 434], fill=cor)
        rotulo = f"{nome} · {n}"
        d.text((x + 20, 418), rotulo, font=fonte(MONO, 14), fill=cor)
        x += 30 + len(rotulo) * 9
    d.text((778, 418), "hub :9290", font=fonte(MONO, 14), fill=(147, 165, 201), anchor="ra")
    return img


def main():
    destino = os.path.join(RAIZ, "assets")
    os.makedirs(destino, exist_ok=True)
    cena(quadro=8).save(os.path.join(destino, "print.png"))
    quadros = [cena(quadro=i) for i in range(12)]
    quadros[0].save(os.path.join(destino, "demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=140, loop=0)
    print("assets gerados: print.png, demo.gif (12 quadros)")


if __name__ == "__main__":
    main()
