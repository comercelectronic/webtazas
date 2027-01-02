// Cálculo del pedido y de la sesión de pago. Los precios salen siempre del catálogo del servidor, nunca del navegador.
import { catalogo } from './catalogo.mjs';

export class PedidoMal extends Error {}
const MAX = 20;

// lineas: [{ t: slug de taza o null, o: edad o año si la taza los tiene, p: slug de ganchillo o null, n: unidades }]
export function articulos(lineas, C = catalogo) {
  if (!Array.isArray(lineas) || !lineas.length || lineas.length > 40) throw new PedidoMal('La cesta está vacía.');
  const suma = new Map();
  const mete = (clave, a, n) => { const x = suma.get(clave) || { ...a, n: 0 }; x.n += n; if (x.n > MAX) throw new PedidoMal(`Como mucho, ${MAX} unidades de cada cosa.`); suma.set(clave, x); };
  for (const l of lineas) {
    const n = l?.n; if (!Number.isInteger(n) || n < 1 || n > MAX) throw new PedidoMal('Hay una cantidad que no vale.');
    if (!l.t && !l.p) throw new PedidoMal('Hay una línea vacía en la cesta.');
    if (l.t) {
      const t = C.tazas.find((x) => x.slug === l.t); if (!t) throw new PedidoMal('Una de las tazas ya no está a la venta.');
      // La taza que viene con edades o años tiene que decir cuál, para que no salga del taller la que no es.
      const ops = t.opciones || [], o = ops.find((x) => x.v === l.o); if (ops.length ? !o : l.o != null) throw new PedidoMal(ops.length ? `Falta elegir una cosa en la taza «${t.frase}»: la edad o el año.` : 'Esa taza no viene con números.');
      mete(`t:${t.slug}:${o?.v || ''}`, { nombre: `Taza «${t.frase}»${o ? ` (${o.n.toLowerCase()})` : ''}`, cent: C.precioTazaCent, color: t.color, foto: !o || o === ops[0] ? `img/tazas/${t.slug}.webp` : `img/disenos/${t.slug}-${o.v}.webp` }, n);
    }
    if (l.p) { const g = C.ganchillo.find((x) => x.slug === l.p); if (!g || g.agotado || !Number.isInteger(g.precioCent)) throw new PedidoMal(g ? `«${g.nombre}» está agotado.` : 'Una pieza de ganchillo ya no está a la venta.'); mete(`g:${g.slug}`, { nombre: g.tipo === 'posavasos' ? `Posavasos «${g.nombre}»` : g.nombre, cent: g.precioCent, foto: `img/ganchillo/${g.slug}.webp` }, n); }
  }
  return [...suma.values()];
}

// Pack: cuantas más cosas hay en la cesta, más baja el precio de cada una. Los céntimos se redondean a favor de quien compra. La misma cuenta está en web/assets/app.js.
export const menosDe = (n, C = catalogo) => C.packs.reduce((a, p) => (n >= p.desde ? Math.max(a, p.menos) : a), 0);
export const rebaja = (cent, menos) => Math.floor(cent * (100 - menos) / 100);

export function cuentas(arts, C = catalogo) {
  const menos = menosDe(arts.reduce((a, x) => a + x.n, 0), C), sin = arts.reduce((a, x) => a + x.cent * x.n, 0), productos = arts.reduce((a, x) => a + rebaja(x.cent, menos) * x.n, 0);
  const g = C.envio.gratisDesdeCent, envio = g && productos >= g ? 0 : C.envio.precioCent;
  return { sin, menos, productos, envio, total: productos + envio };
}

// La notita de regalo: texto corto que escribe quien compra. Viaja en los datos del pago y llega a la tienda con el pedido.
export const LARGO_NOTA = 180;
export function notita(x, C = catalogo) {
  if (!C.notita || x == null || x === '') return ''; if (typeof x !== 'string') throw new PedidoMal('La notita no se entiende. Prueba a escribirla otra vez.');
  const n = x.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u2028\u2029]/g, ' ').trim();
  if (n.length > LARGO_NOTA) throw new PedidoMal(`La notita es un poco larga. Caben ${LARGO_NOTA} letras.`); return n;
}

/** @returns {import('stripe').Stripe.Checkout.SessionCreateParams} */
export function sesion(lineas, origen, C = catalogo, nota = '') {
  const n = notita(nota, C), arts = articulos(lineas, C), { envio, menos } = cuentas(arts, C), dia = (value) => ({ unit: /** @type {const} */ ('business_day'), value });
  return {
    mode: 'payment', locale: 'es', integration_identifier: 'puntodetaza_qmvhzkte', ...(n ? { metadata: { nota: n } } : {}),
    line_items: arts.map((a) => ({ quantity: a.n, price_data: { currency: 'eur', unit_amount: rebaja(a.cent, menos), product_data: { name: a.nombre, ...(menos ? { description: `Precio de pack: ${menos} % menos` } : {}), images: [`${origen}/${a.foto}`] } } })),
    shipping_address_collection: { allowed_countries: ['ES'] }, phone_number_collection: { enabled: true },
    shipping_options: [{ shipping_rate_data: { type: 'fixed_amount', display_name: envio ? 'Envío a casa' : 'Envío gratis', fixed_amount: { amount: envio, currency: 'eur' }, delivery_estimate: { minimum: dia(C.envio.diasMin), maximum: dia(C.envio.diasMax) } } }],
    // La página de pago sigue siendo la de Stripe, pero con el mantel de la primera taza, el granate de los botones y una letra redondita.
    branding_settings: { display_name: C.marca, background_color: arts.find((a) => a.color)?.color || '#fdeee0', button_color: '#b3224f', border_style: 'rounded', font_family: 'nunito', icon: { type: 'url', url: `${origen}/assets/icono.png` } },
    custom_text: { shipping_address: { message: n ? '¿A quién se lo mandamos? Pon la dirección de quien lo va a recibir.' : '¿A qué casa mandamos la merienda?' }, submit: { message: `Al pagar aceptas las condiciones de compra: ${origen}/condiciones.html` } },
    success_url: `${origen}/gracias.html?sesion={CHECKOUT_SESSION_ID}`, cancel_url: `${origen}/index.html#cesta`,
  };
}

// Con claves reales solo se cobra si la tienda está abierta y sus datos están completos.
export const puedeCobrar = (clave, C = catalogo) => /^(sk|rk)_test_/.test(clave) || (C.abierta && !C.falta.length);
