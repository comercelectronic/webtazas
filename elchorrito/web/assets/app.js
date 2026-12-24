{
  const D = window.DATOS, { esc, euro, ficha, taza } = window.CH, R = document.documentElement.dataset.raiz || '';
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const T = Object.fromEntries(D.tazas.map((t) => [t.slug, t])), COL = Object.fromEntries(D.cols.map((c) => [c.id, c.nombre]));

  // ---- Bandeja (se guarda solo en este navegador)
  let B = [];
  try { B = (JSON.parse(localStorage.getItem('chorrito-bandeja')) || []).filter((x) => x && (T[x.slug] || x.slug === 'a-medida') && COL[x.color] && x.n > 0); } catch { B = []; }
  const nombre = (x) => (x.slug === 'a-medida' ? `A medida: «${x.frase}», letra ${x.letra}` : T[x.slug].nombre);
  const total = () => B.reduce((s, x) => s + x.n * D.precio, 0), unidades = () => B.reduce((s, x) => s + x.n, 0);
  const pedido = () => `¡Hola! Quiero pedir en ${D.marca}:\n${B.map((x) => `- ${x.n} × ${nombre(x)} (${COL[x.color].toLowerCase()})`).join('\n')}\nTotal: ${euro(total())}, envío incluido.`;
  function pintar() {
    try { localStorage.setItem('chorrito-bandeja', JSON.stringify(B)); } catch { /* sin almacenamiento */ }
    $$('[data-cuenta]').forEach((e) => { e.textContent = unidades(); });
    const c = $('#bandeja-cuerpo'); if (!c) return;
    c.innerHTML = B.length ? `<ul class="lineas">${B.map((x, i) => `<li>${x.slug === 'a-medida' ? `<span class="taza"><img class="base" src="${R}img/base/${x.color}-a.webp" alt=""></span>` : taza(T[x.slug], x.color, 'a', R, '')}<div><b>${esc(nombre(x))}</b><span>${COL[x.color]}</span><div class="cant"><button type="button" data-menos="${i}" aria-label="Quitar una unidad de ${esc(nombre(x))}">−</button><span>${x.n}</span><button type="button" data-mas="${i}" aria-label="Añadir una unidad de ${esc(nombre(x))}">+</button></div></div><strong>${euro(x.n * D.precio)}</strong></li>`).join('')}</ul>
<p class="total"><span>Total, con envío</span><strong>${euro(total())}</strong></p>
<label for="mensaje">Este es el mensaje de tu pedido</label><textarea id="mensaje" rows="5" readonly>${esc(pedido())}</textarea>
<button type="button" class="btn" data-instagram>Copiar y abrir Instagram</button> <a class="btn claro" href="mailto:${D.email}?subject=${encodeURIComponent('Pedido de tazas')}&body=${encodeURIComponent(pedido())}">Pedir por correo</a>
<p class="peque" role="status" id="aviso">Aquí no se paga nada. Te contestamos para confirmar el pedido, la dirección y el pago. Instagram: @${D.instagram} · Correo: ${D.email}</p>`
      : '<p>Está vacía. Elige una taza y vuelve: esto se arregla rápido.</p><button type="button" class="btn" data-cerrar>Ver las tazas</button>';
  }
  function anadir(it) { const y = B.find((x) => x.slug === it.slug && x.color === it.color && x.frase === it.frase && x.letra === it.letra); if (y) y.n = Math.min(20, y.n + 1); else B.push({ ...it, n: 1 }); pintar(); }
  function abrir(id) { const d = document.getElementById(id); $$('dialog[open]').forEach((x) => x !== d && x.close()); if (!d.open) d.showModal(); d.scrollTop = 0; }

  function poner(el, color, lado) { if (!el) return; el.dataset.color = color; el.dataset.lado = lado; $('.base', el).src = `${R}img/base/${color}-${lado}.webp`; const c = $('.capa', el); if (c) c.src = `${R}img/tazas/${el.dataset.taza}-${lado}.webp`; }
  const girar = (el) => poner(el, el.dataset.color, el.dataset.lado === 'a' ? 'b' : 'a');

  document.addEventListener('click', async (ev) => {
    const q = (s) => ev.target.closest(s); let b;
    if ((b = q('[data-girar]'))) { ev.preventDefault(); girar($('.taza', b.parentElement)); return; }
    if ((b = q('[data-anadir]'))) { const f = b.closest('[data-ficha]'); anadir({ slug: f.dataset.ficha, color: $('.taza', f).dataset.color }); abrir('bandeja'); return; }
    if (q('[data-bandeja]')) { pintar(); abrir('bandeja'); return; }
    if (q('[data-cerrar]')) { const d = q('dialog'); d.close(); return; }
    if ((b = q('[data-mas]'))) { const x = B[+b.dataset.mas]; x.n = Math.min(20, x.n + 1); pintar(); return; }
    if ((b = q('[data-menos]'))) { const i = +b.dataset.menos; if (--B[i].n < 1) B.splice(i, 1); pintar(); return; }
    if (q('[data-instagram]')) { const m = $('#mensaje'); let ok = true; try { await navigator.clipboard.writeText(m.value); } catch { m.select(); ok = false; } $('#aviso').innerHTML = `${ok ? 'Pedido copiado.' : 'Copia el mensaje de arriba.'} Ahora <a href="https://ig.me/m/${D.instagram}" target="_blank" rel="noopener">abre el chat de @${D.instagram}</a> y pégalo.`; if (ok) window.open(`https://ig.me/m/${D.instagram}`, '_blank', 'noopener'); return; }
    if ((b = q('[data-copiar]'))) { const t = b.textContent; try { await navigator.clipboard.writeText(b.dataset.copiar); b.textContent = 'Copiada'; } catch { b.textContent = 'No se ha podido copiar'; } setTimeout(() => { b.textContent = t; }, 1600); return; }
    if ((b = q('a[data-ver]')) && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey) { ev.preventDefault(); $('#vista-cuerpo').innerHTML = ficha(T[b.dataset.ver], D, R, 'h2') + `<p class="peque"><a href="${R}tazas/${b.dataset.ver}.html">Abrir la página de esta taza</a></p>`; abrir('vista'); return; }
    if ((b = q('[data-pase]'))) { const s = $('#pase'); s.scrollBy({ left: +b.dataset.pase * s.clientWidth * 0.8, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); return; }
    if (ev.target.tagName === 'DIALOG') ev.target.close();
  });
  document.addEventListener('change', (ev) => { const i = ev.target; if (i.name && i.name.startsWith('color-')) { const f = i.closest('[data-ficha],[data-medida]'); poner($('.taza', f), i.value, $('.taza', f).dataset.lado); $('[data-nombre-color]', f).textContent = COL[i.value]; } });

  // ---- Catálogo: filtros y búsqueda
  const lista = $('#lista');
  if (lista) {
    const bus = $('#buscar'), cards = $$('li', lista), limpio = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); let cat = 'todas';
    const filtrar = () => { const q = limpio(bus.value.trim()); let n = 0; cards.forEach((li) => { const v = (cat === 'todas' || li.dataset.cat === cat) && q.split(/\s+/).every((w) => limpio(li.dataset.q).includes(w)); li.hidden = !v; n += v; }); $$('[data-filtro]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.filtro === cat)); $('#cuantas').textContent = n ? `${n} ${n === 1 ? 'taza' : 'tazas'}` : 'Ninguna con esas palabras. Prueba con «café», «gato» o «profe».'; };
    const hash = () => { const h = location.hash.slice(1); if (D.cats.some((c) => c.id === h)) { cat = h; filtrar(); $('#tazas').scrollIntoView(); } };
    $$('[data-filtro]').forEach((b) => b.addEventListener('click', () => { cat = b.dataset.filtro; filtrar(); }));
    bus.addEventListener('input', filtrar); addEventListener('hashchange', hash); filtrar(); hash();
    if (matchMedia('(hover:hover)').matches) lista.addEventListener('mouseover', (e) => { const a = e.target.closest('.foto'); if (a && !a.contains(e.relatedTarget)) { const t = $('.taza', a); poner(t, t.dataset.color, 'b'); a.addEventListener('mouseleave', () => poner(t, t.dataset.color, 'a'), { once: true }); } });
  }

  // ---- Tu frase en una taza
  const med = $('[data-medida]');
  if (med) {
    const fr = $('#frase'), out = $('#frase-vista'), letra = $('#letra');
    const ver = () => { const s = fr.value.trim() || 'Tu frase aquí'; out.textContent = s; out.style.fontFamily = letra.value; out.style.fontSize = `${Math.max(4.6, 11.5 - s.length * 0.11)}cqw`; };
    fr.addEventListener('input', ver); letra.addEventListener('change', ver); ver();
    $('#medida').addEventListener('submit', (e) => { e.preventDefault(); const s = fr.value.trim(); if (!s) { fr.focus(); return; } anadir({ slug: 'a-medida', color: $('.taza', med).dataset.color, frase: s, letra: letra.selectedOptions[0].text.toLowerCase() }); abrir('bandeja'); });
  }
  pintar();
}
