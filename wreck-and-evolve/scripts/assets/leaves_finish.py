"""leaves_finish.py in.webp out.webp: clears stray cut-outs, evens the grass, and bleeds colour under transparent pixels so mipmaps have no dark rim."""
import sys
import numpy as np
from PIL import Image
m = np.asarray(Image.open(sys.argv[1]).convert('RGBA')).astype(np.float32) / 255; K = m.shape[0] / 700
def wipe(x0, y0, x1, y1): m[int(y0 * K):int(y1 * K), int(x0 * K):int(x1 * K), 3] = 0
wipe(350, 460, 418, 560); wipe(0, 545, 105, 625); wipe(505, 0, 536, 250); wipe(590, 300, 640, 335); wipe(384, 684, 700, 700); wipe(350, 350, 700, 466)
h = m.shape[0] // 2
g = m[h:, h:, :3]; g[:] = np.clip(np.power(g, 0.72) * np.array([1.06, 1.1, 0.8]), 0, 1)
b = m[:h, :h, :3]; b[:] = np.clip(np.power(b, 0.85) * np.array([0.92, 1.05, 0.8]), 0, 1)
rgb, a = m[..., :3].copy(), m[..., 3]
for y in (0, h):
    for x in (0, h):
        q, w = rgb[y:y + h, x:x + h], (a[y:y + h, x:x + h] > 0.5).astype(np.float32); acc, wt = q * w[..., None], w.copy(); fill = np.zeros_like(q); done = np.zeros_like(w); s = h
        while s > 1:
            s //= 2; c = h // s; A = acc.reshape(s, c, s, c, 3).sum((1, 3)); B = wt.reshape(s, c, s, c).sum((1, 3)); v = np.repeat(np.repeat(A / np.maximum(B, 1e-6)[..., None], c, 0), c, 1); ok = np.repeat(np.repeat(B > 0, c, 0), c, 1) & (done == 0); fill[ok] = v[ok]; done[ok] = 1
        q[:] = np.where((w > 0)[..., None], q, fill)
out = np.dstack([rgb, a]); Image.fromarray((out * 255 + 0.5).astype(np.uint8), 'RGBA').save(sys.argv[2], quality=86, method=6, exact=True)
