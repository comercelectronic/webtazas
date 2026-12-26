/* Dónde se está jugando: la web propia, una página de Claude o CrazyGames. Idioma, enlaces, anuncios y guardado de cada sitio. */
const cg = () => (window.CrazyGames && window.CrazyGames.SDK) || null, wait = (p, ms) => Promise.race([p, new Promise((r, j) => setTimeout(() => j(new Error('tarda')), ms))]);
export const inFrame = !!(window.claude && window.claude.use) || /(^|\.)claude(usercontent)?\.(ai|com)$/.test(location.hostname);
export const portal = { sdk: null, lang: '', name: '', mute: false, board: null, api: inFrame ? '' : (document.querySelector('meta[name="palazoo:api"]') || {}).content || '' };
const quiet = (fn) => { try { const r = fn(); if (r && r.catch) r.catch(() => { /* da igual */ }); return r; } catch (e) { return undefined; } };
/** Arranca el SDK de CrazyGames si la página lo trae. onMute: el portal ha cambiado el sonido. */
export async function boot(onMute, onBoard) {
  if (inFrame && window.claude && window.claude.use) window.claude.use('room').then((r) => { portal.board = r; if (r) onBoard(); }).catch(() => { /* sin sala */ });
  const s = cg(); if (!s) return; try { await wait(s.init(), 5000); if (s.environment === 'disabled') return; portal.sdk = s; const g = s.game, u = s.user || {}; quiet(() => g.loadingStart());
    const i = u.systemInfo || (u.getSystemInfo ? await wait(u.getSystemInfo(), 1500) : null); portal.lang = i && i.locale ? String(i.locale) : 'en'; portal.mute = !!(g.settings && g.settings.muteAudio); if (g.addSettingsChangeListener) g.addSettingsChangeListener(() => { portal.mute = !!g.settings.muteAudio; onMute(); });
    const me = u.getUser ? await wait(u.getUser(), 1500).catch(() => null) : null; if (me && me.username) portal.name = String(me.username);
  } catch (e) { portal.lang = portal.lang || 'en'; }
}
export const loaded = () => { if (portal.sdk) quiet(() => portal.sdk.game.loadingStop()); };
let on = false; export function playing(v) { if (!portal.sdk || on === v) return; on = v; quiet(() => (v ? portal.sdk.game.gameplayStart() : portal.sdk.game.gameplayStop())); }
export const party = () => { if (portal.sdk) quiet(() => portal.sdk.game.happytime()); };
/** Anuncio entre partidos. El portal decide si toca; el juego sigue pase lo que pase.
    on(true) al empezar y on(false) al acabar, aunque llegue cuando ya se está jugando. */
export function ad(on) { return new Promise((r) => { const s = portal.sdk; if (!s || !s.ad) return r(); let t = setTimeout(r, 6000), seen = false; const end = () => { clearTimeout(t); if (seen) on(false); seen = false; r(); }; quiet(() => s.ad.requestAd('midgame', { adStarted: () => { clearTimeout(t); t = setTimeout(end, 9e4); seen = true; on(true); }, adFinished: end, adError: end })); }); }
export const kept = () => (portal.sdk && portal.sdk.data ? quiet(() => portal.sdk.data.getItem('palazoo')) : null);
export const keep = (t) => { if (!portal.sdk || !portal.sdk.data) return false; let ok = false; quiet(() => { portal.sdk.data.setItem('palazoo', t); ok = true; }); return ok; };
/** Sala abierta: el portal enseña el botón de invitar mientras cabe alguien y deja entrar a los amigos. */
let inRoom = ''; export function room(code, free) { const g = portal.sdk && portal.sdk.game, k = code + (free ? '+' : ''); if (!g || k === inRoom) return; inRoom = k; if (code) { quiet(() => (free ? g.showInviteButton && g.showInviteButton({ s: code }) : g.hideInviteButton && g.hideInviteButton())); quiet(() => g.updateRoom && g.updateRoom({ roomId: code, isJoinable: free, inviteParams: { s: code } })); } else { quiet(() => g.hideInviteButton && g.hideInviteButton()); quiet(() => g.leftRoom && g.leftRoom()); } }
/** Lo que trae el enlace con el que se ha entrado: a (ficha de un amigo), l (liga) y s (sala). */
export function arrival() { const o = {}; for (const [, k, v] of (location.hash || '').matchAll(/[#&]([als])=([A-Za-z0-9_-]{4,400})/g)) o[k] = v; const g = portal.sdk && portal.sdk.game; if (g && g.getInviteParam) { const s = quiet(() => g.getInviteParam('s')); if (s) o.s = String(s); } if (location.hash) quiet(() => history.replaceState(null, '', location.pathname + location.search)); return o; }
/** Enlace para compartir, o '' si aquí solo valen los códigos. En CrazyGames el enlace es solo para salas. */
export async function link(o) { if (inFrame || !/^http/.test(location.protocol)) return ''; if (portal.sdk) { if (!o.s) return ''; try { return (await wait(Promise.resolve(portal.sdk.game.inviteLink({ s: o.s })), 3000)) || ''; } catch (e) { return ''; } } return `${location.origin}${location.pathname}#${Object.entries(o).filter(([, v]) => v).map(([k, v]) => `${k}=${v}`).join('&')}`; }
/** Comparte con la hoja del móvil o copia. Devuelve 'ok', 'copia', 'nada' (cancelado) o 'no'. */
export async function send(text, touch) { if (touch && !inFrame && navigator.share) { try { await navigator.share({ text }); return 'ok'; } catch (e) { if (e && e.name === 'AbortError') return 'nada'; } } try { await navigator.clipboard.writeText(text); return 'copia'; } catch (e) { return 'no'; } }
/** Avisa cuando alguien se une a un amigo desde el portal con el juego ya abierto. */
export const onJoin = (fn) => { const g = portal.sdk && portal.sdk.game; if (g && g.addJoinRoomListener) quiet(() => g.addJoinRoomListener((p) => { if (p && p.s) fn(String(p.s)); })); };
export const instant = () => !!(portal.sdk && portal.sdk.game.isInstantMultiplayer);
