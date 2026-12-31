/* Playgama: hace que su SDK (Bridge) se use igual que el de CrazyGames, para que el juego no tenga que saber en qué portal está.
   arranque.js lo ha iniciado antes de cargar el juego y deja en window.PUENTE el bridge y la partida guardada. Si el SDK falla, bridge es null y se juega igual, sin guardar. */
const P = window.PUENTE || null, b = P && P.bridge;
export const hay = !!P;
const quiet = (fn, otro) => { try { return fn(); } catch (e) { return otro; } };
/** La última partida guardada. Aquí no se usa la memoria del navegador: todo pasa por bridge.storage. */
let partida = P && typeof P.partida === 'string' ? P.partida : '', falta = false, reloj = 0, ido = 0;
/** El juego guarda a menudo; al portal se le manda como mucho una vez cada cuatro segundos, y siempre al salir. */
export function vuelca() { clearTimeout(reloj); reloj = 0; if (!falta || !b) return; falta = false; ido = Date.now(); quiet(() => b.storage.set(['palazoo'], [partida]).catch(() => { falta = true; })); }
export const lee = () => partida;
export function pon(t) { if (!b || P.sinLeer) return false; if (t === partida) return true; partida = t; falta = true; if (!reloj) reloj = setTimeout(vuelca, Math.max(400, 4000 - (Date.now() - ido))); return true; }
if (b) { addEventListener('pagehide', vuelca); document.addEventListener('visibilitychange', () => { if (document.hidden) vuelca(); }); }

export const idioma = () => String((b && quiet(() => b.platform.language)) || 'en');
/** Avisa cuando el portal pide parar o seguir: anuncios, cambio de pestaña o pausa del sistema. */
export const alParar = (fn) => { if (b) quiet(() => b.platform.on(b.EVENT_NAME.PAUSE_STATE_CHANGED, (v) => fn(!!v))); };
const di = (m) => { if (b) quiet(() => { const r = b.platform.sendMessage(m); if (r && r.catch) r.catch(() => { /* no todos lo escuchan */ }); }); };

/** Un anuncio a pantalla completa. El del premio solo vale si se ha visto entero. */
function anuncio(tipo, cb, sitio) {
  const a = b.advertisement, pre = tipo === 'rewarded', ev = b.EVENT_NAME[pre ? 'REWARDED_STATE_CHANGED' : 'INTERSTITIAL_STATE_CHANGED']; let visto = false, fin = false;
  const oye = (s) => { if (fin) return; if (s === 'opened') cb.adStarted(); else if (s === 'rewarded') visto = true; else if (s === 'closed' || s === 'failed') { fin = true; quiet(() => a.off(ev, oye)); if (s === 'closed' && (!pre || visto)) cb.adFinished(); else cb.adError(); } };
  a.on(ev, oye); if (pre) a.showRewarded(sitio || 'double_coins'); else a.showInterstitial(sitio || 'between_matches');
}
export const conPremio = () => !!(b && quiet(() => b.advertisement.isRewardedSupported));
/** Lo mismo que window.CrazyGames.SDK, con lo que Playgama tiene. Sin salas ni invitaciones. */
export const sdk = () => {
  if (!b) return null; const ajustes = { muteAudio: quiet(() => b.platform.isAudioEnabled) === false, disableChat: true }, tipo = quiet(() => b.device.type) || ''; let jugado = false;
  return {
    environment: 'playgama', init: async () => {},
    user: { systemInfo: { locale: idioma(), device: { type: tipo } }, getUser: null },
    game: {
      settings: ajustes, addSettingsChangeListener: (fn) => quiet(() => b.platform.on(b.EVENT_NAME.AUDIO_STATE_CHANGED, (v) => { ajustes.muteAudio = !v; fn(ajustes); })),
      loadingStart() {}, loadingStop: () => { quiet(() => b.setGameLoadingProgress(100)); di('game_ready'); },
      gameplayStart: () => { di(jugado ? 'level_resumed' : 'level_started'); jugado = true; }, gameplayStop: () => di('level_paused'), happytime: () => di('player_got_achievement'),
      /** Fin de un partido. */
      acaba: (gana) => { jugado = false; di(gana ? 'level_completed' : 'level_failed'); vuelca(); },
    },
    ad: { requestAd: (tipo, cb, sitio) => { try { anuncio(tipo, cb, sitio); } catch (e) { cb.adError(); } } },
    data: { getItem: lee, setItem: (k, t) => { if (!pon(t)) throw new Error('sin guardar'); } },
  };
};
export const progreso = (v) => { if (b) quiet(() => b.setGameLoadingProgress(v)); };
