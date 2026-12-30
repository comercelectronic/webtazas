// Lectura de datos/*.bin (los prepara herramientas/8-empaquetar.py): 'BP', modo, 0, tamaño y un bloque zlib.
/** Descompresor de reserva para navegadores sin DecompressionStream (RFC 1951). */
export function infla(s, n) {
  const o = new Uint8Array(n); let ip = 2, op = 0, bb = 0, bc = 0; const B = k => { while (bc < k) { bb |= s[ip++] << bc; bc += 8; } const v = bb & (1 << k) - 1; bb >>>= k; bc -= k; return v; };
  const tree = L => { const c = new Uint16Array(16), f = new Uint16Array(16), y = new Uint16Array(L.length); for (const l of L) c[l]++; c[0] = 0; for (let i = 1; i < 16; i++) f[i] = f[i - 1] + c[i - 1]; L.forEach((l, i) => { if (l) y[f[l]++] = i; }); return { c, y }; };
  const sym = T => { let code = 0, first = 0, ix = 0; for (let l = 1; l < 16; l++) { code |= B(1); const c = T.c[l]; if (code - c < first) return T.y[ix + code - first]; ix += c; first = first + c << 1; code <<= 1; } throw Error('zlib'); };
  const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DX = i => i < 4 ? 0 : (i >> 1) - 1;
  for (let fin = 0; !fin;) {
    fin = B(1); const k = B(2); if (!k) { bb = bc = 0; const l = s[ip] | s[ip + 1] << 8; ip += 4; o.set(s.subarray(ip, ip + l), op); ip += l; op += l; continue; }
    let T, D; if (k === 1) { T = tree([...Array(288)].map((_, i) => i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8)); D = tree(Array(30).fill(5)); } else { const a = B(5) + 257, b = B(5) + 1, c = B(4) + 4, L = Array(19).fill(0), O = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]; for (let i = 0; i < c; i++) L[O[i]] = B(3); const H = tree(L), Q = []; while (Q.length < a + b) { const q = sym(H); if (q < 16) Q.push(q); else { const v = q === 16 ? Q.at(-1) : 0; for (let r = q === 16 ? 3 + B(2) : q === 17 ? 3 + B(3) : 11 + B(7); r--;) Q.push(v); } } T = tree(Q.slice(0, a)); D = tree(Q.slice(a)); }
    for (; ;) { const q = sym(T); if (q < 256) o[op++] = q; else if (q === 256) break; else { let l = LB[q - 257] + B(LX[q - 257]); const d = sym(D), f = op - DB[d] - B(DX(d)); for (let i = f; l--; i++) o[op++] = o[i]; } }
  } return o.subarray(0, op);
}
/** Modo 2: mallas (herramientas/malla.py). Cada triángulo sale de una arista reciente y cada vértice se predice con el paralelogramo. Devuelve el archivo tal como era. */
function malla(u, n) {
  const m = new DataView(u.buffer, u.byteOffset).getUint32(0, true), o = 4 + m, h = JSON.parse(new TextDecoder().decode(u.subarray(4, o))), K = Object.keys(h).filter(k => k !== '_').map(k => { const q = h[k], A = Object.keys(q).filter(a => !'kntpqi'.includes(a)).map(a => [q[a], a === 'j' || a === 'w' ? 4 : 1]); return { q, A, w: A.reduce((s, a) => s + a[1], 0) }; }), out = new ArrayBuffer(n);
  new Uint8Array(out).set(u.subarray(0, o)); let ST = 0, SN = 0, SA = 0; for (const { q, w } of K) { ST += q.t / 3; SN += q.n; SA += q.n * w; } const X = (u.length - o - ST - SN * 9 - SA) / 2; let c = o, e = o + ST, z = e + X * 2, y = z + SN * 6, g = y + SN * 3; const hi = SN * 3;
  for (const { q, A } of K) {
    const N = q.n, I = new Uint16Array(out, o + q.i, q.t), P = new Int16Array(out, o + q.p, N * 3), Q = new Int8Array(out, o + q.q, N * 3), R = A.map(([a, w]) => [new Uint8Array(out, o + a, N * w), w]); let F = [], V = [], v = 0;
    const nou = (a, b, d) => { for (let i = 0; i < 3; i++) { const j = z + i * N + v, r = u[j] | u[j + hi] << 8, k = r & 1 ? -(r + 1 >> 1) : r >> 1, w = v * 3 + i; P[w] = k + (d >= 0 ? P[a * 3 + i] + P[b * 3 + i] - P[d * 3 + i] : a >= 0 ? P[a * 3 + i] : 0); Q[w] = u[y + i * N + v] + (d >= 0 ? Q[a * 3 + i] + Q[b * 3 + i] >> 1 : a >= 0 ? Q[a * 3 + i] : 0); } let G = g; for (const [B, w] of R) for (let i = 0; i < w; i++, G += N) B[v * w + i] = u[G + v] + (a >= 0 ? B[a * w + i] : 0); return v++; };
    const vell = () => { const r = v - 1 - (u[e] | u[e + X] << 8); e++; return r; };
    for (let t = 0; t < q.t; t += 3) {
      const k = u[c++], f = k >> 4, s = k & 15; let a, b, d; if (f < 15) { const E = F[F.length - 1 - f]; b = E[0]; a = E[1]; d = s === 0 ? nou(a, b, E[2]) : s === 15 ? vell() : V[V.length - s]; } else { a = s & 1 ? nou(v - 1, 0, -1) : vell(); b = s & 2 ? nou(v - 1, 0, -1) : vell(); d = s & 4 ? nou(v - 1, 0, -1) : vell(); F.push([a, b, d]); }
      I[t] = a; I[t + 1] = b; I[t + 2] = d; F.push([b, d, a], [d, a, b]); if (F.length > 200) F = F.slice(-15); for (const w of f < 15 ? [d] : [a, b, d]) { const i = V.lastIndexOf(w); if (i >= 0) V.splice(i, 1); V.push(w); } if (V.length > 14) V = V.slice(-14);
    }
    while (v < N) nou(v - 1, 0, -1); z += N * 3; y += N * 3; g += N * R.reduce((s, r) => s + r[1], 0);
  } return out;
}
async function obre(b) {
  const u = new Uint8Array(b); if (u[0] !== 66 || u[1] !== 80) return b; const n = new DataView(b).getUint32(4, true), z = u.subarray(8); let r;
  try { r = new Uint8Array(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()); if (r.length < n && u[2] < 2) throw 0; } catch { r = infla(z, n + 1 & ~1); }
  if (u[2] === 2) return malla(r, n);
  if (u[2]) { const h = r.length >> 1, o = new Uint8Array(r.length); for (let i = 0; i < h; i++) { o[i * 2] = r[i]; o[i * 2 + 1] = r[h + i]; } r = o; } return r.byteLength === n && !r.byteOffset ? r.buffer : r.slice(0, n).buffer;
}
// En el HTML único (herramientas/10-unic.mjs) los archivos vienen dentro de la propia página: __U tiene las imágenes pequeñas y el resto son bloques que van llegando.
const U = globalThis.__U; export const ruta = p => U?.[p] || p;
/** Espera a que el bloque haya llegado entero y lo devuelve en base64. */
const bloc = async p => { for (; ;) { const e = document.getElementById(p); if (e && (e.nextSibling || document.readyState !== 'loading')) { const s = e.textContent; e.remove(); return s; } if (!e && document.readyState !== 'loading') throw Error(p); await new Promise(r => setTimeout(r, 40)); } };
const bytes = s => { const b = atob(s), o = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) o[i] = b.charCodeAt(i); return o; };
/** Baja y abre un archivo. tick(bytes) avisa de lo que va llegando; si falla la red lo intenta tres veces. */
export async function dades(f, tick) {
  if (U && !U.fora) { const o = bytes(await bloc(`datos/${f}.bin`)); tick?.(o.length); return obre(o.buffer); }
  for (let k = 0; ; k++) try {
    const res = await fetch(`datos/${f}.bin`); if (!res.ok) throw Error(f + ' ' + res.status); if (!tick || !res.body) return obre(await res.arrayBuffer());
    const rd = res.body.getReader(), L = []; let n = 0; for (; ;) { const { done, value } = await rd.read(); if (done) break; L.push(value); n += value.length; tick(value.length); } const o = new Uint8Array(n); let i = 0; for (const p of L) { o.set(p, i); i += p.length; } return obre(o.buffer);
  } catch (e) { if (k > 1) throw e; await new Promise(r => setTimeout(r, 700 * (k + 1))); }
}
/** Imagen ya descodificada, con los mismos reintentos. */
export async function imatge(n) { if (U && !U.fora) { const i = new Image(); i.src = URL.createObjectURL(new Blob([bytes(await bloc(`img/${n}.webp`))], { type: 'image/webp' })); await i.decode(); return i; } for (let k = 0; ; k++) try { const i = new Image(); i.src = `img/${n}.webp`; await i.decode(); return i; } catch (e) { if (k > 1) throw e; await new Promise(r => setTimeout(r, 700 * (k + 1))); } }
