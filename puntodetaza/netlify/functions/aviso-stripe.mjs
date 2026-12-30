// Stripe llama aquí cuando un pago se completa. Manda el pedido al formulario «pedido» de Netlify, que lo envía por correo a la tienda.
import Stripe from 'stripe';
import { getStore } from '@netlify/blobs';

const EVENTOS = new Set(['checkout.session.completed', 'checkout.session.async_payment_succeeded']);
const eur = (c) => `${((c || 0) / 100).toFixed(2).replace('.', ',')} €`;

export function ficha(s, lineas) {
  const e = s.collected_information?.shipping_details, d = e?.address || {};
  return {
    'form-name': 'pedido', subject: `Pedido pagado: ${eur(s.amount_total)}${s.metadata?.nota ? ' (con notita)' : ''}`, pedido: lineas.map((l) => `${l.quantity} × ${l.description}`).join('\n'),
    total: eur(s.amount_total), nombre: e?.name || s.customer_details?.name || '', email: s.customer_details?.email || '', telefono: s.customer_details?.phone || '',
    direccion: [d.line1, d.line2, [d.postal_code, d.city].filter(Boolean).join(' '), d.state].filter(Boolean).join('\n'), nota: s.metadata?.nota || '', referencia: s.id,
  };
}

// stripe, abreAlmacen y manda se pasan desde fuera para poder probarlo sin red.
export async function atiende(evento, { stripe, abreAlmacen, manda }) {
  const s = evento.data.object;
  if (!EVENTOS.has(evento.type) || s.payment_status === 'unpaid') return 'nada';
  const almacen = abreAlmacen(); if (await almacen.get(s.id)) return 'repetido';
  const { data } = await stripe.checkout.sessions.listLineItems(s.id, { limit: 100 });
  if (!(await manda(ficha(s, data)))) throw new Error('El formulario no ha aceptado el pedido');
  await almacen.set(s.id, new Date().toISOString()); return 'avisado';
}

export default async (req) => {
  const clave = Netlify.env.get('STRIPE_SECRET_KEY'), secreto = Netlify.env.get('STRIPE_WEBHOOK_SECRET'); if (!clave || !secreto) return new Response('Sin configurar', { status: 503 });
  const stripe = new Stripe(clave); let evento;
  try { evento = await stripe.webhooks.constructEventAsync(await req.text(), req.headers.get('stripe-signature') || '', secreto); } catch { return new Response('Firma no válida', { status: 400 }); }
  const manda = async (f) => (await fetch(new URL('/', req.url), { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(f).toString() })).ok;
  try { return new Response(await atiende(evento, { stripe, abreAlmacen: () => getStore({ name: 'pedidos-avisados', consistency: 'strong' }), manda })); } catch (e) { console.error('aviso-stripe:', e?.message); return new Response('Reintentar', { status: 500 }); } // Stripe lo vuelve a intentar
};

export const config = { path: '/api/stripe', method: 'POST' };
