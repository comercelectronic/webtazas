// Servidor de Barcelona Drift: reparte posiciones y gestos entre los jugadores de cada sala. No guarda datos personales.
//   npm install && node servidor.mjs            (PORT, por defecto 8787)
// Variables: ORIGENS (dominios permitidos separados por comas), JOC_ID (id del juego en CrazyGames, para comprobar los nombres de usuario), DADES (archivo del ranking)
import { createServer } from 'node:http';
import { createPublicKey, verify, randomBytes } from 'node:crypto';
import { readFileSync, writeFile } from 'node:fs';
import { WebSocketServer } from 'ws';
const PORT = +process.env.PORT || 8787, ORIGENS = (process.env.ORIGENS || '').split(',').map(s => s.trim()).filter(Boolean), JOC_ID = process.env.JOC_ID || '', DADES = process.env.DADES || '';
const BYTES = 15, HZ = 10, PLACES = 32, AMICS = 16, LLUNY = 700, PER_IP = +process.env.PER_IP || 24, EUR_S = 120;       // €/s que nadie puede superar en el ranking
const salas = new Map(), ips = new Map(); let total = 0;
const setmana = () => Math.floor((Math.floor(Date.now() / 864e5) - 4) / 7); let rang = { s: setmana(), L: {}, W: {}, C: {} }; try { const r = JSON.parse(readFileSync(DADES, 'utf8')); if (r.s === rang.s) rang = { W: {}, C: {}, ...r }; } catch { /* sin archivo */ }
const http = createServer((q, r) => { r.writeHead(200, { 'content-type': 'application/json', 'access-control-allow-origin': '*' }); r.end(JSON.stringify({ ok: true, jugadors: total, sales: salas.size })); });
const wss = new WebSocketServer({ server: http, maxPayload: 2048, perMessageDeflate: false, verifyClient: ({ origin }) => !ORIGENS.length || ORIGENS.some(o => { try { const h = new URL(origin).hostname; return h === o || h.endsWith('.' + o); } catch { return false; } }) });
// nombre de la cuenta de CrazyGames: solo si el token es auténtico y de este juego
let claus = null, clausT = 0; async function usuari(tok) {
  if (!tok || !JOC_ID || typeof tok !== 'string' || tok.length > 1900) return null; try { if (Date.now() - clausT > 36e5) { clausT = Date.now(); claus = (await (await fetch('https://userportal.crazygames.com/.well-known/jwks.json')).json()).keys; } const [h, p, s] = tok.split('.'), H = JSON.parse(Buffer.from(h, 'base64url')), k = claus?.find(k => k.kid === H.kid); if (!k || H.alg !== 'RS256') return null; if (!verify('RSA-SHA256', Buffer.from(h + '.' + p), createPublicKey({ key: k, format: 'jwk' }), Buffer.from(s, 'base64url'))) return null; const d = JSON.parse(Buffer.from(p, 'base64url')); return d.exp * 1000 > Date.now() && String(d.gameId) === JOC_ID && /^[\w.]{3,24}$/.test(d.username) ? { u: d.username, id: d.userId } : null; } catch { return null; }
}
const COLLES = ['gat', 'cotorra', 'tauro', 'senglar', 'ratpenat', 'drac'], okC = c => COLLES.includes(c) ? c : null;      // las mismas que js/colles.js
const okL = l => Array.isArray(l) && l.length === 4 && /^[a-z]{3,10}$/.test(l[0]) && [1, 2, 3].includes(l[1]) && (Number.isInteger(l[2]) && l[2] >= 0 && l[2] < 32 || /^[a-z_]{2,16}$/.test(l[2])) && /^[a-z]{3,10}$/.test(l[3]) ? l : ['gat', 1, 0, 'nil'];
const envia = (c, m) => c.ws.readyState === 1 && c.ws.send(typeof m === 'string' ? m : JSON.stringify(m)), tots = (s, m, no) => { m = JSON.stringify(m); for (const c of s.C.values()) if (c !== no) envia(c, m); };
function salaPer(codi) {
  if (codi) { let s = salas.get(codi); if (!s) salas.set(codi, s = { k: codi, priv: true, max: AMICS, C: new Map() }); return s.C.size < s.max ? s : null; }
  let best = null; for (const s of salas.values()) if (!s.priv && s.C.size < s.max && (!best || s.C.size > best.C.size)) best = s; if (!best) { const k = 'p' + randomBytes(4).toString('hex'); salas.set(k, best = { k, priv: false, max: PLACES, C: new Map() }); } return best;      // se llenan de una en una: así hay ambiente
}
wss.on('connection', (ws, req) => {
  const ip = String(req.headers['fly-client-ip'] || req.headers['cf-connecting-ip'] || req.socket.remoteAddress), codi = new URL(req.url, 'http://x').searchParams.get('sala'); if ((ips.get(ip) || 0) >= PER_IP || (codi && !/^[A-Z2-9]{5}$/.test(codi))) return ws.close(1008); ips.set(ip, (ips.get(ip) || 0) + 1); total++;
  const c = { ws, viu: true, s: null, st: null, fr: 0, nb: 0, nj: 0, pv: 0, pt: Date.now(), t0: Date.now() }; const no = setTimeout(() => !c.s && ws.close(1008), 8000);
  ws.on('pong', () => { c.viu = true; }); ws.on('error', () => { });
  ws.on('message', async (d, bin) => {
    if (bin) { if (!c.s || d.length !== BYTES || ++c.nb > 20) return; const x = d.readFloatLE(1), z = d.readFloatLE(5); if (!(Math.abs(x) < 8000 && Math.abs(z) < 8000)) return; c.st = Buffer.from(d); c.x = x; c.z = z; c.nou = true; return; }
    if (++c.nj > 12) return; let m; try { m = JSON.parse(d); } catch { return; } if (!m || typeof m !== 'object') return;
    if (m.t === 'h' && !c.s && !c.h) { c.h = 1; const q = await usuari(m.k); if (ws.readyState !== 1) return; const s = salaPer(codi); if (!s) return ws.close(1013); let id = 1; while (s.C.has(id)) id++; Object.assign(c, { id, s, n: Math.abs(m.n | 0) % 10800, u: q?.u, l: okL(m.l), co: okC(m.c), rk: q ? 'u' + q.id : 'n' + (Math.abs(m.n | 0) % 10800) }); clearTimeout(no); const fitxa = q => ({ id: q.id, n: q.n, u: q.u, l: q.l, p: q.p }); envia(c, { t: 'b', id, sala: s.k, u: c.u, P: [...s.C.values()].map(fitxa) }); tots(s, { t: 'e', ...fitxa(c) }); s.C.set(id, c); posa(c); }
    else if (!c.s) return; else if (m.t === 'm' && Number.isInteger(m.e) && m.e >= 0 && m.e < 8) { if (Date.now() - (c.et || 0) > 600) { c.et = Date.now(); tots(c.s, { t: 'm', id: c.id, e: m.e }, c); } } else if (m.t === 'l') { c.l = okL(m.l); c.co = okC(m.c); tots(c.s, { t: 'l', id: c.id, n: c.n, u: c.u, l: c.l }, c); }
    else if (m.t === 'p' && Number.isFinite(m.v) && c.s.priv) { c.p = [Math.max(0, Math.min(1e7, Math.round(m.v))), seg(m.w)]; tots(c.s, { t: 'q', id: c.id, p: c.p }, c); }
    else if (m.t === 'p' && Number.isFinite(m.v)) { neteja(); const w = seg(m.w), W = rang.W[c.rk]; if (w > 0 && (!W || w > W[1]) && w <= (Date.now() - c.t0) / 1000 + (c.p1 ? 0 : 600)) rang.W[c.rk] = [c.u || c.n, w, c.l]; const o = rang.L[c.rk] ||= [0, 0, 0, 0], dt = (Date.now() - c.pt) / 1000; c.pt = Date.now(); const nou = Math.max(0, m.v - c.pv), suma = c.p1 ? Math.min(nou, dt * EUR_S) : 0; c.p1 = 1; c.pv = m.v; o[0] = c.u || c.n; o[1] = Math.round(o[1] + suma); if (c.co) rang.C[c.co] = Math.round((rang.C[c.co] || 0) + suma); o[2] = c.l; o[3] = Date.now(); posa(c); }
  });
  ws.on('close', () => { clearTimeout(no); total--; const n = ips.get(ip) - 1; n > 0 ? ips.set(ip, n) : ips.delete(ip); if (c.s) { c.s.C.delete(c.id); tots(c.s, { t: 'a', id: c.id }); if (!c.s.C.size) salas.delete(c.s.k); } });
});
const seg = w => Number.isFinite(w) ? Math.max(0, Math.min(600, Math.round(w * 10) / 10)) : 0;      // segundos del mejor caballito
function neteja() { const s = setmana(); if (s !== rang.s) rang = { s, L: {}, W: {}, C: {} }; }
function posa(c) { if (c.s.priv) return; neteja(); const E = Object.entries(rang.L).sort((a, b) => b[1][1] - a[1][1]), i = E.findIndex(e => e[0] === c.rk); envia(c, { t: 'r', L: E.slice(0, 10).map(([k, v]) => [v[0], v[1], v[2], k === c.rk ? 1 : 0]), y: i + 1, C: rang.C, W: Object.entries(rang.W).sort((a, b) => b[1][1] - a[1][1]).slice(0, 10).map(([k, v]) => [v[0], v[1], v[2], k === c.rk ? 1 : 0]) }); }
let tic = 0; setInterval(() => {            // diez veces por segundo a los de cerca; una por segundo a los de lejos, para el mapa
  tic++; for (const s of salas.values()) { const A = [...s.C.values()].filter(c => c.st); for (const c of s.C.values()) { const L = A.filter(q => q !== c && (q.nou && (c.x === undefined || Math.hypot(q.x - c.x, q.z - c.z) < LLUNY) || (tic + q.id) % HZ === 0)); if (!L.length || c.ws.readyState !== 1 || c.ws.bufferedAmount > 6e4) continue; const b = Buffer.allocUnsafe(1 + L.length * (BYTES + 1)); b[0] = 1; L.forEach((q, i) => { b[1 + i * (BYTES + 1)] = q.id; q.st.copy(b, 2 + i * (BYTES + 1)); }); c.ws.send(b); } for (const q of A) q.nou = false; }
}, 1000 / HZ);
setInterval(() => { for (const s of salas.values()) for (const c of s.C.values()) { c.nb = c.nj = 0; } }, 1000);
setInterval(() => { for (const s of salas.values()) for (const c of s.C.values()) { if (!c.viu) { c.ws.terminate(); continue; } c.viu = false; c.ws.ping(); } if (DADES) writeFile(DADES, JSON.stringify(rang), () => { }); }, 25000);
http.listen(PORT, () => console.log(`Barcelona Drift: servidor en el puerto ${PORT}`));
