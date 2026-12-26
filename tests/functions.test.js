// Proves de les Netlify Functions amb dobles en memòria de Netlify Blobs,
// Stripe i l'API de Resend. Execució: `npm test`.
const test = require('node:test');
const assert = require('node:assert');
const Module = require('module');
const fs = require('fs');
const path = require('path');

// ---------- Dobles ----------
const stores = new Map();
function fakeStore(name) {
  if (!stores.has(name)) stores.set(name, new Map());
  const data = stores.get(name);
  return {
    async get(k, opts) { if (!data.has(k)) return null; const v = data.get(k); return opts && opts.type === 'json' ? JSON.parse(v) : v; },
    async set(k, v) { data.set(k, String(v)); },
    async setJSON(k, v) { data.set(k, JSON.stringify(v)); },
    async delete(k) { data.delete(k); },
    async list({ prefix = '' } = {}) { return { blobs: [...data.keys()].filter((k) => k.startsWith(prefix)).map((key) => ({ key })) }; },
  };
}
let stripeSessions = [];
let stripeEvent = null;
const origLoad = Module._load;
Module._load = function (req, ...rest) {
  if (req === '@netlify/blobs') return { connectLambda() {}, getStore: (o) => fakeStore(typeof o === 'string' ? o : o.name) };
  if (req === 'stripe') {
    return () => ({
      checkout: { sessions: { create: async (s) => { stripeSessions.push(s); return { url: 'https://checkout.stripe.test/s' }; } } },
      webhooks: { constructEvent: () => stripeEvent },
    });
  }
  return origLoad.call(this, req, ...rest);
};
const sentEmails = [];
global.fetch = async (url, opts) => {
  const body = JSON.parse(opts.body);
  (Array.isArray(body) ? body : [body]).forEach((m) => sentEmails.push({ url, ...m }));
  return { ok: true, json: async () => ({ id: 'x' }), text: async () => '' };
};

process.env.STRIPE_SECRET_KEY = 'sk_test_x';
process.env.STRIPE_WEBHOOK_SECRET = 'whsec_x';
process.env.ADMIN_PASSWORD = 'secret';
process.env.SITE_URL = 'https://botiga.test';

const fn = (name) => require(`../netlify/functions/${name}.js`).handler;
let ipCounter = 0;
const ev = (method, body, { query, headers, ip } = {}) => ({
  httpMethod: method,
  body: body === undefined ? '' : JSON.stringify(body),
  queryStringParameters: query || {},
  headers: { 'x-nf-client-connection-ip': ip || `10.0.0.${++ipCounter}`, ...(headers || {}) },
});
const parse = (res) => JSON.parse(res.body);
const admin = { 'x-admin-password': 'secret' };
const site = require('../data/site.json');
// Les proves de pagament es fan en mode botiga; el mode aparador es prova a part.
const SITE_MODE = site.mode;
site.mode = 'botiga';

// ---------- Pagament ----------
test('checkout: cobra el preu de data/site.json, amb enviament gratuït, i agrupa per tassa i color', async () => {
  stores.clear(); stripeSessions = [];
  const items = [
    { type: 'mug', id: 'aixopluc', color: 'blau', qty: 2 },
    { type: 'mug', id: 'aixopluc', color: 'blau', qty: 1 },
    { type: 'mug', id: 'aixopluc', color: 'groc', qty: 1 },
    { id: 'niu', qty: 1 },
  ];
  // L'estoc real de data/site.json canvia amb les vendes: la prova en fixa un de prou gran.
  const blau = site.colors.find((c) => c.id === 'blau');
  const savedStock = blau.stock;
  blau.stock = 10;
  let res;
  try { res = await fn('create-checkout-session')(ev('POST', { items })); } finally { blau.stock = savedStock; }
  assert.strictEqual(res.statusCode, 200);
  const s = stripeSessions[0];
  assert.strictEqual(site.unitPriceCents, 1195);
  assert.deepStrictEqual(s.line_items.map((l) => [l.quantity, l.price_data.unit_amount]), [[3, 1195], [1, 1195], [1, 1195]]);
  assert.match(s.line_items[0].price_data.product_data.name, /aixopluc» · blau$/);
  assert.match(s.line_items[2].price_data.product_data.name, /niu» · blau$/, 'sense color, el de portada');
  assert.strictEqual(s.shipping_options[0].shipping_rate_data.fixed_amount.amount, 0);
  assert.strictEqual(s.shipping_options[0].shipping_rate_data.display_name, 'Enviament gratuït');
  assert.strictEqual(s.metadata.items, 'm:aixopluc:blau:3,m:aixopluc:groc:1,m:niu:blau:1');
  assert.match(s.success_url, /^https:\/\/botiga\.test\/gracies\//);
});

test('checkout: ofertes i packs es cobren al preu del servidor', async () => {
  stores.clear(); stripeSessions = [];
  const res = await fn('create-checkout-session')(ev('POST', { items: [
    { type: 'mug', id: 'cuca-de-llum', color: 'verd', qty: 1, price: 1 },
    { type: 'pack', id: 'casa', qty: 2 },
  ] }));
  assert.strictEqual(res.statusCode, 200);
  const [mug, pack] = stripeSessions[0].line_items;
  assert.strictEqual(mug.price_data.unit_amount, site.offers.items['cuca-de-llum']);
  assert.strictEqual(pack.quantity, 2);
  assert.strictEqual(pack.price_data.unit_amount, site.packs.find((p) => p.id === 'casa').priceCents);
  assert.ok(pack.price_data.unit_amount < 3 * site.unitPriceCents, 'el pack surt més barat');
  assert.strictEqual(stripeSessions[0].metadata.items, 'm:cuca-de-llum:verd:1,p:casa:2');
  // un color que no existeix es canvia pel de portada
  stripeSessions = [];
  await fn('create-checkout-session')(ev('POST', { items: [{ type: 'mug', id: 'caliu', color: 'lila', qty: 1 }] }));
  assert.strictEqual(stripeSessions[0].metadata.items, 'm:caliu:taronja:1');
});

test('checkout: tassa personalitzada validada al servidor', async () => {
  stores.clear(); stripeSessions = [];
  const design = { structure: 'caracter', intro: 'Soc un', word: 'garrepa', sub: 'avui convides tu, oi?', def1: 'Persona que no vol gastar ni un cèntim.', def2: '', drawing: 'regal', color: 'verd' };
  const res = await fn('create-checkout-session')(ev('POST', { items: [{ type: 'custom', design, qty: 2 }] }));
  assert.strictEqual(res.statusCode, 200);
  const l = stripeSessions[0].line_items[0];
  assert.deepStrictEqual([l.quantity, l.price_data.unit_amount], [2, site.customPriceCents]);
  assert.match(l.price_data.product_data.name, /Soc un garrepa/);
  assert.match(l.price_data.product_data.description, /dibuix: regal · darrere: 1\. Persona/);
  assert.strictEqual(stripeSessions[0].metadata.items, 'c:1:2');
  assert.strictEqual(JSON.parse(stripeSessions[0].metadata.personalitzada_1).word, 'garrepa');

  const bad = (d) => fn('create-checkout-session')(ev('POST', { items: [{ type: 'custom', design: { ...design, ...d }, qty: 1 }] }));
  assert.strictEqual((await bad({ word: '' })).statusCode, 400);
  assert.strictEqual((await bad({ structure: 'inventada' })).statusCode, 400);
  assert.strictEqual((await bad({ word: 'visita www.spam.com' })).statusCode, 400);
  assert.strictEqual((await bad({ word: 'subnormal' })).statusCode, 400);
  assert.strictEqual((await bad({ word: '<script>' })).statusCode, 400);
  // camps llargs es retallen i dibuixos desconeguts es descarten
  stripeSessions = [];
  await bad({ word: 'paraula llarga '.repeat(20), drawing: 'no-existeix' });
  const saved = JSON.parse(stripeSessions[0].metadata.personalitzada_1);
  assert.strictEqual(saved.word.length, 28);
  assert.strictEqual(saved.drawing, '');
});

test('checkout: en mode aparador no es pot pagar a la web', async () => {
  site.mode = 'aparador';
  try {
    const res = await fn('create-checkout-session')(ev('POST', { items: [{ id: 'niu', qty: 1 }] }));
    assert.strictEqual(res.statusCode, 403);
    assert.match(parse(res).error, /Instagram/);
  } finally { site.mode = 'botiga'; }
  assert.ok(['aparador', 'botiga', undefined].includes(SITE_MODE));
});

test('checkout: rebutja productes desconeguts, limita quantitats i respecta l\'estoc', async () => {
  stores.clear(); stripeSessions = [];
  assert.strictEqual((await fn('create-checkout-session')(ev('POST', { items: [{ id: 'fals', qty: 1 }] }))).statusCode, 400);
  const niuColor = site.colors.find((c) => c.id === require('../data/catalog.json').find((p) => p.slug === 'niu').defaultColor);
  const savedStock = niuColor.stock;
  niuColor.stock = 999;
  try {
    await fn('create-checkout-session')(ev('POST', { items: [{ id: 'niu', qty: 999 }] }));
  } finally { niuColor.stock = savedStock; }
  assert.strictEqual(stripeSessions[0].line_items[0].quantity, site.maxQtyPerItem);
  await fakeStore('stock').set('niu', '2');
  const res = await fn('create-checkout-session')(ev('POST', { items: [{ id: 'niu', qty: 3 }] }));
  assert.strictEqual(res.statusCode, 409);
  assert.match(parse(res).error, /Només queden 2/);
});

test('checkout: estoc per colors compartit entre tasses, packs i personalitzades', async () => {
  stores.clear(); stripeSessions = [];
  const blau = site.colors.find((c) => c.id === 'blau');
  const saved = blau.stock;
  try {
    blau.stock = 3;
    const ok = await fn('create-checkout-session')(ev('POST', { items: [{ id: 'niu', qty: 1, color: 'blau' }, { id: 'caliu', qty: 2, color: 'blau' }] }));
    assert.strictEqual(ok.statusCode, 200);
    const tooMany = await fn('create-checkout-session')(ev('POST', { items: [{ id: 'niu', qty: 2, color: 'blau' }, { id: 'caliu', qty: 2, color: 'blau' }] }));
    assert.strictEqual(tooMany.statusCode, 409);
    assert.match(parse(tooMany).error, /Només queden 3 tasses de color blau/);
    blau.stock = 0;
    const out = await fn('create-checkout-session')(ev('POST', { items: [{ type: 'custom', qty: 1, design: { structure: 'ets', word: 'garrepa', color: 'blau' } }] }));
    assert.strictEqual(out.statusCode, 409);
    assert.match(parse(out).error, /exhaurit/);
  } finally { blau.stock = saved; }
  assert.ok(!site.colors.some((c) => c.id === 'blau-mari'), 'el proveïdor no té blau marí');
});

test('webhook: descompta estoc i compta vendes una sola vegada encara que Stripe el reenviï', async () => {
  stores.clear();
  await fakeStore('stock').set('niu', '10');
  stripeEvent = { type: 'checkout.session.completed', data: { object: { id: 'cs_1', payment_status: 'paid', metadata: { items: 'niu:3,arrel:1' } } } };
  const hook = fn('stripe-webhook');
  await hook(ev('POST', {}, { headers: { 'stripe-signature': 's' } }));
  await hook(ev('POST', {}, { headers: { 'stripe-signature': 's' } }));
  assert.strictEqual(await fakeStore('stock').get('niu'), '7');
  assert.strictEqual(await fakeStore('stock').get('arrel'), null);
  assert.deepStrictEqual(await fakeStore('sales').get('counts', { type: 'json' }), { niu: 3, arrel: 1 });
  // format nou: tasses amb color, packs (compten cada tassa) i personalitzades (no compten)
  stripeEvent = { type: 'checkout.session.completed', data: { object: { id: 'cs_3', payment_status: 'paid', metadata: { items: 'm:niu:blau:1,p:casa:1,c:1:4' } } } };
  await hook(ev('POST', {}, { headers: { 'stripe-signature': 's' } }));
  assert.strictEqual(await fakeStore('stock').get('niu'), '5');
  assert.deepStrictEqual(await fakeStore('sales').get('counts', { type: 'json' }), { niu: 5, arrel: 2, aixopluc: 1 });
  stripeEvent = { type: 'checkout.session.completed', data: { object: { id: 'cs_2', payment_status: 'unpaid', metadata: { items: 'niu:1' } } } };
  await hook(ev('POST', {}, { headers: { 'stripe-signature': 's' } }));
  assert.strictEqual(await fakeStore('stock').get('niu'), '5');
});

test('store-data: "més venuts" només apareix amb vendes reals d\'almenys 3 tasses', async () => {
  stores.clear();
  await fakeStore('sales').setJSON('counts', { niu: 3, arrel: 1 });
  assert.deepStrictEqual(parse(await fn('store-data')(ev('GET'))).bestsellers, []);
  await fakeStore('sales').setJSON('counts', { niu: 3, arrel: 1, caliu: 5 });
  assert.deepStrictEqual(parse(await fn('store-data')(ev('GET'))).bestsellers, ['caliu', 'niu', 'arrel']);
});

// ---------- Valoracions ----------
const review = (extra) => ({ slug: 'caliu', name: 'Marta', rating: 5, comment: 'Una tassa preciosa, la regalaré.', startedAt: Date.now() - 10000, ...extra });

test('valoracions: res es publica sense moderació i la mitjana es calcula de valoracions reals', async () => {
  stores.clear();
  const reviews = fn('reviews');
  const empty = parse(await reviews(ev('GET', undefined, { query: { slug: 'caliu' } })));
  assert.deepStrictEqual([empty.count, empty.average, empty.reviews.length], [0, null, 0]);

  assert.strictEqual((await reviews(ev('POST', review()))).statusCode, 202);
  assert.strictEqual((await reviews(ev('POST', review({ name: 'Pau', rating: 4 })))).statusCode, 202);
  assert.strictEqual(parse(await reviews(ev('GET', undefined, { query: { slug: 'caliu' } }))).count, 0, 'les pendents no es mostren');

  const adminFn = fn('admin-reviews');
  assert.strictEqual((await adminFn(ev('GET'))).statusCode, 401);
  const { pending } = parse(await adminFn(ev('GET', undefined, { headers: admin })));
  assert.strictEqual(pending.length, 2);
  for (const r of pending) await adminFn(ev('POST', { action: 'approve', id: r.id }, { headers: admin }));

  const pub = parse(await reviews(ev('GET', undefined, { query: { slug: 'caliu' } })));
  assert.deepStrictEqual([pub.count, pub.average], [2, 4.5]);
  assert.ok(!('ipHash' in pub.reviews[0]));
  const data = parse(await fn('store-data')(ev('GET')));
  assert.deepStrictEqual(data.ratings.caliu, { count: 2, average: 4.5 });
  assert.strictEqual(data.latest.length, 2);

  await adminFn(ev('POST', { action: 'delete', slug: 'caliu', id: pub.reviews[0].id }, { headers: admin }));
  assert.strictEqual(parse(await reviews(ev('GET', undefined, { query: { slug: 'caliu' } }))).count, 1);
});

test('valoracions: protecció contra spam i abusos', async () => {
  stores.clear();
  const reviews = fn('reviews');
  const countPending = async () => (await fakeStore('reviews').list({ prefix: 'pending/' })).blobs.length;

  await reviews(ev('POST', review({ website: 'http://spam' })));
  await reviews(ev('POST', review({ startedAt: Date.now() })));
  assert.strictEqual(await countPending(), 0, 'paranys de robots: no es desa res');

  assert.strictEqual((await reviews(ev('POST', review({ comment: 'Compra a www.ofertes.com ara mateix' })))).statusCode, 400);
  assert.strictEqual((await reviews(ev('POST', review({ comment: 'curt' })))).statusCode, 400);
  assert.strictEqual((await reviews(ev('POST', review({ rating: 9 })))).statusCode, 400);

  const ip = '192.168.1.1';
  assert.strictEqual((await reviews(ev('POST', review(), { ip }))).statusCode, 202);
  assert.strictEqual((await reviews(ev('POST', review(), { ip }))).statusCode, 409, 'una valoració per tassa i visitant');
  for (const slug of ['niu', 'arrel', 'deler', 'solell']) await reviews(ev('POST', review({ slug }), { ip }));
  assert.strictEqual((await reviews(ev('POST', review({ slug: 'rosada' }), { ip }))).statusCode, 429, 'màxim 5 al dia');

  await reviews(ev('POST', review({ slug: 'bonanca', comment: 'Ets un subnormal, quina tassa més lletja' })));
  const { pending } = parse(await fn('admin-reviews')(ev('GET', undefined, { headers: admin })));
  assert.ok(pending.find((p) => p.slug === 'bonanca').flags.includes('possible contingut ofensiu'));
});

// ---------- Newsletter ----------
const subscribe = (email, extra) => ({ action: 'subscribe', email, consent: true, source: 'inici', startedAt: Date.now() - 5000, ...extra });

test('newsletter: no simula res si el correu no està configurat', async () => {
  stores.clear();
  delete process.env.RESEND_API_KEY;
  const res = await fn('newsletter')(ev('POST', subscribe('a@exemple.cat')));
  assert.strictEqual(res.statusCode, 503);
  assert.strictEqual((await fakeStore('newsletter').list({ prefix: 'sub/' })).blobs.length, 0);
});

test('newsletter: doble confirmació, registre del consentiment i baixa', async () => {
  stores.clear(); sentEmails.length = 0;
  process.env.RESEND_API_KEY = 're_x';
  process.env.NEWSLETTER_FROM = 'El Glopet <hola@exemple.cat>';
  const nl = fn('newsletter');

  assert.strictEqual((await nl(ev('POST', subscribe('A@Exemple.cat', { consent: false })))).statusCode, 400, 'cal consentiment explícit');
  assert.strictEqual((await nl(ev('POST', subscribe('A@Exemple.cat')))).statusCode, 200);
  assert.strictEqual(sentEmails.length, 1);
  const link = sentEmails[0].html.match(/https:\/\/botiga\.test\/newsletter\/confirmar\/\?id=([a-f0-9]+)&amp;t=([a-f0-9]+)/);
  assert.ok(link, 'el correu porta l\'enllaç de confirmació');
  const [, id, t] = link;

  const rec = await fakeStore('newsletter').get(`sub/${id}`, { type: 'json' });
  assert.strictEqual(rec.status, 'pending');
  assert.strictEqual(rec.email, 'a@exemple.cat');
  assert.strictEqual(rec.consent.source, 'inici');
  assert.strictEqual(rec.consent.text, site.newsletterConsent.text);
  assert.match(rec.consent.at, /^\d{4}-\d\d-\d\dT/);
  assert.ok(rec.consent.ipHash && !rec.consent.ipHash.includes('10.0.0'));

  assert.strictEqual((await nl(ev('POST', { action: 'confirm', id, t: 'f'.repeat(48) }))).statusCode, 400);
  assert.strictEqual((await nl(ev('POST', { action: 'confirm', id, t }))).statusCode, 200);
  const confirmed = await fakeStore('newsletter').get(`sub/${id}`, { type: 'json' });
  assert.strictEqual(confirmed.status, 'confirmed');
  assert.ok(confirmed.confirmedAt);

  await nl(ev('POST', subscribe('a@exemple.cat')));
  assert.strictEqual(sentEmails.length, 1, 'ja confirmada: no s\'envia res i la resposta no ho revela');

  sentEmails.length = 0;
  const adminNl = fn('admin-newsletter');
  const list = parse(await adminNl(ev('GET', undefined, { headers: admin })));
  assert.strictEqual(list.subscribers.length, 1);
  await nl(ev('POST', subscribe('b@exemple.cat')));
  sentEmails.length = 0;
  const sent = parse(await adminNl(ev('POST', { action: 'send', subject: 'Novetats', body: 'Hem tret tasses noves.' }, { headers: admin })));
  assert.deepStrictEqual([sent.sent, sentEmails.length], [1, 1], 'només s\'envia a persones confirmades');
  const msg = sentEmails[0];
  assert.match(msg.html, /newsletter\/baixa\/\?id=/);
  assert.match(msg.headers['List-Unsubscribe'], /action=unsubscribe/);
  assert.strictEqual(msg.headers['List-Unsubscribe-Post'], 'List-Unsubscribe=One-Click');

  const oneClick = new URL(msg.headers['List-Unsubscribe'].slice(1, -1));
  const res = await nl({ ...ev('POST'), queryStringParameters: Object.fromEntries(oneClick.searchParams) });
  assert.strictEqual(res.statusCode, 200);
  const after = await fakeStore('newsletter').get(`sub/${id}`, { type: 'json' });
  assert.deepStrictEqual(Object.keys(after).sort(), ['status', 'unsubscribedAt'], 'en donar-se de baixa s\'esborra l\'adreça');
});

test('newsletter: límit d\'intents i paranys de robots', async () => {
  stores.clear(); sentEmails.length = 0;
  const nl = fn('newsletter');
  await nl(ev('POST', subscribe('robot@exemple.cat', { website: 'x' })));
  await nl(ev('POST', subscribe('robot2@exemple.cat', { startedAt: Date.now() })));
  assert.strictEqual(sentEmails.length, 0);
  const ip = '172.16.0.9';
  for (let i = 0; i < 5; i++) await nl(ev('POST', subscribe(`p${i}@exemple.cat`), { ip }));
  assert.strictEqual((await nl(ev('POST', subscribe('p9@exemple.cat'), { ip }))).statusCode, 429);
});

test('administració: contrasenya obligatòria a totes les funcions', async () => {
  for (const name of ['admin-reviews', 'admin-newsletter', 'admin-stock']) {
    assert.strictEqual((await fn(name)(ev('GET', undefined, { headers: { 'x-admin-password': 'dolenta' } }))).statusCode, 401, name);
  }
  const res = await fn('admin-stock')(ev('POST', { slug: 'niu', stock: 4 }, { headers: admin }));
  assert.strictEqual(parse(res).stock.niu, 4);
  const cleared = await fn('admin-stock')(ev('POST', { slug: 'niu', stock: null }, { headers: admin }));
  assert.strictEqual(parse(cleared).stock.niu, null);
});

test('instagram: només publica el que està aprovat i toca, una vegada, i sense claus no fa res', async () => {
  const queue = require('../data/instagram.json');
  // Les proves controlen elles mateixes què està aprovat (la cua real pot tenir publicacions aprovades i vençudes).
  const realApproval = queue.posts.map((p) => p.approved);
  const realReelApproval = (queue.reels || []).map((r) => r.approved);
  (queue.reels || []).forEach((r) => { r.approved = false; });
  const { pickDue, LATE_LIMIT_MS } = require('../netlify/functions/lib/instagram');
  const now = Date.parse('2026-12-01T12:00:00Z');
  const posts = [
    { id: 'futur', approved: true, publishAt: '2026-12-02T12:00:00Z' },
    { id: 'no-aprovat', approved: false, publishAt: '2026-11-30T12:00:00Z' },
    { id: 'massa-tard', approved: true, publishAt: new Date(now - LATE_LIMIT_MS - 1000).toISOString() },
    { id: 'toca-b', approved: true, publishAt: '2026-12-01T11:00:00Z' },
    { id: 'toca-a', approved: true, publishAt: '2026-12-01T10:00:00Z' },
  ];
  const r = pickDue(posts, {}, now);
  assert.strictEqual(r.due.id, 'toca-a');
  assert.deepStrictEqual(r.late, ['massa-tard']);
  assert.strictEqual(pickDue(posts, { 'toca-a': {}, 'toca-b': {} }, now).due, null);

  // La cua del repositori: dates vàlides, sense identificadors repetits, aprovació explícita (true/false).
  assert.ok(queue.posts.length > 0);
  assert.strictEqual(new Set(queue.posts.map((p) => p.id)).size, queue.posts.length);
  for (const p of queue.posts) {
    assert.ok(typeof p.approved === 'boolean', p.id);
    assert.ok(Number.isFinite(Date.parse(p.publishAt)) && /[+-]\d\d:\d\d$|Z$/.test(p.publishAt), `${p.id}: data amb zona horària`);
  }
  for (const p of queue.posts) {
    assert.ok(p.caption.length <= 2200 && (p.caption.match(/#/g) || []).length <= 30, p.id);
    assert.ok(p.images.length >= 1 && p.images.length <= 10, p.id);
    for (const img of p.images) assert.ok(require('fs').existsSync(require('path').join(__dirname, '..', img)) && /\.jpe?g$/.test(img), img);
  }

  queue.posts.forEach((p) => { p.approved = false; });
  const mod = await import('../netlify/functions/instagram-publish.mjs');
  // Sense token, la funció no toca res; amb token, provem la feina amb el magatzem fals.
  const handler = async () => (process.env.IG_ACCESS_TOKEN ? mod.run(fakeStore('instagram')) : mod.default());
  const body = async (res) => res.text();
  delete process.env.IG_USER_ID; delete process.env.IG_ACCESS_TOKEN;
  // Interruptor de pausa a data/instagram.json.
  const savedPaused = queue.paused;
  queue.paused = true;
  assert.strictEqual(await body(await mod.default()), 'paused');
  queue.paused = false;
  assert.strictEqual(await body(await handler()), 'not configured');
  queue.paused = savedPaused;

  // Amb el token i una publicació aprovada que toca: crea el carrusel i publica.
  // L'identificador del compte es demana a l'API si no hi ha IG_USER_ID.
  const calls = [];
  const realFetch = global.fetch;
  global.fetch = async (url, opts = {}) => {
    const u = String(url);
    calls.push({ url: u, body: opts.body ? Object.fromEntries(new URLSearchParams(String(opts.body))) : null });
    let data = { id: `c${calls.length}` };
    if (u.includes('refresh_access_token')) data = { access_token: 'token-nou', expires_in: 5184000 };
    else if (u.includes('/me?')) data = { user_id: '1784', username: 'elglopet' };
    else if (u.includes('status_code')) data = { status_code: 'FINISHED' };
    else if (u.includes('media_publish')) data = { id: 'media-1' };
    return { ok: true, json: async () => data };
  };
  process.env.IG_ACCESS_TOKEN = 'token-vell';
  const savedIgUserId = queue.igUserId;
  delete queue.igUserId;
  const post = queue.posts[0];
  const saved = { approved: post.approved, publishAt: post.publishAt };
  post.approved = true;
  post.publishAt = new Date(Date.now() - 3600 * 1000).toISOString();
  try {
    assert.strictEqual(await body(await handler()), `published ${post.id}`);
    const creates = calls.filter((c) => c.url.endsWith('/1784/media'));
    assert.strictEqual(creates.length, post.images.length + 1);
    assert.strictEqual(creates[0].body.image_url, 'https://botiga.test' + post.images[0]);
    assert.strictEqual(creates.at(-1).body.media_type, 'CAROUSEL');
    assert.strictEqual(creates.at(-1).body.caption, post.caption);
    assert.strictEqual(creates.at(-1).body.access_token, 'token-nou');
    assert.ok(calls.some((c) => c.url.endsWith('/1784/media_publish')));
    // La següent execució no la torna a publicar.
    assert.strictEqual(await body(await handler()), 'nothing due');
    // Una publicació que ja és al compte (mateix text) no es torna a publicar.
    const post3 = queue.posts[2];
    const saved3 = { approved: post3.approved, publishAt: post3.publishAt };
    post3.approved = true;
    post3.publishAt = new Date(Date.now() - 600 * 1000).toISOString();
    const before = calls.length;
    const listFetch = global.fetch;
    global.fetch = async (url, opts) => (String(url).includes('/1784/media?')
      ? { ok: true, json: async () => ({ data: [{ id: 'ja-hi-era', caption: `  ${post3.caption.replace(/\n/g, ' \n')}  ` }] }) }
      : listFetch(url, opts));
    assert.strictEqual(await body(await handler()), `already ${post3.id}`);
    assert.ok(!calls.slice(before).some((c) => c.url.endsWith('/media_publish')), 'no publica res');
    global.fetch = listFetch;
    // Si se n'han acumulat, la següent espera 6 hores des de l'última publicació.
    const post5 = queue.posts[4];
    const saved5 = { approved: post5.approved, publishAt: post5.publishAt };
    post5.approved = true;
    post5.publishAt = new Date(Date.now() - 120 * 1000).toISOString();
    assert.strictEqual(await body(await handler()), 'waiting gap');
    Object.assign(post5, saved5);
    // Una publicació que s'havia quedat «publicant» (p. ex. temps esgotat) no es repeteix sola.
    const db0 = fakeStore('instagram');
    const pub = await db0.get('published', { type: 'json' });
    const post4 = queue.posts[3];
    const saved4 = { approved: post4.approved, publishAt: post4.publishAt };
    post4.approved = true;
    post4.publishAt = new Date(Date.now() - 300 * 1000).toISOString();
    await db0.setJSON('published', { ...pub, [post4.id]: { status: 'publishing', at: new Date().toISOString() } });
    assert.strictEqual(await body(await handler()), 'nothing due');
    // Si Blobs no deixa anotar «publicant», no es publica.
    const old = Object.fromEntries(Object.entries(pub).map(([k, v]) => [k, { ...v, at: '2000-01-01T00:00:00Z' }]));
    await db0.setJSON('published', old);
    const realSet = db0.setJSON;
    const failingStore = { ...db0, setJSON: async () => { throw new Error('blobs caigut'); } };
    const before2 = calls.length;
    assert.strictEqual((await mod.run(failingStore)).status, 500);
    assert.ok(!calls.slice(before2).some((c) => c.url.endsWith('/media_publish') || (c.url.endsWith('/media') && c.body)), 'res creat');
    db0.setJSON = realSet;
    Object.assign(post3, saved3); Object.assign(post4, saved4);
    // Si canvies el token a Netlify, el renovat que hi havia a Blobs es descarta.
    const ig = require('../netlify/functions/lib/instagram');
    const db = fakeStore('instagram');
    assert.strictEqual(await ig.currentToken(db), 'token-nou');
    process.env.IG_ACCESS_TOKEN = '  "IGtoken-canviat"\n';
    assert.strictEqual(ig.envToken(), 'IGtoken-canviat');
    const seen = [];
    const prevFetch = global.fetch;
    global.fetch = async (url) => { seen.push(String(url)); return { ok: false, json: async () => ({ error: { message: 'too new' } }) }; };
    assert.strictEqual(await ig.currentToken(db), 'IGtoken-canviat');
    assert.ok(seen[0].includes('IGtoken-canviat'));
    global.fetch = prevFetch;
    assert.match(ig.describeToken('EAAxyz'), /unificat/);
    // Un token dolent no peta: queda registrat com a error.
    global.fetch = async () => ({ ok: false, status: 400, json: async () => ({ error: { message: 'Invalid OAuth access token' } }) });
    assert.strictEqual((await handler()).status, 500);
  } finally {
    Object.assign(post, saved);
    queue.igUserId = savedIgUserId;
    global.fetch = realFetch;
    delete process.env.IG_USER_ID; delete process.env.IG_ACCESS_TOKEN;
  }

  // Token d'inici de sessió unificat (EA…): graph.facebook.com, compte de data/instagram.json, sense renovació.
  assert.ok(/^\d+$/.test(queue.igUserId));
  const fbCalls = [];
  global.fetch = async (url, opts = {}) => {
    const u = String(url);
    fbCalls.push({ url: u, body: opts.body ? Object.fromEntries(new URLSearchParams(String(opts.body))) : null });
    let data = { id: `c${fbCalls.length}` };
    if (u.includes('fields=id%2Cusername') || u.includes('fields=id,username')) data = { id: queue.igUserId, username: 'elglopet' };
    else if (u.includes('status_code')) data = { status_code: 'FINISHED' };
    else if (u.includes('media_publish')) data = { id: 'media-2' };
    return { ok: true, json: async () => data };
  };
  process.env.IG_ACCESS_TOKEN = 'EAGtest';
  stores.delete('instagram');
  const post2 = queue.posts[1];
  const saved2 = { approved: post2.approved, publishAt: post2.publishAt };
  post2.approved = true;
  post2.publishAt = new Date(Date.now() - 1800 * 1000).toISOString();
  try {
    assert.strictEqual(await body(await handler()), `published ${post2.id}`);
    assert.ok(fbCalls.every((c) => c.url.startsWith('https://graph.facebook.com/')), 'tot va a graph.facebook.com');
    assert.ok(!fbCalls.some((c) => c.url.includes('refresh_access_token')), 'no es renova');
    assert.ok(fbCalls.some((c) => c.url.endsWith(`/${queue.igUserId}/media`) && c.body.image_url === 'https://botiga.test' + post2.images[0]));
    assert.ok(fbCalls.some((c) => c.url.endsWith(`/${queue.igUserId}/media_publish`)));
  } finally {
    Object.assign(post2, saved2);
    global.fetch = realFetch;
    delete process.env.IG_ACCESS_TOKEN;
    queue.posts.forEach((p, i) => { p.approved = realApproval[i]; });
    (queue.reels || []).forEach((r, i) => { r.approved = realReelApproval[i]; });
  }
});

test('configurador: emoticones, dibuixos nous i filtre de paraules senceres', () => {
  const { validateDesign } = require('../netlify/functions/lib/cart');
  const { check } = require('../netlify/functions/lib/moderation');
  const cfg = require('../data/configurator.json');
  const base = { structure: 'caracter', word: 'cagadubtes', color: 'blau' };
  // Emoticones dins del text (també amb to de pell) i com a dibuix.
  assert.ok(validateDesign({ ...base, sub: 'la festa acaba aquí 😎', def2: 'Sempre té raó 🙄👍🏽' }).design);
  assert.strictEqual(validateDesign({ ...base, drawing: '🥳' }).design.drawing, '🥳');
  assert.strictEqual(validateDesign({ ...base, drawing: '💩' }).design.drawing, '', 'només les emoticones de la llista');
  assert.strictEqual(validateDesign({ ...base, drawing: 'porro' }).design.drawing, 'porro');
  assert.ok(validateDesign({ ...base, word: '<b>' }).error);
  // Tots els dibuixos de la llista existeixen a l'SVG.
  const svg = require('fs').readFileSync(require('path').join(__dirname, '../assets/drawings.svg'), 'utf8');
  for (const d of cfg.drawings) assert.ok(svg.includes(`id="d-${d.id}"`), d.id);
  // Totes les paraules de les llistes es poden fer servir (sense falsos positius del filtre).
  for (const [k, l] of Object.entries(cfg.lists)) {
    const st = k === 'tendres' ? 'tendra' : k === 'caracter' ? 'caracter' : 'ets';
    for (const w of l.words) assert.ok(validateDesign({ structure: st, word: w.w, def1: w.d, color: 'blau' }).design, w.w);
  }
  for (const e of cfg.emojis) assert.ok(validateDesign({ structure: 'lliure', word: e, color: 'blau' }).design, e);
  assert.deepStrictEqual(check('disputa').flags, []);
  assert.deepStrictEqual(check('aixafaguitarres').flags, []);
  assert.deepStrictEqual(check('Hi ha retard').flags, []);
  assert.ok(check('ets una puta').flags.includes('possible contingut ofensiu'));
});

test('instagram: els reels es pugen, s\'esperen fins que Instagram els ha processat i es publiquen una sola vegada', async () => {
  const queue = require('../data/instagram.json');
  const mod = await import('../netlify/functions/instagram-publish.mjs');
  const saved = { posts: queue.posts.map((p) => p.approved), reels: queue.reels.map((r) => ({ approved: r.approved, publishAt: r.publishAt })) };
  queue.posts.forEach((p) => { p.approved = false; });
  queue.reels.forEach((r) => { r.approved = false; });
  const reel = queue.reels[0];
  reel.approved = true;
  reel.publishAt = new Date(Date.now() - 600 * 1000).toISOString();
  stores.delete('instagram');
  const db = fakeStore('instagram');
  const calls = [];
  let status = 'IN_PROGRESS';
  const realFetch = global.fetch;
  global.fetch = async (url, opts = {}) => {
    const u = String(url);
    calls.push({ url: u, body: opts.body ? Object.fromEntries(new URLSearchParams(String(opts.body))) : null });
    let data = { id: 'x' };
    if (u.includes('fields=id%2Cusername')) data = { id: queue.igUserId, username: 'elglopet' };
    else if (u.includes('/media?')) data = { data: [] };
    else if (u.includes('status_code')) data = { status_code: status };
    else if (u.endsWith('/media_publish')) data = { id: 'reel-media-1' };
    else if (u.endsWith('/media')) data = { id: 'cont-1' };
    return { ok: true, json: async () => data };
  };
  process.env.IG_ACCESS_TOKEN = 'EAGtest';
  const body = async (r) => r.text();
  try {
    // 1) Es crea el contenidor del vídeo amb l'URL pública, la portada i el text.
    assert.strictEqual(await body(await mod.run(db)), `container ${reel.id}`);
    const create = calls.find((c) => c.url.endsWith('/media') && c.body && c.body.media_type === 'REELS');
    assert.ok(create);
    assert.strictEqual(create.body.video_url, 'https://botiga.test' + reel.video);
    assert.strictEqual(create.body.cover_url, 'https://botiga.test' + reel.cover);
    assert.strictEqual(create.body.caption, reel.caption);
    assert.strictEqual(create.body.share_to_feed, 'true');
    // 2) Mentre Instagram el processa, s'espera (i no es torna a pujar).
    assert.strictEqual(await body(await mod.run(db)), `processing ${reel.id}`);
    assert.strictEqual(calls.filter((c) => c.body && c.body.media_type === 'REELS').length, 1);
    // 3) Quan està llest, es publica; després ja no hi ha res pendent.
    status = 'FINISHED';
    assert.strictEqual(await body(await mod.run(db)), `published ${reel.id}`);
    assert.strictEqual((await db.get('published', { type: 'json' }))[reel.id].mediaId, 'reel-media-1');
    assert.strictEqual(await body(await mod.run(db)), 'nothing due');
    // Un reel que Instagram no pot processar queda marcat com a fallit i no es repeteix.
    stores.delete('instagram');
    const db2 = fakeStore('instagram');
    status = 'ERROR';
    assert.strictEqual(await body(await mod.run(db2)), `container ${reel.id}`);
    // Es marca com a fallit i, a la mateixa execució, la cua continua (aquí no hi ha res més).
    assert.strictEqual(await body(await mod.run(db2)), 'nothing due');
    assert.strictEqual((await db2.get('published', { type: 'json' }))[reel.id].status, 'failed');
    assert.strictEqual(await body(await mod.run(db2)), 'nothing due');
  } finally {
    global.fetch = realFetch;
    delete process.env.IG_ACCESS_TOKEN;
    queue.posts.forEach((p, i) => { p.approved = saved.posts[i]; });
    queue.reels.forEach((r, i) => Object.assign(r, saved.reels[i]));
  }
});

test('joc: el professor dona diners i posa dates d\'entrega; l\'alumne ho rep amb el codi de classe', async () => {
  stores.clear();
  process.env.TEACHER_PASSWORD = 'profe';
  const h = fn('joc-resultats');
  const call = async (body) => { const r = await h({ httpMethod: 'POST', body: JSON.stringify(body), headers: {} }); return { status: r.statusCode, body: JSON.parse(r.body) }; };
  const A = 'alumne-aaaa-1111';
  const B = 'alumne-bbbb-2222';
  const P = { password: 'profe', classe: '4ESO-B' };

  assert.strictEqual((await call({ action: 'grant', ...P, password: 'malament', to: '*', amount: 100 })).status, 401);
  assert.strictEqual((await call({ action: 'grant', password: 'profe', to: '*', amount: 100 })).status, 400, 'cal classe');
  assert.strictEqual((await call({ action: 'grant', ...P, to: '*', amount: 0 })).status, 400);
  assert.strictEqual((await call({ action: 'grant', ...P, to: '*', amount: 999999 })).status, 400);

  // Diners a tota la classe i a un alumne concret.
  assert.strictEqual((await call({ action: 'grant', ...P, to: '*', amount: 500, reason: 'Premi <b>de</b> classe' })).status, 200);
  const g2 = await call({ action: 'grant', ...P, to: A, toName: 'Anna', amount: 250, reason: 'Millor presentació' });
  assert.strictEqual(g2.body.config.grants.length, 2);
  assert.ok(!g2.body.config.grants[0].reason.includes('<'), 'sense HTML');

  // Dates de la classe i una pròrroga per a l'alumne A.
  assert.strictEqual((await call({ action: 'deadlines', ...P, deadlines: { 1: '2026-12-01', 2: 'no-és-data' } })).status, 400);
  await call({ action: 'deadlines', ...P, deadlines: { 1: '2026-12-01', 2: '2026-12-08', 3: '' } });
  await call({ action: 'extension', ...P, id: A, level: 2, date: '2026-12-15' });

  const sa = (await call({ action: 'sync', classe: '4ESO-B', id: A })).body;
  const sb = (await call({ action: 'sync', classe: '4ESO-B', id: B })).body;
  assert.deepStrictEqual(sa.grants.map((g) => g.amount).sort(), [250, 500]);
  assert.deepStrictEqual(sb.grants.map((g) => g.amount), [500], 'els diners d\'un altre alumne no li arriben');
  assert.deepStrictEqual(sa.deadlines, { 1: '2026-12-01', 2: '2026-12-15' });
  assert.deepStrictEqual(sb.deadlines, { 1: '2026-12-01', 2: '2026-12-08' });
  assert.ok(!('toName' in sa.grants[0]), 'l\'alumne no veu a qui van els altres ingressos');

  // Treure la pròrroga i anul·lar un ingrés.
  await call({ action: 'extension', ...P, id: A, level: 2, date: '' });
  const gid = sa.grants.find((g) => g.amount === 250).gid;
  await call({ action: 'grant-delete', ...P, gid });
  const sa2 = (await call({ action: 'sync', classe: '4ESO-B', id: A })).body;
  assert.deepStrictEqual(sa2.deadlines, { 1: '2026-12-01', 2: '2026-12-08' });
  assert.deepStrictEqual(sa2.grants.map((g) => g.amount), [500]);
  // Una altra classe no veu res.
  assert.deepStrictEqual((await call({ action: 'sync', classe: '4ESO-C', id: A })).body, { grants: [], deadlines: {} });
  assert.strictEqual((await call({ action: 'sync', classe: '4eso b', id: A })).status, 400);
  delete process.env.TEACHER_PASSWORD;
});

test('instagram: si falla abans de publicar, es torna a provar (fins a 3 vegades); si falla al pas final, no', async () => {
  const queue = require('../data/instagram.json');
  const mod = await import('../netlify/functions/instagram-publish.mjs');
  const saved = { posts: queue.posts.map((p) => ({ approved: p.approved, publishAt: p.publishAt })), reels: queue.reels.map((r) => r.approved) };
  queue.posts.forEach((p) => { p.approved = false; });
  queue.reels.forEach((r) => { r.approved = false; });
  const post = queue.posts.find((p) => p.images.length === 1);
  post.approved = true;
  post.publishAt = new Date(Date.now() - 600 * 1000).toISOString();
  stores.delete('instagram');
  const db = fakeStore('instagram');
  let mode = 'fail-create';
  const realFetch = global.fetch;
  global.fetch = async (url, opts = {}) => {
    const u = String(url);
    const err = (m) => ({ ok: false, status: 400, json: async () => ({ error: { message: m } }) });
    if (u.includes('fields=id%2Cusername')) return { ok: true, json: async () => ({ id: queue.igUserId, username: 'elglopet' }) };
    if (u.includes('/media?')) return { ok: true, json: async () => ({ data: [] }) };
    if (u.endsWith('/media') && opts.method === 'POST') return mode === 'fail-create' ? err('Image width too large') : { ok: true, json: async () => ({ id: 'c1' }) };
    if (u.includes('status_code')) return { ok: true, json: async () => ({ status_code: 'FINISHED' }) };
    if (u.endsWith('/media_publish')) return mode === 'fail-publish' ? err('Unknown error') : { ok: true, json: async () => ({ id: 'm1' }) };
    return { ok: true, json: async () => ({}) };
  };
  process.env.IG_ACCESS_TOKEN = 'EAGtest';
  const body = async (r) => r.text();
  try {
    assert.strictEqual((await mod.run(db)).status, 500);
    let rec = (await db.get('published', { type: 'json' }))[post.id];
    assert.deepStrictEqual([rec.status, rec.tries], ['retry', 1]);
    // La següent execució ho torna a provar (l'intent fallit no compta per a les 5 hores) i ara surt.
    mode = 'ok';
    assert.strictEqual(await body(await mod.run(db)), `published ${post.id}`);
    // Tres errors seguits abans de publicar: es deixa de provar.
    stores.delete('instagram');
    const db2 = fakeStore('instagram');
    mode = 'fail-create';
    for (let i = 0; i < 3; i += 1) await mod.run(db2);
    rec = (await db2.get('published', { type: 'json' }))[post.id];
    assert.deepStrictEqual([rec.status, rec.tries], ['failed', 3]);
    assert.strictEqual(await body(await mod.run(db2)), 'nothing due');
    // Error al pas final (media_publish): podria haver sortit, no es repeteix.
    stores.delete('instagram');
    const db3 = fakeStore('instagram');
    mode = 'fail-publish';
    assert.strictEqual((await mod.run(db3)).status, 500);
    assert.strictEqual((await db3.get('published', { type: 'json' }))[post.id].status, 'failed');
  } finally {
    global.fetch = realFetch;
    delete process.env.IG_ACCESS_TOKEN;
    queue.posts.forEach((p, i) => Object.assign(p, saved.posts[i]));
    queue.reels.forEach((r, i) => { r.approved = saved.reels[i]; });
  }
});

test('instagram: un reel encallat no bloqueja la cua, i cada execució queda registrada', async () => {
  const queue = require('../data/instagram.json');
  const mod = await import('../netlify/functions/instagram-publish.mjs');
  const st = await import('../netlify/functions/instagram-status.mjs');
  const saved = { posts: queue.posts.map((p) => ({ approved: p.approved, publishAt: p.publishAt })), reels: queue.reels.map((r) => r.approved) };
  queue.posts.forEach((p) => { p.approved = false; });
  queue.reels.forEach((r) => { r.approved = false; });
  const post = queue.posts.find((p) => p.images.length === 1);
  post.approved = true;
  post.publishAt = new Date(Date.now() - 600 * 1000).toISOString();
  stores.delete('instagram');
  const db = fakeStore('instagram');
  // Un reel antic encallat: la consulta del seu estat falla.
  await db.setJSON('published', { 'reel-vell': { status: 'container', creationId: 'cx', at: new Date(Date.now() - 86400000 * 10).toISOString() } });
  const realFetch = global.fetch;
  global.fetch = async (url, opts = {}) => {
    const u = String(url);
    if (u.includes('fields=id%2Cusername')) return { ok: true, json: async () => ({ id: queue.igUserId, username: 'elglopet' }) };
    if (u.includes('/cx?')) return { ok: false, status: 400, json: async () => ({ error: { message: 'Unsupported get request' } }) };
    if (u.includes('/media?')) return { ok: true, json: async () => ({ data: [] }) };
    if (u.includes('status_code')) return { ok: true, json: async () => ({ status_code: 'FINISHED' }) };
    if (u.endsWith('/media_publish')) return { ok: true, json: async () => ({ id: 'm9' }) };
    if (u.endsWith('/media')) return { ok: true, json: async () => ({ id: 'c9' }) };
    return { ok: true, json: async () => ({}) };
  };
  process.env.IG_ACCESS_TOKEN = 'EAGtest';
  try {
    // La mateixa execució dona el reel per fallit i publica la següent.
    assert.strictEqual(await (await mod.run(db)).text(), `published ${post.id}`);
    const pub = await db.get('published', { type: 'json' });
    assert.strictEqual(pub['reel-vell'].status, 'failed');
    assert.strictEqual(pub[post.id].mediaId, 'm9');
    // El registre d'execucions i la pàgina d'estat.
    const s = await st.status(db);
    assert.strictEqual(s.darreresExecucions[0].result, `published ${post.id}`);
    assert.ok(s.darreresExecucions[0].notes.some((n) => n.includes('reel-vell')));
    assert.ok(!JSON.stringify(s).includes('EAGtest'), 'mai mostra el token');
    assert.match(s.token, /unificat/);
  } finally {
    global.fetch = realFetch;
    delete process.env.IG_ACCESS_TOKEN;
    queue.posts.forEach((p, i) => Object.assign(p, saved.posts[i]));
    queue.reels.forEach((r, i) => { r.approved = saved.reels[i]; });
  }
});

test('test de paraules: tots els resultats tenen tassa, són coherents i surten de manera equilibrada', () => {
  const { questions, results } = require('../data/test.json');
  const { winner } = require('../assets/test.js');
  const slugs = new Set(require('../data/catalog.json').map((p) => p.slug));
  for (const [slug, r] of Object.entries(results)) {
    assert.ok(slugs.has(slug), slug);
    assert.ok(results[r.good] && results[r.bad] && r.good !== slug && r.bad !== slug, slug);
    for (const kind of ['og', 'story']) assert.ok(fs.existsSync(path.join(__dirname, `../images/test/${slug}-${kind}.jpg`)), `${slug}-${kind}`);
  }
  // Totes les combinacions de respostes possibles.
  const count = {};
  const total = questions.reduce((t, q) => t * q.answers.length, 1);
  for (let n = 0; n < total; n += 1) {
    let rest = n;
    const picks = questions.map((q) => { const i = rest % q.answers.length; rest = Math.floor(rest / q.answers.length); return i; });
    const w = winner(questions, picks);
    count[w] = (count[w] || 0) + 1;
  }
  for (const slug of Object.keys(results)) {
    const share = (count[slug] || 0) / total;
    assert.ok(share > 0.03 && share < 0.16, `${slug} surt el ${(share * 100).toFixed(1)} % de les vegades`);
  }
});

// ---------- Jocs de la web ----------
test('la frase del dia: lletres, errors, dia i quadrets', () => {
  const j = require('../assets/frase.js');
  const frases = require('../data/frase-del-dia.json');
  assert.strictEqual(j.dayIndex(new Date(2026, 11, 26, 23, 59)), 0);
  assert.strictEqual(j.dayIndex(new Date(2027, 2, 29, 0, 1)) - j.dayIndex(new Date(2027, 2, 28, 12)), 1); // canvi d'hora
  assert.deepStrictEqual(['à', 'Ç', 'ï', '\'', '·', ' '].map(j.plain), ['A', 'Ç', 'I', '', '', '']);
  assert.deepStrictEqual(j.state('Fer l\'ànec', 'FERLANC'), { errors: 0, won: true, lost: false });
  assert.deepStrictEqual(j.state('Fer l\'ànec', 'XYZWVU'), { errors: 6, won: false, lost: true });
  assert.strictEqual(j.squares('abc', 'AXB', true), '💡🟩🟥🟩');
  assert.strictEqual(new Set(frases.map((f) => f[0])).size, frases.length);
  for (const [frase, emojis, vol] of frases) assert.ok(frase && emojis.length > 1 && vol, frase);
});

test('d\'on és el teu català: qui parla d\'una manera obté el seu parlar', () => {
  const { winner } = require('../assets/test.js');
  const { preguntes, resultats } = require('../data/parlars.json');
  const tria = { central: [0, 0, 0, 0, 0, 0, 0, 0], 'nord-occidental': [1, 1, 0, 1, 1, 1, 0, 0], valencia: [2, 1, 1, 1, 2, 1, 2, 0], balear: [3, 1, 2, 2, 3, 0, 1, 0], rossellones: [1, 0, 3, 3, 0, 0, 1, 2] };
  assert.deepStrictEqual(Object.keys(tria).sort(), Object.keys(resultats).sort());
  for (const [k, picks] of Object.entries(tria)) assert.strictEqual(winner(preguntes, picks), k);
});

test('la teva comanda: línies, total i text que arriba a la botiga', () => {
  const c = require('../assets/demanar.js');
  const src = fs.readFileSync(path.join(__dirname, '../assets/catalog.js'), 'utf8');
  const cat = JSON.parse(src.slice(src.indexOf('{'), src.lastIndexOf('}') + 1));
  const noms = Object.fromEntries(Object.keys(cat.products).map((s) => [s, s]));
  const L = c.neteja([{ s: 'niu', c: 'inexistent', q: 2 }, { s: 'no-hi-es', q: 1 }, { p: 'casa', q: 1 }, { d: { word: '' }, q: 1 }, null, { d: { intro: 'Bon dia,', word: 'amor', sub: '', def1: 'A', def2: '', color: 'groc', drawingName: 'cor' }, q: 1 }], cat);
  assert.strictEqual(L.length, 3);
  assert.strictEqual(L[0].c, cat.products.niu.defaultColor);
  assert.strictEqual(c.total(L, cat), 2 * cat.products.niu.priceCents + cat.packs.casa.priceCents + cat.customPriceCents + cat.shippingCents);
  c.afegeix(L, { s: 'niu', c: L[0].c, q: 30 }, cat.maxQty);
  assert.strictEqual(L[0].q, cat.maxQty);
  const t = c.text(L, cat, noms);
  assert.match(t, /Davant: «Bon dia, amor»\n {3}Dibuix: cor\n {3}Color: groc\n {3}Darrere: 1\. A/);
  assert.match(t, /Total: [\d,]+ €/);
});

test('Blobs: només es demana consistència «strong» si l\'esdeveniment porta l\'adreça sense memòria cau', () => {
  const file = require.resolve('../netlify/functions/lib/http.js');
  const old = Module._load; const seen = [];
  Module._load = function (req, ...r) { return req === '@netlify/blobs' ? { connectLambda() {}, getStore: (o) => { seen.push(o); return {}; } } : old.call(this, req, ...r); };
  const cached = require.cache[file]; delete require.cache[file];
  const { store } = require(file);
  const e = (d) => ({ headers: { 'x-nf-site-id': 's' }, blobs: Buffer.from(JSON.stringify(d)).toString('base64') });
  store(e({ url: 'https://a', token: 't' }), 'x'); store(e({ url: 'https://a', url_uncached: 'https://b', token: 't' }), 'x');
  Module._load = old; if (cached) require.cache[file] = cached; else delete require.cache[file];
  assert.strictEqual(seen[0].consistency, undefined);
  assert.strictEqual(seen[1].consistency, 'strong');
  assert.strictEqual(seen[1].uncachedEdgeURL, 'https://b');
});

// ---------- Bot de propostes ----------
const MOTOR = require('../assets/proposta-motor.js');
const PROPOSTA = require('../data/proposta');
const CFG = require('../data/configurator.json');
const DADES = MOTOR.prepara(PROPOSTA, CFG, site.colors.map((c) => c.id));
const IDS = new Set(DADES.dibuixos.map((d) => d.id));

test('bot: ompli el client tot, una part o res, el que escriu es respecta i la resta surt sempre, amb dibuix', () => {
  const ple = { intro: 'Tu ets la meva', word: 'marmota', sub: 'cinc minuts més', def1: 'Animal que dorm.', def2: 'Qui no s\'aixeca mai.', dibuix: 'g-somiador', color: 'rosa' };
  const claus = Object.keys(ple); const persones = ['', 'no para de parlar i arriba tard', 'és infermera', 'habla mucho', 'xyz'];
  for (let m = 0; m < 2 ** claus.length; m++) {
    const e = Object.fromEntries(claus.filter((k, i) => m & (2 ** i)).map((k) => [k, ple[k]]));
    const evita = [];
    for (let n = 0; n < 3; n++) {
      const d = MOTOR.proposa({ ...e, com: persones[(m + n) % persones.length], per: ['', 'mare', 'ell'][m % 3], to: ['', 'tendra', 'divertida'][n] }, DADES, { evita, n });
      for (const k of ['intro', 'word', 'sub', 'def1', 'def2', 'color']) if (e[k]) assert.strictEqual(d[k], e[k], `${k} ha canviat`);
      if (e.dibuix) assert.strictEqual(d.drawing, e.dibuix);
      assert.ok(d.word && d.def1 && d.def2, JSON.stringify([e, d]));
      assert.ok(IDS.has(d.drawing) && d.drawingName, `sense dibuix: ${JSON.stringify(e)}`);
      assert.ok(d.extres.every((x) => IDS.has(x)) && site.colors.some((c) => c.id === d.color));
      assert.ok(d.def1.length <= CFG.limits.def && d.def2.length <= CFG.limits.def && d.sub.length <= CFG.limits.sub);
      if (!e.word) { assert.ok(!evita.includes(d.clau), 'paraula repetida'); evita.push(d.clau); }
      const { error } = require('../netlify/functions/lib/cart').validateDesign(d);
      assert.strictEqual(error, undefined, `${error}: ${JSON.stringify(d)}`);
    }
  }
});

test('bot: entén el que li expliquen i en fa la definició', () => {
  const p = (e, o) => MOTOR.proposa(e, DADES, o);
  const a = p({ com: 'No para de parlar, sempre arriba tard i li encanta el futbol', per: 'germana' });
  assert.deepStrictEqual([a.intro, a.word, a.def2, a.extres], ['Soc una', 'xerraire', 'Qui no para de parlar i sempre arriba tard.', ['pilota']]);
  assert.strictEqual(p({ com: 'habla mucho y siempre llega tarde' }).word, 'xerraire');
  assert.strictEqual(p({ com: 'parla poc' }).word, 'incomprès');
  assert.strictEqual(p({ word: 'lletraferida' }).intro, 'Soc una');
  assert.match(p({ com: 'en Joan no parla gaire però sempre hi és', per: 'pare' }).def2, /^Qui no parla gaire, però sempre hi és\.$/);
  assert.strictEqual(p({ dibuix: 'una guitarra' }).drawing, 'guitarra');
  const u = p({ dibuix: 'un unicorn' }); assert.ok(IDS.has(u.drawing)); assert.strictEqual(u.demanat, 'un unicorn');
  const f = p({ word: 'Bon dia, que avui serà un gran dia' }); assert.strictEqual(`${f.intro} ${f.word}`, 'Bon dia, que avui serà un gran dia');
  // «encanta» no és «canta», ni «corregeix» és «corre»
  assert.ok(!MOTOR.llegeix('li encanta el futbol', DADES).trets.musica); assert.ok(!MOTOR.llegeix('corregeix tothom', DADES).trets.esport);
});

test('bot: les dades són coherents (mides, dibuixos, colors) i cada dibuix gran té els fitxers', () => {
  const trets = new Set([...Object.keys(PROPOSTA.trets), ...PROPOSTA.relacions.flatMap((r) => r[3].split(' '))]);
  for (const [w, f, g, m, t, s, a, b, d, c] of PROPOSTA.paraules) {
    assert.ok(w.length <= 28 && f.length <= 28 && s.length <= CFG.limits.sub && a.length <= CFG.limits.def && b.length <= CFG.limits.def, w);
    assert.ok('mfx'.includes(g) && 'tce'.includes(m) && IDS.has(d) && site.colors.some((x) => x.id === c) && t.split(' ').every((x) => trets.has(x)), w);
  }
  for (const id of Object.keys(PROPOSTA.dibuixos)) for (const c of ['', 'gran/']) assert.ok(fs.existsSync(path.join(__dirname, `../images/dibuixos/${c}${id.slice(2)}.webp`)), id);
});

test('bot amb IA: apagat per defecte; quan s\'activa respecta el client, valida la resposta i té límit', async () => {
  stores.clear(); const h = fn('proposta'); const crida = (entrada, ip) => h(ev('POST', { entrada }, { ip }));
  assert.strictEqual((await crida({ com: 'x' })).statusCode, 503);
  const abans = global.fetch; const peticions = []; let resposta;
  global.fetch = async (url, o) => { peticions.push({ url: String(url), ...JSON.parse(o.body) }); return new Response(JSON.stringify(resposta), { status: 200, headers: { 'content-type': 'application/json' } }); };
  const torna = (d, stop = 'end_turn') => { resposta = { id: 'm', type: 'message', role: 'assistant', model: 'x', content: [{ type: 'thinking', thinking: '', signature: 's' }, { type: 'text', text: typeof d === 'string' ? d : JSON.stringify(d) }], stop_reason: stop, usage: { input_tokens: 1, output_tokens: 1 } }; };
  const bona = { intro: 'Soc una', word: 'reina', sub: 'però sense castell', def1: 'Sobirana d\'un regne.', def2: 'Qui mana fins i tot al sofà.', drawing: 'g-pinxo', extres: ['gat', 'no-hi-es'], color: 'vermell', motiu: 'Mana amb elegància.' };
  Object.assign(process.env, { PROPOSTA_IA: '1', ANTHROPIC_API_KEY: 'prova', ANTHROPIC_BASE_URL: 'https://ia.test' });
  try {
    torna(bona); let r = await crida({ com: 'mana molt', sub: 'el meu text', color: 'groc', dibuix: 'un unicorn' }, '9.9.9.9');
    assert.strictEqual(r.statusCode, 200); let d = parse(r);
    assert.deepStrictEqual([d.word, d.sub, d.color, d.drawing, d.extres, d.demanat, d.structure], ['reina', 'el meu text', 'groc', 'g-pinxo', ['gat'], 'un unicorn', 'caracter']);
    assert.match(peticions[0].url, /^https:\/\/ia\.test\/v1\/messages/); assert.match(peticions[0].messages[0].content, /<client>[\s\S]*mana molt[\s\S]*<\/client>/);
    for (const [x, stop] of [[bona, 'refusal'], ['{"intro":', 'end_turn'], [{ ...bona, word: '' }, 'end_turn'], [{ ...bona, def2: 'Ves a www.casino.com' }, 'end_turn']]) { torna(x, stop); assert.strictEqual((await crida({ com: 'mana molt' })).statusCode, 502); }
    torna(bona); assert.strictEqual((await crida({ com: 'mira https://spam.example' })).statusCode, 400);
    for (let i = 0; i < 11; i++) await crida({ com: 'mana' }, '9.9.9.9');
    assert.strictEqual((await crida({ com: 'mana' }, '9.9.9.9')).statusCode, 429);
  } finally { global.fetch = abans; ['PROPOSTA_IA', 'ANTHROPIC_API_KEY', 'ANTHROPIC_BASE_URL'].forEach((k) => delete process.env[k]); }
});

test('devolucions: les personalitzades avisen abans de demanar-les que no es poden tornar; les del catàleg, 14 dies', () => {
  const llegeix = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
  for (const f of ['la-teva-paraula/index.html', 'crea-la-teva-tassa/index.html', 'demanar/index.html']) assert.match(llegeix(f), /Es fa expressament per a tu i no es pot tornar<\/strong>, tret que arribi trencada/, f);
  assert.match(llegeix('tasses/niu/index.html'), /Aquesta tassa la pots tornar: tens 14 dies naturals/);
  assert.match(llegeix('index.html'), /Les personalitzades es fan expressament per a tu i no es poden tornar, tret que/);
});

test('enviaments: només a Espanya, a tota la web', () => {
  assert.deepStrictEqual(site.shipping.countries, ['ES']);
  const llegeix = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
  for (const f of ['index.html', 'demanar/index.html', 'tasses/niu/index.html']) assert.doesNotMatch(llegeix(f), /Andorra|Alemanya|"addressCountry":"(?!ES)/, f);
  assert.match(llegeix('demanar/index.html'), /name="pais" value="Espanya"[\s\S]*Només enviem a Espanya/);
  // Punt de recollida InPost: cal el mòbil, i el punt preferit és opcional.
  assert.match(llegeix('demanar/index.html'), /name="telefon"[^>]*required/);
  assert.match(llegeix('demanar/index.html'), /name="punt_recollida"(?![^>]*required)/);
  assert.match(llegeix('index.html'), /punt de recollida InPost/);
});

test('avís legal i privacitat: sense dades personals ni camps pendents', () => {
  for (const f of ['avis-legal', 'privacitat']) {
    const html = fs.readFileSync(path.join(__dirname, '..', f, 'index.html'), 'utf8');
    assert.doesNotMatch(html, /\[Pendent|class="pending"|NIF\/CIF:|Domicili:|REVISIÓ JURÍDICA/, f);
    assert.match(html, /elglopet@gmail\.com/, f);
  }
});
