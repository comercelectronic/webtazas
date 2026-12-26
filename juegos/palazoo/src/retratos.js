/* Fotografía a los propios personajes para el público de las gradas → publico.webp. Solo se usa al preparar el juego (hornear-publico.cjs). */
import * as THREE from 'three';
import { makeAnimal, loadBaked } from './animales.js';
import { Puppet } from './anima.js';
import { LOOKS } from './arcilla.js';
import { wear } from './gorros.js';
import { evolve } from './formas.js';
import { CAST } from './sim.mjs';

const KINDS = ['zorro', 'lobo', 'gorila', 'rana', 'toro', 'camaleon', 'pulpo', 'elefante', 'tiburon', 'hiena', 'cocodrilo', 'cuervo'], NK = KINDS.length, CW = 128, CH = 144;
/** Seis fotos de cada uno: tranquilo, aplaudiendo y con los brazos arriba; sin gorro y con él. */
const SHOTS = [['idle', '', .25], ['b9', '', -.3], ['up', '', .1], ['b9', 1, .3], ['cruz', 1, -.15], ['up', 1, -.3]], HAT = { zorro: 'gorro', lobo: 'cascos', gorila: 'gorra', rana: 'gafas', toro: 'banda', camaleon: 'gafas', pulpo: 'gorro', elefante: 'gorra', tiburon: 'gafas', hiena: 'cascos', cocodrilo: 'gafas', cuervo: 'gorro' };
window.retratar = async () => {
  await loadBaked('animales.json'); await loadBaked('animales2.json'); const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }), k = 3, sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(17, CW / CH, .1, 50), cv = document.createElement('canvas'); R.setSize(CW * k, CH * k); R.setClearColor(0, 0); cv.width = CW * NK * 2; cv.height = CH * 6; const x = cv.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; LOOKS.n.value = 14;
  const sun = new THREE.DirectionalLight('#fff', 2.7); sun.position.set(2, 6, 5); sc.add(sun, new THREE.HemisphereLight('#ffffff', '#8f96b8', 1.9));
  for (let i = 0; i < KINDS.length; i++) for (let j = 0; j < SHOTS.length; j++) {
    const [pose, hat, yaw] = SHOTS[j], big = KINDS[i] === 'elefante' || KINDS[i] === 'gorila';
    for (const mask of [0, 1]) { // a la izquierda la foto; a la derecha, en blanco, lo que lleva el color de la camiseta
      const A = makeAnimal(KINDS[i], mask ? '#ffffff' : '#d8d8d8', undefined, 'carbono', ''); if (hat) wear(A, HAT[KINDS[i]]); for (const p of A.palas) p.visible = false; const P = new Puppet(A); for (let n = 0; n < 40; n++) P.update(1 / 30, { x: 0, y: 0, z: 0, vx: 0, vz: 0, yaw, pose, phase: 'idle', mouth: pose === 'idle' ? 'smile' : 'open', hitT: 9, scale: 1 });
      sc.add(A.root); if (mask) A.root.traverse((o) => { if (!o.isMesh) return; const team = o === A.mesh || o === A.fur; if (!team) { o.material = new THREE.MeshBasicMaterial({ color: 0 }); return; } if (o === A.fur) { o.visible = false; return; } const g = o.geometry; o.material = new THREE.ShaderMaterial({ vertexShader: 'attribute vec4 color; varying float a;\n#include <common>\n#include <skinning_pars_vertex>\nvoid main(){ a=color.a;\n#include <skinbase_vertex>\n#include <begin_vertex>\n#include <skinning_vertex>\n#include <project_vertex>\n}', fragmentShader: 'varying float a; void main(){ gl_FragColor=vec4(vec3(a),1.); }' }); });
      const h = big ? 1.98 : 1.82, yy = 2.42 - h / 2; cam.position.set(0, yy + .75, h / 2 / Math.tan(17 * Math.PI / 360)); cam.lookAt(0, yy, 0); R.outputColorSpace = mask ? THREE.LinearSRGBColorSpace : THREE.SRGBColorSpace; R.render(sc, cam); x.drawImage(R.domElement, (i + mask * NK) * CW, j * CH, CW, CH); sc.remove(A.root);
    }
  }
  return cv.toDataURL('image/webp', .86);
};

/** Las caras de los botones → caras.webp, en el orden de S.CAST. Una fila por cada forma. */
window.caras = async () => {
  await loadBaked('animales.json'); await loadBaked('animales2.json'); const n = 192, k = 3, R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }), sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(20, 1, .1, 50), cv = document.createElement('canvas'), H = { zorro: [1.6, .7], gorila: [1.56, .64], rana: [1.52, .56], toro: [1.58, .8], pulpo: [1.51, .66], camaleon: [1.6, .7], lobo: [1.62, .68], elefante: [1.63, .84], tiburon: [1.61, .74], hiena: [1.62, .7], cocodrilo: [1.58, .7], cuervo: [1.62, .72] }; R.setSize(n * k, n * k); R.setClearColor(0, 0); cv.width = n * CAST.length; cv.height = n * 3; const x = cv.getContext('2d'); x.imageSmoothingQuality = 'high'; LOOKS.n.value = 16;
  const a = new THREE.DirectionalLight('#fff4e6', 2.7), b = new THREE.DirectionalLight('#6fc8ff', 5); a.position.set(3, 4, 6); b.position.set(-5, 4, -4); sc.add(a, b, new THREE.HemisphereLight('#e6ecff', '#4a4f80', .95));
  for (const f of [0, 1, 2]) CAST.forEach((c, i) => { const A = makeAnimal(c.id, '#e9ecf6'); evolve(A, f); LOOKS.t.value = 1; for (const p of A.palas) p.visible = false; const P = new Puppet(A); for (let j = 0; j < 40; j++) P.update(1 / 30, { x: 0, y: 0, z: 0, vx: 0, vz: 0, yaw: .42, pose: 'cruz', phase: 'idle', mouth: 'smile', hitT: 9, scale: 1 }); sc.add(A.root); A.root.updateMatrixWorld(true); const [y0, h0] = H[c.id], h = h0 * [1, 1.14, 1.26][f], y = y0 + (h - h0) * .3, q = A.B.head.getWorldPosition(new THREE.Vector3()); cam.position.set(q.x, y + .1, h / 2 / Math.tan(Math.PI / 18) + .1); cam.lookAt(q.x, y, 0); R.render(sc, cam); x.drawImage(R.domElement, i * n, f * n, n, n); sc.remove(A.root); });
  return cv.toDataURL('image/webp', .9);
};
