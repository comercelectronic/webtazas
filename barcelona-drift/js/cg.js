// CrazyGames SDK v3 (solo si el juego corre dentro de CrazyGames) y guardado. Fuera de ahí todo sigue funcionando con localStorage.
let K = null; const KEY = 'barcelona-drift';
export const cg = { on: false, info: null, hasAccounts: false, logged: false, mute: false };
const go = f => { try { return K ? f(K) : undefined; } catch { return undefined; } };
export async function initCG() {
  if (!/crazygames\./.test(location.hostname + ' ' + document.referrer) && !/[?&]cg\b/.test(location.search)) return;
  try {
    await Promise.race([new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://sdk.crazygames.com/crazygames-sdk-v3.js'; s.onload = ok; s.onerror = no; document.head.append(s); }), new Promise((_, no) => setTimeout(no, 3500))]);
    const S = window.CrazyGames.SDK; await S.init(); if (S.environment === 'disabled') return; K = S; cg.on = true; cg.info = go(k => k.user.systemInfo); cg.hasAccounts = !!go(k => k.user.isUserAccountAvailable); cg.mute = !!go(k => k.game.settings?.muteAudio);
    if (cg.hasAccounts) cg.logged = !!(await S.user.getUser().catch(() => null)); go(k => k.game.loadingStart());
  } catch { /* sin SDK */ }
}
export const onMute = f => go(k => k.game.addSettingsChangeListener?.(s => f(!!s.muteAudio)));
export const loaded = () => go(k => k.game.loadingStop()), playing = v => go(k => v ? k.game.gameplayStart() : k.game.gameplayStop()), happy = () => go(k => k.game.happytime());
export const login = async () => { try { cg.logged = !!(await K.user.showAuthPrompt()); } catch { /* cerró la ventana */ } return cg.logged; };
const parse = s => { try { return JSON.parse(s) || null; } catch { return null; } };
export function load() { let a = null, b = null; try { a = parse(localStorage.getItem(KEY)); } catch { /* bloqueado */ } b = parse(go(k => k.data.getItem(KEY)) || 'null'); return !a ? b : !b ? a : (b.tot || 0) >= (a.tot || 0) ? b : a; }
let last = ''; export function save(o) { const s = JSON.stringify(o); if (s === last) return; last = s; try { localStorage.setItem(KEY, s); } catch { /* lleno o bloqueado */ } go(k => k.data.setItem(KEY, s)); }
