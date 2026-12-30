// Cálculo del pedido y de la sesión de pago. Los precios salen siempre del catálogo del servidor, nunca del navegador.
import { catalogo } from './catalogo.mjs';

export class PedidoMal extends Error {}
const MAX = 20;

// lineas: [{ t: slug de taza o null, p: slug de ganchillo o null, n: unidades }]
export function articulos(lineas, C = catalogo) {
  if (!Array.isArray(lineas) || !lineas.length || lineas.length > 40) throw new PedidoMal('La cesta está vacía.');
  const suma = new Map();
  const mete = (clave, a, n) => { const x = suma.get(clave) || { ...a, n: 0 }; x.n += n; if (x.n > MAX) throw new PedidoMal(`Como mucho, ${MAX} unidades de cada cosa.`); suma.set(clave, x); };
  for (const l of lineas) {
    const n = l?.n; if (!Number.isInteger(n) || n < 1 || n > MAX) throw new PedidoMal('Hay una cantidad que no vale.');
    if (!l.t && !l.p) throw new PedidoMal('Hay una línea vacía en la cesta.');
    if (l.t) { const t = C.tazas.find((x) => x.slug === l.t); if (!t) throw new PedidoMal('Una de las tazas ya no está a la venta.'); mete(`t:${t.slug}`, { nombre: `Taza «${t.frase}»`, cent: C.precioTazaCent, foto: `img/tazas/${t.slug}.webp` }, n); }
    if (l.p) { const g = C.ganchillo.find((x) => x.slug === l.p); if (!g || g.agotado || !Number.isInteger(g.precioCent)) throw new PedidoMal(g ? `«${g.nombre}» está agotado.` : 'Una pieza de ganchillo ya no está a la venta.'); mete(`g:${g.slug}`, { nombre: g.tipo === 'posavasos' ? `Posavasos «${g.nombre}»` : g.nombre, cent: g.precioCent, foto: `img/ganchillo/${g.slug}.webp` }, n); }
  }
  return [...suma.values()];
}

export function cuentas(arts, C = catalogo) {
  const productos = arts.reduce((a, x) => a + x.cent * x.n, 0), g = C.envio.gratisDesdeCent, envio = g && productos >= g ? 0 : C.envio.precioCent;
  return { productos, envio, total: productos + envio };
}

/** @returns {import('stripe').Stripe.Checkout.SessionCreateParams} */
export function sesion(lineas, origen, C = catalogo) {
  const arts = articulos(lineas, C), { envio } = cuentas(arts, C), dia = (value) => ({ unit: /** @type {const} */ ('business_day'), value });
  return {
    mode: 'payment', locale: 'es', integration_identifier: 'tazaypunto_qmvhzkte',
    line_items: arts.map((a) => ({ quantity: a.n, price_data: { currency: 'eur', unit_amount: a.cent, product_data: { name: a.nombre, images: [`${origen}/${a.foto}`] } } })),
    shipping_address_collection: { allowed_countries: ['ES'] }, phone_number_collection: { enabled: true },
    shipping_options: [{ shipping_rate_data: { type: 'fixed_amount', display_name: envio ? 'Envío a casa' : 'Envío gratis', fixed_amount: { amount: envio, currency: 'eur' }, delivery_estimate: { minimum: dia(C.envio.diasMin), maximum: dia(C.envio.diasMax) } } }],
    custom_text: { submit: { message: `Al pagar aceptas las condiciones de compra: ${origen}/condiciones.html` } },
    success_url: `${origen}/gracias.html?sesion={CHECKOUT_SESSION_ID}`, cancel_url: `${origen}/index.html#cesta`,
  };
}

// Con claves reales solo se cobra si la tienda está abierta y sus datos están completos.
export const puedeCobrar = (clave, C = catalogo) => /^(sk|rk)_test_/.test(clave) || (C.abierta && !C.falta.length);
