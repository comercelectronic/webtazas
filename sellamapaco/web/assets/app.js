{
  const D = window.DATOS, P = window.PINTA, R = document.documentElement.dataset.raiz || '', T = Object.fromEntries(D.razas.map((t) => [t.slug, t]));
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`), euro = (c) => (c / 100).toFixed(2).replace('.', ',') + ' €', limpio = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const img = {}, carga = (u) => img[u] || (img[u] = new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { delete img[u]; no(new Error(u)); }; i.src = R + u; }));
  const letras = Promise.all(['800 20px PacoX', '500 20px PacoM'].map((f) => document.fonts.load(f, 'aáñ')));

  // ---- Taza en directo: raza, nombre y sexo
  const editor = $('[data-editor]');
  if (editor) {
    const raza = $('[name=raza]', editor), nom = $('[name=nombre]', editor), zona = $('[data-zona]') || editor; let turno = 0;
    const sexo = () => $('[name=sexo]:checked', editor).value, t = () => T[raza ? raza.value : editor.dataset.editor];
    const ver = async () => {
      const yo = ++turno, x = t(), [f, c, a] = D.colores[x.color]; if (zona.classList.contains('hero')) { zona.style.setProperty('--f', f); zona.style.setProperty('--t', c); zona.style.setProperty('--a', a); }
      nom.placeholder = x.nombre; const tit = $('[data-nombre]'); if (tit) { tit.textContent = `${nom.value.trim() || x.nombre}.`; tit.style.fontSize = `${Math.min(1, 9 / tit.textContent.length)}em`; }
      try { const [pe, A, B] = await Promise.all([carga(`img/perros/${x.slug}.webp`), carga('img/base/a.webp'), carga('img/base/b.webp'), letras]); if (yo !== turno) return;
        for (const [l, base] of [['a', A], ['b', B]]) { const cv = $(`canvas[data-lado=${l}]`); P.taza(cv.getContext('2d'), base, P.cara(document, l, x, D.colores[x.color], pe, { sexo: sexo(), nombre: nom.value }), l, cv.width); cv.hidden = false; const f0 = $(`img[data-lado=${l}]`); if (f0) f0.hidden = true; }
      } catch { /* se queda la foto fija */ }
    };
    let espera; const pronto = () => { clearTimeout(espera); espera = setTimeout(ver, 60); };
    nom.addEventListener('input', pronto); $$('[name=sexo]', editor).forEach((i) => i.addEventListener('change', ver));
    if (raza) raza.addEventListener('change', () => { $(`[name=sexo][value=${t().sexo}]`, editor).checked = true; ver(); });
    editor.addEventListener('submit', (e) => { e.preventDefault(); const x = t(); anadir({ slug: x.slug, nombre: nom.value.trim(), sexo: sexo() }); abrir(); });
    ver();
  }

  // ---- Bandeja (se guarda solo en este navegador)
  const CL = 'paco-bandeja', d = $('#bandeja'); let B = [];
  try { B = (JSON.parse(localStorage.getItem(CL)) || []).filter((x) => x && T[x.slug] && x.n > 0 && typeof x.nombre === 'string'); } catch { B = []; }
  const total = () => B.reduce((s, x) => s + x.n * D.precio, 0), pedido = () => `¡Hola! Quiero pedir en ${D.marca}:\n${B.map((x) => `- ${x.n} × ${T[x.slug].raza}, se llama «${x.nombre}» (${x.sexo === 'h' ? 'hembra' : 'macho'})`).join('\n')}\nTotal: ${euro(total())}, envío incluido.`;
  function pintar() {
    try { localStorage.setItem(CL, JSON.stringify(B)); } catch { /* sin almacenamiento */ }
    $$('[data-cuenta]').forEach((e) => { e.textContent = B.reduce((s, x) => s + x.n, 0); });
    $('#cuerpo').innerHTML = B.length ? `<ul class="lineas">${B.map((x, i) => `<li><img src="${R}img/tazas/${x.slug}-a.webp" alt="" width="86" height="86"><div><span class="nom">${esc(x.nombre)}</span><small>${esc(T[x.slug].raza)}, ${x.sexo === 'h' ? 'hembra' : 'macho'}</small><div class="cant"><button type="button" data-n="-1" data-i="${i}" aria-label="Quitar una taza de ${esc(x.nombre)}">−</button><span>${x.n}</span><button type="button" data-n="1" data-i="${i}" aria-label="Añadir una taza de ${esc(x.nombre)}">+</button></div></div><b>${euro(x.n * D.precio)}</b></li>`).join('')}</ul><p class="total"><span>Total, con envío</span><strong>${euro(total())}</strong></p>
<label class="t" for="mensaje">El mensaje de tu pedido</label><textarea id="mensaje" rows="5" readonly>${esc(pedido())}</textarea><button type="button" class="btn" data-instagram>Copiar y abrir Instagram</button><a class="btn claro" href="mailto:${D.email}?subject=${encodeURIComponent('Pedido de tazas')}&body=${encodeURIComponent(pedido())}">Pedir por correo</a>
<p class="peque" role="status" id="aviso">Aquí no se paga. Te contestamos para confirmar los nombres, la dirección y el pago. Revisa los nombres: las tazas personalizadas solo se cambian o devuelven si llegan rotas, con defectos o equivocadas.</p>` : '<p>Está más vacía que el cuenco de Coco a las nueve.</p><button type="button" class="btn" data-cerrar>Ver las tazas</button>';
  }
  function anadir(it) { const y = B.find((x) => x.slug === it.slug && x.nombre === it.nombre && x.sexo === it.sexo); if (y) y.n = Math.min(20, y.n + 1); else B.push({ ...it, n: 1 }); pintar(); }
  function abrir() { if (!d.open) d.showModal(); d.scrollTop = 0; }
  document.addEventListener('click', async (ev) => {
    let b; const q = (s) => ev.target.closest(s);
    if (q('[data-bandeja]')) { pintar(); abrir(); } else if (q('[data-cerrar]') || ev.target === d) d.close();
    else if ((b = q('[data-n]'))) { const x = B[+b.dataset.i]; x.n = Math.min(20, x.n + +b.dataset.n); if (x.n < 1) B.splice(+b.dataset.i, 1); pintar(); }
    else if ((b = q('[data-gira]'))) { const s = b.closest('li').classList.toggle('gira'); b.textContent = s ? 'Ver delante' : 'Ver detrás'; }
    else if (q('[data-instagram]')) { const m = $('#mensaje'); let ok = true; try { await navigator.clipboard.writeText(m.value); } catch { m.select(); ok = false; } $('#aviso').innerHTML = `${ok ? 'Pedido copiado.' : 'Copia el mensaje de arriba.'} Ahora <a href="https://ig.me/m/${D.instagram}" target="_blank" rel="noopener">abre el chat de @${D.instagram}</a> y pégalo.`; if (ok) window.open(`https://ig.me/m/${D.instagram}`, '_blank', 'noopener'); }
    else if ((b = q('[data-copiar]'))) { const t = b.textContent; try { await navigator.clipboard.writeText(b.dataset.copiar); b.textContent = 'Copiada'; } catch { b.textContent = 'No se ha podido copiar'; } setTimeout(() => { b.textContent = t; }, 1600); }
  });
  const bus = $('#buscar');
  if (bus) bus.addEventListener('input', () => { const q = limpio(bus.value.trim()).split(/\s+/); let n = 0; $$('#lista li').forEach((li) => { const v = q.every((w) => limpio(li.dataset.q).includes(w)); li.hidden = !v; n += v; }); $('#cuantas').textContent = n ? `${n} ${n === 1 ? 'taza' : 'tazas'}` : 'Aún no tenemos esa raza. Escríbenos y lo miramos.'; });
  pintar();
}
