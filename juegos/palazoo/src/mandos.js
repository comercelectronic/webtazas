/* Teclado, ratón, mando y pantalla táctil, todo convertido en { mx, mz, hit, lob, power } y en cómo se apunta (by):
   'drag' (arrastrando desde el botón) y 'pad' (palanca derecha) traen ya la dirección en ax; con 'mouse' apunta el puntero,
   y con 'keys' o 'left' apuntan las flechas o la palanca izquierda mientras se mantiene el golpe. */
const $ = (id) => document.getElementById(id), keys = {}, stick = { x: 0, y: 0 }, tin = {}, drag = { v: null }, mouse = { x: 0, y: 0 };
const MAP = { hit: ['KeyJ', 'Space', 'Mouse', 'KeyZ', 'Enter'], lob: ['KeyK', 'Mouse2', 'KeyX'], power: ['KeyL', 'ShiftLeft', 'ShiftRight', 'KeyC'] }; let pads = {}, by = 'keys', was = false;
/** Con dos personas en el mismo teclado, cada una tiene su lado. */
const DUO = [{ mv: ['KeyA', 'KeyD', 'KeyW', 'KeyS'], hit: ['KeyF', 'Space'], lob: ['KeyG'], power: ['KeyH', 'KeyR'] }, { mv: ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'], hit: ['KeyJ', 'Comma', 'Numpad1', 'Enter'], lob: ['KeyK', 'Period', 'Numpad2'], power: ['KeyL', 'Slash', 'Numpad3', 'ShiftRight'] }];
export const gamepads = () => [...((navigator.getGamepads && navigator.getGamepads()) || [])].filter((g) => g && g.connected && g.buttons.length > 9);
export const clearKeys = () => { for (const k in keys) keys[k] = false; for (const k in tin) tin[k] = false; stick.x = stick.y = 0; drag.v = null; $('base').classList.remove('on'); for (const b of document.querySelectorAll('#btns .on')) b.classList.remove('on'); };
const SLIDE = 54; // píxeles de arrastre hasta apuntar del todo a un lado
/** cb: { live() ¿se está jugando?, any() tocar algo en una repetición → true si lo consume, esc() } */
export function initInput(canvas, cb) {
  addEventListener('keydown', (e) => { if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName) && e.code !== 'Escape') return; if (e.code === 'Escape' || e.code === 'KeyP') { if (!e.repeat && cb.esc()) e.preventDefault(); return; } if (!cb.live()) return; if (/^(Arrow|Space|Key[WASDFGHRJKLZXC]|Shift|Enter|Comma|Period|Slash|Numpad[123])/.test(e.code)) { e.preventDefault(); if (e.repeat) return; if (cb.any()) return; keys[e.code] = true; } });
  addEventListener('keyup', (e) => { keys[e.code] = false; }); addEventListener('blur', clearKeys); canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('pointerdown', (e) => { if (!cb.live() || cb.any() || e.pointerType !== 'mouse') return; mouse.x = e.clientX; mouse.y = e.clientY; keys[e.button === 2 ? 'Mouse2' : 'Mouse'] = true; }); addEventListener('pointerup', (e) => { if (e.pointerType === 'mouse') { keys.Mouse = false; keys.Mouse2 = false; } });
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { mouse.x = e.clientX; mouse.y = e.clientY; } });
  const z = $('zone'); let id = null, ox = 0, oy = 0; const R = 46, mv = (e) => { let x = e.clientX - ox, y = e.clientY - oy; const l = Math.hypot(x, y); if (l > R * 1.5) { ox += x * (1 - R * 1.5 / l); oy += y * (1 - R * 1.5 / l); x = e.clientX - ox; y = e.clientY - oy; place(); } const m = Math.max(1, Math.hypot(x, y) / R); stick.x = x / m / R; stick.y = y / m / R; $('knob').style.transform = `translate(${stick.x * R}px,${stick.y * R}px)`; }, place = () => { const r = z.getBoundingClientRect(); $('base').style.left = ox - r.left + 'px'; $('base').style.top = oy - r.top + 'px'; };
  z.addEventListener('pointerdown', (e) => { e.preventDefault(); if (!cb.live() || cb.any() || id !== null) return; id = e.pointerId; try { z.setPointerCapture(id); } catch (x) { /* nada */ } ox = e.clientX; oy = e.clientY; place(); $('base').classList.add('on'); mv(e); }); z.addEventListener('pointermove', (e) => { if (e.pointerId === id) mv(e); });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) z.addEventListener(t, (e) => { if (e.pointerId !== id) return; id = null; stick.x = stick.y = 0; $('base').classList.remove('on'); });
  for (const [i, k] of [['bH', 'hit'], ['bL', 'lob'], ['bP', 'power']]) {
    const b = $(i), set = (v) => { tin[k] = v; b.classList.toggle('on', v); }; let x0 = 0, pid = null;
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); if (!cb.live() || cb.any()) return; try { b.setPointerCapture(e.pointerId); } catch (x) { /* nada */ } pid = e.pointerId; x0 = e.clientX; if (k !== 'power') { drag.v = null; b.style.setProperty('--a', 0); } set(true); });
    if (k !== 'power') b.addEventListener('pointermove', (e) => { if (!tin[k] || e.pointerId !== pid) return; let d = e.clientX - x0; if (drag.v === null && Math.abs(d) < 7) return; if (Math.abs(d) > SLIDE) { x0 = e.clientX - Math.sign(d) * SLIDE; d = Math.sign(d) * SLIDE; } drag.v = d / SLIDE; b.style.setProperty('--a', drag.v.toFixed(2)); });
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, (e) => { if (e.pointerId === pid) { pid = null; set(false); } }); b.addEventListener('contextmenu', (e) => e.preventDefault());
  }
}
export function readInput(out = {}) {
  let x = 0, z = 0; if (keys.KeyA || keys.ArrowLeft) x--; if (keys.KeyD || keys.ArrowRight) x++; if (keys.KeyW || keys.ArrowUp) z--; if (keys.KeyS || keys.ArrowDown) z++; if (stick.x || stick.y) { const l = Math.hypot(stick.x, stick.y), k = l < .16 ? 0 : 1; x = stick.x * k; z = stick.y * k; }
  const on = {}; for (const k in MAP) on[k] = !!tin[k] || MAP[k].some((c) => keys[c]);
  const g = gamepads()[0], a = g ? pad(g, 0) : null; if (a) { if (a.mx || a.mz) { x = a.mx; z = a.mz; } for (const k in MAP) on[k] = on[k] || a[k]; out.start = a.start; }
  const now = on.hit || on.lob; if (now && !was) by = tin.hit || tin.lob ? 'drag' : keys.Mouse || keys.Mouse2 ? 'mouse' : a && (a.hit || a.lob) ? 'left' : 'keys'; was = now;
  const l = Math.hypot(x, z); if (l > 1) { x /= l; z /= l; } return Object.assign(out, { mx: x, mz: z, by: by === 'left' && a && a.ax !== null ? 'pad' : by, ax: by === 'drag' ? drag.v : by === 'left' && a ? a.ax : null }, on);
}
/** Lee un mando. */
function pad(g, i) { const p = (n) => !!(g.buttons[n] && g.buttons[n].pressed), ax = g.axes[0] || 0, ay = g.axes[1] || 0, rx = g.axes[2] || 0, o = { mx: 0, mz: 0, ax: Math.abs(rx) > .16 ? Math.max(-1, Math.min(1, rx * 1.08)) : null }; if (Math.hypot(ax, ay) > .22) { o.mx = ax; o.mz = ay; } if (p(14)) o.mx = -1; if (p(15)) o.mx = 1; if (p(12)) o.mz = -1; if (p(13)) o.mz = 1; o.hit = p(0) || p(7); o.lob = p(1) || p(6); o.power = p(2) || p(3); o.start = p(9) && !pads[i]; pads[i] = p(9); return o; }
/** Con dos jugadores: cada uno, su lado del teclado. Con un mando es para el segundo; con dos, uno cada uno. */
export function readDuo(i) {
  const m = DUO[i], o = { by: 'keys', ax: null }, l = gamepads(), g = l.length > 1 ? l[i] : i ? l[0] : null; let x = (keys[m.mv[1]] ? 1 : 0) - (keys[m.mv[0]] ? 1 : 0), z = (keys[m.mv[3]] ? 1 : 0) - (keys[m.mv[2]] ? 1 : 0); for (const k of ['hit', 'lob', 'power']) o[k] = m[k].some((c) => keys[c]); if (g) { const a = pad(g, i); if (a.mx || a.mz) { x = a.mx; z = a.mz; } if (a.hit || a.lob) { o.by = a.ax === null ? 'left' : 'pad'; o.ax = a.ax; } for (const k of ['hit', 'lob', 'power']) o[k] = o[k] || a[k]; o.start = a.start; } const n = Math.hypot(x, z); if (n > 1) { x /= n; z /= n; } o.mx = x; o.mz = z; return o;
}
export { tin, stick, keys, mouse, drag };
