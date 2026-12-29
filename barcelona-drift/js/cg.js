// CrazyGames SDK v3 (solo si el juego corre dentro de CrazyGames) y guardado. Fuera de ahí todo sigue funcionando con localStorage.
let K = null; const KEY = 'barcelona-drift';
export const cg = { on: false, info: null, hasAccounts: false, logged: false, mute: false, user: null, instant: false };
const go = f => { try { return K ? f(K) : undefined; } catch { return undefined; } };
export async function initCG() {
  if (!/crazygames\./.test(location.hostname + ' ' + document.referrer) && !/[?&]cg\b/.test(location.search)) return;
  try {
    await Promise.race([new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://sdk.crazygames.com/crazygames-sdk-v3.js'; s.onload = ok; s.onerror = no; document.head.append(s); }), new Promise((_, no) => setTimeout(no, 3500))]);
    const S = window.CrazyGames.SDK; await S.init(); if (S.environment === 'disabled') return; K = S; cg.on = true; cg.info = go(k => k.user.systemInfo); cg.hasAccounts = !!go(k => k.user.isUserAccountAvailable); cg.mute = !!go(k => k.game.settings?.muteAudio);
    cg.instant = !!go(k => k.game.isInstantMultiplayer); if (cg.hasAccounts) qui(await S.user.getUser().catch(() => null)); go(k => k.game.loadingStart());
  } catch { /* sin SDK */ }
}
const qui = u => { cg.logged = !!u; cg.user = /^[\w.]{3,24}$/.test(u?.username || '') ? u.username : null; };
export const onMute = f => go(k => k.game.addSettingsChangeListener?.(s => f(!!s.muteAudio)));
export const loaded = () => go(k => k.game.loadingStop()), playing = v => go(k => v ? k.game.gameplayStart() : k.game.gameplayStop()), happy = () => go(k => k.game.happytime());
export const login = async () => { try { qui(await K.user.showAuthPrompt()); } catch { /* cerró la ventana */ } return cg.logged; };
// multijugador: prueba de identidad para el servidor, sala actual (sale en la lista de amigos de CrazyGames) e invitaciones
export const token = async () => { try { return cg.logged ? await K.user.getUserToken({ signingKeyType: 'IN_GAME_AUTH' }) : null; } catch { return null; } };
export const sala = (s, priv) => go(k => s ? k.game.updateRoom({ roomId: s, isJoinable: !!priv, ...(priv ? { inviteParams: { sala: s } } : {}) }) : k.game.leftRoom());
export const convidat = () => go(k => k.game.inviteParams) || null, onConvida = f => go(k => k.game.addJoinRoomListener(f));
export const enllac = s => go(k => k.game.inviteLink({ sala: s })) || (() => { const u = new URL(location.href); u.search = ''; u.hash = ''; u.searchParams.set('sala', s); return u.href; })();
/** Anuncio con premio. Apagado en el primer lanzamiento (Basic Launch no admite anuncios): al pasar a Full Launch, poner ANUNCIS a true y ya está. */
export const ANUNCIS = false || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]anuncis\b/.test(location.search);
export const anunci = () => ANUNCIS && !!K;
/** Pide el anuncio y dice si se ha visto entero. para(true/false) calla y congela el juego mientras dura. */
export const premiat = para => new Promise(ok => { let fet = false; const fi = v => { if (fet) return; fet = true; para(false); ok(v); }; try { para(true); K.ad.requestAd('rewarded', { adStarted() { }, adFinished: () => fi(true), adError: () => fi(false) }); } catch { fi(false); } });
const parse = s => { try { return JSON.parse(s) || null; } catch { return null; } };
export function load() { let a = null, b = null; try { a = parse(localStorage.getItem(KEY)); } catch { /* bloqueado */ } b = parse(go(k => k.data.getItem(KEY)) || 'null'); return !a ? b : !b ? a : (b.tot || 0) >= (a.tot || 0) ? b : a; }
let last = ''; export function save(o) { const s = JSON.stringify(o); if (s === last) return; last = s; try { localStorage.setItem(KEY, s); } catch { /* lleno o bloqueado */ } go(k => k.data.setItem(KEY, s)); }
