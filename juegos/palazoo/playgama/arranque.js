/* Playgama pide este orden: primero su SDK, luego la partida guardada y al final el juego. Hasta entonces no se dibuja nada. */
(async () => {
  const espera = (p, ms) => Promise.race([p, new Promise((r, j) => setTimeout(() => j(new Error('tarda')), ms))]);
  const P = (window.PUENTE = { bridge: null, partida: null }), b = window.bridge;
  if (b) try { await espera(b.initialize(), 15000); P.bridge = b; P.partida = await leer(b); } catch (e) { console.warn('Bridge no disponible', e); }
  /* Si la partida no se puede leer, no se guarda en esta visita: así no se pisa la que ya hubiera. */
  async function leer(k) { for (let i = 0; i < 3; i++) try { const v = (await espera(k.storage.get(['palazoo']), 5000))[0]; return v && typeof v === 'object' ? JSON.stringify(v) : v; } catch (e) { if (i === 2) { P.sinLeer = true; return null; } } return null; }
  document.documentElement.classList.remove('espera');
  const s = document.createElement('script'); s.src = 'game.js'; document.body.append(s);
})();
