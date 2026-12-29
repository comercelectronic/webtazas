// Teclado, táctil y mando. I = estado continuo; on(acción) = pulsaciones sueltas.
import { $ } from './interfaz.js';
export const I = { st: 0, gas: 0, brake: 0, drift: 0, hb: 0, nitro: 0, run: 0, x: 0, y: 0, touch: false, lx: 0, ly: 0 };
const K = new Set(), T = { gas: 0, drift: 0, hb: 0, nitro: 0, sx: 0, sy: 0, e: 0 }; let ON = () => { }, act = () => true;
const GAME = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight', 'KeyQ', 'KeyE', 'KeyC', 'KeyG', 'KeyM', 'KeyR', 'KeyH', 'KeyT', 'KeyF', 'Tab'];
const ONE = { KeyF: 'whee', KeyE: 'e', KeyC: 'cam', KeyG: 'garage', KeyM: 'map', KeyT: 'prog', KeyR: 'reset', KeyH: 'horn', Escape: 'esc', KeyP: 'esc', KeyN: 'mute' };
export function bind(on, active) {
  ON = on; act = active;
  addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey) return; if (GAME.includes(e.code) && act()) e.preventDefault(); if (e.repeat) return; K.add(e.code); on('any', e.code); if (ONE[e.code]) on(ONE[e.code]); if (e.code === 'Space') on('hb'); if (e.code.startsWith('Shift')) on('drift'); });
  addEventListener('keyup', e => { K.delete(e.code); if (e.code === 'Space') on('hbUp'); }); addEventListener('blur', () => { K.clear(); for (const k in T) T[k] = 0; });
  const hold = (id, k, dn, up) => { const b = $(id); b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture?.(e.pointerId); T[k] = 1; b.classList.add('p'); if (dn) on(dn); }); const u = e => { if (!T[k]) return; T[k] = 0; b.classList.remove('p'); if (up) on(up); }; b.addEventListener('pointerup', u); b.addEventListener('pointercancel', u); b.addEventListener('lostpointercapture', u); b.addEventListener('contextmenu', e => e.preventDefault()); };
  hold('#tG', 'gas'); hold('#tD', 'drift', 'drift'); hold('#tF', 'hb', 'hb', 'hbUp'); hold('#tN', 'nitro'); hold('#tE', 'e', 'e'); hold('#tW', 'w', 'whee');
  // palanca flotante en la mitad izquierda; arrastrar en la derecha mueve la cámara
  const c = $('#c'), S = $('#stick'), nub = S.firstElementChild; let sid = null, ox = 0, oy = 0, lid = null, px = 0, py = 0;
  c.addEventListener('pointerdown', e => { if (!act()) return; c.focus({ preventScroll: true }); if (e.pointerType === 'touch' && sid === null && e.clientX < innerWidth * .46) { sid = e.pointerId; const r = S.getBoundingClientRect(); ox = r.left + r.width / 2; oy = r.top + r.height / 2; if (Math.hypot(e.clientX - ox, e.clientY - oy) > r.width * .8) { ox = e.clientX; oy = e.clientY; } mv(e); } else if (lid === null) { lid = e.pointerId; px = e.clientX; py = e.clientY; } try { c.setPointerCapture(e.pointerId); } catch { /* nada */ } });
  const mv = e => { if (e.pointerId === sid) { const R = S.clientWidth * .42, d = Math.max(1, Math.hypot(e.clientX - ox, e.clientY - oy) / R); T.sx = (e.clientX - ox) / R / d; T.sy = (e.clientY - oy) / R / d; nub.style.transform = `translate(${T.sx * R}px,${T.sy * R}px)`; } else if (e.pointerId === lid) { I.lx += e.clientX - px; I.ly += e.clientY - py; px = e.clientX; py = e.clientY; } };
  const up = e => { if (e.pointerId === sid) { sid = null; T.sx = T.sy = 0; nub.style.transform = ''; } if (e.pointerId === lid) lid = null; }; c.addEventListener('pointermove', mv); c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
}
let gp = {}; export function read() {
  const k = (...a) => a.some(c => K.has(c)) ? 1 : 0; let x = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft'), y = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown'), g = k('KeyW', 'ArrowUp'), b = k('KeyS', 'ArrowDown'), d = k('ShiftLeft', 'ShiftRight'), h = k('Space'), n = k('KeyQ');
  if (I.touch) { const f = v => Math.sign(v) * Math.max(0, Math.abs(v) - .12) / .88; x ||= Math.max(-1, Math.min(1, f(T.sx) * 1.15)); y ||= -f(T.sy); d ||= T.drift; g ||= T.gas || T.drift || T.nitro; h ||= T.hb; n ||= T.nitro; if (T.sy > .8 && Math.abs(T.sx) < .5 && !g) b = 1; }
  const p = navigator.getGamepads ? [...navigator.getGamepads()].find(q => q?.connected && q.mapping === 'standard') : null; if (p) { const a = p.axes[0], B = i => p.buttons[i]?.pressed ? 1 : 0, dz = Math.abs(a) > .15 ? a : 0; x ||= dz; if (Math.abs(p.axes[1]) > .2) y ||= -p.axes[1]; g ||= p.buttons[7]?.value > .1 ? 1 : 0; b ||= p.buttons[6]?.value > .1 ? 1 : 0; d ||= B(5) || B(0); h ||= B(1); n ||= B(2); const e = { hb: B(1), drift: B(5) || B(0), e: B(3), whee: B(4), cam: B(11), esc: B(9), map: B(8), garage: B(12) }; for (const q in e) { if (e[q] && !gp[q]) { ON('any', 'pad'); ON(q); } if (!e[q] && gp[q] && q === 'hb') ON('hbUp'); } gp = e; }
  I.st = Math.max(-1, Math.min(1, x)); I.x = I.st; I.y = y; I.gas = g; I.brake = b; I.drift = d; I.hb = h; I.nitro = n; I.run = d; return I;
}
