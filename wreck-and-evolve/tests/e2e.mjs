// Real browser tests. `npm run build && npm run test:e2e [name]`. Runs its own server.
import { createRequire } from 'node:module';
import { serve } from '../scripts/serve.mjs';
let pw; try { pw = await import('playwright'); } catch { pw = createRequire('/opt/node22/lib/node_modules/')('playwright'); }
const only = process.argv.slice(2), { url, close } = await serve('dist');
const browser = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--js-flags=--expose-gc'] });
const ok = (c, m) => { if (!c) throw new Error(m); };
const g = (p, f, a) => p.evaluate(f, a);
const until = (p, f, t = 25000) => p.waitForFunction(f, null, { timeout: t, polling: 100 });
const tests = {
  async 'first run drops straight into play, keys drive, things break'(p) {
    ok(await g(p, () => game.state) === 'play', 'not playing'); ok(await p.isVisible('#hint'), 'no hint');
    await p.keyboard.down('KeyW'); await until(p, () => game.sim.stats.smashed > 2); await p.keyboard.down('KeyA'); const h = await g(p, () => game.sim.p.heading); await p.waitForTimeout(1500); ok(await g(p, () => game.sim.p.heading) > h + 0.2, 'A does not steer left');
    await p.keyboard.up('KeyA'); await p.keyboard.down('ShiftLeft'); await until(p, () => game.sim.p.turbo); await p.keyboard.up('ShiftLeft'); await p.keyboard.press('Space', { delay: 200 }); await until(p, () => game.sim.ab.cd > 0 || game.sim.ab.on);
    ok(await g(p, () => ['first_movement', 'first_destruction'].every((e) => game.stats.log.some((q) => q.name === e || q.e === e || JSON.stringify(q).includes(e)))), 'analytics missing');
  },
  async 'upgrades with the number keys, evolves, keeps it after reload'(p) {
    await g(p, () => { game.sim.prof.coins = 500; }); await until(p, () => document.querySelectorAll('#quick button').length === 3); await p.keyboard.press('Digit1'); await until(p, () => Object.values(game.sim.prof.upgrades).some((v) => v > 0));
    await p.click('#quick button'); await g(p, () => { game.autoplay(true, 0.7); game.speed = 3; }); await until(p, () => game.sim.prof.level >= 3); ok(await g(p, () => game.sim.prof.vehicle !== 'racer'), 'no evolution');
    await g(p, () => game.persist()); const a = await g(p, () => JSON.stringify([game.save.data.prof.level, game.save.data.prof.vehicle])); await p.reload(); await until(p, () => window.game && game.state !== 'load'); ok(await g(p, () => game.state) === 'menu', 'returning player should see the menu'); const b = await g(p, () => JSON.stringify([game.save.data.prof.level, game.save.data.prof.vehicle])); ok(a === b, `lost progress ${a} ${b}`);
  },
  async 'pause, blur and hidden tab stop the clock; resume continues'(p) {
    const frozen = async () => { const t = await g(p, () => game.sim.time); await p.waitForTimeout(500); ok(await g(p, () => game.sim.time) === t, 'clock runs while paused'); };
    await p.keyboard.press('KeyP'); ok(await g(p, () => game.state) === 'pause', 'P'); await frozen(); await p.click('[data-a=resume]'); const t = await g(p, () => game.sim.time); await until(p, () => game.state === 'play'); await p.waitForTimeout(700); ok(await g(p, () => game.sim.time) > t, 'did not resume');
    await g(p, () => window.dispatchEvent(new Event('blur'))); ok(await g(p, () => game.state) === 'pause', 'blur'); await p.keyboard.press('Escape'); ok(await g(p, () => game.state) === 'play', 'Escape resumes');
    await g(p, () => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }); ok(await g(p, () => game.state) === 'pause', 'hidden'); await frozen();
  },
  async 'every button in every menu does something and nothing throws'(p) {
    await g(p, () => { const s = game.save.data; game.save.isNew = false; s.prof.level = 60; s.prof.vehicle = 'titan'; s.prof.coins = 1e6; s.ducks = 500; s.cleared.fill(true); s.daily.list[0].v = 1e6; game.menu(); });
    for (const a of ['garage', 'worlds', 'modes', 'missions', 'trophies', 'settings']) { await p.click(`#screen [data-a=${a}]`); ok(await g(p, () => game.ui.current) === a, a); await p.click('#screen [data-a=back]'); ok(await g(p, () => game.ui.current) === 'menu', 'back from ' + a); }
    await p.click('[data-a=garage]'); const c = await g(p, () => game.save.data.prof.coins); await p.click('[data-a=upgrade]'); ok(await g(p, () => game.save.data.prof.coins) < c, 'upgrade is free'); await p.click('[data-v=vehicles]'); await p.click('[data-a=vehicle][data-v=sofa]'); ok(await g(p, () => game.save.data.prof.vehicle) === 'sofa', 'equip');
    await p.click('.tabs [data-v=style]'); for (const s of ['wheels', 'topper', 'spoiler', 'sticker', 'trail', 'fx', 'paint']) { await p.click(`.slots [data-v=${s}]`); const d = await g(p, () => game.save.data.ducks); await p.click('.st .card:nth-child(2)'); ok(await g(p, () => game.save.data.ducks) < d, 'duck price ' + s); const e = await g(p, () => game.save.data.ducks); await p.click('.st .card:nth-child(2)'); ok(await g(p, () => game.save.data.ducks) === e, 'paid twice ' + s); }
    await p.click('[data-a=back]'); await p.click('[data-a=missions]'); const d = await g(p, () => game.save.data.ducks); await p.click('[data-a=claim]:not([disabled])'); ok(await g(p, () => game.save.data.ducks) > d, 'claim'); await p.click('[data-a=back]');
    await p.click('[data-a=settings]'); await p.click('[data-v=es]'); ok((await p.textContent('h2')) === 'Ajustes', 'Spanish'); await p.click('[data-v=low]'); ok(await g(p, () => game.view.quality) === 'low', 'quality');
  },
  async 'modes end, results show, retry works, no ad buttons without ads'(p) {
    await g(p, () => { game.save.isNew = false; game.save.data.prof.level = 12; game.act('quality', 'low'); });
    await g(p, async () => { await game.play('timetrial', 0); game.autoplay(true); game.speed = 6; });
    await until(p, () => game.state === 'results', 40000); ok(await p.isVisible('.results .hero'), 'results'); ok(await p.locator('.ad').count() === 0, 'ad button without ads'); const best = await g(p, () => game.save.data.best.timetrial); ok(best > 0, 'no record'); await p.click('[data-a=retry]'); await until(p, () => game.state === 'play' && game.sim.time < 12); ok(await g(p, () => game.save.data.best.timetrial) === best, 'record changed');
  },
  async 'boss falls, world is cleared once, next world opens'(p) {
    await g(p, () => { game.save.isNew = false; game.save.data.prof.level = 9; game.act('quality', 'low'); });
    await g(p, async () => { await game.play('campaign', 0); game.autoplay(true, 0.8); game.speed = 5; game.sim.spawnBoss(); }); await until(p, () => game.state === 'results', 45000);
    ok(await g(p, () => game.save.data.cleared[0]), 'not cleared'); const d = await g(p, () => game.save.data.ducks); await p.click('[data-a=next]'); await until(p, () => game.state === 'play'); ok(await g(p, () => game.sim.cfg.world) === 1, 'world 2'); ok(await g(p, () => game.save.data.ducks) >= d, 'ducks');
  },
  async 'battle: ten in, one out, a placing, a photo, and the menu afterwards'(p) {
    await g(p, async () => { game.save.isNew = false; game.save.data.battles = 0; await game.play('battle', 0); game.autoplay(true, 0.6); game.speed = 5; }); ok(await g(p, () => game.sim.battle.alive) === 10, 'ten'); ok(await p.isVisible('#map'), 'map'); await until(p, () => game.sim.battle.alive < 10); ok(await p.locator('#feed div').count() > 0, 'feed');
    await until(p, () => game.state === 'results', 60000); const r = await g(p, () => ({ place: game.sim.battle.place, n: game.save.data.battles, best: game.save.data.best.battle })); ok(r.place >= 1 && r.place <= 10 && r.n === 1 && r.best === r.place, JSON.stringify(r)); ok(await p.isVisible('.results .place'), 'placing'); ok(await p.isVisible('.results figure img'), 'photo'); await p.click('[data-a=menu]'); await until(p, () => game.view.staged);
  },
  async 'resizes from ultrawide to phone portrait without breaking'(p) {
    for (const [width, height] of [[1920, 600], [800, 450], [390, 844], [320, 568], [1366, 768]]) { await p.setViewportSize({ width, height }); await p.waitForTimeout(350); const r = await g(p, () => { const c = document.querySelector('#c').getBoundingClientRect(), bad = [...document.querySelectorAll('#hud button, #hud .chip')].filter((e) => e.offsetParent && getComputedStyle(e).display !== 'none').map((e) => e.getBoundingClientRect()).filter((q) => q.width && (q.left < -2 || q.right > innerWidth + 2 || q.bottom > innerHeight + 2)).length; return { w: c.width, h: c.height, a: game.view.camera.aspect, bad }; }); ok(r.w === width && r.h === height && Math.abs(r.a - width / height) < 0.01, 'canvas ' + JSON.stringify(r)); ok(r.bad === 0, `${r.bad} controls off screen at ${width}x${height}`); }
  },
  async 'broken save and blocked storage do not stop the game'(p) {
    await g(p, () => { addEventListener('pagehide', (e) => { e.stopImmediatePropagation(); localStorage.setItem('wreck-evolve', '{oops'); localStorage.setItem('wreck-evolve-backup', '[]'); }, true); }); await p.reload(); await until(p, () => window.game && game.state !== 'load'); ok(await g(p, () => ['play', 'menu'].includes(game.state)), 'state');
  },
  async 'ten worlds load twice without leaking'(p) {
    await g(p, () => { game.save.isNew = false; game.save.data.prof.level = 90; game.act('quality', 'low'); }); const lap = () => g(p, async () => { for (let w = 0; w < 10; w++) { await game.play('campaign', w); await new Promise((r) => setTimeout(r, 120)); } game.menu(); await new Promise((r) => setTimeout(r, 400)); gc?.(); const i = game.view.renderer.info; return { geo: i.memory.geometries, tex: i.memory.textures, prog: i.programs.length, heap: Math.round(performance.memory.usedJSHeapSize / 1e6) }; });
    const a = await lap(), b = await lap(), c = await lap(); console.log('   memory per lap', JSON.stringify([a, b, c])); ok(c.geo <= b.geo + 2 && c.tex <= b.tex + 2, 'GPU leak'); ok(c.heap < b.heap + 25, 'heap leak');
  },
  async 'touch: joystick drives, buttons work'(p, c) {
    const s = await c.newCDPSession(p), t = (type, pts) => s.send('Input.dispatchTouchEvent', { type, touchPoints: pts }); await t('touchStart', [{ x: 150, y: 270, id: 1 }]); await t('touchMove', [{ x: 150, y: 215, id: 1 }]); await until(p, () => Math.hypot(game.sim.p.vx, game.sim.p.vz) > 5); ok(await g(p, () => document.body.classList.contains('touch')), 'no touch layout');
    const b = await p.locator('#tTurbo').boundingBox(); ok(b && b.width > 40, 'turbo button'); await t('touchStart', [{ x: 150, y: 215, id: 1 }, { x: b.x + b.width / 2, y: b.y + b.height / 2, id: 2 }]); await until(p, () => game.controls.touchTurbo); await t('touchEnd', []); await until(p, () => !game.controls.touchTurbo); await p.screenshot({ path: process.env.SHOT ?? '/dev/null', type: 'png' }).catch(() => {});
  },
  async 'four minutes of play at 5x speed stay healthy'(p) {
    await g(p, () => { game.autoplay(true, 0.7); game.speed = 5; }); const t0 = Date.now(); while (Date.now() - t0 < 48000) { await p.waitForTimeout(4000); await g(p, () => { if (game.state === 'results') game.act(game.ui.screen.querySelector('[data-a=next]') ? 'next' : 'retry', ''); }); } const r = await g(p, () => ({ time: Math.round(game.save.data.totals.time), lvl: game.save.data.prof.level, bits: game.view.info.bits, dom: document.querySelectorAll('*').length })); console.log('   soak', JSON.stringify(r)); ok(r.time > 120 && r.lvl > 4 && r.dom < 900, JSON.stringify(r));
  },
};
let bad = 0; const list = Object.entries(tests).filter(([n]) => !only.length || only.some((o) => n.includes(o)));
const one = async ([name, f]) => { const t0 = Date.now();
  const touch = name.startsWith('touch'), c = await browser.newContext(touch ? { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true } : { viewport: { width: 640, height: 360 } }), p = await c.newPage(), errs = []; p.setDefaultTimeout(12000);
  p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (m.type() === 'error' || (m.type() === 'warning' && /THREE|shader|WebGL: INVALID/i.test(m.text()))) errs.push(m.text().slice(0, 200)); });
  try { await p.goto(url + '?debug'); await until(p, () => window.game && game.state !== 'load'); if (!name.startsWith('first')) await g(p, () => { game.act('quality', 'low'); game.ui.shut(); }); await f(p, c); ok(!errs.length, 'console: ' + errs[0]); console.log(`ok   ${name} (${((Date.now() - t0) / 1000).toFixed(0)} s)`); } catch (e) { bad++; console.log('FAIL ' + name + '\n     ' + String(e.message).split('\n')[0]); } await c.close().catch(() => {});
};
const q = [...list]; await Promise.all([0, 1, 2].map(async () => { while (q.length) await one(q.shift()); }));
await browser.close(); close(); console.log(`${list.length - bad}/${list.length} passed`); process.exit(bad ? 1 : 0);
