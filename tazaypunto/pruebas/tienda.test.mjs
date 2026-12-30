import test from 'node:test';
import assert from 'node:assert/strict';
import Stripe from 'stripe';
import { catalogo as C } from '../netlify/functions/lib/catalogo.mjs';
import { PedidoMal, articulos, cuentas, puedeCobrar, sesion } from '../netlify/functions/lib/tienda.mjs';
import { atiende, ficha } from '../netlify/functions/aviso-stripe.mjs';
import avisoStripe from '../netlify/functions/aviso-stripe.mjs';
import pagar from '../netlify/functions/pagar.mjs';

const gan = (s) => C.ganchillo.find((g) => g.slug === s).precioCent;
const env = (v) => { globalThis.Netlify = { env: { get: (k) => v[k] } }; };
const pide = (b) => new Request('https://tienda.test/api/pagar', { method: 'POST', body: typeof b === 'string' ? b : JSON.stringify(b) });

test('suma tazas y ganchillo y junta lo repetido', () => {
  const a = articulos([{ t: 'queso', p: 'volante', n: 2 }, { t: 'delfin', p: 'volante', n: 1 }, { t: null, p: 'trenza', n: 1 }]);
  assert.deepEqual(a.map((x) => [x.nombre, x.n]), [['Taza «Creo queso es amor»', 2], ['Posavasos «Flor de volantes»', 3], ['Taza «Juntos hasta delfín»', 1], ['Banda de trenzas', 1]]);
  const s = 3 * C.precioTazaCent + 3 * gan('volante') + gan('trenza'); assert.deepEqual(cuentas(a), { productos: s, envio: C.envio.precioCent, total: s + C.envio.precioCent });
});
test('el precio que mande el navegador no cuenta', () => { assert.equal(articulos([{ t: 'queso', p: null, n: 1, precio: 1, cent: 1 }])[0].cent, C.precioTazaCent); });
test('rechaza cestas raras', () => { for (const l of [null, [], {}, [{}], [{ t: 'queso', n: 0 }], [{ t: 'queso', n: -1 }], [{ t: 'queso', n: 1.5 }], [{ t: 'queso', n: '2' }], [{ t: 'queso', n: 999 }], [{ t: 'nada', n: 1 }], [{ p: 'nada', n: 1 }], [{ t: '__proto__', n: 1 }], [{ t: 'queso', n: 15 }, { t: 'queso', p: 'pina', n: 15 }], Array(41).fill({ t: 'queso', n: 1 })]) assert.throws(() => articulos(l), PedidoMal, JSON.stringify(l)); });
test('no vende lo agotado ni lo que no tiene precio', () => { for (const c of [{ agotado: true }, { precioCent: null }]) assert.throws(() => articulos([{ p: 'pina', n: 1 }], { ...C, ganchillo: C.ganchillo.map((g) => ({ ...g, ...c })) }), PedidoMal); });
test('envío gratis a partir del importe marcado', () => { const D = { ...C, envio: { ...C.envio, gratisDesdeCent: 2000 } }; assert.equal(cuentas(articulos([{ t: 'queso', n: 2 }]), D).envio, 0); assert.equal(cuentas(articulos([{ t: 'queso', n: 1 }]), D).envio, C.envio.precioCent); });
test('la sesión solo envía a España, en euros y sin fijar métodos de pago', () => {
  const s = sesion([{ t: 'queso', p: 'pina', n: 1 }], 'https://tienda.test'); assert.deepEqual(s.shipping_address_collection.allowed_countries, ['ES']); assert.equal(s.payment_method_types, undefined); assert.equal(s.mode, 'payment');
  assert.ok(s.line_items.every((l) => l.price_data.currency === 'eur')); assert.equal(s.shipping_options[0].shipping_rate_data.fixed_amount.amount, C.envio.precioCent); assert.match(s.success_url, /\{CHECKOUT_SESSION_ID\}$/);
});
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
