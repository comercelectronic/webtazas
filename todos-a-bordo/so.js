// Sons fets al moment amb Web Audio: marimba, fusta i veuetes. Cap fitxer.
let ctx, sortida, actiu = true;

export const posaSo = (v) => { actiu = v; };

// S'ha de cridar des d'un gest de la persona.
export function desperta() {
  try {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const c = ctx.createDynamicsCompressor();
      sortida = ctx.createGain();
      sortida.gain.value = 0.5;
      sortida.connect(c).connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  } catch { ctx = null; }
}

function to(f, t, dura, vol, tipus = 'sine', cap = f) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = tipus;
  o.frequency.setValueAtTime(f, t);
  if (cap !== f) o.frequency.exponentialRampToValueAtTime(cap, t + dura);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dura);
  o.connect(g).connect(sortida);
  o.start(t);
  o.stop(t + dura + 0.02);
}

const marimba = (f, t, v = 0.3) => {
  to(f, t, 0.32, v);
  to(f * 4, t, 0.09, v * 0.3);
};

const sons = {
  agafa: (t) => { const f = 480 + Math.random() * 220; to(f, t, 0.08, 0.16, 'triangle', f * 1.7); to(f * 1.5, t + 0.08, 0.07, 0.1, 'triangle', f * 1.2); },
  barca: (t, k = 0) => marimba([523, 587, 659, 784, 880, 1047, 1175][k] || 523, t),
  moll: (t) => { to(210, t, 0.12, 0.35, 'triangle', 130); marimba(620, t, 0.1); },
  no: (t) => { to(190, t, 0.09, 0.22, 'triangle', 150); to(160, t + 0.1, 0.12, 0.22, 'triangle', 120); },
  plena: (t, n = 3) => [784, 988, 1175, 1480, 1760, 1976, 2349].slice(0, n).forEach((f, i) => marimba(f, t + i * 0.055, 0.2)),
  destapa: (t) => to(520, t, 0.14, 0.1, 'sine', 1100),
  guanya: (t) => [523, 659, 784, 1047, 1319].forEach((f, i) => { marimba(f, t + i * 0.1, 0.26); to(f / 2, t + i * 0.1, 0.5, 0.1, 'triangle'); }),
  perd: (t) => [440, 392, 311].forEach((f, i) => to(f, t + i * 0.17, 0.3, 0.2, 'triangle', f * 0.94)),
};

export function so(nom, k) {
  if (actiu && ctx && ctx.state === 'running') sons[nom](ctx.currentTime + 0.005, k);
}
