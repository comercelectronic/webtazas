// Funció programada: cada 15 minuts publica a Instagram la següent publicació
// aprovada de data/instagram.json quan arriba la seva hora.
//
// Només cal la variable IG_ACCESS_TOKEN a Netlify (IG_USER_ID és opcional).
// Sense token no fa res, i només publica les entrades amb "approved": true,
// com a màxim una per execució. Es pot provar des de Netlify: Functions →
// instagram-publish → «Run now», i el registre diu amb quin compte connecta.
import queue from '../../data/instagram.json' with { type: 'json' };
import site from '../../data/site.json' with { type: 'json' };
import { getStore } from '@netlify/blobs';
import ig from './lib/instagram.js';

export default async function handler() {
  if (queue.paused === true || process.env.IG_PAUSED === 'true') {
    console.log('Instagram: publicació automàtica en pausa; no es publica res.');
    return new Response('paused');
  }
  if (!ig.envToken()) {
    console.log('Instagram: falta IG_ACCESS_TOKEN; no es publica res.');
    return new Response('not configured');
  }
  return run(getStore({ name: 'instagram', consistency: 'strong' }));
}

/** Feina de cada execució; `db` és el magatzem de Blobs (substituïble a les proves). */
// Publicacions (imatges i carrusels) i reels (vídeos) en una sola cua.
const items = () => [
  ...(queue.posts || []).map((p) => ({ ...p, kind: 'post' })),
  ...(queue.reels || []).map((r) => ({ ...r, kind: 'reel' })),
];

async function runInner(db, say) {
  const ITEMS = items();
  const published = (await db.get('published', { type: 'json' })) || {};
  const { due, late } = ig.pickDue(ITEMS, published);
  if (late.length) say('warn', `Instagram: publicacions aprovades massa endarrerides (canvia'ls la data): ${late.join(', ')}`);

  try {
    const token = await ig.currentToken(db);
    const configuredId = process.env.IG_USER_ID || queue.igUserId;
    const account = await ig.whoAmI(token, configuredId);
    const userId = configuredId || account.user_id;
    const pending = ITEMS.filter((p) => p.approved === true && !published[p.id]).length;
    say('log', `Instagram: connectat com @${account.username}. Aprovades pendents: ${pending}.`);

    // Un reel a mig processar té prioritat: es publica quan Instagram l'ha acabat.
    // Si la consulta falla o triga massa, el reel es dona per fallit i la cua continua:
    // un reel encallat no pot aturar mai les altres publicacions.
    const waiting = Object.keys(published).find((k) => published[k] && published[k].status === 'container');
    if (waiting) {
      const rec = published[waiting];
      let st = null;
      let checkError = null;
      try { st = await ig.containerStatus(rec.creationId, token); } catch (e) { checkError = e.message; }
      if (st === 'FINISHED') {
        const mediaId = await ig.publishContainer(userId, token, rec.creationId);
        published[waiting] = { mediaId, at: new Date().toISOString(), kind: 'reel' };
        await db.setJSON('published', published);
        say('log', `Instagram: publicat el reel «${waiting}» (${mediaId}).`);
        return new Response(`published ${waiting}`);
      }
      const old = Date.now() - Date.parse(rec.at) > ig.REEL_WAIT_MS;
      if (checkError || st === 'ERROR' || st === 'EXPIRED' || old) {
        published[waiting] = { status: 'failed', at: rec.at, reason: checkError || st || 'temps esgotat' };
        await db.setJSON('published', published);
        say('error', `Instagram: el reel «${waiting}» no s'ha pogut publicar (${checkError || st || 'temps esgotat'}). Es deixa estar i la cua continua.`);
      } else {
        say('log', `Instagram: el reel «${waiting}» encara s'està processant (${st}).`);
        return new Response(`processing ${waiting}`);
      }
    }

    if (!due) return new Response('nothing due');

    // Mai dues vegades la mateixa publicació:
    // 1) si ja és al compte (mateix text), només l'anotem;
    // 2) abans de publicar, anotem «publicant» a Blobs; si no es pot anotar, no es publica;
    // 3) una publicació que s'havia quedat a mig fer no es repeteix (cal revisar-la a mà).
    const already = await ig.findPublished(userId, token, due.caption);
    if (already) {
      published[due.id] = { mediaId: already, at: new Date().toISOString(), found: true };
      await db.setJSON('published', published);
      say('log', `Instagram: «${due.id}» ja era al compte (${already}); no es torna a publicar.`);
      return new Response(`already ${due.id}`);
    }
    // Mai dues publicacions seguides: si se n'han acumulat (p. ex. després d'una pausa),
    // surten d'una en una amb almenys 5 hores entre elles.
    // Només compten les publicacions fetes (o un reel pujant), no els intents fallits.
    const last = Math.max(0, ...Object.values(published).filter((v) => v && (v.mediaId || v.status === 'container')).map((v) => Date.parse(v.at) || 0));
    if (Date.now() - last < ig.MIN_GAP_MS) {
      say('log', `Instagram: «${due.id}» espera; l'última publicació és de fa menys de 5 hores.`);
      return new Response('waiting gap');
    }
    if (due.kind !== 'reel') {
      published[due.id] = { status: 'publishing', at: new Date().toISOString(), tries: (published[due.id] && published[due.id].tries) || 0 };
      await db.setJSON('published', published);
    }

    const origin = (process.env.SITE_URL || site.siteUrl).replace(/\/$/, '');
    if (due.kind === 'reel') {
      published[due.id] = { status: 'publishing', at: new Date().toISOString(), tries: (published[due.id] && published[due.id].tries) || 0 };
      await db.setJSON('published', published);
      const creationId = await ig.createReel({
        userId, token, video: origin + due.video, cover: due.cover ? origin + due.cover : '', caption: due.caption,
      });
      published[due.id] = { status: 'container', creationId, at: new Date().toISOString() };
      await db.setJSON('published', published);
      say('log', `Instagram: reel «${due.id}» pujat; es publicarà quan Instagram l'hagi processat.`);
      return new Response(`container ${due.id}`);
    }
    const mediaId = await ig.publish({
      userId,
      token,
      images: due.images.map((i) => origin + i),
      caption: due.caption,
    });
    published[due.id] = { mediaId, at: new Date().toISOString() };
    await db.setJSON('published', published);
    say('log', `Instagram: publicada «${due.id}» (${mediaId}).`);
    return new Response(`published ${due.id}`);
  } catch (err) {
    say('error', `Instagram: error${due ? ` publicant «${due.id}»` : ''}:`, err.message);
    const rec = due && published[due.id];
    if (rec && rec.status === 'publishing') {
      // Si ha fallat abans del pas final (media_publish), a Instagram no s'ha publicat res:
      // es pot tornar a provar (fins a 3 vegades). Si ha fallat al pas final, no es repeteix
      // sola, perquè podria haver-se publicat igualment.
      const tries = (rec.tries || 0) + 1;
      const ambiguous = /media_publish/.test(err.message);
      published[due.id] = ambiguous || tries >= ig.MAX_TRIES
        ? { status: 'failed', at: rec.at, tries, error: err.message.slice(0, 300) }
        : { status: 'retry', at: rec.at, tries, error: err.message.slice(0, 300) };
      try { await db.setJSON('published', published); } catch (e) { /* si no es pot desar, queda «publicant» */ }
      say('error', published[due.id].status === 'retry'
        ? `Instagram: «${due.id}» es tornarà a provar a la propera execució (intent ${tries} de ${ig.MAX_TRIES}).`
        : `Instagram: «${due.id}» no es tornarà a intentar sola. Comprova el compte.`);
    }
    if (/access token/i.test(err.message)) say('error', `Instagram: revisa IG_ACCESS_TOKEN a Netlify (${ig.describeToken(ig.envToken())}).`);
    return new Response('error', { status: 500 });
  }
}

/**
 * Feina de cada execució; `db` és el magatzem de Blobs (substituïble a les proves).
 * Desa un resum de les darreres execucions a Blobs ('runs') per poder-les consultar
 * des de /.netlify/functions/instagram-status sense entrar a Netlify.
 */
export async function run(db) {
  const notes = [];
  const say = (level, ...args) => { const m = args.join(' '); notes.push(m); console[level](m); };
  let res;
  try {
    res = await runInner(db, say);
  } catch (err) {
    say('error', `Instagram: error inesperat: ${err.message}`);
    res = new Response('error', { status: 500 });
  }
  try {
    const runs = (await db.get('runs', { type: 'json' })) || [];
    runs.unshift({ at: new Date().toISOString(), status: res.status, result: await res.clone().text(), notes: notes.slice(0, 8).map((n) => n.slice(0, 400)) });
    await db.setJSON('runs', runs.slice(0, 40));
  } catch (e) { /* el registre és opcional */ }
  return res;
}

// Cada 15 minuts, perquè les publicacions surtin a l'hora prevista (p. ex. 08:30).
export const config = { schedule: '*/15 * * * *' };
