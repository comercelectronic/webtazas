{
  const D = window.DATOS, P = window.PINTA, R = document.documentElement.dataset.raiz || '', T = Object.fromEntries(D.razas.map((t) => [t.slug, t]));
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`), euro = (c) => (c / 100).toFixed(2).replace('.', ',') + ' €', limpio = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const img = {}, carga = (u) => img[u] || (img[u] = new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { delete img[u]; no(new Error(u)); }; i.src = R + u; }));
  const letras = Promise.all(['800 20px PacoX', '500 20px PacoM'].map((f) => document.fonts.load(f, 'aáñ')));

  // ---- La escena: la taza con tu perro o, mientras no hay foto, con un ejemplo
  const editor = $('[data-editor]'), punto = (s) => (/[.!?…]$/.test(s) ? s : s + '.'), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, CAMPOS = ['inicio', 'remate', 'trabajo', 'gusta', 'odia'], junto = (v) => [].concat(v).join(' ');
  const partido = (x) => (typeof x.remate === 'string' ? { ...x, remate: P.parte(x.remate) } : x), lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  let actual = null, mio = null; // mio: el dibujo hecho con la foto del cliente
  if (editor) {
    const nom = $('[name=nombre]', editor), zona = $('[data-zona]'), esc3 = $('[data-escena]'), tz = $('.tz', esc3), h1 = $('[data-nombre]'), bCara = $('[data-cara]'), est = $('[data-estado]'), h = location.hash.slice(1);
    let turno = 0, ej = editor.dataset.editor, lado = 'a', tres = null, visto = '', teñido = '', tocado = false, colorMio = false; if (T[h] && T[h].de === ej) ej = h;
    const val = (n) => $(`[name=${n}]`, editor).value.trim(), sexo = () => $('[name=sexo]:checked', editor).value, ejemplo = () => T[ej] || D.propio, nombre = () => nom.value.trim() || (mio ? '¿…?' : ejemplo().nombre), di = (s) => { est.textContent = s; };
    const t = () => { const o = { ...ejemplo(), color: $('[name=color]:checked', editor).value }; for (const n of CAMPOS) if (val(n)) o[n] = punto(val(n)); if (mio) { o.m = mio.m; o.corte = 0; } return o; };
    const foto = (c) => (mio ? mio[c] : carga(`img/${c}/${ejemplo().muestra || ejemplo().slug}.webp`));
    actual = () => ({ x: t(), nombre: nombre(), sexo: sexo(), busto: foto('busto') });
    // El color entra como una ola desde la taza
    const tiñe = (c) => {
      if (c === teñido) return; const [f, k, a] = D.colores[c], b = document.body, ola = $('.ola', zona), primero = !teñido; teñido = c; b.style.setProperty('--t', k); b.style.setProperty('--a', a); if (primero || quieto) { b.style.setProperty('--f', f); return; }
      const z = zona.getBoundingClientRect(), e = esc3.getBoundingClientRect(), o = `at ${e.left + e.width / 2 - z.left}px ${e.top + e.height * .55 - z.top}px`; ola.style.background = f; ola.hidden = false;
      ola.animate({ clipPath: [`circle(0 ${o})`, `circle(${Math.hypot(z.width, z.height)}px ${o})`] }, { duration: 750, easing: 'cubic-bezier(.3,.1,.3,1)' }).finished.then(() => { if (teñido === c) { b.style.setProperty('--f', f); ola.hidden = true; } }, () => {}); setTimeout(() => { if (teñido === c) b.style.setProperty('--f', f); }, 500);
    };
    const titula = () => { if (!h1) return; h1.textContent = mio && !nom.value.trim() ? nombre() : `${nombre()}.`; h1.style.fontSize = '100px'; const an = innerWidth > 1000, w = h1.offsetWidth; h1.style.fontSize = `${Math.min(100 * zona.clientWidth * (an ? .55 : .88) / w, an ? Math.max(110, zona.querySelector('.valla') ? Math.min(innerHeight * .34, 340, innerHeight - 515) : Math.min(innerHeight * .4, 400, innerHeight - 430)) : zona.clientWidth * .4)}px`; };
    const ac = $('.acompana'), zonas = [], aVista = new Map(), vigila = () => { const pide = $('.anade', editor), pie = $('footer'); ac.hidden = zonas.some((e) => aVista.get(e) && (mio ? e === pide || e === pie : e !== pide)); };
    const letrero = () => {
      const n = nombre(), x = t(), puesto = nom.value.trim(), f = $('[data-frase]'), im = $('.acompana img'), k = mio ? mio.mini : `${R}img/mini/${ejemplo().muestra || ejemplo().slug}.webp`;
      if (f) f.innerHTML = mio ? `${esc(P.sexo(x.inicio, sexo()))} <b>${esc(P.sexo(junto(x.remate), sexo()))}</b>` : puesto ? 'Ya tiene nombre. <b>Falta su foto.</b>' : `${esc(ejemplo().nombre)} es un ejemplo. <b>${sexo() === 'h' ? 'La tuya' : 'El tuyo'} sale de su foto.</b>`;
      $$('[data-quiero]').forEach((e) => { e.textContent = `Quiero la ${n.length > 9 || (mio && !puesto) ? 'suya' : `de ${n}`}`; }); $('[data-suyo]').textContent = mio ? (puesto ? `Se llama ${n}` : '¿Cómo se llama?') : '¿Y el tuyo?'; $('[data-seguir]').textContent = !mio ? 'Sube su foto' : puesto ? `La quiero · ${euro(D.precio)}` : 'Ponle su nombre'; vigila();
      if (im.dataset.k !== k) { im.dataset.k = k; im.src = k; } $$('[data-foto]').forEach((b) => { b.textContent = mio ? 'Cambiar la foto' : 'Sube su foto'; }); zona.classList.toggle('mia', !!mio);
    };
    const mira = (l) => { lado = l; bCara.textContent = l === 'a' ? 'Ver detrás' : 'Ver delante'; if (tres) tres.mira(l); else ver(); };
    const ver = async () => {
      const yo = ++turno, x = t(), y = partido(x), k = D.colores[x.color], clave = mio ? `mio${mio.id}` : ej, e = ejemplo(); nom.placeholder = mio ? 'Su nombre' : e.nombre; CAMPOS.forEach((n) => { $(`[name=${n}]`, editor).placeholder = P.sexo(junto(e[n]), sexo()); });
      $$('[data-raza]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.raza === ej)); const al = () => { tiñe(x.color); titula(); letrero(); };
      try {
        const [pe, bu, B, Z] = await Promise.all([foto('perros'), foto('busto'), tres ? 0 : carga(`img/base/${lado}.webp`), tres ? 0 : carga(`img/base/brillo-${lado}.webp`), letras]); if (yo !== turno) return;
        const o = { sexo: sexo(), nombre: mio ? nombre() : nom.value }, cara = (l) => P.cara(document, l, y, k, pe, o, 900);
        if (tres) { if (clave !== visto) { tres.cambia(cara('a'), cara('b'), bu, x.m, al); if (!visto) tz.hidden = true; visto = clave; } else { tres.pinta(cara('a'), cara('b')); al(); } return; }
        al(); const cv = $('canvas', tz), im = $('.perro', tz); P.taza(cv.getContext('2d'), B, cara(lado), lado, 1000, Z); cv.hidden = false; $('[data-lado]', tz).hidden = true; $('.boca', tz).hidden = lado === 'b';
        if (clave !== visto) { im.src = mio ? mio.url : bu.src; im.style.setProperty('--w', `${Math.min(7.1 / Math.max(x.m.base, .5), 9.6, 8.6 / (x.m.bh / x.m.bw * .84)) * 7.8}%`); visto = clave; }
      } catch { al(); }
    };
    // Un ejemplo cambia frase, ficha y color; lo que ya has puesto tú se queda
    const elige = (s) => { ej = s; const e = ejemplo(); if (!mio && !nom.value.trim()) $(`[name=sexo][value=${e.sexo}]`, editor).checked = true; if (!colorMio) $(`[name=color][value=${e.color}]`, editor).checked = true; if (lado === 'b') mira('a'); ver(); };
    let espera; const pronto = () => { clearTimeout(espera); espera = setTimeout(ver, 60); };
    editor.addEventListener('input', (e) => { if (e.target.type === 'text') { if (e.target.name === 'nombre') { titula(); letrero(); } pronto(); } });
    let quieta = false; const encara = (e) => { if (e.target.type === 'text' && !quieta) { const l = ['inicio', 'remate'].includes(e.target.name) ? 'a' : 'b'; if (l !== lado) mira(l); } }; editor.addEventListener('focusin', encara); editor.addEventListener('input', encara);
    editor.addEventListener('change', (e) => { if (e.target.type === 'text') return; if (e.target.name === 'color') colorMio = true; ver(); });
    editor.addEventListener('submit', (e) => { e.preventDefault(); const x = t(), it = { slug: ej, nombre: nom.value.trim(), sexo: sexo(), color: x.color }; CAMPOS.forEach((n) => { it[n] = P.sexo(junto(x[n]), sexo()); }); if (mio) it.foto = mio.mini; anadir(it); abrir(); });
    bCara.addEventListener('click', () => mira(lado === 'a' ? 'b' : 'a'));
    const bm = $('[data-mas]', editor), mas = $('.mas', editor); if (bm) bm.addEventListener('click', () => { mas.hidden = !mas.hidden; bm.setAttribute('aria-expanded', !mas.hidden); bm.textContent = mas.hidden ? 'Cambiar frase y color' : 'Listo'; if (!mas.hidden) mas.scrollIntoView({ block: 'nearest', behavior: quieto ? 'auto' : 'smooth' }); });
    // Listas de nombres: el que toques sale en la taza
    $$('[data-pon]').forEach((b) => b.addEventListener('click', () => { nom.value = b.dataset.pon; $(`[name=sexo][value=${b.dataset.es}]`, editor).checked = true; $$('[data-pon]').forEach((o) => o.setAttribute('aria-pressed', o === b)); mira('b'); ver(); zona.scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' }); }));
    $$('[data-raza]').forEach((b) => b.addEventListener('click', () => { if (b.dataset.raza !== ej) elige(b.dataset.raza); }));
    // Barra que acompaña: sin foto, al salir de la portada; con foto, siempre que no se vea el botón de pedir
    zonas.push(...[zona, $('.carteles'), $('button[data-foto]:not(.foto1)'), $('footer'), $('.anade', editor)].filter(Boolean)); zonas.forEach((e) => aVista.set(e, true));
    const oa = new IntersectionObserver((L) => { L.forEach((e) => aVista.set(e.target, e.isIntersecting)); vigila(); }); zonas.forEach((e) => oa.observe(e));
    $('[data-seguir]').addEventListener('click', () => { if (!mio) return file.click(); if (nom.value.trim()) return editor.requestSubmit(); const an = innerWidth > 1000; nom.focus({ preventScroll: true }); (an ? zona : nom.closest('label')).scrollIntoView({ block: an ? 'start' : 'center', behavior: quieto ? 'auto' : 'smooth' }); });
    addEventListener('resize', titula); if (ej !== editor.dataset.editor) elige(ej); else ver(); letras.then(titula);
    // Unos ejemplos se turnan al llegar; en cuanto tocas algo, mandas tú
    const cola = (editor.dataset.desfile || '').split(' ').filter(Boolean); ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((n) => addEventListener(n, () => { tocado = true; }, { passive: true, once: true }));
    const desfila = () => { if (tocado || quieto || !cola.length || scrollY > 200) return; elige(cola.shift()); setTimeout(desfila, 3600); };
    // La taza 3D llega después de la foto fija
    const sale = () => { tz.classList.add('sale'); setTimeout(desfila, 3600); }, gl = () => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } };
    const pon3d = () => { if (!gl()) return sale(); const s = document.createElement('script'); s.src = `${R}assets/taza.js`; s.onerror = sale; s.onload = async () => {
      try { const cv = lienzo(1, 1); cv.className = 'tres'; cv.setAttribute('aria-hidden', 'true'); (zona.classList.contains('propio') ? esc3 : zona).append(cv); let c = null; const mide = () => { const a = cv.getBoundingClientRect(), b = esc3.getBoundingClientRect(); c = { x: (b.left + b.width / 2 - a.left) / a.width, y: (b.top + b.height / 2 - a.top) / a.height, alto: b.height / a.height, ancho: b.width / a.width }; }; mide(); new ResizeObserver(mide).observe(esc3); new ResizeObserver(mide).observe(zona);
        tres = window.TAZA = window.Taza3D(cv, { sitio: () => c }); visto = ''; await ver(); if (lado === 'b') tres.mira('b'); setTimeout(desfila, 3600); } catch { tres = null; visto = ''; ver(); sale(); } }; document.head.append(s); };
    if (document.readyState === 'complete') pon3d(); else addEventListener('load', pon3d);
    // La foto del cliente: encuadrar, recortar y dibujar, todo en este navegador
    const file = $('#foto'), enc = $('#encuadre'), marco = $('.marco', enc), im = $('img', marco), rg = $('[type=range]', enc), pista = $('[data-pista]', enc), v = { x: .5, y: .5 }; let obra = null, seg = 0, ocupado = false;
    const W = () => im.naturalWidth, H = () => im.naturalHeight, trozo = () => Math.min(W(), H()) / rg.value;
    const pon = () => { const l = trozo(), m = marco.clientWidth, e = m / l; v.x = Math.max(l / 2 / W(), Math.min(1 - l / 2 / W(), v.x)); v.y = Math.max(l / 2 / H(), Math.min(1 - l / 2 / H(), v.y)); im.style.width = `${W() * e}px`; im.style.transform = `translate(${m / 2 - v.x * W() * e}px,${m / 2 - v.y * H() * e}px)`; };
    const obrero = () => { if (!obra) { obra = new Worker(`${R}assets/recorte.js`, { type: 'module' }); obra.onmessage = ({ data }) => llega(data); obra.onerror = () => { obra = null; llega({ error: 'carga' }); }; } return obra; };
    const encuadra = (s) => { pista.textContent = s; if (!enc.open) enc.showModal(); pon(); };
    $$('[data-foto]').forEach((b) => b.addEventListener('click', () => file.click()));
    file.addEventListener('change', () => { const f = file.files[0]; if (!f) return; im.onload = () => { di(''); rg.value = 1; v.x = .5; v.y = H() > W() ? .4 : .5; encuadra('Que se le vea entera, con orejas.'); try { obrero().postMessage({}); } catch { /* se avisa al dibujar */ } }; im.onerror = () => di('Este navegador no abre esa foto. Prueba con un JPG o una captura de pantalla.'); im.src = URL.createObjectURL(f); file.value = ''; });
    rg.addEventListener('input', pon); let ag = null; marco.addEventListener('pointerdown', (e) => { ag = [e.clientX, e.clientY]; marco.setPointerCapture(e.pointerId); }); marco.addEventListener('pointermove', (e) => { if (!ag) return; const l = trozo() / marco.clientWidth; v.x -= (e.clientX - ag[0]) * l / W(); v.y -= (e.clientY - ag[1]) * l / H(); ag = [e.clientX, e.clientY]; pon(); }); ['pointerup', 'pointercancel'].forEach((n) => marco.addEventListener(n, () => { ag = null; }));
    marco.addEventListener('keydown', (e) => { const d = { ArrowLeft: [-.03, 0], ArrowRight: [.03, 0], ArrowUp: [0, -.03], ArrowDown: [0, .03] }[e.key]; if (d) { e.preventDefault(); v.x += d[0]; v.y += d[1]; pon(); } });
    $('[data-dibuja]', enc).addEventListener('click', () => {
      if (ocupado) return; ocupado = true; const l = trozo(), n = Math.round(Math.min(l, 900)), c = lienzo(n, n), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(im, v.x * W() - l / 2, v.y * H() - l / 2, l, l, 0, 0, n, n); const d = x.getImageData(0, 0, n, n).data;
      enc.close(); if (lado === 'b') mira('a'); di('Trayendo las tijeras…'); if (tres) tres.agacha(); else tz.classList.remove('sale'); esc3.scrollIntoView({ block: 'center', behavior: quieto ? 'auto' : 'smooth' }); try { obrero().postMessage({ d, w: n, h: n }, [d.buffer]); } catch { llega({ error: 'carga' }); }
    });
    const llega = ({ fase, listo, error }) => {
      if (!ocupado) return; if (fase) return di(fase === 'recorta' ? 'Quitando el fondo…' : 'Dibujándolo…'); ocupado = false; if (!tres) tz.classList.add('sale');
      if (error) { if (tres) tres.sal(); if (error === 'sin-perro') { di(''); return encuadra('No lo encuentro en esa foto. Acércate más a su cara o prueba con otra.'); } return di('No se ha podido dibujar aquí. Pídela igualmente: el dibujo lo hacemos nosotros con tu foto.'); }
      const hazlo = ({ d, w, h }) => { const c = lienzo(w, h); c.getContext('2d').putImageData(new ImageData(d, w, h), 0, 0); return c; }, bu = hazlo(listo.bu), mi = lienzo(120, 120), q = Math.min(bu.width, bu.height), x = mi.getContext('2d');
      mio = { id: ++seg, perros: hazlo(listo.im), busto: bu, m: listo.m, url: bu.toDataURL('image/webp', .85), minis: {}, get mini() { const c = t().color; if (!this.minis[c]) { x.fillStyle = D.colores[c][0]; x.fillRect(0, 0, 120, 120); x.drawImage(bu, (bu.width - q) / 2, 0, q, q, 0, 4, 120, 120); this.minis[c] = mi.toDataURL('image/jpeg', .8); } return this.minis[c]; } }; ver(); di(nom.value.trim() ? `¡Ahí está ${nom.value.trim()}!` : '¡Ahí está! ¿Cómo se llama?'); if (!nom.value.trim() && innerWidth > 1000 && matchMedia('(pointer: fine)').matches) { quieta = true; nom.focus({ preventScroll: true }); quieta = false; } setTimeout(() => { if (!ocupado) di(''); }, 5000);
    };
  }

  // ---- Cartel para enviar (1080 × 1350): frase, perro y nombre
  async function envia(b) {
    const s = b.dataset.enviar; if (!s && mio && !$('[name=nombre]', editor).value.trim()) return $('[data-seguir]').click(); const a = s ? { x: T[s], nombre: '', sexo: T[s].sexo, busto: carga(`img/busto/${s}.webp`) } : actual(), x = partido(a.x), k = D.colores[x.color], tx = b.textContent; b.disabled = true;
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
  try { B = (JSON.parse(localStorage.getItem(CL)) || []).filter((x) => x && (T[x.slug] || x.slug === 'propio') && D.colores[x.color] && CAMPOS.every((n) => typeof x[n] === 'string') && x.n > 0 && typeof x.nombre === 'string' && (!x.foto || /^data:image\/jpeg;base64,[\w+/=]+$/.test(x.foto))); } catch { B = []; }
  const total = () => B.reduce((s, x) => s + x.n * D.precio, 0), sx = (x) => (x.sexo === 'h' ? 'hembra' : 'macho'), quienes = () => [...new Set(B.map((x) => x.nombre))];
  const linea = (x) => `- ${x.n} × Taza de «${x.nombre}» (${sx(x)})\n  Frase: ${[x.inicio, ...(T[x.slug] && P.sexo(junto(T[x.slug].remate), x.sexo) === x.remate ? T[x.slug].remate.map((s) => P.sexo(s, x.sexo)) : P.parte(x.remate))].join(' / ')}\n  Trabajo: ${x.trabajo}\n  Le gusta: ${x.gusta}\n  No soporta: ${x.odia}\n  Color: ${x.color}`;
  const pedido = () => `¡Hola! Quiero pedir en ${D.marca}:\n${B.map(linea).join('\n')}\nTotal: ${euro(total())}, envío a España incluido.\nAhora os mando ${quienes().length > 1 ? `las fotos de ${quienes().slice(0, -1).join(', ')} y ${quienes().slice(-1)}` : `la foto de ${quienes()[0]}`}.`;
  function pintar() {
    try { localStorage.setItem(CL, JSON.stringify(B)); } catch { /* sin almacenamiento */ }
    $$('[data-cuenta]').forEach((e) => { e.textContent = B.reduce((s, x) => s + x.n, 0); });
    $('#cuerpo').innerHTML = B.length ? `<ul class="lineas">${B.map((x, i) => `<li><img src="${x.foto || `${R}img/cara/${x.slug === 'propio' ? D.propio.muestra : x.slug}.webp`}" alt="" width="86" height="86"><div><span class="nom">${esc(x.nombre)}</span><small>${esc(x.inicio)} ${esc(x.remate)}</small><div class="cant"><button type="button" data-n="-1" data-i="${i}" aria-label="Quitar una taza de ${esc(x.nombre)}">−</button><span>${x.n}</span><button type="button" data-n="1" data-i="${i}" aria-label="Añadir una taza de ${esc(x.nombre)}">+</button></div></div><b>${euro(x.n * D.precio)}</b></li>`).join('')}</ul><p class="total"><span>Total, con envío a España</span><strong>${euro(total())}</strong></p>
<p class="peque aviso"><b>${quienes().length > 1 ? 'Sus fotos no viajan solas.</b> Mándalas' : 'Su foto no viaja sola.</b> Mándala'} en el mismo chat o correo, después del pedido.</p><label class="t" for="mensaje">El mensaje de tu pedido</label><textarea id="mensaje" rows="5" readonly>${esc(pedido())}</textarea><button type="button" class="btn" data-instagram>Copiar y abrir Instagram</button><a class="btn claro" href="mailto:${D.email}?subject=${encodeURIComponent('Pedido de tazas')}&body=${encodeURIComponent(pedido())}">Pedir por correo</a>
<p class="peque" role="status" id="aviso">Aquí no se paga. Solo enviamos a España. Te enseñamos el dibujo y confirmamos nombre, dirección y pago. Revisa bien cómo se escribe: las tazas son personalizadas y solo se cambian o devuelven si llegan rotas, con defectos o equivocadas.</p>` : '<p>Está más vacía que el cuenco de Coco a las nueve.</p><button type="button" class="btn" data-cerrar>Seguir mirando</button>';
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
  if (bus) bus.addEventListener('input', () => { const q = limpio(bus.value.trim()).split(/\s+/); let n = 0; $$('#lista li').forEach((li) => { const v = q.every((w) => limpio(li.dataset.q).includes(w)); li.hidden = !v; n += v; }); $('#cuantas').textContent = n ? `${n} ${n === 1 ? 'ejemplo' : 'ejemplos'}. La tuya la hacemos con tu perro.` : 'De esa raza no hay ejemplo, pero da igual: la tuya sale de su foto.'; });
  pintar();
}
