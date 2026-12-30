// Mesa interactiva, ganchillo que se teje, filtro de tazas, cesta y pago.
(() => {
  const D = window.DATOS, R = document.body.dataset.raiz || '', $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)], eur = (c) => (c / 100).toFixed(2).replace('.', ',') + ' €', quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const taza = (s) => D.tazas.find((t) => t.slug === s), gan = (s) => D.ganchillo.find((g) => g.slug === s), img = (u) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = R + 'img/' + u; });
  const el = (t, a = {}, ...h) => { const n = document.createElement(t); for (const [k, v] of Object.entries(a)) k.startsWith('on') ? n.addEventListener(k.slice(2), v) : n.setAttribute(k, v); n.append(...h.filter((x) => x != null)); return n; };
  const vale = (t, p) => (t ? D.precio : 0) + (p ? gan(p).precioCent : 0);

  // La cesta vive en este navegador: líneas { t: taza, p: ganchillo, n: unidades }.
  const CLAVE = 'tazaypunto', memoria = { v: [] }, MAX = 20;
  const lee = () => { try { return (JSON.parse(localStorage.getItem(CLAVE)) || []).filter((l) => (l.t || l.p) && (!l.t || taza(l.t)) && (!l.p || (gan(l.p) && !gan(l.p).agotado)) && l.n > 0); } catch { return memoria.v; } };
  const guarda = (v) => { memoria.v = v; try { localStorage.setItem(CLAVE, JSON.stringify(v)); } catch { /* sin almacenamiento */ } cuenta(); };
  const cuenta = () => { const n = lee().reduce((a, l) => a + l.n, 0); for (const b of $$('[data-cuantas]')) b.textContent = n || ''; };
  const mete = (t, p) => { const v = lee(), l = v.find((x) => x.t === t && x.p === p); if (l) l.n = Math.min(l.n + 1, MAX); else v.push({ t, p, n: 1 }); guarda(v); };

  const bolsa = $('#cesta'), lineas = $('[data-lineas]', bolsa), pie = $('[data-pie]', bolsa);
  const nombreP = (g) => (g.tipo === 'posavasos' ? `Posavasos ${g.nombre}` : g.nombre), cierra = () => bolsa.close();
  const abre = () => { pinta(); if (!bolsa.open) bolsa.showModal(); };
  const pinta = () => {
    const v = lee(), ult = v.findLast((l) => l.t); lineas.replaceChildren(); pie.replaceChildren(); if (ult) { const [a, b] = taza(ult.t).mantel; bolsa.style.setProperty('--claro', a); bolsa.style.setProperty('--fuerte', b); }
    if (!v.length) { lineas.append(el('div', { class: 'vacio' }, el('p', {}, 'Todavía no hay nada. La mesa está puesta.'), el('button', { class: 'boton', type: 'button', onclick: cierra }, 'Elegir una taza'))); return; }
    v.forEach((l, i) => {
      const cambia = (d) => { const w = lee(); w[i].n = Math.min(MAX, w[i].n + d); guarda(w.filter((x) => x.n > 0)); pinta(); }, g = l.p && gan(l.p), nom = l.t ? `Taza «${taza(l.t).frase}»` : nombreP(g);
      lineas.append(el('div', { class: 'linea' }, el('div', { class: 'dos' }, el('img', { src: `${R}img/mini/${l.t || l.p}.webp`, alt: '' }), l.t && l.p ? el('img', { src: `${R}img/mini/${l.p}.webp`, alt: '' }) : null),
        el('div', { class: 'que' }, el('b', {}, l.t ? taza(l.t).frase : g.nombre), el('span', {}, l.t ? (g ? `Taza y ${nombreP(g).toLowerCase()}` : 'Solo la taza') : nombreP(g) === g.nombre ? 'Pieza suelta' : 'Posavasos suelto')), el('strong', {}, eur(vale(l.t, l.p) * l.n)),
        el('div', { class: 'cuantas' }, el('button', { type: 'button', 'aria-label': `Quitar uno: ${nom}`, onclick: () => cambia(-1) }, '–'), el('output', {}, String(l.n)), el('button', { type: 'button', 'aria-label': `Añadir uno: ${nom}`, onclick: () => cambia(1) }, '+'))));
    });
    const sub = v.reduce((a, l) => a + vale(l.t, l.p) * l.n, 0), gratis = D.envio.gratisDesdeCent && sub >= D.envio.gratisDesdeCent, env = gratis ? 0 : D.envio.precioCent;
    const fila = (a, b, c = '') => el('p', { class: 'cuenta ' + c }, el('span', {}, a), el('span', {}, b)), error = el('p', { class: 'error', role: 'alert' });
    const paga = el('button', { class: 'boton', type: 'button', onclick: async () => {
      paga.disabled = true; paga.textContent = 'Abriendo el pago…'; error.textContent = ''; let r = null;
      try { const x = await fetch('/api/pagar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lineas: lee() }) }); r = { ok: x.ok, estado: x.status, ...(await x.json()) }; } catch { /* sin conexión o web de muestra */ }
      if (r && r.ok && /^https:\/\/checkout\.stripe\.com\//.test(r.url)) { location.href = r.url; return; }
      paga.disabled = false; paga.textContent = textoPaga; if (r && r.estado === 400) { error.textContent = r.error; return; }
      if (D.abierta) { error.textContent = `No hemos podido abrir el pago. Prueba otra vez en un minuto${D.email ? ` o escríbenos a ${D.email}` : ''}.`; return; }
      pie.replaceChildren(el('div', { class: 'ensayo', tabindex: '-1' }, el('b', {}, 'Aquí se abre la página de pago'), el('p', {}, `Se paga ${D.pagos} y se escribe la dirección. Como la tienda todavía es una muestra, no se cobra nada.`), el('div', { class: 'pie' }, el('a', { class: 'boton', href: R + 'gracias.html' }, 'Ver cómo termina'), el('button', { class: 'boton claro', type: 'button', onclick: pinta }, 'Volver a la cesta')))); pie.firstElementChild.focus();
    } }), textoPaga = `Pagar ${eur(sub + env)}`; paga.textContent = textoPaga;
    pie.append(fila('Envío a España', env ? eur(env) : 'Gratis'), fila('Total', eur(sub + env), 'total'), error, paga, el('p', { class: 'nota' }, `Impuestos incluidos. Se paga ${D.pagos}. Al pagar aceptas las `, el('a', { href: R + 'condiciones.html' }, 'condiciones de compra'), '.'));
  };
  for (const b of $$('[data-abre-cesta]')) b.addEventListener('click', abre); $('[data-cierra]', bolsa).addEventListener('click', cierra); bolsa.addEventListener('click', (ev) => { if (ev.target === bolsa) cierra(); });
  for (const b of $$('[data-suma]')) b.addEventListener('click', () => { mete(null, b.dataset.suma); abre(); });
  cuenta(); addEventListener('storage', cuenta); if (location.hash === '#cesta') abre();
  if (document.body.classList.contains('fin')) { if (!D.abierta || new URLSearchParams(location.search).has('sesion')) guarda([]); }

  const caja = $('[data-mesa]');
  if (caja) {
    const fija = caja.dataset.taza, q = new URLSearchParams(location.search), e = { t: fija || $('[name=taza]:checked').value, p: $('[name=posavasos]:checked').value }, gira = $('[data-gira]', caja); let m = null, turno = 0;
    if (!fija && taza(q.get('taza'))) e.t = q.get('taza'); if (gan(q.get('posavasos'))) e.p = q.get('posavasos'); let tocado = q.has('posavasos');
    const textos = () => {
      const t = taza(e.t), n = $('[data-nombre-taza]', caja); if (n) n.textContent = t.frase; $('[data-nombre-posavasos]', caja).textContent = e.p ? gan(e.p).nombre : 'Ninguno'; $('[data-pide]', caja).textContent = `A la cesta por ${eur(vale(e.t, e.p))}`;
      const [a, b] = t.mantel; caja.style.setProperty('--claro', a); caja.style.setProperty('--fuerte', b);
      for (const r of $$('[name=taza]', caja)) r.checked = r.value === e.t; for (const r of $$('[name=posavasos]', caja)) r.checked = r.value === e.p;
    };
    const lado = (l) => { if (m) m.mira(l); gira.textContent = l === 'frente' ? 'Ver el otro lado' : 'Ver la frase'; }; let cara = 'frente';
    const pon = async (que, ya) => { textos(); if (!m) { const f = $('.quieta', caja); f.src = `${R}img/tazas/${e.t}${cara === 'frente' ? '' : '-detras'}.webp`; return; } const k = ++turno, [d, p] = await Promise.all([img(`disenos/${e.t}.webp`), e.p ? img(`ganchillo/${e.p}.webp`) : null]); if (k !== turno && !ya) return; if (que !== 'p') m.taza(d, taza(e.t).mantel, ya); if (que !== 't' || cambiaP) m.posavasos(p, e.p, ya); cambiaP = false; }; let cambiaP = false;
    const eligeTaza = (s) => { if (s === e.t) return; e.t = s; if (!tocado) { const p = taza(s).posavasos; if (p !== e.p) { e.p = p; cambiaP = true; } } cara = 'frente'; lado(cara); pon('t'); const l = $(`[name=taza][value=${s}]`, caja), tr = l && l.closest('.tira'); if (tr) tr.scrollTo({ left: l.parentElement.offsetLeft - tr.clientWidth / 2 + 36, behavior: 'smooth' }); };
    const eligeP = (s) => { if (s === e.p) return; tocado = true; e.p = s; pon('p'); };
    for (const r of $$('[name=taza]', caja)) r.addEventListener('change', () => eligeTaza(r.value)); for (const r of $$('[name=posavasos]', caja)) r.addEventListener('change', () => eligeP(r.value));
    for (const b of $$('[data-va]', caja)) b.addEventListener('click', () => { const i = D.tazas.findIndex((t) => t.slug === e.t), n = D.tazas.length; eligeTaza(D.tazas[(i + Number(b.dataset.va) + n) % n].slug); });
    gira.addEventListener('click', () => { cara = cara === 'frente' ? 'detras' : 'frente'; lado(cara); if (!m) pon(); });
    $('[data-pide]', caja).addEventListener('click', () => { if (m) m.salta(); mete(e.t, e.p); abre(); });
    for (const b of $$('[data-pon]')) b.addEventListener('click', () => { caja.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); eligeP(b.dataset.pon); });
    textos(); if (e.t !== $('.quieta', caja).src.replace(/.*\/|\.webp.*/g, '')) pon();
    const sitio = fija ? (w) => ({ x: .5, y: w < 860 ? .55 : .52, ancho: .86, alto: w < 860 ? .84 : .74 }) : (w, a) => (innerWidth <= 860 ? { x: .5, y: .64, ancho: .9, alto: .62 } : { x: w > 1500 ? .7 : .725, y: .55, ancho: .46, alto: Math.min(.8, 760 / a) });
    if (window.Mesa) (async () => { try { const n = window.Mesa($('canvas', caja), { sitio }); m = n; await pon('', true); n.cae(); caja.classList.add('lista'); } catch (x) { m = null; caja.classList.remove('lista'); } })();
  }

  const filtros = $$('.filtro button'); for (const b of filtros) b.addEventListener('click', () => { for (const o of filtros) o.setAttribute('aria-pressed', o === b); for (const li of $$('.colcha > li')) li.hidden = !!b.dataset.tipo && li.dataset.tipo !== b.dataset.tipo; });

  // Al llegar al ganchillo, cada posavasos se teje delante de ti: crece en espiral, vuelta a vuelta, con su hebra y su aguja. Sin animación se ve la foto entera.
  if (!quieto && 'IntersectionObserver' in window) {
    const TAU = Math.PI * 2, teje = (caja, espera) => {
      const f = $('img', caja); if (!f.complete || !f.naturalWidth) return; const L = f.clientWidth, M = L * .3, dpr = Math.min(devicePixelRatio, 2), c = el('canvas', { 'aria-hidden': 'true' }), T = L + M * 2, VUELTAS = 7, w = L * .52 / VUELTAS; c.width = c.height = T * dpr; Object.assign(c.style, { left: -M + 'px', top: -M + 'px', width: T + 'px', height: T + 'px' }); f.style.opacity = 0; caja.append(c);
      const x = c.getContext('2d'), CX = T / 2, muestra = document.createElement('canvas'); muestra.width = muestra.height = 64; const y = muestra.getContext('2d', { willReadFrequently: true }); y.drawImage(f, 0, 0, 64, 64); let color = 'rgb(230,220,210)', t0 = 0; const DUR = 2600, fin = TAU * VUELTAS;
      const radio = (a, O) => (O < a ? 0 : (Math.floor((O - a) / TAU) + 1) * w);
      const paso = (t) => {
        t0 = t0 || t + espera; const k = Math.max(0, Math.min(1, (t - t0) / DUR)), O = fin * k ** .62, a0 = O % TAU, vuelta = Math.floor(O / TAU), r0 = (vuelta + .5) * w, puntos = 6 + vuelta * 6; x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, T, T);
        if (k >= 1) { f.style.opacity = ''; c.remove(); return; }
        x.save(); x.beginPath(); x.moveTo(CX, CX); for (let i = 0; i <= 260; i++) { const a = i / 260 * TAU * .99999, r = radio(a, O), q = r ? r + Math.abs(Math.sin(a * puntos / 2)) * w * .16 : 0; x.lineTo(CX + Math.cos(a) * q, CX + Math.sin(a) * q); } x.closePath(); x.clip(); x.drawImage(f, M, M, L, L); x.restore();
        const px = CX + Math.cos(a0) * r0, py = CX + Math.sin(a0) * r0, d = y.getImageData(Math.max(0, Math.min(63, (px - M) / L * 64 | 0)), Math.max(0, Math.min(63, (py - M) / L * 64 | 0)), 1, 1).data; if (d[3] > 200) color = `rgb(${d[0]},${d[1]},${d[2]})`;
        const g = w * .34, punto = Math.abs(Math.sin(a0 * puntos / 2)); x.lineCap = 'round'; x.strokeStyle = 'rgba(20,0,8,.35)'; x.lineWidth = g; const hebra = (dy) => { x.beginPath(); x.moveTo(px, py + dy); x.bezierCurveTo(px + L * .1, py + L * .2 + dy, T * .74, T * .72 + dy, T * .8, T + 20); x.stroke(); }; hebra(4); x.strokeStyle = color; hebra(0); x.setLineDash([g * .5, g * .8]); x.strokeStyle = 'rgba(255,255,255,.28)'; x.lineWidth = g * .4; hebra(-g * .15); x.setLineDash([]);
        const hx = px + punto * w * .3, hy = py - punto * w * .3, lx = hx + L * .4, ly = hy - L * .34; x.strokeStyle = 'rgba(20,0,8,.35)'; x.lineWidth = L * .032; x.beginPath(); x.moveTo(hx, hy + 5); x.lineTo(lx, ly + 7); x.stroke(); x.strokeStyle = '#f3c04b'; x.beginPath(); x.moveTo(hx, hy); x.lineTo(lx, ly); x.stroke(); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = L * .008; x.beginPath(); x.moveTo(hx + L * .02, hy - L * .024); x.lineTo(lx - 4, ly - L * .004); x.stroke();
        x.globalCompositeOperation = 'destination-out'; x.shadowBlur = 0; const nada = x.createLinearGradient(0, M + L, 0, T - M * .25); nada.addColorStop(0, 'rgba(0,0,0,0)'); nada.addColorStop(1, '#000'); x.fillStyle = nada; x.fillRect(0, M + L, T, M); x.globalCompositeOperation = 'source-over';
        requestAnimationFrame(paso);
      }; requestAnimationFrame(paso);
    };
    const ojo = new IntersectionObserver((es) => { let i = 0; for (const o of es) if (o.isIntersecting) { ojo.unobserve(o.target); teje(o.target, i++ * 260); } }, { threshold: .35 }); for (const c of $$('.labor')) ojo.observe(c);
  }

  const hoja = $('form.hoja');
  if (hoja) {
    const error = $('.error', hoja), mira = { nombre: (x) => x.trim().length > 1 || 'Falta tu nombre.', email: (x) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x.trim()) || 'Ese correo no está bien escrito.', que: (x) => x.trim().length > 1 || 'Dinos qué quieres devolver.' };
    hoja.addEventListener('input', (ev) => { const f = mira[ev.target.name]; if (f && ev.target.getAttribute('aria-invalid') === 'true' && f(ev.target.value) === true) { ev.target.setAttribute('aria-invalid', 'false'); error.textContent = ''; } });
    hoja.addEventListener('submit', async (ev) => {
      ev.preventDefault(); let mal = null; for (const [k, f] of Object.entries(mira)) { const c = hoja.elements[k], r = f(c.value); c.setAttribute('aria-invalid', r !== true); if (r !== true && !mal) mal = [c, r]; }
      if (mal) { error.textContent = mal[1]; mal[0].focus(); return; } error.textContent = ''; const b = $('[type=submit]', hoja), d = hoja.elements, fecha = new Date().toLocaleString('es-ES', { dateStyle: 'long', timeStyle: 'short' }); d.fecha.value = fecha; b.disabled = true; let bien = false;
      try { bien = (await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(hoja)).toString() })).ok; } catch { /* sin conexión o web de muestra */ }
      b.disabled = false; if (!bien && D.abierta) { error.textContent = `No se ha podido enviar. Prueba otra vez en un minuto${D.email ? ` o escríbenos a ${D.email}` : ''}.`; return; }
      const caja = el('div', { class: 'hoja', tabindex: '-1' }, el('h2', {}, bien ? 'Desistimiento recibido' : 'Así quedaría avisado'), el('p', {}, bien ? `Queda registrado el ${fecha}. Te mandamos la confirmación a ${d.email.value.trim()} con la dirección para la devolución.` : 'La tienda todavía es una muestra y no se ha enviado nada.')); hoja.replaceWith(caja); caja.focus();
    });
  }
})();
