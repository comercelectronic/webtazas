/* Teclado, ratón, mando y pantalla táctil, todo convertido en { mx, mz, hit, lob, smash, power } y en cómo se apunta (by):
   'drag' (arrastrando desde el botón) y 'pad' (palanca derecha) traen ya la dirección en ax; con 'mouse' apunta el puntero,
   y con 'keys' o 'left' apuntan las flechas o la palanca izquierda mientras se mantiene el golpe.
   La fuerza sube sola mientras se mantiene; tirando hacia abajo (dp, en partes de la fuerza) o con ry se rebaja y ya queda en la mano. */
const $ = (id) => document.getElementById(id), keys = {}, stick = { x: 0, y: 0 }, tin = {}, drag = { v: null }, mouse = { x: 0, y: 0 };
const MAP = { hit: ['KeyJ', 'Space', 'Mouse', 'KeyZ', 'Enter'], lob: ['KeyE', 'KeyK', 'Mouse2', 'KeyX'], smash: ['KeyF', 'KeyR', 'KeyI', 'KeyV', 'Mouse3'], power: ['KeyQ', 'KeyL', 'ShiftLeft', 'ShiftRight', 'KeyC'] }; let pads = {}, by = 'keys', was = false, ptr = false; // ptr: lo último que ha pegado es el ratón, así que también apunta con las otras teclas
/** Con dos personas en el mismo teclado, cada una tiene su lado. */
const DUO = [{ mv: ['KeyA', 'KeyD', 'KeyW', 'KeyS'], hit: ['KeyF', 'Space'], lob: ['KeyG'], smash: ['KeyT', 'KeyR'], power: ['KeyH'] }, { mv: ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'], hit: ['KeyJ', 'Comma', 'Numpad1', 'Enter'], lob: ['KeyK', 'Period', 'Numpad2'], smash: ['KeyI', 'KeyM', 'Numpad5'], power: ['KeyL', 'Slash', 'Numpad3', 'ShiftRight'] }];
export const gamepads = () => [...((navigator.getGamepads && navigator.getGamepads()) || [])].filter((g) => g && g.connected && g.buttons.length > 9);
export const clearKeys = () => { for (const k in keys) keys[k] = false; for (const k in tin) tin[k] = false; stick.x = stick.y = 0; drag.v = null; $('base').classList.remove('on'); for (const b of document.querySelectorAll('#btns .on')) b.classList.remove('on'); };
const SLIDE = 54; // píxeles de arrastre hasta apuntar del todo a un lado
const pull = { on: false, y: 0, d: 0, lag: 0, span: 1 }, grab = (y, lag, span) => Object.assign(pull, { on: false, y, d: 0, lag, span });
/** Tirar hacia abajo rebaja la fuerza. Hasta pasar un margen no cuenta, para no tocarla al apuntar. */
const tug = (y) => { if (!pull.on) { pull.y = Math.min(pull.y, y); if (y - pull.y < pull.lag) return; pull.on = true; pull.y += pull.lag; } pull.d += (pull.y - y) / pull.span; pull.y = y; };
const legs = { w: 1, r: 0 }, pair = (l, r, u, d) => [(keys[r] ? 1 : 0) - (keys[l] ? 1 : 0), (keys[d] ? 1 : 0) - (keys[u] ? 1 : 0)];
/** cb: { live() ¿se está jugando?, any() tocar algo en una repetición → true si lo consume, esc() } */
export function initInput(canvas, cb) {
  addEventListener('keydown', (e) => { if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName) && e.code !== 'Escape') return; if (e.code === 'Escape' || e.code === 'KeyP') { if (!e.repeat && cb.esc()) e.preventDefault(); return; } if (!cb.live()) return; if (/^(Arrow|Space|Key[WASDQEFGHRTJKLIMVZXC]|Shift|Enter|Comma|Period|Slash|Numpad[1235])/.test(e.code)) { e.preventDefault(); if (e.repeat) return; if (cb.any()) return; if (/^(Arrow|Space|KeyJ|Enter)/.test(e.code)) ptr = false; keys[e.code] = true; } });
  addEventListener('keyup', (e) => { keys[e.code] = false; }); addEventListener('blur', clearKeys); canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('pointerdown', (e) => { if (!cb.live() || cb.any() || e.pointerType !== 'mouse') return; mouse.x = e.clientX; mouse.y = e.clientY; grab(e.clientY, 34, 190); ptr = true; keys[['Mouse', 'Mouse3', 'Mouse2'][e.button] || 'Mouse'] = true; }); canvas.addEventListener('mousedown', (e) => { if (e.button === 1) e.preventDefault(); }); addEventListener('pointerup', (e) => { if (e.pointerType === 'mouse') { keys.Mouse = keys.Mouse2 = keys.Mouse3 = false; } });
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { mouse.x = e.clientX; mouse.y = e.clientY; if (was && by === 'mouse') tug(e.clientY); } });
  canvas.addEventListener('wheel', (e) => { if (!cb.live()) return; e.preventDefault(); if (e.deltaY && was && by === 'mouse') { pull.on = true; pull.y = mouse.y; pull.d -= Math.sign(e.deltaY) * .1; } }, { passive: false });
  const z = $('zone'); let id = null, ox = 0, oy = 0; const R = 46, mv = (e) => { let x = e.clientX - ox, y = e.clientY - oy; const l = Math.hypot(x, y); if (l > R * 1.5) { ox += x * (1 - R * 1.5 / l); oy += y * (1 - R * 1.5 / l); x = e.clientX - ox; y = e.clientY - oy; place(); } const m = Math.max(1, Math.hypot(x, y) / R); stick.x = x / m / R; stick.y = y / m / R; $('knob').style.transform = `translate(${stick.x * R}px,${stick.y * R}px)`; }, place = () => { const r = z.getBoundingClientRect(); $('base').style.left = ox - r.left + 'px'; $('base').style.top = oy - r.top + 'px'; };
  z.addEventListener('pointerdown', (e) => { e.preventDefault(); if (!cb.live() || cb.any() || id !== null) return; id = e.pointerId; try { z.setPointerCapture(id); } catch (x) { /* nada */ } ox = e.clientX; oy = e.clientY; place(); $('base').classList.add('on'); mv(e); }); z.addEventListener('pointermove', (e) => { if (e.pointerId === id) mv(e); });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) z.addEventListener(t, (e) => { if (e.pointerId !== id) return; id = null; stick.x = stick.y = 0; $('base').classList.remove('on'); });
  for (const [i, k] of [['bH', 'hit'], ['bL', 'lob'], ['bS', 'smash'], ['bP', 'power']]) {
    const b = $(i), set = (v) => { tin[k] = v; b.classList.toggle('on', v); }; let x0 = 0, pid = null;
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); if (!cb.live() || cb.any()) return; try { b.setPointerCapture(e.pointerId); } catch (x) { /* nada */ } pid = e.pointerId; x0 = e.clientX; if (k !== 'power') { grab(e.clientY, 14, 62); drag.v = null; b.style.setProperty('--a', 0); } set(true); });
    if (k !== 'power') b.addEventListener('pointermove', (e) => { if (!tin[k] || e.pointerId !== pid) return; tug(e.clientY); let d = e.clientX - x0; if (drag.v === null && Math.abs(d) < 7) return; if (Math.abs(d) > SLIDE) { x0 = e.clientX - Math.sign(d) * SLIDE; d = Math.sign(d) * SLIDE; } drag.v = d / SLIDE; b.style.setProperty('--a', drag.v.toFixed(2)); });
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, (e) => { if (e.pointerId === pid) { pid = null; set(false); } }); b.addEventListener('contextmenu', (e) => e.preventDefault());
  }
}
export function readInput(out = {}) {
  let x = 0, z = 0; if (keys.KeyA || keys.ArrowLeft) x--; if (keys.KeyD || keys.ArrowRight) x++; if (keys.KeyW || keys.ArrowUp) z--; if (keys.KeyS || keys.ArrowDown) z++; if (stick.x || stick.y) { const l = Math.hypot(stick.x, stick.y), k = l < .16 ? 0 : 1; x = stick.x * k; z = stick.y * k; }
  const on = {}; for (const k in MAP) on[k] = !!tin[k] || MAP[k].some((c) => keys[c]);
  const g = gamepads()[0], a = g ? pad(g, 0) : null; if (a) { if (a.mx || a.mz) { x = a.mx; z = a.mz; } for (const k in MAP) on[k] = on[k] || a[k]; out.start = a.start; }
  const some = (o) => o.hit || o.lob || o.smash, now = some(on); if (now && !was) { by = some(tin) ? 'drag' : keys.Mouse || keys.Mouse2 || keys.Mouse3 ? 'mouse' : a && some(a) ? 'left' : ptr ? 'mouse' : 'keys'; if (by === 'mouse' && !(keys.Mouse || keys.Mouse2 || keys.Mouse3)) grab(mouse.y, 34, 190); } if (now && !was && /keys|left/.test(by)) pull.on = false; was = now;
  const w = pair('KeyA', 'KeyD', 'KeyW', 'KeyS'), r = pair('ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'); if (!now) { legs.w = legs.w * .98 + (w[0] || w[1] ? 1 : 0); legs.r = legs.r * .98 + (r[0] || r[1] ? 1 : 0); } const wasd = legs.w >= legs.r; out.leg = wasd ? w : r; out.arm = wasd ? r : w; // con unas teclas se corre y con las otras se apunta
  out.dp = now && pull.on ? pull.d : null; pull.d = 0; out.ry = by === 'left' && a ? a.ry : 0;
  const l = Math.hypot(x, z); if (l > 1) { x /= l; z /= l; } return Object.assign(out, { mx: x, mz: z, by: by === 'left' && a && a.ax !== null ? 'pad' : by, ax: by === 'drag' ? drag.v : by === 'left' && a ? a.ax : null }, on);
}
/** Lee un mando. */
function pad(g, i) { const p = (n) => !!(g.buttons[n] && g.buttons[n].pressed), ax = g.axes[0] || 0, ay = g.axes[1] || 0, rx = g.axes[2] || 0, o = { mx: 0, mz: 0, ax: Math.abs(rx) > .16 ? Math.max(-1, Math.min(1, rx * 1.08)) : null, ry: Math.abs(g.axes[3] || 0) > .45 ? -g.axes[3] : 0 }; if (Math.hypot(ax, ay) > .22) { o.mx = ax; o.mz = ay; } if (p(14)) o.mx = -1; if (p(15)) o.mx = 1; if (p(12)) o.mz = -1; if (p(13)) o.mz = 1; o.hit = p(0) || p(7); o.lob = p(1) || p(6); o.smash = p(3) || p(5); o.power = p(2) || p(4); o.start = p(9) && !pads[i]; pads[i] = p(9); return o; }
/** Con dos jugadores: cada uno, su lado del teclado. Con un mando es para el segundo; con dos, uno cada uno. */
export function readDuo(i) {
  const m = DUO[i], o = { by: 'keys', ax: null }, l = gamepads(), g = l.length > 1 ? l[i] : i ? l[0] : null; let x = (keys[m.mv[1]] ? 1 : 0) - (keys[m.mv[0]] ? 1 : 0), z = (keys[m.mv[3]] ? 1 : 0) - (keys[m.mv[2]] ? 1 : 0); for (const k of ['hit', 'lob', 'smash', 'power']) o[k] = m[k].some((c) => keys[c]); if (g) { const a = pad(g, i); if (a.mx || a.mz) { x = a.mx; z = a.mz; } if (a.hit || a.lob || a.smash) { o.by = a.ax === null ? 'left' : 'pad'; o.ax = a.ax; o.ry = a.ry; } for (const k of ['hit', 'lob', 'smash', 'power']) o[k] = o[k] || a[k]; o.start = a.start; } const n = Math.hypot(x, z); if (n > 1) { x /= n; z /= n; } o.mx = x; o.mz = z; o.leg = [x, z]; o.arm = [x, 0]; return o; // con un solo grupo de teclas, correr hacia atrás no toca la fuerza
}
export { tin, stick, keys, mouse, drag };
