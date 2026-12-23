"""Radiance .hdr -> 256x128 RGBE bytes for lighting, and where its sun is."""
import sys, json, os, fcntl
import numpy as np
src, out, suns, name = sys.argv[1:5]
d = open(src, 'rb').read(); i = d.index(b'\n\n') + 2; j = d.index(b'\n', i); t = d[i:j].split(); H, W = int(t[1]), int(t[3]); p = j + 1
im = np.zeros((H, W, 4), np.uint8)
for y in range(H):
    p += 4
    for c in range(4):
        x = 0
        while x < W:
            n = d[p]; p += 1
            if n > 128: im[y, x:x + n - 128, c] = d[p]; p += 1; x += n - 128
            else: im[y, x:x + n, c] = np.frombuffer(d, np.uint8, n, p); p += n; x += n
f = im[..., :3].astype(np.float32) * np.exp2(im[..., 3:].astype(np.float32) - 136)
lum = f @ np.array([.2126, .7152, .0722], np.float32)
y, x = np.unravel_index(np.argmax(lum[:H // 2 + 20]), lum[:H // 2 + 20].shape); th = (y + .5) / H * np.pi; ph = (x + .5) / W * 2 * np.pi
k = H // 128; s = f[:128 * k, :256 * k].reshape(128, k, 256, k, 3).mean((1, 3)); mean = float((s @ np.array([.2126, .7152, .0722])).mean())
s = np.minimum(s, mean * 40); m = np.maximum(s.max(-1), 1e-6); e = np.ceil(np.log2(m)); o = np.zeros((128, 256, 4), np.uint8); o[..., :3] = np.clip(s / np.exp2(e)[..., None] * 255, 0, 255); o[..., 3] = np.clip(e + 128, 0, 255); o.tofile(out)
with open(suns + '.lock', 'w') as l:
    fcntl.flock(l, fcntl.LOCK_EX); a = json.load(open(suns)) if os.path.exists(suns) else {}
    from PIL import Image; q = np.asarray(Image.open(out.replace('.bin', '.webp')).convert('RGB').resize((256, 128))).astype(np.float32)[59:64].mean((0, 1)).astype(int)
    a[name] = dict(hz='#%02x%02x%02x' % tuple(q), u=round(float((x + .5) / W), 4), el=round(float(90 - np.degrees(th)), 1), mean=round(mean, 4), peak=round(float(lum.max()), 1)); json.dump(a, open(suns, 'w'), indent=1, sort_keys=True)
