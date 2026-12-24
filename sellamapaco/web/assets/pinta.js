// Dibuja las dos caras de la taza en un canvas. Lo usan la web (en directo), Instagram y la imprenta.
(function (g) {
  const F = 'PacoX', F2 = 'PacoM', X0 = 108, X1 = 792, Y0 = 28, Y1 = 876; // marco dentro de una cara de 900 × 900 (1 unidad = 0,1 mm)
  const sexo = (s, x) => s.replace(/\{([^|}]*)\|([^}]*)\}/g, (_, m, h) => (x === 'h' ? h : m));
  const fuente = (c, z, f = F) => { c.font = `${f === F ? 800 : 500} ${z}px ${f}`; };
  const ancho = (c, s, z, ls, f) => { fuente(c, 100, f); return c.measureText(s).width * z / 100 + (s.length - 1) * ls * z; };
  // Letra a letra: el espaciado sale igual en todos los navegadores.
  const txt = (c, s, x, y, z, color, ls = -.045, al = 'i', f = F, reborde) => { const w = ancho(c, s, z, ls, f); if (al === 'c') x -= w / 2; c.fillStyle = color; fuente(c, z, f); c.textAlign = 'left'; const pon = (m) => { for (let i = 0; i < s.length; i++) c[m](s[i], x + (i ? c.measureText(s.slice(0, i + 1)).width - c.measureText(s[i]).width : 0) + i * ls * z, y); }; if (reborde) { c.strokeStyle = reborde; c.lineWidth = 20; c.lineJoin = 'round'; pon('strokeText'); } pon('fillText'); };
  const cabe = (c, s, max, w, ls, f) => Math.min(max, w / ancho(c, s, 1, ls, f));
  const marco = (c, k) => { c.fillStyle = k; c.beginPath(); c.roundRect(X0, Y0, X1 - X0, Y1 - Y0, 34); c.fill(); };
  // Medidas del cartel. mide(texto, espaciado) = ancho de la letra a tamaño 1.
  const plan = (t, x, mide) => {
    const a = sexo(t.inicio, x), r = t.remate.map((s) => sexo(s, x)), z1 = Math.min(90, 618 / mide(a, -.045)), z2 = Math.min(...r.map((s) => Math.min(118, 636 / mide(s, -.05)))), y1 = 50 + z1 * .8; let y = y1; const ys = r.map((s, i) => (y += z2 * (i ? .94 : .98)));
    const tope = y + z2 * (/[gjpqy,]/.test(r[r.length - 1]) ? .25 : .08) + 8, m = t.m, iz = m.libre.includes('i'), de = m.libre.includes('d');
    const w = Math.min((Y1 - tope) / (1 - (t.corte || 0)) / m.h * m.w, iz && de ? 740 : iz || de ? 720 : 684), h = w * m.h / m.w, px = iz && de ? 450 - w / 2 : iz ? X1 - w : de ? X0 : 450 - w / 2;
    return { a, r, z1, z2, y1, ys, tope, w, h, px };
  };
  const delante = (c, t, k, img, x) => {
    const { a, r, z1, z2, y1, ys, tope, w, h, px } = plan(t, x, (s, ls) => ancho(c, s, 1, ls)); marco(c, k[0]);
    txt(c, a, 450, y1, z1, k[1], -.045, 'c'); r.forEach((s, i) => txt(c, s, 450, ys[i], z2, k[2], -.05, 'c'));
    c.save(); c.beginPath(); // el perro asoma por los lados que la foto deja libres
    const L = t.m.libre.includes('i') ? -90 : X0, D = t.m.libre.includes('d') ? 990 : X1, R = 34; c.moveTo(L, 0); c.lineTo(D, 0); c.lineTo(D, Y1 - R); c.lineTo(X1, Y1 - R); c.arcTo(X1, Y1, X1 - R, Y1, R); c.lineTo(X0 + R, Y1); c.arcTo(X0, Y1, X0, Y1 - R, R); c.lineTo(L, Y1 - R); c.clip();
    c.drawImage(img, px, Math.max(tope, Y1 - h), w, h); c.restore();
  };
  const detras = (c, t, k, img, x, nombre) => {
    const n = nombre.trim() || t.nombre, z = cabe(c, n, /[gjpqyçQ]/.test(n) ? 200 : 235, 600, -.055), corto = z >= 170, suelo = corto ? 372 - z * .56 + 14 : 372 - z * .78 + 4, m = t.m, r = m.h / m.w;
    const h = Math.min((suelo - 10) / .88, 310 * r, 340), w = h / r; marco(c, k[0]);
    c.save(); c.beginPath(); c.rect(0, 0, 900, suelo); c.clip(); c.drawImage(img, 778 - w, suelo + h * .12 - h, w, h); c.restore();
    txt(c, 'Se llama', 150, 118, 56, k[1], -.04); txt(c, n, 146, 372, z, k[2], -.055, 'i', F, k[0]);
    [['Trabajo', t.trabajo], ['Le gusta', t.gusta], ['No soporta', t.odia]].forEach(([a, b], i) => { const y = 436 + i * 146; b = sexo(b, x); c.fillStyle = k[1]; c.fillRect(150, y - 3.5, 600, 7); txt(c, a, 150, y + 50, 37, k[1], -.01, 'i', F2); txt(c, b, 148, y + 114, cabe(c, b, 64, 600, -.045), k[1]); });
  };
  // Una cara plana, de lado `px` píxeles.
  const cara = (doc, lado, t, k, img, o = {}, px = 1500) => { const n = doc.createElement('canvas'); n.width = n.height = px; const c = n.getContext('2d'); c.imageSmoothingQuality = 'high'; c.scale(px / 900, px / 900); lado === 'a' ? delante(c, t, k, img, o.sexo || t.sexo) : detras(c, t, k, img, o.sexo || t.sexo, o.nombre || ''); return n; };
  // Envuelve la cara en la taza: la misma cámara que las fotos 3D de img/base (17°, desde (0; 13,6; 43) hacia (0; 4,45; 0)).
  const R = 4.112, ALTO = 9, TECHO = 9.37, cy = 13.6, cz = 43, d = Math.hypot(cy - 4.45, cz), fy = -(cy - 4.45) / d, fz = -cz / d, foco = 1 / Math.tan(17 * Math.PI / 360);
  const proy = (u, v, lado, W) => { const a = (u - 450) / 100 / R, x = (lado === 'a' ? -1.05 : 1.05) + R * Math.sin(a), y = TECHO - v / 100, z = R * Math.cos(a), dy = y - cy, dz = z - cz, prof = dy * fy + dz * fz, alt = dy * -fz + dz * fy; return [(1 + x / prof * foco) * W / 2, (1 - alt / prof * foco) * W / 2]; };
  const taza = (c, base, plano, lado, W = 1000, brillo) => {
    c.save(); c.clearRect(0, 0, W, W); c.imageSmoothingQuality = 'high'; const n = c.canvas.ownerDocument.createElement('canvas'); n.width = n.height = W; const q = n.getContext('2d'); q.imageSmoothingQuality = 'high';
    const N = 120, M = 4, s = plano.width / 900, iu = 860 / N, iv = 900 / M;
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const u = 20 + i * iu, v = j * iv, A = proy(u, v, lado, W), B = proy(u + iu, v, lado, W), C = proy(u, v + iv, lado, W), e = i < N - 1 ? 1.2 : 0, f = j < M - 1 ? 1.2 : 0; q.setTransform((B[0] - A[0]) / iu, (B[1] - A[1]) / iu, (C[0] - A[0]) / iv, (C[1] - A[1]) / iv, A[0], A[1]); q.drawImage(plano, u * s, v * s, (iu + e) * s, (iv + f) * s, 0, 0, iu + e, iv + f); }
    c.drawImage(base, 0, 0, W, W); c.globalCompositeOperation = 'multiply'; c.drawImage(n, 0, 0);
    if (brillo) { q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-in'; q.drawImage(brillo, 0, 0, W, W); c.globalCompositeOperation = 'source-over'; c.drawImage(n, 0, 0); }   // el esmalte también brilla encima de la tinta
    c.restore();
  };
  // Reparte una frase en dos líneas parecidas.
  const parte = (s) => { const p = s.trim().split(/\s+/); let m = [s.trim()], l = p.length > 1 ? Infinity : 0; for (let i = 1; i < p.length; i++) { const a = [p.slice(0, i).join(' '), p.slice(i).join(' ')], n = Math.max(a[0].length, a[1].length); if (n < l) { l = n; m = a; } } return m; };
  // Frase del cartel a tamaño libre (carteles para enviar). Devuelve dónde acaba el texto.
  const rotulo = (c, t, k, x, W) => { const { a, r, z1, z2, y1, ys, tope } = plan(t, x, (s, ls) => ancho(c, s, 1, ls)), f = W / 684, y = (v) => (v - 28) * f + 34; c.fillStyle = k[0]; c.fillRect(0, 0, W, W * 1.25); txt(c, a, W / 2, y(y1), z1 * f, k[1], -.045, 'c'); r.forEach((s, i) => txt(c, s, W / 2, y(ys[i]), z2 * f, k[2], -.05, 'c')); return y(tope); };
  const texto = (c, s, x, y, z, col, max) => txt(c, s, x, y, cabe(c, s, z, max, -.05), col, -.05, 'c');
  const api = { rotulo, texto, plan, parte, sexo, cara, taza, delante, detras }; if (typeof module !== 'undefined') module.exports = api; else g.PINTA = api;
})(typeof window === 'undefined' ? {} : window);
