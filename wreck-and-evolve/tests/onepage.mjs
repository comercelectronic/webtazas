// The packed single-page build must run under a strict content policy. `node scripts/onepage.mjs && node tests/onepage.mjs`
import { createRequire } from 'node:module';
import { serve } from '../scripts/serve.mjs';
let pw; try { pw = await import('playwright'); } catch { pw = createRequire('/opt/node22/lib/node_modules/')('playwright'); }
const { url, close } = await serve('dist-onepage', { 'content-security-policy': "default-src 'none'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'" });
const b = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 640, height: 360 } }), errs = [];
p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); p.on('pageerror', (e) => errs.push(String(e)));
try { await p.goto(url + '?debug'); await p.waitForFunction(() => window.game && game.state === 'play', null, { timeout: 40000 }); await p.keyboard.down('KeyW'); await p.waitForFunction(() => game.sim.stats.smashed > 1 || game.sim.time > 6, null, { timeout: 40000 }); } catch (e) { errs.push(e.message); }
await b.close(); close(); console.log(errs.length ? 'FAIL ' + errs.slice(0, 4).join('\n') : 'ok   packed build plays under a strict policy'); process.exit(errs.length ? 1 : 0);
