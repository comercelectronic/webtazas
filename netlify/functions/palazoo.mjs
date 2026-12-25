// Palazoo: ligas de amigos y salas para jugar en directo. No tiene nada que ver con la tienda.
//
// Guarda lo mínimo: un apodo, el personaje y los puntos de la semana. Sin cuentas, correos ni chat.
// - Liga: un código de 6 letras. Cada persona solo escribe su propia ficha («l/<CÓDIGO>/<id>»), protegida
//   con una clave que genera su navegador; aquí solo se guarda el resumen de esa clave.
// - Sala: un código de 4 letras que sirve para que dos navegadores se encuentren. Después hablan entre
//   ellos y por aquí no pasa nada del partido. Caduca a los 10 minutos.
import { getStore } from '@netlify/blobs';
import { ABC, clean, short } from '../../juegos/palazoo/src/amigos.mjs';

const MAX_BODY = 24 * 1024, MAX_PEOPLE = 20, ROOM_MS = 10 * 60e3, OLD_MS = 60 * 864e5;
const ORIGINS = /^https:\/\/([a-z0-9-]+\.)*crazygames\.com$/;

const sha = async (t) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map((v) => v.toString(16).padStart(2, '0')).join('');
const newCode = (n) => [...crypto.getRandomValues(new Uint32Array(n))].map((v) => ABC[v % ABC.length]).join('');
const okKey = (k) => typeof k === 'string' && /^[a-z0-9]{16,40}$/.test(k);
const okSdp = (s) => typeof s === 'string' && s.length > 40 && s.length < 12000 && s.startsWith('v=0');

/** Lógica sin red, para poder probarla. store: { get(k), set(k, v, {onlyIfNew}), del(k), list(prefix) } */
export async function handle(store, body, now = Date.now()) {
  const bad = (status, error) => ({ status, body: { error } });
  if (!body || typeof body !== 'object') return bad(400, 'body');

  if (body.a === 'liga') {
    const me = clean(body.me); if (!me || !okKey(body.key)) return bad(400, 'me');
    let code = short(body.code, 6); if (body.code && !code) return bad(404, 'code');
    const k = await sha(body.key), mine = { ...me, k, at: now };
    if (!code) { code = newCode(6); await store.set(`l/${code}/${me.id}`, mine); return { status: 200, body: { code, gente: [me] } }; }
    const keys = (await store.list(`l/${code}/`)).slice(0, 60); let all = (await Promise.all(keys.map(async (key) => ({ key, v: await store.get(key) })))).filter((o) => o.v);
    if (!all.length) return bad(404, 'code');
    const was = all.find((o) => o.v.id === me.id);
    if (was && was.v.k !== k) return bad(403, 'key');
    // Fuera quien lleva dos meses sin aparecer.
    const old = all.filter((o) => o !== was && now - o.v.at > OLD_MS); await Promise.all(old.map((o) => store.del(o.key))); all = all.filter((o) => !old.includes(o));
    if (!was && all.length >= MAX_PEOPLE) return bad(409, 'full');
    if (was && was.v.wk === me.wk) mine.p = me.p.map((v, i) => Math.max(v, was.v.p[i] || 0));
    await store.set(`l/${code}/${me.id}`, mine);
    return { status: 200, body: { code, gente: [mine, ...all.filter((o) => o !== was).map((o) => o.v)].map(clean).filter(Boolean) } };
  }

  if (body.a === 'salir') {
    const code = short(body.code, 6), id = String(body.id || ''); if (!code || !/^[a-z0-9]{6,16}$/.test(id) || !okKey(body.key)) return bad(400, 'me');
    const key = `l/${code}/${id}`, v = await store.get(key); if (v && v.k !== await sha(body.key)) return bad(403, 'key'); if (v) await store.del(key); return { status: 200, body: { ok: true } };
  }

  // Sala. Quien invita solo reserva el código, porque lo normal es que se vaya a otra aplicación a mandarlo.
  // Quien llega deja su oferta; quien invita la contesta en cuanto vuelve, y entonces los dos están delante.
  if (body.a === 'abrir') {
    if (!okKey(body.key)) return bad(400, 'key'); const k = await sha(body.key);
    for (let i = 0; i < 6; i++) { const code = newCode(4), key = `s/${code}/a`, was = await store.get(key); if (was && now - was.at < ROOM_MS) continue; await Promise.all([store.del(`s/${code}/b`), store.del(`s/${code}/c`)]); await store.set(key, { k, at: now }); return { status: 200, body: { code } }; }
    return bad(503, 'busy');
  }
  if (/^(entrar|esperar|mirar|contestar|cerrar)$/.test(body.a)) {
    const code = short(body.code, 4); if (!code) return bad(404, 'code'); if (!okKey(body.key)) return bad(400, 'key'); const A = `s/${code}/a`, B = `s/${code}/b`, C = `s/${code}/c`, a = await store.get(A); if (!a || now - a.at > ROOM_MS) return bad(404, 'code'); const k = await sha(body.key);
    if (body.a === 'entrar') { if (!okSdp(body.sdp)) return bad(400, 'sdp'); const b = await store.get(B); if (b && b.k !== k && now - b.at < 45e3) return bad(409, 'full'); await store.set(B, { sdp: body.sdp, k, at: now, n: b ? b.n + 1 : 1 }); return { status: 200, body: { n: b ? b.n + 1 : 1 } }; }
    if (body.a === 'esperar') { const [b, c] = await Promise.all([store.get(B), store.get(C)]); if (!b || b.k !== k) return bad(409, 'full'); return { status: 200, body: { sdp: c && c.n === b.n ? c.sdp : null } }; }
    if (a.k !== k) return bad(403, 'key');
    if (body.a === 'mirar') { const b = await store.get(B); return { status: 200, body: b ? { sdp: b.sdp, n: b.n } : { sdp: null, n: 0 } }; }
    if (body.a === 'contestar') { if (!okSdp(body.sdp) || !(body.n > 0)) return bad(400, 'sdp'); await store.set(C, { sdp: body.sdp, n: body.n | 0, at: now }); return { status: 200, body: { ok: true } }; }
    await Promise.all([store.del(A), store.del(B), store.del(C)]); return { status: 200, body: { ok: true } };
  }
  return bad(400, 'a');
}

function blobs() {
  const s = getStore({ name: 'palazoo', consistency: 'strong' });
  return { get: (k) => s.get(k, { type: 'json' }), set: async (k, v, o) => { const r = await s.setJSON(k, v, o); return !r || r.modified !== false; }, del: (k) => s.delete(k), list: async (prefix) => (await s.list({ prefix })).blobs.map((b) => b.key) };
}

export default async (req) => {
  // El juego también puede estar en CrazyGames, que lo sirve desde su dominio.
  const from = req.headers.get('origin') || '', head = { 'content-type': 'application/json', 'cache-control': 'no-store', ...(ORIGINS.test(from) ? { 'access-control-allow-origin': from, 'access-control-allow-headers': 'content-type', vary: 'origin' } : {}) };
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: head });
  if (req.method !== 'POST') return new Response('{"error":"method"}', { status: 405, headers: head });
  const text = await req.text(); if (text.length > MAX_BODY) return new Response('{"error":"size"}', { status: 413, headers: head });
  let body; try { body = JSON.parse(text); } catch (e) { return new Response('{"error":"json"}', { status: 400, headers: head }); }
  try { const r = await handle(blobs(), body); return new Response(JSON.stringify(r.body), { status: r.status, headers: head }); } catch (e) { console.error('palazoo', e); return new Response('{"error":"server"}', { status: 500, headers: head }); }
};

export const config = { path: '/api/palazoo', rateLimit: { action: 'rate_limit', aggregateBy: ['ip', 'domain'], windowSize: 60, windowLimit: 120 } };
