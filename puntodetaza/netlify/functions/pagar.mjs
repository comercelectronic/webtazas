// POST /api/pagar { lineas, nota } → { url } de la página de pago de Stripe.
import Stripe from 'stripe';
import { PedidoMal, puedeCobrar, sesion } from './lib/tienda.mjs';

const dice = (error, status) => Response.json({ error }, { status, headers: { 'Cache-Control': 'no-store' } });

export default async (req) => {
  const clave = Netlify.env.get('STRIPE_SECRET_KEY');
  if (!clave || !puedeCobrar(clave)) return dice('La tienda todavía tiene la persiana bajada.', 503);
  let lineas, nota; try { ({ lineas, nota } = await req.json()); } catch { return dice('Uy, la cesta nos ha llegado hecha un ovillo. Prueba otra vez.', 400); }
  try {
    const s = await new Stripe(clave).checkout.sessions.create(sesion(lineas, new URL(req.url).origin, undefined, nota));
    return Response.json({ url: s.url }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (e) {
    if (e instanceof PedidoMal) return dice(e.message, 400);
    console.error('pagar:', e?.type || e?.name, e?.code || ''); return dice('No hemos podido abrir el pago.', 502);
  }
};

export const config = { path: '/api/pagar', method: 'POST', rateLimit: { action: 'rate_limit', aggregateBy: ['ip', 'domain'], windowSize: 60, windowLimit: 20 } };
