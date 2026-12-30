import test from 'node:test';
import assert from 'node:assert/strict';
import Stripe from 'stripe';
import { catalogo as C } from '../netlify/functions/lib/catalogo.mjs';
import { LARGO_NOTA, PedidoMal, articulos, cuentas, menosDe, notita, puedeCobrar, rebaja, sesion } from '../netlify/functions/lib/tienda.mjs';
import { atiende, ficha } from '../netlify/functions/aviso-stripe.mjs';
import avisoStripe from '../netlify/functions/aviso-stripe.mjs';
import pagar from '../netlify/functions/pagar.mjs';

const gan = (s) => C.ganchillo.find((g) => g.slug === s).precioCent;
const env = (v) => { globalThis.Netlify = { env: { get: (k) => v[k] } }; };
const pide = (b) => new Request('https://tienda.test/api/pagar', { method: 'POST', body: typeof b === 'string' ? b : JSON.stringify(b) });

test('suma tazas y ganchillo y junta lo repetido', () => {
  const a = articulos([{ t: 'queso', p: 'volante', n: 2 }, { t: 'delfin', p: 'volante', n: 1 }, { t: null, p: 'trenza', n: 1 }]);
  assert.deepEqual(a.map((x) => [x.nombre, x.n]), [['Taza «Creo queso es amor»', 2], ['Posavasos «Flor de volantes»', 3], ['Taza «Juntos hasta delfín»', 1], ['Funda de trenzas', 1]]);
  const q = (c) => rebaja(c, 15), s = 3 * q(C.precioTazaCent) + 3 * q(gan('volante')) + q(gan('trenza')); assert.deepEqual(cuentas(a), { sin: 3 * C.precioTazaCent + 3 * gan('volante') + gan('trenza'), menos: 15, productos: s, envio: 0, total: s });
});
test('el precio que mande el navegador no cuenta', () => { assert.equal(articulos([{ t: 'queso', p: null, n: 1, precio: 1, cent: 1 }])[0].cent, C.precioTazaCent); });
test('rechaza cestas raras', () => { for (const l of [null, [], {}, [{}], [{ t: 'queso', n: 0 }], [{ t: 'queso', n: -1 }], [{ t: 'queso', n: 1.5 }], [{ t: 'queso', n: '2' }], [{ t: 'queso', n: 999 }], [{ t: 'nada', n: 1 }], [{ p: 'nada', n: 1 }], [{ t: '__proto__', n: 1 }], [{ t: 'queso', n: 15 }, { t: 'queso', p: 'pina', n: 15 }], Array(41).fill({ t: 'queso', n: 1 })]) assert.throws(() => articulos(l), PedidoMal, JSON.stringify(l)); });
test('no vende lo agotado ni lo que no tiene precio', () => { for (const c of [{ agotado: true }, { precioCent: null }]) assert.throws(() => articulos([{ p: 'pina', n: 1 }], { ...C, ganchillo: C.ganchillo.map((g) => ({ ...g, ...c })) }), PedidoMal); });
test('el pack baja más cuantas más cosas y nunca sale a pagar más por redondeo', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 9].map((n) => menosDe(n)), [0, 0, 5, 10, 15, 15]); assert.equal(rebaja(1195, 5), 1135); assert.equal(rebaja(1195, 0), 1195); for (const m of [5, 10, 15]) for (let c = 1; c < 3000; c++) assert.ok(rebaja(c, m) <= c * (100 - m) / 100);
  assert.equal(cuentas(articulos([{ t: 'queso', n: 1 }])).menos, 0); assert.equal(cuentas(articulos([{ t: 'queso', p: 'pina', n: 1 }])).menos, 5); assert.equal(cuentas(articulos([{ t: 'queso', n: 3 }])).menos, 10);
});
test('envío gratis desde 20 euros, con el descuento ya restado', () => {
  const D = { ...C, packs: [{ desde: 2, menos: 5 }], precioTazaCent: 2000, envio: { ...C.envio, precioCent: 495, gratisDesdeCent: 2000 } }, e = (c, n) => cuentas(articulos([{ t: 'queso', n }], { ...D, precioTazaCent: c }), { ...D, precioTazaCent: c }).envio;
  assert.equal(e(2000, 1), 0); assert.equal(e(1999, 1), 495); assert.equal(e(1052, 2), 495); assert.equal(e(1053, 2), 0); assert.equal(C.envio.gratisDesdeCent, 2000); assert.equal(C.envio.precioCent, 495);
});
test('lo que cobra Stripe es lo mismo que dicen las cuentas', () => {
  for (const l of [[{ t: 'queso', n: 1 }], [{ t: 'queso', p: 'pina', n: 1 }], [{ t: 'queso', p: 'pina', n: 1 }, { p: 'trenza', n: 1 }], [{ t: 'topo', n: 2 }, { t: 'hipo', p: 'salmon', n: 3 }]]) { const s = sesion(l, 'https://tienda.test'), c = cuentas(articulos(l)); assert.equal(s.line_items.reduce((a, x) => a + x.price_data.unit_amount * x.quantity, 0) + s.shipping_options[0].shipping_rate_data.fixed_amount.amount, c.total); }
});
test('la sesión solo envía a España, en euros y sin fijar métodos de pago', () => {
  const s = sesion([{ t: 'queso', p: 'pina', n: 1 }], 'https://tienda.test'); assert.match(s.line_items[0].price_data.product_data.description, /5 % menos/); assert.deepEqual(s.shipping_address_collection.allowed_countries, ['ES']); assert.equal(s.payment_method_types, undefined); assert.equal(s.mode, 'payment');
  assert.ok(s.line_items.every((l) => l.price_data.currency === 'eur')); assert.equal(s.shipping_options[0].shipping_rate_data.fixed_amount.amount, C.envio.precioCent); assert.equal(s.branding_settings.background_color, C.tazas.find((x) => x.slug === 'queso').color); assert.equal(s.branding_settings.display_name, C.marca); assert.match(s.success_url, /\{CHECKOUT_SESSION_ID\}$/);
});
test('la notita viaja con el pago, limpia y sin pasarse de larga', () => {
  const s = (n, D = C) => sesion([{ t: 'queso', n: 1 }], 'https://tienda.test', { ...D, notita: true }, n); assert.equal(s('  Un abrazo\r\ncon asa \u0000 ').metadata.nota, 'Un abrazo\ncon asa'); assert.match(s('Hola').custom_text.shipping_address.message, /quien lo va a recibir/);
  for (const n of [undefined, null, '', '   ']) assert.equal(s(n).metadata, undefined); assert.equal(s('ñ'.repeat(LARGO_NOTA)).metadata.nota.length, LARGO_NOTA); for (const n of ['a'.repeat(LARGO_NOTA + 1), 7, {}, ['a']]) assert.throws(() => s(n), PedidoMal); assert.equal(notita('Hola', { ...C, notita: false }), '');
});
test('la notita llega con el aviso del pedido', () => { assert.equal(ficha({ ...S, metadata: { nota: 'Un abrazo con asa' } }, []).nota, 'Un abrazo con asa'); assert.match(ficha({ ...S, metadata: { nota: 'x' } }, []).subject, /con notita/); assert.equal(ficha(S, []).nota, ''); });
test('con claves reales solo cobra si está abierta y completa', () => { assert.ok(puedeCobrar('rk_test_x', { ...C, abierta: false })); assert.ok(!puedeCobrar('rk_live_x', { ...C, abierta: false, falta: [] })); assert.ok(!puedeCobrar('rk_live_x', { ...C, abierta: true, falta: ['x'] })); assert.ok(puedeCobrar('rk_live_x', { ...C, abierta: true, falta: [] })); });
test('pagar responde bien sin clave, con clave real cerrada y con cestas malas', async () => {
  env({}); assert.equal((await pagar(pide({ lineas: [{ t: 'queso', n: 1 }] }))).status, 503); if (!C.abierta) { env({ STRIPE_SECRET_KEY: 'rk_live_x' }); assert.equal((await pagar(pide({ lineas: [{ t: 'queso', n: 1 }] }))).status, 503); }
  env({ STRIPE_SECRET_KEY: 'rk_test_x' }); assert.equal((await pagar(pide('esto no es json'))).status, 400); const r = await pagar(pide({ lineas: [{ t: 'nada', n: 1 }] })); assert.equal(r.status, 400); assert.match((await r.json()).error, /ya no está/);
});

const S = { id: 'cs_1', payment_status: 'paid', amount_total: 2290, customer_details: { email: 'a@b.es', phone: '+34600000000', name: 'Titular' }, collected_information: { shipping_details: { name: 'Prueba', address: { line1: 'Calle 1', line2: null, postal_code: '08001', city: 'Barcelona', state: 'Barcelona' } } } };
const juego = (bien = true) => { const m = new Map(), env = []; return { env, m, x: { stripe: { checkout: { sessions: { listLineItems: async () => ({ data: [{ quantity: 1, description: 'Taza «Creo queso es amor»' }] }) } } }, abreAlmacen: () => ({ get: async (k) => m.get(k) ?? null, set: async (k, v) => m.set(k, v) }), manda: async (f) => { env.push(f); return bien; } } }; };
const ev = (type, o = {}) => ({ type, data: { object: { ...S, ...o } } });
test('avisa una sola vez de cada pedido pagado', async () => { const j = juego(); assert.equal(await atiende(ev('checkout.session.completed'), j.x), 'avisado'); assert.equal(await atiende(ev('checkout.session.completed'), j.x), 'repetido'); assert.equal(j.env.length, 1); assert.equal(j.env[0].total, '22,90 €'); assert.equal(j.env[0].direccion, 'Calle 1\n08001 Barcelona\nBarcelona'); });
test('espera a que el pago se confirme', async () => { const j = juego(); assert.equal(await atiende(ev('checkout.session.completed', { payment_status: 'unpaid' }), j.x), 'nada'); assert.equal(await atiende(ev('checkout.session.async_payment_succeeded'), j.x), 'avisado'); assert.equal(await atiende(ev('charge.refunded'), j.x), 'nada'); });
test('si el aviso no sale, no lo da por hecho', async () => { const j = juego(false); await assert.rejects(atiende(ev('checkout.session.completed'), j.x)); assert.equal(j.m.size, 0); });
test('la ficha tiene los mismos campos que el formulario', async () => { const { readFile } = await import('node:fs/promises'), h = await readFile(new URL('../web/gracias.html', import.meta.url), 'utf8'), f = h.slice(h.indexOf('<form name="pedido"')); for (const k of Object.keys(ficha(S, []))) if (k !== 'form-name') assert.ok(f.includes(`name="${k}"`), k); });
test('el aviso exige la firma de Stripe', async () => {
  env({ STRIPE_SECRET_KEY: 'rk_test_x', STRIPE_WEBHOOK_SECRET: 'whsec_x' }); const cuerpo = JSON.stringify({ id: 'evt_1', object: 'event', type: 'charge.refunded', data: { object: { id: 'ch_1' } } }), va = (firma) => avisoStripe(new Request('https://tienda.test/api/stripe', { method: 'POST', body: cuerpo, headers: { 'stripe-signature': firma } }));
  assert.equal((await va('t=1,v1=falsa')).status, 400); assert.equal((await va(new Stripe('rk_test_x').webhooks.generateTestHeaderString({ payload: cuerpo, secret: 'whsec_x' }))).status, 200);
});
test('los packs de la portada dicen el precio que se cobra', async () => { const { readFile } = await import('node:fs/promises'), h = await readFile(new URL('../web/index.html', import.meta.url), 'utf8'), eur = (c) => (c / 100).toFixed(2).replace('.', ',') + '\u00a0€', packs = [...h.matchAll(/class="precio">([\d,]+\s€) <small>Por separado, ([\d,]+\s€)\.( Con envío gratis\.)?<\/small><\/p><button class="boton" data-pack='([^']+)'/g)]; assert.ok(packs.length); for (const [, con, sin, gratis, l] of packs) { const c = cuentas(articulos(JSON.parse(l).map((x) => ({ ...x, n: 1 })))); assert.deepEqual([con, sin, !!gratis], [eur(c.productos), eur(c.sin), c.envio === 0]); } });
test('cada taza tiene su juego de palabras y su personaje', async () => { const { readFile } = await import('node:fs/promises'), T = JSON.parse(await readFile(new URL('../datos/tazas.json', import.meta.url), 'utf8')), h = await readFile(new URL('../web/index.html', import.meta.url), 'utf8');
  for (const t of T) { assert.equal(t.frase.split(t.doble[0]).length, 2, t.slug); assert.equal(t.osea.split(t.doble[1]).length, 2, t.slug); assert.ok(t.quien && t.mantel.length === 3, t.slug); assert.ok(h.includes(`>${t.doble[0]}</b>`) && h.includes(`>${t.doble[1]}</b>`), t.slug); } });
