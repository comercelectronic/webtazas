/* El buzón de los amigos: la tabla de la semana se pone al día sola, sin servidor propio. Quien se apunta con tu enlace deja su ficha en tu buzón, en los
   mismos servidores públicos del ranking, y tú en el suyo. Va cifrada con una clave que sale del enlace: solo la lee quien lo tiene. Caduca a las dos semanas. */
import { firma, cada, KIND } from './plaza.js';
import { sha, hex, tema, cierra, abre } from './sobre.mjs';
const DIAS = 14 * 86400;
/** Deja mi ficha en el buzón de cada amigo. key es mi clave secreta, y no sale de aquí. */
export async function sube(key, yo, amigos, ficha) {
  try { const sk = hex(await sha('palazoo ' + key)), evs = []; for (const id of amigos.slice(0, 40)) { const t = await tema(id); evs.push(await firma(sk, KIND, [['d', t + '-' + hex(await sha(yo + id)).slice(0, 12)], ['t', t], ['expiration', String(Math.floor(Date.now() / 1000) + DIAS)]], await cierra(id, ficha))); } const n = new Map(); await cada((s) => { n.set(s, 0); for (const e of evs) s.send(JSON.stringify(['EVENT', e])); }, (d, s) => { if (d[0] === 'OK') n.set(s, n.get(s) + 1); return n.get(s) >= evs.length; }); } catch (e) { /* otra vez será */ }
}
/** Las fichas que me han dejado, la última de cada persona. */
export async function baja(yo) {
  const t = await tema(yo), got = new Map(); await cada((s) => s.send(JSON.stringify(['REQ', 'b', { kinds: [KIND], '#t': [t], since: Math.floor(Date.now() / 1000) - DIAS, limit: 80 }])), (d) => { const e = d[2]; if (d[0] === 'EVENT' && e && typeof e.content === 'string' && e.content.length < 1200 && /^[0-9a-f]{64}$/.test(e.pubkey)) { const o = got.get(e.pubkey); if (!o || o.at < e.created_at) got.set(e.pubkey, { at: e.created_at | 0, t: e.content }); } return d[0] === 'EOSE' || d[0] === 'CLOSED'; });
  return (await Promise.all([...got.values()].map((o) => abre(yo, o.t)))).filter(Boolean);
}
