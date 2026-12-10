// Estat de la publicació automàtica d'Instagram, per veure què passa sense entrar a Netlify:
//   https://elglopet.com/.netlify/functions/instagram-status
// Mostra les darreres execucions, l'estat de cada publicació i la propera que toca.
// No mostra cap token ni contrasenya (només si n'hi ha un i de quin tipus és).
import queue from '../../data/instagram.json' with { type: 'json' };
import { getStore } from '@netlify/blobs';
import ig from './lib/instagram.js';

export async function status(db) {
  const published = (await db.get('published', { type: 'json' })) || {};
  const runs = (await db.get('runs', { type: 'json' })) || [];
  const items = [...(queue.posts || []), ...(queue.reels || [])];
  const token = ig.envToken();
  const { due } = ig.pickDue(items, published);
  return {
    ara: new Date().toISOString(),
    pausa: queue.paused === true || process.env.IG_PAUSED === 'true',
    token: token ? ig.describeToken(token) : 'no configurat',
    properaQueToca: due ? due.id : null,
    darreresExecucions: runs.slice(0, 15),
    cua: items
      .slice()
      .sort((a, b) => Date.parse(b.publishAt) - Date.parse(a.publishAt))
      .map((p) => ({ id: p.id, data: p.publishAt, aprovada: p.approved === true, estat: published[p.id] || null })),
  };
}

export default async function handler() {
  const body = await status(getStore({ name: 'instagram', consistency: 'strong' }));
  return new Response(JSON.stringify(body, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  });
}
