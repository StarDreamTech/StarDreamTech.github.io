from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
from math import sin, cos, pi
import sys

F = Path.home() / ".codex/skills/canvas-design/canvas-fonts"
S = 3
paper = "#FAF2DB"
ink = "#122338"
P = [
    (paper, ink, "#2256CB", "#F05832"),
    ("#153634", paper, "#55DCB6", "#FFC14D"),
    ("#F3BF4B", ink, "#DC3824", "#FFEFCE"),
    ("#2338A3", paper, "#FFB846", "#FF7252"),
    ("#F9E4D6", ink, "#DB4130", "#077676"),
    ("#111F34", paper, "#9C9BFF", "#52DDB6"),
    ("#9FD7CA", ink, "#005853", "#FB5435"),
    ("#502840", paper, "#FF8767", "#F7CC69"),
]
out = Path("blog/media/learnspider")


def pt(x, y):
    return (round(x * S), round(y * S))


def line(pts, c, w=1):
    d.line([pt(*p) for p in pts], fill=c, width=round(w * S), joint="curve")


def poly(pts, c):
    d.polygon([pt(*p) for p in pts], fill=c)


def dot(x, y, r, c):
    d.ellipse([pt(x - r, y - r), pt(x + r, y + r)], fill=c)


def arc(x, y, r, b, e, c, w=1):
    d.arc(
        [pt(x - r, y - r), pt(x + r, y + r)], start=b, end=e, fill=c, width=round(w * S)
    )


def ring(x, y, r, c, w=1):
    arc(x, y, r, 0, 360, c, w)


def text(x, y, t, col, font, size, anchor="lm"):
    f = ImageFont.truetype(
        str(F / font) if not font.startswith("/") else font, size * S
    )
    d.text(pt(x, y), t, font=f, fill=col, anchor=anchor)


def rot(x, y, an):
    return x * cos(an) - y * sin(an), x * sin(an) + y * cos(an)


def uv(x, y):
    return (cx + x, cy + y)


def curve(points, c, w):
    line([uv(x, y) for x, y in points], c, w)


def circ(x, y, r, c):
    dot(cx + x, cy + y, r, c)


def badge(x, y, r, c):
    circ(x, y, r, c)
    circ(x, y, r * 0.52, bg)


def arrow(x, y, t, r, c):
    poly(
        [
            uv(x + a, y + b)
            for a, b in [
                rot(i, j, t) for i, j in [(r, 0), (-r, -r), (-0.56 * r, 0), (-r, r)]
            ]
        ],
        c,
    )


def mark(n):
    if n == 1:
        for t in [1, -1]:
            for i in range(10):
                y = t * (31 + i * 11)
                curve(
                    [
                        (-180 * t, y),
                        ((87 - i * 7) * t, y),
                        ((132 - i * 7) * t, y - 45 * t),
                    ],
                    fg,
                    3,
                )
            arrow(162 * t, 84 * t, -0.65 + (pi if t < 0 else 0), 52, a if t > 0 else b)
        circ(-153, 76, 29, b)
        circ(153, -76, 29, a)
    elif n in [2, 12, 18, 27]:
        q = {2: 3, 12: 4, 18: 6, 27: 5}[n]
        for i in range(13):
            curve(
                [
                    rot(
                        (134 + i * 5) * cos(t * pi / 180),
                        (45 + i * 2) * sin(t * pi / 180),
                        pi * i / q + 0.27 * i / q,
                    )
                    for t in range(361)
                ],
                fg,
                1.7,
            )
        circ(0, 0, 39, a)
        circ(0, 0, 13, bg)
        circ(129, -133, 22, b)
        circ(-142, 124, 13, b)
    elif n in [3, 6, 8, 14, 26, 33]:
        p = [3, 6, 8, 14, 26, 33].index(n)
        cols, rows = [(2, 6), (7, 7), (4, 5), (5, 3), (8, 4), (3, 3)][p]
        u = min(370 / cols, 350 / rows)
        for i in range(cols):
            for j in range(rows):
                x = (i - (cols - 1) / 2) * (160 if p == 0 else u)
                y = (j - (rows - 1) / 2) * u
                if p == 1 and (i + j * 2) % 5 < 2:
                    continue
                c = a if (i + j * p + 1) % 3 == 0 else fg
                if (i, j) == (cols - 1, rows - 2):
                    c = b
                if p in (1, 4):
                    circ(x, y, u * 0.37, c)
                elif p == 5:
                    for k in range(6):
                        ring(cx + x, cy + y, 10 + 8 * k, c, 4)
                else:
                    h = u * 0.34
                    w = 70 if p == 0 else u * 0.43
                    poly(
                        [
                            uv(x - w, y - h),
                            uv(x + w, y - h),
                            uv(x + w, y + h),
                            uv(x - w, y + h),
                        ],
                        c,
                    )
                    if (i + j) % 2 == 0:
                        curve([(x - w * 0.65, y), (x + w * 0.4, y)], bg, 4)
        if p == 2:
            ring(cx + u * 0.5, cy + u, 50, b, 8)
    elif n in (4, 17, 21, 28):
        q = {4: 4, 17: 5, 21: 3, 28: 7}[n]
        for i in range(q):
            t = i * 2 * pi / q + 0.4
            x, y = rot(151, 0, t)
            for k in range(7):
                curve(
                    [
                        rot(51 + j, k * 7 - 21 + sin(j * pi / 88) * 32, t)
                        for j in range(90)
                    ],
                    fg,
                    2,
                )
            badge(x, y, 43, a if i else b)
        circ(0, 0, 59, fg)
        circ(0, 0, 38, bg)
        circ(0, 0, 19, a)
    elif n in (5, 7, 13, 24, 31):
        count = {5: 3, 7: 4, 13: 2, 24: 5, 31: 6}[n]
        for i in range(count):
            x = (i - (count - 1) / 2) * 290 / count
            y = -x * 0.66
            c = [fg, a, b][i % 3]
            corners = [
                uv(x + k, y + l)
                for k, l in [(-101, -78), (105, -78), (105, 92), (-101, 92)]
            ]
            poly(corners, bg)
            line(corners + [corners[0]], c, 6)
            for j in range(7):
                curve(
                    [
                        (x - 76, y - 45 + 17 * j),
                        (x + 70 - 25 * ((j + i) % 3), y - 45 + 17 * j),
                    ],
                    c,
                    5,
                )
        if n == 7:
            circ(70, 37, 61, a)
            ring(cx + 70, cy + 37, 44, bg, 6)
            curve([(101, 70), (165, 134)], a, 15)
        if n == 24:
            arrow(-122, -88, -0.43, 52, b)
    elif n in (9, 10, 16, 20, 25, 29):
        q = {9: 6, 10: 11, 16: 8, 20: 12, 25: 5, 29: 15}[n]
        if n == 25:
            for j in range(q):
                y = 128 - 64 * j
                x = -99 if j < 4 else -13
                poly(
                    [
                        uv(x, y - 23),
                        uv(x + 201, y - 23),
                        uv(x + 201, y + 23),
                        uv(x, y + 23),
                    ],
                    fg if j < 4 else a,
                )
                circ(x + 23, y, 10, bg)
            arrow(-82, -125, 0, 22, b)
        elif n == 9:
            for i in range(q):
                x = (i - (q - 1) / 2) * 24 * (1 if n == 9 else -1)
                y = (i - (q - 1) / 2) * (42 if n == 9 else 52)
                corners = [
                    uv(x + k, y + l)
                    for k, l in [(0, -75), (142, 0), (0, 75), (-142, 0)]
                ]
                poly(corners, bg if i < q - 1 else a)
                line(corners + [corners[0]], fg, 4)
            circ(x, y, 23, b)
        else:
            for i in range(q):
                arc(
                    cx,
                    cy,
                    51 + i * 143 / q,
                    -80 + i * (5 + n % 7),
                    140 + i * (4 + n % 9),
                    fg,
                    4 if q > 11 else 7,
                )
            arrow(151, 70, 1.9, 41, b)
            circ(0, 0, 36, a)
            if n % 2:
                circ(-128, -119, 26, a)
    elif n in (11, 15, 23, 30):
        q = {11: 12, 15: 24, 23: 16, 30: 9}[n]
        ring(cx, cy, 169, fg, 3)
        for i in range(q):
            t = i * pi * 2 / q
            curve([rot(108 if i % 2 else 133, 0, t), rot(185, 0, t)], fg, 4)
        dot(cx, cy, 87, a)
        t = n * 0.37
        curve([rot(95, 0, t), (0, 0), rot(152, 0, t + 2)], b, 13)
        circ(0, 0, 15, fg)
    elif n in (22, 32):
        for i in range(12):
            y = cy - 117 + i * 22
            c = fg if i != 6 else b
            d.ellipse(
                [pt(cx - 149, y - 53), pt(cx + 149, y + 53)],
                fill=bg,
                outline=c,
                width=4 * S,
            )
        d.ellipse([pt(cx - 149, cy - 170), pt(cx + 149, cy - 64)], fill=a)
        if n == 32:
            curve([(-78, -120), (-25, -77), (77, -161)], b, 13)
    else:
        for j in range(11):
            ring(cx - 70, cy, 43 + j * 10, fg, 3)
            ring(cx + 70, cy, 43 + j * 10, a, 3)
        circ(0, 0, 25, b)


for n, row in enumerate(Path(sys.argv[1]).read_text().splitlines(), 1):
    slug, _, short, english, *_ = row.split("|")
    bg, fg, a, b = P[(n - 1) % len(P)]
    im = Image.new("RGB", pt(1200, 630), bg)
    d = ImageDraw.Draw(im)
    cx, cy = 880, 312
    mono = "DMMono-Regular.ttf"
    line([(65, 96), (1135, 96)], fg, 1.5)
    line([(65, 535), (1135, 535)], fg, 1.5)
    text(65, 60, "LEARN SPIDER    /    FIELD NOTES", fg, mono, 20)
    text(1135, 60, "%02d   —   33" % n, fg, mono, 20, "rm")
    for x in (65, 1135):
        for y in (96, 535):
            dot(x, y, 3, fg)
    text(68, 221, english, fg, "BigShoulders-Bold.ttf", 65)
    text(
        63,
        331,
        short,
        fg,
        "/System/Library/Fonts/STHeiti Medium.ttc",
        min(91, 570 // len(short)),
    )
    for j in range(3):
        line([(70 + j * 58, 445), (110 + j * 58, 445)], [fg, a, b][j], 10)
    text(
        66,
        573,
        "爬虫百战成神    /    星梦技术博客",
        fg,
        "/System/Library/Fonts/STHeiti Light.ttc",
        21,
    )
    for j in range(33):
        line(
            [
                (744 + j * 12, 573 - (13 if j == n - 1 else 4)),
                (744 + j * 12, 573 + (13 if j == n - 1 else 4)),
            ],
            a if j == n - 1 else fg,
            6 if j == n - 1 else 2,
        )
    mark(n)
    im.resize((1200, 630), Image.Resampling.LANCZOS).quantize(colors=64, dither=0).save(
        out / (slug + ".png"), optimize=True
    )
