import math
import random
import struct
import zlib

random.seed(2027)


def png(path, size, pixel):
    raw = b"".join(b"\0" + b"".join(bytes(pixel(x, y)) for x in range(size)) for y in range(size))
    chunk = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d))
    with open(path, "wb") as f:
        f.write(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)))
        f.write(chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b""))


def cloth(x, y):
    over = ((x // 4) + (y // 4)) % 2
    edge = (x % 4 in (0, 3)) if over else (y % 4 in (0, 3))
    shade = (8 if over else -4) - (10 if edge else 0) + random.randint(-5, 5)
    return [max(0, min(255, c + shade)) for c in (24, 74, 60)] + [255]


fibres = {}
for _ in range(90):
    fx, fy, dx = random.randrange(192), random.randrange(192), random.choice((-1, 0, 1))
    dark = random.random() < 0.6
    for i in range(random.randint(4, 13)):
        fibres[((fx + i) % 192, (fy + i * dx // 2) % 192)] = dark


def paper(x, y):
    if (x, y) in fibres:
        return (90, 40, 50, 34) if fibres[(x, y)] else (255, 255, 255, 80)
    n = random.gauss(0, 1)
    return (80, 30, 40, min(40, int(abs(n) * 11))) if n < 0 else (255, 255, 255, min(60, int(n * 18)))


png("src/assets/cloth.png", 64, cloth)
png("src/assets/paper.png", 192, paper)


def wear(x, y):
    # Sums of whole waves keep the patches seamless when the tile repeats.
    a = 2 * math.pi / 256
    patch = math.sin(3 * a * x + 2 * math.sin(2 * a * y)) + math.sin(4 * a * y + 2 * math.sin(3 * a * x))
    chance = 0.03 + 0.035 * max(0, patch)
    return (241, 185, 181, random.randint(90, 230)) if random.random() < chance else (241, 185, 181, 0)


def dab(path, seed):
    rnd = random.Random(seed)
    waves = [(k, rnd.uniform(0, 6.3), rnd.uniform(0.6, 2.4) / k ** 0.6) for k in (2, 3, 5, 8, 13)]

    def ring(radius, wobble):
        points = []
        for i in range(72):
            t = i / 72 * 2 * math.pi
            r = radius + wobble * sum(amp * math.sin(k * t + ph) for k, ph, amp in waves)
            points.append(f"{50 + r * math.cos(t):.1f} {50 + r * math.sin(t):.1f}")
        return "M" + "L".join(points) + "Z"

    specks = "".join(
        f'<circle cx="{50 + d * math.cos(t):.1f}" cy="{50 + d * math.sin(t):.1f}" r="{rnd.uniform(0.4, 1.3):.1f}"/>'
        for t, d in ((rnd.uniform(0, 6.3), rnd.uniform(48, 50)) for _ in range(7))
    )
    with open(path, "w") as f:
        f.write(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="#5b9ad6">'
            f'<path d="{ring(46, 1)}" opacity=".9"/>'
            f'<path fill="none" stroke="#2f68a6" stroke-width="3" opacity=".7" d="{ring(44, 1)}"/>'
            f'<path fill="#8fbdea" opacity=".7" d="{ring(24, 1.6)}"/>{specks}</svg>'
        )


png("src/assets/wear.png", 256, wear)
for n in range(3):
    dab(f"src/assets/dab-{n}.svg", n + 5)
