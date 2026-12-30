"""Dibuja la espuma del café con leche (taller/material/latte.png y web/img/latte.webp): un corazón vertido, con su crema jaspeada."""
import cv2, os, numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__)); N = 1024; rng = np.random.default_rng(11)
def ruido(esc, oct=4):
    o = np.zeros((N, N), np.float32); a = 1
    for k in range(oct): m = max(2, int(esc * 2 ** k)); o += a * cv2.resize(rng.normal(size=(m, m)).astype(np.float32), (N, N), interpolation=cv2.INTER_CUBIC); a *= .5
    return o / o.std()
q = np.linspace(-1, 1, N, dtype=np.float32); X, Y = np.meshgrid(q, -q); w1, w2 = ruido(5, 3), ruido(5, 3); x = X + .012 * w1; y = Y + .012 * w2
def corazon(x, y, s):
    """Distancia aproximada a un corazón (negativa dentro)."""
    x, y = np.abs(x) / s, y / s + .12; a = np.arctan2(x, y); r = np.hypot(x, y); return (r - (.78 - .34 * np.cos(a) ** 1 * (np.cos(a) > 0) * np.exp(-(a / .42) ** 2) * 1.35 + .30 * np.exp(-((np.pi - a) / .55) ** 2) + .06 * np.sin(a) ** 2)) * s
suave = lambda e0, e1, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - e0) / (e1 - e0), 0, 1))
d = corazon(x, y - .16, .5); blanco = 1 - suave(-.02, .028, d)
for k, (o, g) in enumerate(((-.07, .009), (-.15, .007))):       # vetas finas de café que deja cada vaivén de la jarra
    v = np.exp(-((d - o + .006 * w2) / (g * (1 + .5 * np.clip(w1, -1, 1)))) ** 2); blanco *= 1 - v * np.clip(.62 - .12 * k + .16 * ruido(4, 2), .1, .85) * suave(-1.1, .15, y + .55)
halo = np.exp(-np.maximum(d, 0) / .055) * (d > 0) * .32; marmol = suave(.5, 2.4, ruido(4, 5) + .5 * np.sin(9 * d + w1)) * .26; R = np.hypot(X, Y)
blanco = np.clip(np.maximum(blanco, halo + marmol * suave(.0, .3, d)), 0, 1)
crema = np.array([.215, .078, .021]); oscuro = np.array([.095, .030, .009]); leche = np.array([.83, .66, .47]); t = suave(.55, 1.0, R + .03 * w1)[..., None]; base = crema * (1 - t) + oscuro * t; base = base * (1 + .10 * ruido(24, 4)[..., None])
c = base * (1 - blanco[..., None]) + leche * blanco[..., None] * (1 + .018 * ruido(40, 3)[..., None])
for _ in range(420):                                                         # burbujitas, casi todas pegadas a la loza
    b = rng.random() < .8; r = rng.uniform(.93, .985) if b else rng.uniform(.2, .9); a = rng.uniform(0, 2 * np.pi); px, py = int((r * np.cos(a) + 1) / 2 * N), int((r * np.sin(a) + 1) / 2 * N); rr = rng.uniform(1.2, 5.5 if b else 2.2)
    cv2.circle(c, (px, py), int(round(rr)), tuple(float(v) for v in base[min(N - 1, py), min(N - 1, px)] * .55), 1, cv2.LINE_AA); cv2.circle(c, (int(px - rr * .3), int(py - rr * .3)), max(1, int(rr * .3)), (.62, .42, .24), -1, cv2.LINE_AA)
c = np.clip(cv2.GaussianBlur(c.astype(np.float32), (0, 0), .8), 0, 1); s = np.where(c <= .0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - .055); s = (s[..., ::-1] * 255).round().astype('uint8')
cv2.imwrite(f'{AQUI}/material/latte.png', s); cv2.imwrite(f'{AQUI}/../web/img/latte.webp', cv2.resize(s, (512, 512), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 82])
