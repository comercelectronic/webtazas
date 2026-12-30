/* Las canciones y el público grabado. Los archivos salen de musica/canciones.py y musica/grada.py.
   Se piden cuando ya se está jugando, así que no retrasan la entrada. Si alguno falla, suena la música sintetizada de sonido.js. */

/** Segundos exactos de cada vuelta: los compases que tiene, a su velocidad. */
const vuelta = (bpm, compases) => (compases * 240) / bpm;
export const DISCOS = { menu: vuelta(120, 32), calle: vuelta(142, 32), playa: vuelta(108, 24), hielo: vuelta(118, 32), metro: vuelta(146, 32), liga: vuelta(126, 32), jefe: vuelta(174, 48) };
export const GRADA = ['aplauso', 'ovacion', 'uuuh'];
/** Canción de cada pista de la Aventura. La Liga, el juego en línea y las copas llevan «liga», y los jefes «jefe». */
export const DE_PISTA = { azotea: 'calle', playa: 'playa', selva: 'playa', nieve: 'hielo', feria: 'calle', puerto: 'playa', canon: 'metro', metro: 'metro', torre: 'hielo' };
/** Cada archivo lleva .12 s del final delante y .24 s del principio detrás. Repitiendo por ahí en medio, el corte no se oye
    aunque el navegador añada unas milésimas de silencio al abrir un MP3. */
const ANTES = 0.12, CORTE = 0.18;

/** Tocadiscos: ac es el AudioContext, sal a dónde va la música y pub a dónde va el público. */
export function discos(ac, sal, pub) {
  const crudo = {}, listo = new Map(), filtro = ac.createBiquadFilter(); let quiere = '', suena = null, ritmo = 1;
  filtro.type = 'lowpass'; filtro.frequency.value = 20000; filtro.Q.value = 0.5; filtro.connect(sal);
  const baja = (k) => crudo[k] || (crudo[k] = fetch(`musica/${k}.mp3`).then((r) => { if (!r.ok) throw new Error(k); return r.arrayBuffer(); }).catch((e) => { delete crudo[k]; throw e; }));
  const abre = (k) => baja(k).then((b) => new Promise((ok, no) => { ac.decodeAudioData(b.slice(0), ok, no); }));
  /** Una canción abierta ocupa unos 20 MB: se guardan solo las dos últimas. */
  async function trae(k) { let b = listo.get(k); if (!b) b = await abre(k); listo.delete(k); listo.set(k, b); for (const q of listo.keys()) if (listo.size > 2 && q !== k && (!suena || q !== suena.k)) listo.delete(q); return b; }
  function para(t) { if (!suena) return; const { s, g } = suena; suena = null; g.gain.cancelScheduledValues(ac.currentTime); g.gain.setTargetAtTime(0, ac.currentTime, t / 3); s.stop(ac.currentTime + t * 1.6); }
  function pincha(k, b) {
    const s = ac.createBufferSource(), g = ac.createGain(), habia = !!suena, t = ac.currentTime; para(0.5); s.buffer = b; s.loop = true; s.loopStart = CORTE; s.loopEnd = CORTE + DISCOS[k]; s.playbackRate.value = ritmo;
    g.gain.setValueAtTime(habia ? 0 : 0.6, t); g.gain.linearRampToValueAtTime(1, t + (habia ? 0.35 : 0.06)); s.connect(g).connect(filtro); s.start(t + 0.02, ANTES); suena = { k, s, g };
  }
  return {
    /** Pone una canción. aviso(true) cuando empieza y aviso(false) si no se puede. */
    pon(k, aviso) {
      quiere = k; if (!k || !DISCOS[k]) { para(0.4); return; } if (suena && suena.k === k) { aviso(true); return; }
      trae(k).then((b) => { if (quiere === k && !(suena && suena.k === k)) { pincha(k, b); aviso(true); } }, () => { if (quiere === k) { para(0.4); aviso(false); } });
    },
    /** Los peloteos largos aceleran un poco la canción, como un disco. */
    corre(v) { if (Math.abs(v - ritmo) < 0.004) return; ritmo = v; if (suena) suena.s.playbackRate.setTargetAtTime(v, ac.currentTime, 0.25); },
    /** En pausa o en un cartel, la música se oye como desde otra habitación. */
    tapa(si) { filtro.frequency.setTargetAtTime(si ? 520 : 20000, ac.currentTime, si ? 0.06 : 0.12); },
    /** Va bajando lo que hará falta, sin abrirlo. */
    prepara(...l) { for (const k of l) baja(k).catch(() => {}); },
    /** Una reacción del público. Con otro tono y otro lado cada vez, para que no suene repetida. */
    publico(k, v = 1) {
      trae2(k).then((b) => { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.playbackRate.value = 0.93 + Math.random() * 0.14; g.gain.value = v; s.connect(g).connect(pub); s.start(); }, () => {});
    },
    get suena() { return suena ? suena.k : ''; }, get ritmo() { return ritmo; }, abiertas: () => [...listo.keys()],
  };
  function trae2(k) { return corto[k] || (corto[k] = abre(k).catch((e) => { delete corto[k]; throw e; })); }
}
const corto = {};
