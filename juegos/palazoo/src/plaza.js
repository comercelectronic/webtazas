/* La gente real del ranking mundial. Quien quiere salir deja una ficha en los mismos servidores públicos que se usan para encontrarse en línea
   (Nostr, avisos con etiqueta que caducan solos): apodo, personaje, trofeos y nivel. Nada más. Se lee solo al abrir el ranking.
   Lo que llega de fuera lo revisa mundo.mjs. Si no hay red o nadie contesta, el ranking sale igual con los rivales del juego. */
import * as secp from '@noble/secp256k1';
import { RELAYS } from './cita.js';
import { persona } from './mundo.mjs';
export const KIND = 30078; const TEMA = () => window.PZ_TEMA || 'palazoo-liga-1', VIDA = 60 * 864e2, te = new TextEncoder(), hex = (u) => [...u].map((v) => v.toString(16).padStart(2, '0')).join(''), bin = (h) => Uint8Array.from(h.match(/../g) || [], (v) => parseInt(v, 16)), urls = () => (window.PUENTE ? [] /* Playgama no deja hablar con servidores de fuera */ : window.PZ_CITAS || RELAYS);
/** Una clave nueva al azar. No dice nada de quien juega: solo sirve para cambiar o borrar su propia ficha. */
export const clave = () => hex(crypto.getRandomValues(new Uint8Array(32)));
/** Abre cada servidor, hace algo con él y lo cierra. fn(s, fin) recibe el servidor abierto; m, lo que llega. */
export function cada(fn, m, ms = 5000) { return Promise.all(urls().map((u) => new Promise((r) => { let s, t; const fin = () => { clearTimeout(t); try { if (s) { s.onclose = null; s.close(); } } catch (e) { /* ya estaba */ } r(); }; t = setTimeout(fin, ms); try { s = new WebSocket(u); } catch (e) { return fin(); } s.onopen = () => fn(s); s.onerror = s.onclose = fin; s.onmessage = (e) => { let d; try { d = JSON.parse(e.data); } catch (x) { return; } if (m(d, s)) fin(); }; }))); }
export async function firma(sk, kind, tags, content) { const at = Math.floor(Date.now() / 1000), k = bin(sk), pubkey = hex(secp.schnorr.getPublicKey(k)), id = new Uint8Array(await crypto.subtle.digest('SHA-256', te.encode(JSON.stringify([0, pubkey, at, kind, tags, content])))); return { id: hex(id), pubkey, created_at: at, kind, tags, content, sig: hex(await secp.schnorr.signAsync(id, k)) }; }
const manda = async (sk, content) => { try { const t = TEMA(), ev = await firma(sk, KIND, [['d', t], ['t', t], ['expiration', String(Math.floor(Date.now() / 1000) + VIDA)]], content); await cada((s) => s.send(JSON.stringify(['EVENT', ev])), (d) => d[0] === 'OK'); } catch (e) { /* otra vez será */ } };
/** Deja o cambia la ficha: { n apodo, w personaje, c trofeos, l nivel }. */
export const publica = (sk, { n, w, c, l }) => manda(sk, JSON.stringify({ n, w, c, l }));
/** Vacía la ficha: los demás dejan de verla. */
export const borra = (sk) => manda(sk, '{}');
/** Las fichas que hay ahora, una por persona, la más nueva de cada una. yo: el propio apodo, que no se repite. */
export async function lee(yo = '') {
  const t = TEMA(), got = new Map(); await cada((s) => s.send(JSON.stringify(['REQ', 'r', { kinds: [KIND], '#t': [t], since: Math.floor(Date.now() / 1000) - VIDA, limit: 500 }])), (d) => { if (d[0] === 'EVENT' && d[2] && typeof d[2].content === 'string' && d[2].content.length < 400 && /^[0-9a-f]{64}$/.test(d[2].pubkey)) { const o = got.get(d[2].pubkey); if (!o || o.at < d[2].created_at) got.set(d[2].pubkey, { at: d[2].created_at | 0, t: d[2].content }); } return d[0] === 'EOSE' || d[0] === 'CLOSED'; });
  const out = [], ya = new Set([yo.toLowerCase()]); for (const o of [...got.values()].sort((a, b) => b.at - a.at)) { let p = null; try { p = persona(JSON.parse(o.t)); } catch (e) { continue; } if (p && !ya.has(p.n.toLowerCase())) { ya.add(p.n.toLowerCase()); out.push(p); } } return out;
}
