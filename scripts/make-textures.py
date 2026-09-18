"""
Renders the shelf's material textures into public/tex/.

    python3 scripts/make-textures.py

Every tile wraps seamlessly: noise is blurred with wrap-around padding and the
holes sit on the tile's own grid. Outputs are PNG; convert with cwebp after
(the page references the .webp files).

- pegboard.png   painted hardboard, one drilled hole per 24 CSS px, 2x.
- panel.png      the same hardboard with no holes, for the plain back panel.
- steel.png      dark brushed steel for the header sign and the shelf lip.
- board.png      carton board fibre, mid grey, laid over the printed box faces
                 with soft-light so it shows in the ink without shifting it.
"""

import os
import numpy as np
from PIL import Image

OUT = os.path.join(os.path.dirname(__file__), "..", "public", "tex")
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)


def blur(a, rx, ry):
    """Box blur with wrap-around, repeated for a near-gaussian falloff."""
    for _ in range(3):
        if rx:
            p = np.pad(a, ((0, 0), (rx, rx)), mode="wrap")
            c = np.cumsum(p, axis=1)
            c = np.pad(c, ((0, 0), (1, 0)))
            a = (c[:, 2 * rx + 1 :] - c[:, : -2 * rx - 1]) / (2 * rx + 1)
        if ry:
            p = np.pad(a, ((ry, ry), (0, 0)), mode="wrap")
            c = np.cumsum(p, axis=0)
            c = np.pad(c, ((1, 0), (0, 0)))
            a = (c[2 * ry + 1 :, :] - c[: -2 * ry - 1, :]) / (2 * ry + 1)
    return a


def norm(a):
    a = a - a.mean()
    return a / (np.abs(a).max() + 1e-9)


def save(name, rgb):
    Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8)).save(os.path.join(OUT, name))


# --- hardboard ---------------------------------------------------------------

S = 384  # 192 CSS px at 2x: eight holes by eight
base = np.array([229, 233, 226], dtype=float)  # painted grey-green
mottle = norm(blur(rng.standard_normal((S, S)), 10, 10)) * 3.5
fine = norm(blur(rng.standard_normal((S, S)), 1, 1)) * 5.0
board = base[None, None, :] + (mottle + fine)[:, :, None]
save("panel.png", board)

# drilled holes: dark bore, shadowed upper wall, light rim catching the light below
SS = 4  # supersampling
pitch = 48.0
r_hole = 6.4
yy, xx = np.mgrid[0 : S * SS, 0 : S * SS] / SS + 0.5 / SS
cx = (np.floor(xx / pitch) + 0.5) * pitch
cy = (np.floor(yy / pitch) + 0.5) * pitch
dx, dy = xx - cx, yy - cy
d = np.hypot(dx, dy)

inside = (d < r_hole).astype(float)
# the bore: darker toward the top, where the upper wall shades it
bore = 44 + 86 * np.clip((dy / r_hole + 1) / 2, 0, 1) ** 1.6
# a thin light rim on the lower edge, and a faint shade ring on the upper edge
ring = np.clip(1 - np.abs(d - (r_hole + 1.0)) / 1.4, 0, 1)
lower = np.clip(dy / r_hole, 0, 1)
upper = np.clip(-dy / r_hole, 0, 1)

def down(a):
    return a.reshape(S, SS, S, SS).mean(axis=(1, 3))

inside_d = down(inside)
bore_d = down(bore * inside) / np.maximum(inside_d, 1e-6)
rim_d = down(ring * lower)
shade_d = down(ring * upper)

peg = board.copy()
peg = peg * (1 - inside_d[:, :, None]) + (bore_d[:, :, None] * np.array([0.92, 0.97, 0.9])) * inside_d[:, :, None]
peg = peg + rim_d[:, :, None] * 30
peg = peg - shade_d[:, :, None] * 60
save("pegboard.png", peg)

# --- brushed steel -----------------------------------------------------------

W, H = 1024, 256
streak = norm(blur(rng.standard_normal((H, W)), 60, 0)) * 5.0
grain = norm(blur(rng.standard_normal((H, W)), 3, 0)) * 2.0
broad = norm(blur(rng.standard_normal((H, W)), 0, 40)) * 2.0
steel = np.array([19, 20, 18], dtype=float)[None, None, :] + (streak + grain + broad)[:, :, None]
save("steel.png", steel)

# --- carton board fibre --------------------------------------------------------

B = 512
fib = np.zeros((B, B))
for _ in range(2600):
    x, y = rng.integers(0, B, 2)
    length = rng.integers(6, 22)
    ang = rng.uniform(-0.5, 0.5)
    t = np.arange(length)
    px = (x + t * np.cos(ang)).astype(int) % B
    py = (y + t * np.sin(ang)).astype(int) % B
    fib[py, px] += rng.choice([-1.0, 1.0]) * rng.uniform(0.4, 1.0)
fib = blur(fib, 1, 0)
speck = norm(blur(rng.standard_normal((B, B)), 1, 1))
cloud = norm(blur(rng.standard_normal((B, B)), 24, 24))
tex = 128 + norm(fib) * 26 + speck * 12 + cloud * 10
save("board.png", np.repeat(tex[:, :, None], 3, axis=2))

# --- the Floodtide box front, printed on board ---------------------------------
# The art behind the live text: Floodtide's blue printed onto carton board,
# with the board's fibre coming through the ink, folded edges catching light,
# and corners worn back toward the grey board underneath.

FW, FH = 720, 948  # 360 x 474 CSS px at 2x
fy, fx = np.mgrid[0:FH, 0:FW].astype(float)
# 172 degree gradient: #6d99f4, #4169e1 at 48%, #2e4cc4
ang = np.deg2rad(172)
proj = (fx - FW / 2) * np.sin(ang) - (fy - FH / 2) * np.cos(ang)
t = (proj - proj.min()) / (proj.max() - proj.min())
stops = [(0.0, (109, 153, 244)), (0.48, (65, 105, 225)), (1.0, (46, 76, 196))]
col = np.zeros((FH, FW, 3))
for (t0, c0), (t1, c1) in zip(stops, stops[1:]):
    m = (t >= t0) & (t <= t1)
    k = ((t - t0) / (t1 - t0))[m][:, None]
    col[m] = np.array(c0) * (1 - k) + np.array(c1) * k
# printed highlight, top left
hl = np.exp(-(((fx - 0.2 * FW) / (0.6 * FW)) ** 2 + ((fy) / (0.35 * FH)) ** 2))
col += hl[:, :, None] * 34
# board fibre through the ink (tile the fibre texture), and uneven ink laydown
fibre = np.tile(norm(fib), (FH // B + 1, FW // B + 1))[:FH, :FW]
inkm = norm(blur(rng.standard_normal((FH, FW)), 14, 14))
col *= (1 + fibre[:, :, None] * 0.07 + inkm[:, :, None] * 0.035)
# folded edges: light on the left and top folds, shade on the right
edge = 6.0
col += (np.clip(1 - fx / edge, 0, 1) * 40)[:, :, None]
col += (np.clip(1 - fy / edge, 0, 1) * 34)[:, :, None]
col -= (np.clip(1 - (FW - 1 - fx) / edge, 0, 1) * 30)[:, :, None]
# corner wear: ink rubbed back toward grey board at each corner
board_grey = np.array([196, 200, 206])
for cx0, cy0 in [(0, 0), (FW, 0), (0, FH), (FW, FH)]:
    dist = np.hypot(fx - cx0, fy - cy0)
    wear = np.clip(1 - dist / 22, 0, 1) ** 2 * (0.55 + 0.45 * np.clip(fibre + 0.5, 0, 1))
    col = col * (1 - wear[:, :, None]) + board_grey * wear[:, :, None]
save("floodtide-front.png", col)

print("wrote", sorted(os.listdir(OUT)))
