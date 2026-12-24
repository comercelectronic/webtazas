{
  const D = window.DATOS, P = window.PINTA, R = document.documentElement.dataset.raiz || '', T = Object.fromEntries(D.razas.map((t) => [t.slug, t]));
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`), euro = (c) => (c / 100).toFixed(2).replace('.', ',') + ' €', limpio = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const img = {}, carga = (u) => img[u] || (img[u] = new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { delete img[u]; no(new Error(u)); }; i.src = R + u; }));
  const letras = Promise.all(['800 20px PacoX', '500 20px PacoM'].map((f) => document.fonts.load(f, 'aáñ')));

  // ---- La escena: taza (3D si se puede), perro, nombre y color cambian con el formulario
  const editor = $('[data-editor]'), pelajes = (b) => D.razas.filter((t) => t.slug === b || t.de === b), punto = (s) => (/[.!?…]$/.test(s) ? s : s + '.'), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const partido = (x) => (typeof x.remate === 'string' ? { ...x, remate: P.parte(x.remate) } : x), lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  let actual = null, mio = null; // mio: el dibujo hecho con la foto del cliente
  if (editor) {
    const propio = editor.dataset.editor === 'propio', raza = $('[name=raza]', editor), nom = $('[name=nombre]', editor), zona = $('[data-zona]'), esc3 = $('[data-escena]'), tz = $('.tz', esc3), caja = $('[data-pelajes]', editor), h1 = $('[data-nombre]'), bCara = $('[data-cara]');
    let turno = 0, pel = '', lado = 'a', tres = null, visto = '', teñido = '', tocado = false;
    const val = (n) => $(`[name=${n}]`, editor).value.trim(), sexo = () => $('[name=sexo]:checked', editor).value, base = () => (raza ? raza.value : editor.dataset.editor);
    const suyo = () => ({ ...D.propio, ...(mio ? { m: mio.m, corte: 0 } : {}), color: $('[name=color]:checked', editor).value, ...Object.fromEntries(['inicio', 'remate', 'trabajo', 'gusta', 'odia'].map((n) => [n, val(n) ? punto(val(n)) : D.propio[n]])) });
    const t = () => (propio ? suyo() : T[pel] || T[base()]), nombre = () => nom.value.trim() || t().nombre;
    actual = () => ({ x: t(), nombre: nombre(), sexo: sexo(), busto: busto(t()) });
    const dibujo = (x) => (propio && mio ? mio.im : carga(`img/perros/${propio ? D.propio.muestra : x.slug}.webp`)), busto = (x) => (propio && mio ? mio.bu : carga(`img/busto/${propio ? D.propio.muestra : x.slug}.webp`));
    // El color entra como una ola desde la taza
    const tiñe = (c) => {
      if (c === teñido) return; const [f, k, a] = D.colores[c], b = document.body, ola = $('.ola', zona), primero = !teñido; teñido = c; b.style.setProperty('--t', k); b.style.setProperty('--a', a); if (primero || quieto) { b.style.setProperty('--f', f); return; }
      const z = zona.getBoundingClientRect(), e = esc3.getBoundingClientRect(), o = `at ${e.left + e.width / 2 - z.left}px ${e.top + e.height * .55 - z.top}px`; ola.style.background = f; ola.hidden = false;
      ola.animate({ clipPath: [`circle(0 ${o})`, `circle(${Math.hypot(z.width, z.height)}px ${o})`] }, { duration: 750, easing: 'cubic-bezier(.3,.1,.3,1)' }).finished.then(() => { if (teñido === c) { b.style.setProperty('--f', f); ola.hidden = true; } }, () => {}); setTimeout(() => { if (teñido === c) b.style.setProperty('--f', f); }, 500);
    };
    const titula = () => { if (!h1) return; h1.textContent = `${nombre()}.`; h1.style.fontSize = '100px'; const an = innerWidth > 1000, w = h1.offsetWidth; h1.style.fontSize = `${Math.min(100 * zona.clientWidth * (an ? .55 : .88) / w, an ? Math.min(zona.clientHeight * .43, 420) : zona.clientWidth * .4)}px`; };
    const quiere = () => { const n = nombre(), s = `Quiero la ${n.length > 9 ? 'suya' : `de ${n}`}`; $$('[data-quiero]').forEach((e) => { e.textContent = s; }); $$('[data-suyo]').forEach((e) => { e.textContent = n; }); };
    const letrero = (x) => {
      quiere(); const im = $('.acompana img'), k = propio && mio ? mio.mini : `${R}img/mini/${propio ? D.propio.muestra : x.slug}.webp`; if (im && im.dataset.k !== k) { im.dataset.k = k; im.src = k; }
      const f = $('[data-frase]'); if (f) f.innerHTML = `${esc(P.sexo(x.inicio, sexo()))} <b>${esc(P.sexo([].concat(x.remate).join(' '), sexo()))}</b>`; };
    const mira = (l) => { lado = l; bCara.textContent = l === 'a' ? 'Ver detrás' : 'Ver delante'; if (tres) tres.mira(l); else ver(); };
    const ver = async () => {
      const yo = ++turno, x = t(), y = partido(x), k = D.colores[x.color], clave = propio ? `propio${mio ? mio.id : ''}` : x.slug; nom.placeholder = x.nombre;
      $$('[data-raza]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.raza === base()));
      try {
        const [pe, bu, BA, BB] = await Promise.all([dibujo(x), busto(x), tres ? 0 : carga('img/base/a.webp'), tres ? 0 : carga('img/base/b.webp'), letras]); if (yo !== turno) return;
        const o = { sexo: sexo(), nombre: nom.value }, cara = (l) => P.cara(document, l, y, k, pe, o, 900), al = () => { tiñe(x.color); titula(); letrero(x); };
        if (tres) { if (clave !== visto) { tres.cambia(cara('a'), cara('b'), bu, x.m, al); if (!visto) { $('.tres').hidden = false; tz.hidden = true; } visto = clave; } else { tres.pinta(cara('a'), cara('b')); al(); } return; }
        al(); const cv = $('canvas', tz), im = $('.perro', tz); P.taza(cv.getContext('2d'), lado === 'a' ? BA : BB, cara(lado), lado, 1000); cv.hidden = false; $('[data-lado]', tz).hidden = true; $('.boca', tz).hidden = lado === 'b';
        if (clave !== visto) { im.src = mio && propio ? mio.url : bu.src; im.style.setProperty('--w', `${Math.min(7.1 / Math.max(x.m.base, .5), 9.6, 8.6 / (x.m.bh / x.m.bw * .84)) * 7.8}%`); visto = clave; }
      } catch { tiñe(x.color); titula(); letrero(x); }
    };
    const opciones = () => {
      if (!caja) return; const L = pelajes(base()); if (!L.some((x) => x.slug === pel)) pel = base(); caja.hidden = L.length < 2;
      $('.pels', caja).innerHTML = L.map((x) => `<label title="${esc(x.pelaje || '')}"><input type="radio" name="pelaje" value="${x.slug}"${x.slug === pel ? ' checked' : ''}><img src="${R}img/cara/${x.slug}.webp" width="52" height="52" alt=""><span>${esc(x.pelaje || '')}</span></label>`).join('');
    };
    const elige = (s) => { raza.value = s; pel = ''; opciones(); $(`[name=sexo][value=${t().sexo}]`, editor).checked = true; if (lado === 'b') mira('a'); ver(); };
    let espera; const pronto = () => { clearTimeout(espera); espera = setTimeout(ver, 60); };
    const h = location.hash.slice(1); if (!propio && !raza && T[h] && T[h].de === base()) pel = h;
    editor.addEventListener('input', (e) => { if (e.target.type === 'text') { if (e.target.name === 'nombre') { titula(); quiere(); } pronto(); } });
    editor.addEventListener('focusin', (e) => { if (e.target.type === 'text') { const l = ['inicio', 'remate'].includes(e.target.name) ? 'a' : 'b'; if (l !== lado) mira(l); } });
    editor.addEventListener('change', (e) => { const n = e.target.name; if (n === 'raza') return elige(raza.value); if (n === 'pelaje') { pel = e.target.value; if (lado === 'b') mira('a'); } else if (e.target.type === 'text') return; ver(); });
    editor.addEventListener('submit', (e) => { e.preventDefault(); const x = t(), it = { slug: x.slug, nombre: nom.value.trim(), sexo: sexo() }; if (propio) { ['color', 'inicio', 'remate', 'trabajo', 'gusta', 'odia'].forEach((n) => { it[n] = P.sexo(x[n], sexo()); }); if (mio) it.foto = mio.mini; } anadir(it); abrir(); });
    bCara.addEventListener('click', () => mira(lado === 'a' ? 'b' : 'a'));
    $$('[data-raza]').forEach((b) => b.addEventListener('click', () => { if (b.dataset.raza !== base()) elige(b.dataset.raza); }));
    // Barra que acompaña al bajar: se esconde donde ya hay otro botón de compra y en el pie
    const ac = $('.acompana'), zonas = [zona, $('.carteles'), $('footer')].filter(Boolean), aVista = new Map(zonas.map((e) => [e, true]));
    const oa = new IntersectionObserver((L) => { L.forEach((e) => aVista.set(e.target, e.isIntersecting)); ac.hidden = [...aVista.values()].some(Boolean); }); zonas.forEach((e) => oa.observe(e));
    $('[data-seguir]').addEventListener('click', () => { if (nom.value.trim()) return editor.requestSubmit(); const an = innerWidth > 1000; nom.focus({ preventScroll: true }); (an ? zona : nom.closest('label')).scrollIntoView({ block: an ? 'start' : 'center', behavior: quieto ? 'auto' : 'smooth' }); });
    addEventListener('resize', titula); opciones(); ver(); letras.then(titula);
    // Unos perros se turnan al llegar; en cuanto tocas algo, mandas tú
    const cola = (editor.dataset.desfile || '').split(' ').filter(Boolean); ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((n) => addEventListener(n, () => { tocado = true; }, { passive: true, once: true }));
    const desfila = () => { if (tocado || quieto || !cola.length || scrollY > 200) return; elige(cola.shift()); setTimeout(desfila, 3600); };
    // La taza 3D llega después de la foto fija
    const sale = () => { tz.classList.add('sale'); setTimeout(desfila, 3600); }, gl = () => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } };
    const pon3d = () => { if (!gl()) return sale(); const s = document.createElement('script'); s.src = `${R}assets/taza.js`; s.onerror = sale; s.onload = async () => {
      try { const cv = lienzo(1, 1); cv.className = 'tres'; cv.hidden = true; cv.setAttribute('aria-hidden', 'true'); (propio ? esc3 : zona).append(cv); cv.hidden = false; let c = null; const mide = () => { const a = cv.getBoundingClientRect(), b = esc3.getBoundingClientRect(); c = { x: (b.left + b.width / 2 - a.left) / a.width, y: (b.top + b.height / 2 - a.top) / a.height, alto: b.height / a.height, ancho: b.width / a.width }; }; mide(); new ResizeObserver(mide).observe(esc3); new ResizeObserver(mide).observe(zona);
        tres = window.TAZA = window.Taza3D(cv, { sitio: () => c }); visto = ''; await ver(); if (lado === 'b') tres.mira('b'); setTimeout(desfila, 3600); } catch { tres = null; visto = ''; ver(); sale(); } }; document.head.append(s); };
    if (document.readyState === 'complete') pon3d(); else addEventListener('load', pon3d);
    // «Pon a tu perro»: encuadrar, recortar y dibujar, todo en este navegador
    const sube = $('[data-sube]');
    if (sube) {
      const est = $('[data-estado]', sube), enc = $('.encuadre', sube), marco = $('.marco', enc), im = $('img', marco), rg = $('[type=range]', enc), bd = $('[data-dibuja]', enc), v = { x: .5, y: .5 }; let obra = null, seg = 0;
      const di = (s) => { est.textContent = s; }, w1 = () => im.naturalWidth, h1b = () => im.naturalHeight, lado1 = () => Math.min(w1(), h1b()) / rg.value;
      const pon = () => { const l = lado1(), W = w1(), H = h1b(); v.x = Math.max(l / 2 / W, Math.min(1 - l / 2 / W, v.x)); v.y = Math.max(l / 2 / H, Math.min(1 - l / 2 / H, v.y)); const e = marco.clientWidth / l; im.style.width = `${W * e}px`; im.style.transform = `translate(${marco.clientWidth / 2 - v.x * W * e}px,${marco.clientWidth / 2 - v.y * H * e}px)`; };
      const obrero = () => { if (!obra) { obra = new Worker(`${R}assets/recorte.js`, { type: 'module' }); obra.onmessage = ({ data }) => llega(data); obra.onerror = () => { obra = null; llega({ error: 'carga' }); }; } return obra; };
      $('[type=file]', sube).addEventListener('change', (e) => { const f = e.target.files[0]; if (!f) return; const u = URL.createObjectURL(f); im.onload = () => { enc.hidden = false; rg.value = 1; v.x = v.y = .5; if (h1b() > w1()) v.y = .4; pon(); di('Que se le vea la cara entera, con orejas.'); try { obrero().postMessage({}); } catch { /* se avisa al dibujar */ } enc.scrollIntoView({ block: 'nearest', behavior: quieto ? 'auto' : 'smooth' }); }; im.onerror = () => di('Este navegador no abre esa foto. Prueba con un JPG o una captura de pantalla.'); im.src = u; e.target.value = ''; });
      rg.addEventListener('input', pon); let ag = null; marco.addEventListener('pointerdown', (e) => { ag = [e.clientX, e.clientY]; marco.setPointerCapture(e.pointerId); }); marco.addEventListener('pointermove', (e) => { if (!ag) return; const l = lado1() / marco.clientWidth; v.x -= (e.clientX - ag[0]) * l / w1(); v.y -= (e.clientY - ag[1]) * l / h1b(); ag = [e.clientX, e.clientY]; pon(); }); ['pointerup', 'pointercancel'].forEach((n) => marco.addEventListener(n, () => { ag = null; }));
      marco.addEventListener('keydown', (e) => { const d = { ArrowLeft: [-.03, 0], ArrowRight: [.03, 0], ArrowUp: [0, -.03], ArrowDown: [0, .03] }[e.key]; if (d) { e.preventDefault(); v.x += d[0]; v.y += d[1]; pon(); } });
      bd.addEventListener('click', () => { const l = lado1(), n = Math.round(Math.min(l, 900)), c = lienzo(n, n), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(im, v.x * w1() - l / 2, v.y * h1b() - l / 2, l, l, 0, 0, n, n); const d = x.getImageData(0, 0, n, n).data; bd.disabled = true; di('Trayendo las tijeras. La primera vez tarda un poco más…'); if (tres) tres.agacha(); try { obrero().postMessage({ d, w: n, h: n }, [d.buffer]); } catch { llega({ error: 'carga' }); } });
      const llega = ({ fase, listo, error }) => {
        if (fase) return di(fase === 'recorta' ? 'Quitando el fondo…' : 'Dibujándolo…'); if (error && !bd.disabled) return; bd.disabled = false;
        if (error) { if (tres) tres.sal(); return di(error === 'sin-perro' ? 'No encuentro al perro en esa foto. Acércate más a su cara o prueba con otra.' : 'No se ha podido dibujar aquí. Haz el pedido igualmente: el dibujo lo hacemos nosotros con tu foto.'); }
        const hazlo = ({ d, w, h }) => { const c = lienzo(w, h); c.getContext('2d').putImageData(new ImageData(d, w, h), 0, 0); return c; }, bu = hazlo(listo.bu), mi = lienzo(120, 120), q = Math.min(bu.width, bu.height), x = mi.getContext('2d'); x.fillStyle = D.colores[t().color][0]; x.fillRect(0, 0, 120, 120); x.drawImage(bu, (bu.width - q) / 2, 0, q, q, 0, 4, 120, 120);
        mio = { id: ++seg, im: hazlo(listo.im), bu, m: listo.m, url: bu.toDataURL('image/webp', .85), mini: mi.toDataURL('image/jpeg', .8) }; const nota = nom.value.trim(); if (lado === 'b') mira('a'); ver(); di(`¡Ahí está${nota ? ` ${nota}` : ''}! ¿No te convence? Prueba con otra foto o encuádralo distinto.`); esc3.scrollIntoView({ block: 'nearest', behavior: quieto ? 'auto' : 'smooth' });
      };
    }
  }

  // ---- Cartel para enviar (1080 × 1350): frase, perro y nombre
  async function envia(b) {
    const s = b.dataset.enviar, a = s ? { x: T[s], nombre: '', sexo: T[s].sexo, busto: carga(`img/busto/${s}.webp`) } : actual(), x = partido(a.x), k = D.colores[x.color], tx = b.textContent; b.disabled = true;
    try {
      const [bu] = await Promise.all([a.busto, letras]), c = lienzo(1080, 1350), g = c.getContext('2d'), pie = a.nombre ? 1190 : 1350, y1 = P.rotulo(g, x, k, a.sexo, 1080), m = x.m; let h = (pie - y1) / .92, w = h * m.bw / m.bh; if (w > 1020) { w = 1020; h = w * m.bh / m.bw; } g.imageSmoothingQuality = 'high'; g.drawImage(bu, 540 - w / 2, pie - h * .92, w, h);
      if (a.nombre) { g.fillStyle = '#fff'; g.fillRect(0, pie, 1080, 160); P.texto(g, `Se llama ${a.nombre}.`, 540, pie + 108, 84, '#1c1614', 960); }
      const f = await new Promise((ok) => c.toBlob(ok, 'image/jpeg', .92)), n = `${limpio(a.nombre || x.raza).replace(/[^a-z0-9]+/g, '-')}.jpg`, F = new File([f], n, { type: 'image/jpeg' });
      const v = $('#cartel'), im = $('img', v), bm = $('[data-manda]', v), u = URL.createObjectURL(f), comparte = navigator.canShare && navigator.canShare({ files: [F] }) && matchMedia('(pointer: coarse)').matches;
      const guarda = () => { const l = document.createElement('a'); l.href = u; l.download = n; l.click(); }; im.src = u; im.alt = `Cartel: ${P.sexo(x.inicio, a.sexo)} ${P.sexo(x.remate.join(' '), a.sexo)}`; bm.textContent = comparte ? 'Compartir' : 'Guardar imagen';
      bm.onclick = () => { if (comparte) navigator.share({ files: [F] }).catch((e) => { if (e.name !== 'AbortError') guarda(); }); else guarda(); }; v.showModal();
    } catch { b.textContent = 'No se ha podido'; setTimeout(() => { b.textContent = tx; }, 1800); }
    b.disabled = false;
  }

  // ---- Perros que asoman al llegar a ellos
  const asoma = new IntersectionObserver((L) => L.forEach((e) => e.target.classList.toggle('ve', e.isIntersecting)), { threshold: .45 }); $$('[data-asoma]').forEach((e) => asoma.observe(e));
  if (matchMedia('(hover: none)').matches) { const o = new IntersectionObserver((L) => L.forEach((e) => e.target.classList.toggle('ve', e.isIntersecting)), { rootMargin: '-38% 0px -38%' }); $$('.raza').forEach((e) => o.observe(e)); }
  const cab = $('.cab'), sube1 = () => cab.classList.toggle('fija', scrollY > 12); addEventListener('scroll', sube1, { passive: true }); sube1();

  // ---- Bandeja (se guarda solo en este navegador)
  const CL = 'paco-bandeja', d = $('#bandeja'); let B = [];
  try { B = (JSON.parse(localStorage.getItem(CL)) || []).filter((x) => x && (T[x.slug] || (x.slug === 'propio' && D.colores[x.color] && typeof x.remate === 'string')) && x.n > 0 && typeof x.nombre === 'string' && (!x.foto || /^data:image\/jpeg;base64,[\w+/=]+$/.test(x.foto))); } catch { B = []; }
  const esp = (x) => x.slug === 'propio', que = (x) => (esp(x) ? D.propio.raza : `${T[x.slug].raza}${T[x.slug].pelaje ? ` (${T[x.slug].pelaje.toLowerCase()})` : ''}`), vale = (x) => (esp(x) ? D.precioPropio : D.precio);
  const total = () => B.reduce((s, x) => s + x.n * vale(x), 0), linea = (x) => `- ${x.n} × ${que(x)}, se llama «${x.nombre}» (${x.sexo === 'h' ? 'hembra' : 'macho'})${esp(x) ? `\n  Frase: ${[x.inicio, ...P.parte(x.remate)].join(' / ')}\n  Trabajo: ${x.trabajo}\n  Le gusta: ${x.gusta}\n  No soporta: ${x.odia}\n  Color: ${x.color}` : ''}`;
  const pedido = () => `¡Hola! Quiero pedir en ${D.marca}:\n${B.map(linea).join('\n')}\nTotal: ${euro(total())}, envío incluido.${B.some(esp) ? '\nAhora os mando la foto de mi perro.' : ''}`;
  function pintar() {
    try { localStorage.setItem(CL, JSON.stringify(B)); } catch { /* sin almacenamiento */ }
    $$('[data-cuenta]').forEach((e) => { e.textContent = B.reduce((s, x) => s + x.n, 0); });
    $('#cuerpo').innerHTML = B.length ? `<ul class="lineas">${B.map((x, i) => `<li><img src="${x.foto || `${R}img/${esp(x) ? `cara/${D.propio.muestra}` : `tazas/${x.slug}-a`}.webp`}" alt="" width="86" height="86"><div><span class="nom">${esc(x.nombre)}</span><small>${esc(que(x))}, ${x.sexo === 'h' ? 'hembra' : 'macho'}</small><div class="cant"><button type="button" data-n="-1" data-i="${i}" aria-label="Quitar una taza de ${esc(x.nombre)}">−</button><span>${x.n}</span><button type="button" data-n="1" data-i="${i}" aria-label="Añadir una taza de ${esc(x.nombre)}">+</button></div></div><b>${euro(x.n * vale(x))}</b></li>`).join('')}</ul><p class="total"><span>Total, con envío</span><strong>${euro(total())}</strong></p>
${B.some(esp) ? '<p class="peque aviso"><b>Falta su foto.</b> Mándala en el mismo chat o correo, después del pedido.</p>' : ''}<label class="t" for="mensaje">El mensaje de tu pedido</label><textarea id="mensaje" rows="5" readonly>${esc(pedido())}</textarea><button type="button" class="btn" data-instagram>Copiar y abrir Instagram</button><a class="btn claro" href="mailto:${D.email}?subject=${encodeURIComponent('Pedido de tazas')}&body=${encodeURIComponent(pedido())}">Pedir por correo</a>
<p class="peque" role="status" id="aviso">Aquí no se paga. Te contestamos para confirmar los nombres, la dirección y el pago. Revisa los nombres: las tazas personalizadas solo se cambian o devuelven si llegan rotas, con defectos o equivocadas.</p>` : '<p>Está más vacía que el cuenco de Coco a las nueve.</p><button type="button" class="btn" data-cerrar>Ver las tazas</button>';
  }
  function anadir(it) { const y = B.find((x) => Object.keys(it).every((k) => x[k] === it[k])); if (y) y.n = Math.min(20, y.n + 1); else B.push({ ...it, n: 1 }); pintar(); }
  function abrir() { if (!d.open) d.showModal(); d.scrollTop = 0; }
  document.addEventListener('click', async (ev) => {
    let b; const q = (s) => ev.target.closest(s);
    if (q('[data-bandeja]')) { pintar(); abrir(); } else if (q('[data-cerrar]') || ev.target.tagName === 'DIALOG') ev.target.closest('dialog').close();
    else if ((b = q('[data-n]'))) { const x = B[+b.dataset.i]; x.n = Math.min(20, x.n + +b.dataset.n); if (x.n < 1) B.splice(+b.dataset.i, 1); pintar(); }
    else if ((b = q('[data-pel]'))) { const li = b.closest('li'), s = b.dataset.pel; $$('[data-pel]', li).forEach((o) => o.setAttribute('aria-pressed', o === b)); for (const l of 'ab') $(`.foto .${l}`, li).src = `${R}img/tazas/${s}-${l}.webp`; { const [f, c, a] = D.colores[T[s].color], pr = $('.perro', li), m = T[s].m; li.style.cssText = `--f:${f};--t:${c};--a:${a}`; pr.src = `${R}img/mini/${s}.webp`; pr.style.setProperty('--w', `${Math.min(7.1 / Math.max(m.base, .5), 9.6, 8.6 / (m.bh / m.bw * .84)) * 7.8}%`); } $$('a', li).forEach((x) => { x.href = x.href.split('#')[0] + (T[s].de ? `#${s}` : ''); }); }
    else if ((b = q('[data-gira]'))) { const s = b.closest('li').classList.toggle('gira'); b.textContent = s ? 'Ver delante' : 'Ver detrás'; }
    else if (q('[data-instagram]')) { const m = $('#mensaje'); let ok = true; try { await navigator.clipboard.writeText(m.value); } catch { m.select(); ok = false; } $('#aviso').innerHTML = `${ok ? 'Pedido copiado.' : 'Copia el mensaje de arriba.'} Ahora <a href="https://ig.me/m/${D.instagram}" target="_blank" rel="noopener">abre el chat de @${D.instagram}</a> y pégalo.`; if (ok) window.open(`https://ig.me/m/${D.instagram}`, '_blank', 'noopener'); }
    else if ((b = q('[data-enviar]'))) envia(b);
    else if ((b = q('[data-corre]'))) { const v = $('.perros'); v.scrollBy({ left: +b.dataset.corre * v.clientWidth * .7, behavior: quieto ? 'auto' : 'smooth' }); }
    else if ((b = q('[data-copiar]'))) { const t = b.textContent; try { await navigator.clipboard.writeText(b.dataset.copiar); b.textContent = 'Copiada'; } catch { b.textContent = 'No se ha podido copiar'; } setTimeout(() => { b.textContent = t; }, 1600); }
  });
  const bus = $('#buscar');
  if (bus) bus.addEventListener('input', () => { const q = limpio(bus.value.trim()).split(/\s+/); let n = 0; $$('#lista li').forEach((li) => { const v = q.every((w) => limpio(li.dataset.q).includes(w)); li.hidden = !v; n += v; }); $('#cuantas').textContent = n ? `${n} ${n === 1 ? 'taza' : 'tazas'}` : 'Esa raza aún no está. Mándanos su foto en «Pon a tu perro».'; });
  pintar();
}
