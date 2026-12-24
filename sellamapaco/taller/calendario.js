// Imágenes (1080 × 1350) del calendario de Instagram: ../../para-muse/sellamapaco/<fecha>_<hora>_<tema>/N.jpg.  Uso: node taller/calendario.js [parte/partes] [fecha]
// Las de cada raza salen de ../instagram (npm run instagram).  Textos, tabla e instrucciones: node ../scripts/para-muse.js
const fs = require('fs'), path = require('path'), { abrir, guarda, dibujo, uri, todas, razas, W } = require('./lienzo'), CAL = require('../datos/calendario.js'), NOM = require('../datos/nombres.json');
const OUT = path.join(__dirname, '../../para-muse/sellamapaco'), por = (s) => todas.find((t) => t.slug === s), carpeta = (p) => path.join(OUT, `${p.fecha}_${p.hora.replace(':', '')}_${p.tipo}-${p.perro}`);
module.exports = { CAL, carpeta, por, NOM };
if (require.main !== module) return;
const [de, cada] = (process.argv[2] || '0/1').split('/').map(Number), solo = process.argv[3];
(async () => {
  const { b, pg } = await abrir();
  await pg.evaluate(() => {
    const F = (c, z, f = 'PacoX') => { c.font = `${f === 'PacoX' ? 800 : 500} ${z}px ${f}`; }, LS = -.045;
    const mide = (c, s, z = 100) => { F(c, 100); c.letterSpacing = '0px'; return (c.measureText(s).width / 100 + s.length * LS) * z; };
    const linea = (c, s, x, y, z, col, al = 'center') => { F(c, z); c.letterSpacing = `${LS * z}px`; c.fillStyle = col; c.textAlign = al; c.fillText(s, x + (al === 'center' ? LS * z / 2 : 0), y); c.letterSpacing = '0px'; };
    // Parte un texto en n líneas parecidas
    const parte = (c, s, n) => { const p = s.split(' '); let m = null, best = 1e9; const rec = (i, k, L) => { if (k === 1) { const l = [...L, p.slice(i).join(' ')], a = Math.max(...l.map((x) => mide(c, x, 1))); if (a < best) { best = a; m = l; } return; } for (let j = i + 1; j <= p.length - k + 1; j++) rec(j, k - 1, [...L, p.slice(i, j).join(' ')]); }; if (p.length < n) return parte(c, s, p.length); rec(0, n, []); return m; };
    const encaja = (c, s, max, ancho, min) => { let r; for (let n = 1; n <= 4; n++) { const l = parte(c, s, n), z = Math.min(max, ancho / Math.max(...l.map((x) => mide(c, x, 1)))); if (!r || z > r.z) r = { l, z }; if (z >= min) break; } return r; };
    // Cartel: frase arriba y el perro asomando desde abajo
    window.cartel = (t, k, a, bb, busto, W = 1080, H = 1350, y0 = 150) => {
      const [c, x] = lienzo(W, H); x.fillStyle = k[0]; x.fillRect(0, 0, W, H); const A = encaja(x, a, 96, W - 130, 74), zb = Math.min(196, (W - 120) / Math.max(...bb.map((s) => mide(x, s, 1)))); let y = y0 - 96 + A.z;
      A.l.forEach((s, i) => { linea(x, s, W / 2, y, A.z, k[1]); if (i < A.l.length - 1) y += A.z * 1.02; }); y += zb * .98 + 12; bb.forEach((s, i) => { linea(x, s, W / 2, y, zb, k[2]); if (i < bb.length - 1) y += zb * .93; });
      const top = y + zb * (/[gjpqy,]/.test(bb[bb.length - 1]) ? .27 : .08) + 14, m = t.m; let h = (H - top) / .93, w = h * m.bw / m.bh; if (w > W * .96) { w = W * .96; h = w * m.bh / m.bw; } x.drawImage(busto, W / 2 - w / 2, H - h * .93, w, h); return c;
    };
    window.titulo = (x, s, y, max, col, W = 1080, min = 90) => { const r = encaja(x, s, max, W - 130, min); y += r.z * .8; r.l.forEach((l, i) => { linea(x, l, W / 2, y, r.z, col); if (i < r.l.length - 1) y += r.z * .96; }); return y; };
    window.linea = linea; window.mide = mide;
    window.chips = (x, L, y, col, fondo) => { const z = 52, al = 100, g = 16; let fila = [], an = 0; const filas = []; for (const n of L) { const w = mide(x, n, z) + 58; if (an + w > 980) { filas.push(fila); fila = []; an = 0; } fila.push([n, w]); an += w + g; } filas.push(fila); for (const f of filas) { let px = 540 - (f.reduce((s, q) => s + q[1] + g, -g)) / 2; for (const [n, w] of f) { x.fillStyle = fondo; x.beginPath(); x.roundRect(px, y, w, al, 24); x.fill(); linea(x, n, px + w / 2, y + 68, z, col); px += w + g; } y += al + g; } return y; };
  });
  const L = CAL.filter((p) => p.tipo !== 'reel' && (!solo || p.fecha === solo)).filter((_, i) => i % cada === de);
  for (const p of L) {
    const D = carpeta(p), t = por(p.perro); fs.mkdirSync(D, { recursive: true });
    if (p.tipo === 'raza') { const n = String(razas.findIndex((r) => r.slug === p.perro) + 1).padStart(2, '0'); for (let i = 1; i < 5; i++) { const f = path.join(__dirname, `../instagram/${n}-${p.perro}-${i}.jpg`); if (fs.existsSync(f)) fs.copyFileSync(f, path.join(D, `${i}.jpg`)); } continue; }
    const r = await pg.evaluate(async ([p, t, d, bu, N]) => {
      const k = K[p.color], img = await carga(d), busto = await carga(bu), J = (c) => c.toDataURL('image/jpeg', .9), out = [], crema = '#f6efe4', tinta = '#1c1614', rojo = '#cf3017';
      const pie = (x, col) => { linea(x, 'Se llama Paco', 540, 1290, 40, col); };
      if (p.tipo === 'frase') {
        out.push(J(cartel(t, k, p.a, p.b, busto)));
        const [c, x] = lienzo(1080, 1350); x.fillStyle = crema; x.fillRect(0, 0, 1080, 1350); linea(x, `¿Y ${t.sexo === 'h' ? 'la tuya' : 'el tuyo'},`, 540, 150, 104, tinta); linea(x, 'cómo se llama?', 540, 262, 128, rojo);
        const corta = p.a.length < 31, t2 = corta ? { ...t, inicio: p.a, remate: p.b, color: p.color } : { ...t, color: p.color }; x.drawImage(taza(t2, img, 'a', 1500), 100, 240, 940, 940);
        x.fillStyle = tinta; x.textAlign = 'center'; x.font = '500 40px PacoM'; x.fillText('Con su foto, su nombre y su frase.', 540, 1226); x.fillText('11,95 €, envío incluido.', 540, 1282); out.push(J(c));
      } else {
        const [c, x] = lienzo(1080, 1350); x.fillStyle = k[0]; x.fillRect(0, 0, 1080, 1350); const y = titulo(x, p.titulo, 74, 132, k[2], 1080, 96), m = t.m; let h = (1350 - y - 50) / .93, w = h * m.bw / m.bh; if (w > 1036) { w = 1036; h = w * m.bh / m.bw; } x.drawImage(busto, 540 - w / 2, 1350 - h * .93, w, h); out.push(J(c));
        for (const [q, g] of [p.grupo, p.grupo2]) { const [c, x] = lienzo(1080, 1350); x.fillStyle = crema; x.fillRect(0, 0, 1080, 1350); linea(x, q === 'm' ? 'Para perro' : 'Para perra', 540, 170, 124, rojo); chips(x, N[q].grupos[g][2].split(', '), 240, tinta, '#fff'); pie(x, tinta); out.push(J(c)); }
        const [c2, x2] = lienzo(1080, 1350); x2.fillStyle = k[0]; x2.fillRect(0, 0, 1080, 1350); linea(x2, '¿Cuál le pega?', 540, 170, 128, k[2]); const no = N[p.grupo[0]].grupos[p.grupo[1]][2].split(', ').filter((n) => n.length < 9)[1]; x2.drawImage(taza({ ...t, color: 'azul' === p.color ? 'amarillo' : 'azul' }, img, 'b', 1500, { nombre: no, sexo: p.grupo[0] }), 50, 200, 940, 940); x2.fillStyle = k[1]; x2.textAlign = 'center'; x2.font = '500 40px PacoM'; x2.fillText('Más de 370 nombres en la web.', 540, 1226); x2.fillText('Toca uno y míralo puesto.', 540, 1282); out.push(J(c2));
      }
      return out;
    }, [p, t, dibujo(t.slug), uri(`img/busto/${t.slug}.webp`, 'image/webp'), NOM]);
    r.forEach((d, i) => guarda(path.join(D, `${i + 1}.jpg`), d));
  }
  await b.close(); console.log(L.length, 'publicaciones');
})();
