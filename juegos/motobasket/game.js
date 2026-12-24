/* Moto Dunk — dibujo, controles, sonido y copa. Las reglas están en sim.js. */
{
  'use strict';
  const $ = (id) => document.getElementById(id);
  const P = MODELOS.pilotos, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TXT = {
    es: { pitch: 'Baloncesto en moto. Roba el balón, haz la voltereta y machaca el aro.', play: 'Jugar', two: '2 jugadores', ride: 'Moto: ', quit: 'Salir', son: 'Sonido', soff: 'Sin sonido', jump: 'Saltar', shoot: 'Tirar', steal: 'Robar', cup: 'Elige rival', won: 'ganado', lock: 'bloqueado',
      keys: 'Teclado: flechas o A y D para moverte, arriba o W para saltar, espacio para tirar y robar.', keys2: 'Dos jugadores: A, D, W y F contra flechas y Enter.',
      go: '¡Ya!', dunk: '¡Mate!', three: '¡Triple!', two_: '¡Canasta!', own: '¡En propia!', trick: '¡Voltereta!', trickS: 'Mete ahora y suma 1 punto más', steal_: '¡Robo!', block: '¡Tapón!', crash: '¡Castaña!', golden: 'Punto de oro', goldenS: 'Quien marque gana',
      win: '¡Ganas!', lose: 'Pierdes', p: (n) => `Gana el jugador ${n}`, next: 'Siguiente rival', again: 'Otra vez', menu: 'Menú', unlocked: (n) => `Has desbloqueado la moto de ${n}.`, champ: '¡Has ganado la copa entera!', tip: 'Salta dos veces cerca del aro con el balón para hacer un mate.',
      h1: 'Mantén «Tirar» y suelta en verde', h1k: 'Mantén espacio y suelta en verde', h2: 'Salta dos veces junto al aro para machacar', h3: 'Pulsa «Robar» cerca del rival', h3k: 'Pulsa espacio cerca del rival', other: 'English', pts: (n) => `+${n}` },
    en: { pitch: 'Basketball on motorbikes. Steal the ball, flip the bike and smash the rim.', play: 'Play', two: '2 players', ride: 'Bike: ', quit: 'Quit', son: 'Sound on', soff: 'Sound off', jump: 'Jump', shoot: 'Shoot', steal: 'Steal', cup: 'Choose a rival', won: 'beaten', lock: 'locked',
      keys: 'Keyboard: arrows or A and D to ride, up or W to jump, space to shoot and steal.', keys2: 'Two players: A, D, W and F against arrows and Enter.',
      go: 'Go!', dunk: 'Dunk!', three: 'Three!', two_: 'Basket!', own: 'Own basket!', trick: 'Flip!', trickS: 'Score now for 1 extra point', steal_: 'Steal!', block: 'Block!', crash: 'Wipeout!', golden: 'Golden point', goldenS: 'Next basket wins',
      win: 'You win!', lose: 'You lose', p: (n) => `Player ${n} wins`, next: 'Next rival', again: 'Play again', menu: 'Menu', unlocked: (n) => `You unlocked ${n}'s bike.`, champ: 'You won the whole cup!', tip: 'Jump twice near the rim with the ball to dunk.',
      h1: 'Hold Shoot, let go on green', h1k: 'Hold space, let go on green', h2: 'Jump twice near the rim to dunk', h3: 'Tap Steal next to your rival', h3k: 'Tap space next to your rival', other: 'Español', pts: (n) => `+${n}` },
  };

  // ---------- Partida guardada ----------
  let save = { won: 0, bike: 0, mute: false, lang: /^(es|ca|gl|eu)/.test(navigator.language || '') ? 'es' : 'en', games: 0 };
  try { Object.assign(save, JSON.parse(localStorage.getItem('motodunk') || '{}')); } catch (e) { /* sin memoria */ }
  if (!TXT[save.lang]) save.lang = 'es';
  save.won = Math.max(0, Math.min(P.length - 1, save.won | 0)); save.bike = Math.max(0, Math.min(save.won, save.bike | 0));
  const store = () => { try { localStorage.setItem('motodunk', JSON.stringify(save)); } catch (e) { /* sin memoria */ } };
  let L = TXT[save.lang];
  const name = (i) => P[i][save.lang];

  // ---------- Sonido (sintetizado) ----------
  let ac = null, engine = null, noiseBuf = null;
  function wake() {
    if (!ac) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      ac = new C();
      noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
      o.type = 'sawtooth'; o.frequency.value = 50; f.type = 'lowpass'; f.frequency.value = 320; g.gain.value = 0;
      o.connect(f).connect(g).connect(ac.destination); o.start(); engine = { o, g };
    }
    if (ac.state === 'suspended') ac.resume().catch(() => {});
  }
  function tone(f, t, type, v, to, at) {
    if (!ac || save.mute) return;
    const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + (at || 0);
    o.type = type || 'square'; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + t);
    g.gain.setValueAtTime(v || .08, n); g.gain.exponentialRampToValueAtTime(.0001, n + t);
    o.connect(g).connect(ac.destination); o.start(n); o.stop(n + t);
  }
  function noise(t, v, f, type) {
    if (!ac || save.mute) return;
    const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(), n = ac.currentTime;
    s.buffer = noiseBuf; s.loop = true; b.type = type || 'bandpass'; b.frequency.value = f || 900; g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0001, n + t);
    s.connect(b).connect(g).connect(ac.destination); s.start(n); s.stop(n + t);
  }

  // ---------- Escena ----------
  const R = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true });
  R.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.outputEncoding = THREE.sRGBEncoding;
  const lin = (c) => new THREE.Color(c).convertSRGBToLinear();
  const scene = new THREE.Scene(); scene.background = lin('#5fd0e6'); scene.fog = new THREE.Fog('#5fd0e6', 45, 95); scene.fog.color.copy(scene.background);
  const cam = new THREE.PerspectiveCamera(38, 1, .1, 200);
  scene.add(new THREE.HemisphereLight('#e8fbff', '#d98a5c', .95));
  const sun = new THREE.DirectionalLight('#fff1d0', 1.05); sun.position.set(-9, 22, 16); sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 18, bottom: -10, near: 1, far: 60 }); sun.shadow.mapSize.set(1536, 1536); sun.shadow.bias = -.0012;
  scene.add(sun);
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const mesh = (parts, cast) => { const m = new THREE.Mesh(MODELOS.build(parts), mat); m.castShadow = !!cast; m.receiveShadow = true; return m; };

  { // Pista, rampas, canastas y barrio
    const s = [], D = 7.5, orange = '#f2673a', teal = '#0f8f9c', white = '#fff6e6';
    s.push(['b', '#c9b79c', 120, .4, 70, 0, -.42, -10], ['b', orange, 32, .3, D, 0, -.15, 0], ['b', teal, 9, .02, D - .5, -11, .01, 0], ['b', teal, 9, .02, D - .5, 11, .01, 0],
      ['b', white, .14, .03, D, 0, .02, 0], ['c', white, 4.4, .024, 4.4, 0, .012, 0], ['c', orange, 4.1, .034, 4.1, 0, .012, 0], ['b', white, 32, .03, .12, 0, .02, D / 2 - .2], ['b', white, 32, .03, .12, 0, .02, -D / 2 + .2],
      ['b', white, .12, .03, D - .5, -6.5, .02, 0], ['b', white, .12, .03, D - .5, 6.5, .02, 0]);
    for (const k of [-1, 1]) {
      for (let i = 0; i < 14; i++) { const a = SIM.RAMP + i * .25, x = a + .125, h = SIM.floor(x), an = Math.atan(SIM.slope(x)); s.push(['b', i % 2 ? '#ffd23f' : '#ffc21a', .25 / Math.cos(an) + .03, .2, D, k * x, h - .1, 0, 0, 0, k * an]); }
      const top = SIM.floor(SIM.WALL);
      s.push(['b', '#1a1c2c', .5, top + 1.2, D + .4, k * (SIM.WALL + .3), top / 2 + .4, 0]);
      // Canasta: poste detrás de la pista, brazo, tablero y aro.
      const c = k === 1 ? '#ff2e4d' : '#2457ff', X = k * SIM.RIM_X, B = k * SIM.BOARD_X;
      s.push(['b', '#1a1c2c', .4, 9, .4, k * 14.2, 4.5, -4.3], ['b', '#1a1c2c', .3, .3, 4.6, k * 14.1, 7.4, -2.2], ['b', '#1a1c2c', 1, .22, .22, k * 13.6, 7.4, 0],
        ['b', white, .14, 2.7, 3.4, B, 7.5, 0], ['b', c, .16, .12, 1.5, B - k * .02, 6.7, 0], ['b', c, .16, .12, 1.5, B - k * .02, 7.8, 0], ['b', c, .16, 1.2, .12, B - k * .02, 7.25, .72], ['b', c, .16, 1.2, .12, B - k * .02, 7.25, -.72],
        ['b', c, .4, .12, .5, k * 12.95, SIM.RIM_Y, 0], ['t', '#ff7a1a', SIM.RIM_R * 2.5, SIM.RIM_R * 2.5, .9, X, SIM.RIM_Y, 0, Math.PI / 2]);
      for (let i = 0; i < 12; i++) { const q = i / 12 * 6.283; s.push(['c', white, .045, 1.05, .045, X + Math.cos(q) * .78, SIM.RIM_Y - .55, Math.sin(q) * .78, Math.sin(q) * .28, 0, -Math.cos(q) * .28 * -1]); }
    }
    // Muro pintado, valla y edificios.
    const wall = ['#ff2e4d', '#ffc21a', '#19b7a2', '#2457ff', '#ff7ab8', '#fff6e6'];
    for (let i = 0; i < 12; i++) { const x = -27.5 + i * 5; s.push(['b', wall[i * 5 % 6], 5, 2.2, .4, x, 1.1, -5.6], ['s', wall[(i * 5 + 2) % 6], 2.4, 1.5, .2, x - .6, 1.1, -5.38], ['b', wall[(i * 5 + 3) % 6], .5, 1.9, .1, x + 1.6, 1.1, -5.36, 0, 0, .4]); }
    const rnd = (n) => { const q = Math.sin(n * 91.7) * 43758.5; return q - Math.floor(q); };
    for (let i = 0; i < 17; i++) {
      const w = 5 + rnd(i) * 4, h = 9 + rnd(i + 40) * 13, x = -60 + i * 7.5, z = -24 - rnd(i + 80) * 10, col = ['#e98f6b', '#f6d9a8', '#d96f5a', '#f0b27a', '#9fd6cf'][i % 5];
      s.push(['b', col, w, h, 6, x, h / 2, z], ['b', '#fff6e6', w + .4, .5, 6.4, x, h, z]);
      for (let a = 0; a < 3; a++) for (let b = 1; b < h / 2.4 - .6; b++) s.push(['b', rnd(i * 9 + a + b * 3) > .4 ? '#2b6f8a' : '#bff0ff', w * .17, 1.1, .1, x + (a - 1) * w * .29, b * 2.4, z + 3.03]);
      if (i % 3 === 0) s.push(['c', '#7a5b48', 2, 2, 2, x, h + 1.8, z], ['k', '#5e4436', 2.4, 1, 2.4, x, h + 3.2, z]);
    }
    for (let i = 0; i < 6; i++) { const x = -27 + i * 11; s.push(['c', '#8a5a3a', .5, 5, .5, x, 2.5, -13], ['s', '#3fae5a', 4.6, 3.8, 4, x, 6, -13], ['s', '#58c76f', 3, 2.6, 3, x - .8, 7.2, -12.4]); }
    [[-22, 25, -52, 12], [8, 29, -58, 16], [34, 24, -50, 10]].forEach(([x, y, z, w]) => s.push(['s', '#fff', w, w * .3, 4, x, y, z], ['s', '#fff', w * .5, w * .36, 4, x + w * .12, y + w * .12, z]));
    scene.add(mesh(s));
  }
  // Público: tres grupos que saltan a destiempo.
  const crowd = [0, 1, 2].map((g) => {
    const s = [], c = ['#ff2e4d', '#ffc21a', '#fff', '#2457ff', '#19b7a2', '#ff7ab8'], sk = ['#f6c9a2', '#c98d62', '#8a5a3a', '#ffd9b8'];
    for (let r = 0; r < 3; r++) for (let i = 0; i < 34; i++) if ((i + r) % 3 === g) { const x = -20 + i * 1.22 + (r % 2) * .5, y = 1.9 + r * .85, z = -7 - r * 1.1, k = i * 7 + r * 13; s.push(['b', c[k % 6], .74, 1, .5, x, y, z], ['s', sk[k % 4], .54, .56, .5, x, y + .8, z], ['b', ['#3a2417', '#1a1c2c', '#d9a441'][k % 3], .56, .2, .54, x, y + 1.04, z - .02]); if (k % 4 === 0) s.push(['b', sk[k % 4], .16, .8, .16, x - .42, y + .7, z, 0, 0, .3], ['b', sk[k % 4], .16, .8, .16, x + .42, y + .7, z, 0, 0, -.3]); }
    const m = mesh(s); scene.add(m); return m;
  });

  const wheelG = MODELOS.build(MODELOS.wheel);
  function makeBike(i) {
    const root = new THREE.Group(), spin = new THREE.Group(), body = mesh(P[i].parts, true), ws = [-.82, 1.02].map((x) => { const w = new THREE.Mesh(wheelG, mat); w.position.set(x, .56, 0); w.castShadow = true; spin.add(w); return w; });
    spin.add(body); spin.position.y = 1.1; spin.children.forEach((c) => { c.position.y -= 1.1; }); root.add(spin); scene.add(root);
    return { root, spin, ws, i, yaw: 0 };
  }
  const ballM = new THREE.Group();
  { const b = new THREE.Mesh(new THREE.SphereGeometry(SIM.BALL_R, 22, 16), new THREE.MeshLambertMaterial({ color: lin('#ff8a1f') })); b.castShadow = true; ballM.add(b);
    const lm = new THREE.MeshLambertMaterial({ color: lin('#5a2410') }); [[0, 0], [Math.PI / 2, 0], [0, Math.PI / 2]].forEach(([x, y]) => { const t = new THREE.Mesh(new THREE.TorusGeometry(SIM.BALL_R, .022, 6, 32), lm); t.rotation.set(x, y, 0); ballM.add(t); }); scene.add(ballM); }
  // Marca en el suelo bajo el balón y barra de tiro.
  const flat = (c, o) => new THREE.MeshBasicMaterial({ color: lin(c), transparent: true, opacity: o === undefined ? 1 : o, depthTest: false });
  const spot = new THREE.Mesh(new THREE.RingGeometry(.42, .6, 24), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .85 })); spot.rotation.x = -Math.PI / 2; scene.add(spot);
  const bars = [0, 1].map(() => { const g = new THREE.Group(), q = (c, w, h, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), flat(c)); m.scale.set(w, h, 1); m.position.z = z; m.renderOrder = 10 + z * 100; g.add(m); return m; }; q('#1a1c2c', 3.1, .56, 0); g.green = q('#2fe07a', 1, .38, .01); g.pin = q('#ffffff', .13, .62, .02); g.visible = false; scene.add(g); return g; });
  // Confeti, chispas y humo.
  const N = 260, parts = Array.from({ length: N }, () => ({ t: 0 })); let pi = 0;
  const pm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial(), N), dummy = new THREE.Object3D(), tmpC = new THREE.Color();
  pm.frustumCulled = false; for (let i = 0; i < N; i++) pm.setColorAt(i, tmpC.set('#fff')); scene.add(pm);
  function burst(x, y, n, cols, pow, size, life) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, p = parts[pi]; Object.assign(p, { x, y, z: (Math.random() - .5) * 1.5, vx: Math.cos(a) * pow * Math.random(), vy: Math.sin(a) * pow * Math.random() + pow * .4, vz: (Math.random() - .5) * pow, t: life * (.6 + Math.random() * .4), l: life, s: size * (.6 + Math.random() * .8), r: Math.random() * 6 }); pm.setColorAt(pi, tmpC.set(cols[i % cols.length]).convertSRGBToLinear()); pi = (pi + 1) % N; } pm.instanceColor.needsUpdate = true; }

  // ---------- Estado ----------
  let mode = 'home', match = null, bots = [], views = [], rival = Math.min(save.won + 1, P.length - 1), slow = 0, shake = 0, hype = 0, count = 0, acc = 0, sayT = 0, hintT = 0, hints = 0, endT = 0, paused = false;
  const touch = matchMedia('(pointer: coarse)').matches; $('touch').hidden = !touch;

  function say(big, small, t, prio) { if (!prio && sayT > .25 && say.prio) return; say.prio = !!prio; const e = $('say'); e.textContent = big; if (small) { const s = document.createElement('small'); s.textContent = small; e.append(s); } e.className = 't on'; void e.offsetWidth; e.classList.add('pop'); sayT = t || 1; }
  function setViews(a, b) { if (a === b) a = a ? 0 : 1; views.forEach((v) => scene.remove(v.root)); views = [makeBike(a), makeBike(b)]; }

  function labels() {
    document.documentElement.lang = save.lang; L = TXT[save.lang];
    $('pitch').textContent = L.pitch; $('play').textContent = L.play; $('two').textContent = L.two; $('two').hidden = touch; $('ride').textContent = L.ride + name(save.bike); $('ride').hidden = !save.won; $('lang').textContent = L.other;
    $('quit').textContent = L.quit; $('snd').textContent = save.mute ? L.soff : L.son; $('kJ').textContent = L.jump; $('menu').textContent = L.menu; $('keys').textContent = L.keys + ' ' + L.keys2; $('keys').hidden = touch;
    $('cup').replaceChildren(...P.slice(1).map((p, k) => { const i = k + 1, b = document.createElement('button'); b.textContent = name(i); b.disabled = i > save.won + 1; b.setAttribute('aria-pressed', i === rival); if (i <= save.won || b.disabled) { const s = document.createElement('small'); s.textContent = i <= save.won ? L.won : L.lock; b.append(s); } b.onclick = () => { rival = i; labels(); setViews(save.bike, rival); }; return b; }));
  }
  function home() { mode = 'home'; match = null; $('home').hidden = false; $('end').hidden = $('hud').hidden = true; $('say').className = 't'; bars.forEach((b) => { b.visible = false; }); rival = Math.min(rival, save.won + 1, P.length - 1); setViews(save.bike, rival); labels(); }
  function start(two) {
    wake(); setViews(save.bike, rival);
    match = new SIM.Match({ time: 75 }); bots = two ? [] : [new SIM.Bot(1, P[rival].s)]; match.two = two;
    // El primer rival también es más lento: es el tutorial.
    if (!two) match.bikes[1].speed = .8 + .2 * P[rival].s;
    mode = 'play'; $('home').hidden = $('end').hidden = true; $('hud').hidden = false; $('board').children[0].style.background = P[views[0].i].color; $('board').children[2].style.background = P[views[1].i].color;
    [0, 2].forEach((k) => { $('board').children[k].style.color = /c9d1de|ffc21a|8be32f|ff9ac4/.test($('board').children[k].style.background) || ['#c9d1de', '#ffc21a', '#8be32f', '#ff9ac4'].includes(P[views[k / 2].i].color) ? '#1a1c2c' : '#fff'; });
    count = 2.99; acc = 0; hintT = 0; hints = 0; slow = 0; paused = false; clear(); if (document.activeElement) document.activeElement.blur();
  }
  function finish() {
    mode = 'end'; bars.forEach((b) => { b.visible = false; }); clear(); $('hud').hidden = true; $('end').hidden = false; const [a, b] = match.score, win = a > b; save.games++;
    // Foto del ganador en el centro de la pista.
    match.bikes.forEach((k, i) => Object.assign(k, { x: (i === 0) === win ? 0 : -7, y: 0, vx: 0, vy: 0, ground: true, ang: 0, flip: 0, stun: 0, dir: 1, charge: -1 })); match.ball.holder = win ? 0 : 1; match.ball.dead = true;
    $('eT').textContent = match.two ? L.p(win ? 1 : 2) : win ? L.win : L.lose;
    let t = `${a} – ${b}. `; const first = !match.two && win && rival === save.won + 1;
    if (first) { save.won++; t += rival === P.length - 1 ? L.champ : L.unlocked(name(rival)); } else if (!win && !match.two) t += L.tip;
    $('eS').textContent = t; const adv = !match.two && win && rival < P.length - 1; $('next').textContent = adv ? L.next : L.again;
    $('next').onclick = () => { if (adv) rival++; start(match.two); }; store();
    [523, 659, 784, 1046].forEach((f, i) => win || match.two ? tone(f, .3, 'square', .07, 0, i * .12) : tone(f / 2 - i * 60, .3, 'sawtooth', .05, 0, i * .16));
  }

  function events() {
    const m = match;
    for (const e of m.events) {
      const v = e.team === undefined ? null : m.bikes[e.team], me = e.team === 0 || m.two;
      if (e.type === 'basket') {
        const X = SIM.side(e.team) * SIM.RIM_X; $('s0').textContent = m.score[0]; $('s1').textContent = m.score[1];
        say(e.kind === 'dunk' ? L.dunk : e.kind === 'three' ? L.three : e.kind === 'own' ? L.own : L.two_, L.pts(e.pts), 1.5, true);
        burst(X, SIM.RIM_Y, e.kind === 'dunk' ? 90 : 55, [P[views[e.team].i].color, '#ffffff', '#ffc21a'], e.kind === 'dunk' ? 15 : 10, .24, 1.5); hype = 2.2; slow = calm ? 0 : e.kind === 'dunk' ? .75 : .35; shake = calm ? 0 : e.kind === 'dunk' ? .9 : .3;
        noise(1.4, .16, 1100); tone(e.team === 0 || m.two ? 660 : 330, .18, 'square', .08); tone(e.team === 0 || m.two ? 990 : 247, .3, 'square', .08, 0, .13); if (e.kind === 'dunk') { noise(.3, .4, 160, 'lowpass'); tone(110, .4, 'sine', .3, 40); if (navigator.vibrate) try { navigator.vibrate(60); } catch (x) { /* nada */ } }
      } else if (e.type === 'jump') { tone(260, .16, 'triangle', .1, 520); burst(v.x, v.y + .2, 5, ['#f7e3c4'], 3, .3, .4); }
      else if (e.type === 'flip') { tone(330, .3, 'triangle', .1, 900); burst(v.x - v.dir, v.y + .7, 9, ['#ffc21a', '#ff7a1a'], 5, .26, .4); }
      else if (e.type === 'trick') { if (me && m.ball.holder === e.team) { say(L.trick, L.trickS, .8); tone(880, .12, 'square', .05); } }
      else if (e.type === 'dash') { noise(.22, .16, 700); burst(v.x - v.dir, v.y + .6, 10, ['#fff', '#ffc21a'], 5, .22, .35); }
      else if (e.type === 'steal') { say(L.steal_, '', .7); tone(200, .1, 'square', .1); tone(400, .14, 'square', .1, 0, .07); shake = calm ? 0 : .3; burst(v.x + v.dir, v.y + 1.4, 16, ['#fff', '#ffc21a'], 7, .2, .5); }
      else if (e.type === 'hit') { noise(.12, .2, 400); shake = calm ? 0 : .2; }
      else if (e.type === 'block') { say(L.block, '', .7); tone(160, .16, 'square', .12); hype = .8; }
      else if (e.type === 'crash') { say(L.crash, '', .7); noise(.35, .3, 300); shake = calm ? 0 : .4; burst(v.x, v.y + .4, 22, ['#f7e3c4', '#8d97a8'], 7, .3, .6); }
      else if (e.type === 'land') { if (e.v > 8) { noise(.08, .1, 220, 'lowpass'); burst(v.x, v.y + .1, 5, ['#f7e3c4'], 3, .28, .35); } }
      else if (e.type === 'shot') { tone(e.good ? 740 : 420, .12, 'triangle', .1, e.good ? 1100 : 380); }
      else if (e.type === 'pick') tone(300, .06, 'triangle', .1);
      else if (e.type === 'rim') tone(190, .16, 'triangle', .16, 150);
      else if (e.type === 'bounce') tone(120, .09, 'sine', Math.min(.3, e.v * .025), 70);
      else if (e.type === 'restart') count = Math.max(count, 0);
      else if (e.type === 'golden') { say(L.golden, L.goldenS, 1.8, true); tone(880, .5, 'square', .07); }
      else if (e.type === 'end') { endT = 1.7; noise(.8, .15, 1200); tone(500, .7, 'sawtooth', .09); }
    }
    m.events.length = 0;
  }

  // ---------- Controles ----------
  const inp = [{}, {}], held = {};
  const clear = () => { inp.forEach((i) => { i.l = i.r = i.j = i.a = false; }); for (const k in held) delete held[k]; document.querySelectorAll('.pad .on').forEach((b) => b.classList.remove('on')); };
  function keys() {
    const h = (...c) => c.some((k) => held[k]), two = match && match.two, [a, b] = inp;
    a.l = h('KeyA') || (!two && h('ArrowLeft')); a.r = h('KeyD') || (!two && h('ArrowRight')); a.j = h('KeyW') || (!two && h('ArrowUp')); a.a = h('KeyF') || (!two && h('Space', 'KeyX', 'Enter'));
    b.l = two && h('ArrowLeft'); b.r = two && h('ArrowRight'); b.j = two && h('ArrowUp'); b.a = two && h('Enter', 'ArrowDown', 'NumpadEnter');
  }
  addEventListener('keydown', (e) => { if (mode !== 'play') return; if (/^(Arrow|Space|Enter)/.test(e.code)) e.preventDefault(); if (e.code === 'Escape') { home(); return; } if (!e.repeat) { held[e.code] = true; keys(); wake(); } });
  addEventListener('keyup', (e) => { if (held[e.code]) { delete held[e.code]; keys(); } });
  addEventListener('blur', () => { clear(); if (mode === 'play') paused = true; });
  addEventListener('focus', () => { paused = false; });
  document.addEventListener('visibilitychange', () => { paused = document.hidden; if (document.hidden && engine) engine.g.gain.value = 0; });
  addEventListener('pointerdown', () => { paused = false; });
  // Izquierda y derecha: se puede deslizar el dedo de un botón al otro.
  const press = (id, key, on) => { inp[0][key] = on; $(id).classList.toggle('on', on); };
  { const pad = $('pL'), mv = (e) => { const r = $('kR').getBoundingClientRect(), right = e.clientX > r.left - 6; press('kL', 'l', !right); press('kR', 'r', right); }, up = () => { press('kL', 'l', false); press('kR', 'r', false); };
    pad.addEventListener('pointerdown', (e) => { e.preventDefault(); wake(); try { pad.setPointerCapture(e.pointerId); } catch (x) { /* nada */ } mv(e); }); pad.addEventListener('pointermove', (e) => { if (inp[0].l || inp[0].r) mv(e); }); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) => pad.addEventListener(t, up)); }
  [['kJ', 'j'], ['kA', 'a']].forEach(([id, k]) => { const b = $(id); b.addEventListener('pointerdown', (e) => { e.preventDefault(); wake(); try { b.setPointerCapture(e.pointerId); } catch (x) { /* nada */ } press(id, k, true); }); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) => b.addEventListener(t, () => press(id, k, false))); });
  document.addEventListener('contextmenu', (e) => e.preventDefault());

  $('play').onclick = () => start(false); $('two').onclick = () => start(true); $('menu').onclick = $('quit').onclick = home;
  $('ride').onclick = () => { save.bike = (save.bike + 1) % (save.won + 1); store(); setViews(save.bike, rival); labels(); };
  $('lang').onclick = () => { save.lang = save.lang === 'es' ? 'en' : 'es'; store(); labels(); };
  $('snd').onclick = () => { save.mute = !save.mute; store(); labels(); wake(); };

  // ---------- Bucle ----------
  let W = 1, H = 1; const size = () => { W = innerWidth; H = innerHeight; R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); }; addEventListener('resize', size); size();
  const look = new THREE.Vector3(0, 4, 0), eye = new THREE.Vector3(0, 7, 26), wantL = new THREE.Vector3(), wantE = new THREE.Vector3();
  let clock = 0, last = 0, tick = 0;

  function drawBike(v, b, dt) {
    const lane = b.y > 3.2 ? 0 : (b.team ? -.75 : .75); v.z = (v.z || 0) + (lane - (v.z || 0)) * Math.min(1, dt * 9); v.root.position.set(b.x, b.y, v.z);
    const target = b.dir === 1 ? 0 : Math.PI; v.yaw += (target - v.yaw) * Math.min(1, dt * 14); v.root.rotation.y = v.yaw;
    const wheelie = b.ground && b.dash <= 0 ? Math.max(-.1, Math.min(.35, (Math.abs(b.vx) < 9 && Math.abs(b.vx) > .8 ? .22 : 0))) : b.dash > 0 ? -.12 : 0;
    v.w = (v.w || 0) + (wheelie - (v.w || 0)) * Math.min(1, dt * 8);
    const flip = b.flip > 0 ? -b.flipDir * b.flip * Math.PI * 2 : 0;
    v.spin.rotation.z = b.ang * b.dir + v.w + flip + (b.stun > 0 ? Math.sin(clock * 34) * .25 : 0);
    v.ws.forEach((w) => { w.rotation.z -= b.vx * b.dir * dt * 1.7; });
    v.root.visible = !(b.stun > 0 && Math.floor(clock * 14) % 2 && b.stun < .3);
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const real = Math.min(.05, (now - last) / 1000 || 0); last = now; clock += real;
    let dt = real;
    if (mode === 'play' && match && !paused) {
      if (count > 0) { const c = Math.ceil(count); count -= real; if (c !== tick) { tick = c; say(String(c), hints === 0 && c === 3 ? L.h2 : '', .9, true); tone(440, .12, 'square', .06); } if (count <= 0) { tick = 0; say(L.go, '', .6, true); tone(880, .3, 'square', .07); } dt = 0; }
      if (slow > 0) { slow -= real; dt *= .3; }
      acc += dt; const h = 1 / 120;
      while (acc >= h) { acc -= h; match.step(h, [inp[0], bots[0] ? bots[0].think(match, h) : inp[1]]); }
      events();
      const s = Math.ceil(match.time); $('clock').textContent = match.golden ? '+1' : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; $('clock').style.color = s <= 10 && !match.golden ? '#ffc21a' : '#fff'; $('s0').textContent = match.score[0]; $('s1').textContent = match.score[1];
      $('kA').textContent = match.ball.holder === 0 ? L.shoot : L.steal;
      if (match.over) { endT -= real; if (endT <= 0) finish(); }
      // Pistas solo contra el primer rival.
      if (!match.two && rival === 1 && save.won === 0 && count <= 0 && !match.pause) { hintT += real; if (hintT > 1.6 && hints < 6) { const has = match.ball.holder; if (has >= 0) { say('', has === 0 ? (hints % 2 ? L.h2 : touch ? L.h1 : L.h1k) : touch ? L.h3 : L.h3k, 2.2); hints++; hintT = -4; } } }
    }
    if (sayT > 0) { sayT -= real; if (sayT <= 0) { $('say').className = 't'; say.prio = false; } }
    hype = Math.max(0, hype - real); crowd.forEach((c, i) => { c.position.y = calm ? 0 : Math.abs(Math.sin(clock * (hype > 0 ? 11 : 3) + i * 1.1)) * (hype > 0 ? .55 : .1); });

    if (match && mode !== 'home') {
      match.bikes.forEach((b, i) => drawBike(views[i], b, dt || real * .001));
      if (mode === 'end') { const w = match.score[0] > match.score[1] ? 0 : 1; views[w].spin.rotation.z = .45 + (calm ? 0 : Math.sin(clock * 4) * .08); views[1 - w].root.visible = false; match.ball.y = match.bikes[w].y + 3.2; }
      const b = match.ball; ballM.visible = true; ballM.position.set(b.x, b.y, b.holder >= 0 ? views[b.holder].z || 0 : 0); ballM.rotation.z -= b.vx * dt * 1.2; ballM.rotation.x += dt * 2;
      const ch = b.holder >= 0 ? match.bikes[b.holder].bonus : b.bonus; if (ch && !calm && Math.random() < .5) burst(b.x, b.y, 1, ['#ffc21a', '#ff7a1a'], 1.5, .3, .45);
      spot.visible = b.holder < 0; spot.position.set(b.x, SIM.floor(b.x) + .06, 0);
      match.bikes.forEach((k, i) => { const g = bars[i], on = k.charge >= 0 && (i === 0 || match.two); g.visible = on; if (on) { const z = match.zone(k); g.position.set(k.x, k.y + 3.7, .6); g.quaternion.copy(cam.quaternion); g.green.scale.x = z.w * 2.9; g.green.position.x = (z.c - .5) * 2.9; g.pin.position.x = (match.meter(k) - .5) * 2.9; } });
      // Cámara: encuadra tu moto y el balón.
      const a = match.bikes[0], port = W / H < 1, two = match.two, o = match.bikes[1], hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect;
      const min = Math.min(a.x, b.x, two ? o.x : a.x), max = Math.max(a.x, b.x, two ? o.x : a.x), span = Math.max(port ? 9 : 19, Math.min(port ? 17 : 31, max - min + (port ? 5 : 11)));
      const dist = Math.max(port ? 21 : 17, span / 2 / hw), half = dist * hw; let cx = (min + max) / 2; const lim = Math.max(0, 17.5 - half); cx = Math.max(-lim, Math.min(lim, cx)); if (port) cx = Math.max(a.x - half + 1.5, Math.min(a.x + half - 1.5, cx));
      const cy = port ? 3.2 : 4.3 + Math.max(0, Math.max(a.y, b.y) - 7) * .3;
      wantL.set(cx, cy, 0); wantE.set(cx, cy + 2.6, dist);
      if (mode === 'end') { const w = match.score[0] > match.score[1] ? a : o; wantL.set(w.x, w.y + (port ? .6 : .9), 0); wantE.set(w.x + 2.5, w.y + 2.6, port ? 13 : 9.5); if (!calm && Math.random() < .3) burst(w.x + (Math.random() - .5) * 9, w.y + 6, 2, ['#ff2e4d', '#ffc21a', '#fff', '#19b7a2'], 3, .2, 1.8); }
    } else {
      // Portada: las dos motos, frente a frente.
      const port = W / H < 1; ballM.visible = true; spot.visible = false; ballM.position.set(port ? 0 : 6.2, 4.1 + Math.abs(Math.sin(clock * 2.4)) * (calm ? 0 : 1.4), 0); ballM.rotation.z += real * 2;
      views.forEach((v, i) => { v.root.visible = true; v.root.position.set(port ? (i ? 1.7 : -1.7) : i ? 8.6 : 3.9, 0, 0); v.root.rotation.y = (i ? Math.PI + .5 : -.5); v.spin.rotation.z = .3 + (calm ? 0 : Math.sin(clock * 3 + i * 2) * .06); v.ws.forEach((w) => { w.rotation.z -= real * 9; }); });
      wantL.set(port ? 0 : 1.8, port ? 1.2 : 1.7, 0); wantE.set(port ? 0 : 1.8, port ? 3 : 3.2, port ? 19 : 16);
    }
    const k = calm ? 1 : 1 - Math.pow(.004, real); look.lerp(wantL, k); eye.lerp(wantE, k); cam.position.copy(eye); shake = Math.max(0, shake - real * 1.6); if (shake) { cam.position.x += (Math.random() - .5) * shake * .7; cam.position.y += (Math.random() - .5) * shake * .7; } cam.lookAt(look);

    parts.forEach((p, i) => { if (p.t > 0) { p.t -= real; p.vy -= 14 * real; p.x += p.vx * real; p.y += p.vy * real; p.z += p.vz * real; p.r += real * 7; dummy.position.set(p.x, p.y, p.z); dummy.rotation.set(p.r, p.r * .7, 0); dummy.scale.setScalar(Math.max(.001, p.s * Math.min(1, p.t / p.l * 2))); } else { dummy.scale.setScalar(0); dummy.position.set(0, -50, 0); } dummy.updateMatrix(); pm.setMatrixAt(i, dummy.matrix); }); pm.instanceMatrix.needsUpdate = true;
    if (engine) { const on = mode === 'play' && !save.mute && !paused && count <= 0, b = match && match.bikes[0]; engine.g.gain.setTargetAtTime(on ? .035 : 0, ac.currentTime, .08); if (b) engine.o.frequency.setTargetAtTime(48 + Math.abs(b.vx) * 7 + (b.ground ? 0 : 35) + (b.dash > 0 ? 80 : 0), ac.currentTime, .05); }
    R.render(scene, cam);
  }
  window.MOTODUNK = { get match() { return match; }, get mode() { return mode; }, save, inp, start, set rival(v) { rival = v; } };
  home(); eye.copy(wantE); requestAnimationFrame(frame);
}
