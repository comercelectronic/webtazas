// Piezas compartidas por el generador (Node) y el navegador.
(function (g) {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const euro = (c) => (c / 100).toFixed(2).replace('.', ',') + ' €';
  // La taza son dos capas: la taza en blanco del color elegido y el dibujo, que se multiplica encima.
  const taza = (t, color, lado, raiz, alt, vago = true) => `<span class="taza" data-taza="${t.slug}" data-color="${color}" data-lado="${lado}"><img class="base" src="${raiz}img/base/${color}-${lado}.webp" alt="" width="1000" height="1000"${vago ? ' loading="lazy"' : ''}><img class="capa" src="${raiz}img/tazas/${t.slug}-${lado}.webp" alt="${esc(alt)}" width="1000" height="1000"${vago ? ' loading="lazy"' : ''}></span>`;
  const wa = (texto) => `https://wa.me/?text=${encodeURIComponent(texto)}`;
  const ficha = (t, D, raiz, H = 'h1') => {
    const c = D.cats.find((x) => x.id === t.cat), f = t.f;
    return `<div class="ficha" data-ficha="${t.slug}" style="--f:${c.fondo};--k:${c.acento}">
<div class="ficha-foto">${taza(t, t.color, 'a', raiz, `Taza «${t.nombre}»`, false)}<button type="button" class="girar" data-girar>Dar la vuelta</button></div>
<div class="ficha-info"><p class="cat">${esc(c.nombre)}</p><${H}>${esc(t.nombre)}</${H}><p>${esc(t.texto)}</p>
<fieldset><legend>Color del asa y el interior: <b data-nombre-color>${esc(D.cols.find((x) => x.id === t.color).nombre)}</b></legend><div class="colores">${D.cols.map((x) => `<label style="--c:${x.hex}" title="${esc(x.nombre)}"><input type="radio" name="color-${t.slug}" value="${x.id}"${x.id === t.color ? ' checked' : ''}><span class="sr">${esc(x.nombre)}</span></label>`).join('')}</div></fieldset>
<p class="compra"><strong>${euro(D.precio)}</strong> <span>Envío gratuito</span></p>
<button type="button" class="btn" data-anadir>Añadir a la bandeja</button>
<p class="peque">Taza de cerámica. La imagen es una simulación: el color puede variar un poco.</p>
<blockquote class="mini"><p>${esc(f.a)} <b>${esc(f.b)}</b></p><a href="${wa(`${f.a} ${f.b}`)}" target="_blank" rel="noopener">Reenviar la frase por WhatsApp</a></blockquote></div></div>`;
  };
  const api = { esc, euro, taza, ficha, wa };
  if (typeof module !== 'undefined') module.exports = api; else g.CH = api;
})(typeof window === 'undefined' ? {} : window);
