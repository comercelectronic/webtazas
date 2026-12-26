/* El bote de premio en tres dimensiones: una lata de pelotas de pádel con tapa, que tiembla, salta y suelta las bolas. */
import * as THREE from 'three';
/** Tonos de cada tipo: oscuro, medio, claro y el brillo de las partículas. */
export const TONO = { bronce: ['#5c2a0c', '#d9843f', '#ffd9b0', '#ff9a4a'], plata: ['#2c3a58', '#9fb4d6', '#ffffff', '#a8d4ff'], oro: ['#6b3f00', '#ffb81f', '#fff3c0', '#ffcf3a'] };
const tex = (w, h, pinta) => { const c = document.createElement('canvas'); c.width = w; c.height = h; pinta(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
function etiqueta(tipo) {
  const [o, m, c] = TONO[tipo]; return tex(1024, 512, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, m); g.addColorStop(.55, o); g.addColorStop(1, '#0d0e19'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let k = 0; k < 2; k++) { const dx = k * 512; x.save(); x.beginPath(); x.rect(dx, 0, 512, h); x.clip(); x.fillStyle = c; x.globalAlpha = .95; x.beginPath(); x.moveTo(dx + 20, h); x.lineTo(dx + 210, 0); x.lineTo(dx + 262, 0); x.lineTo(dx + 72, h); x.fill(); x.globalAlpha = .4; x.beginPath(); x.moveTo(dx + 96, h); x.lineTo(dx + 286, 0); x.lineTo(dx + 306, 0); x.lineTo(dx + 116, h); x.fill(); x.globalAlpha = 1; x.restore();
      x.save(); x.translate(dx + 256, h * .5); x.transform(1, 0, -.12, 1, 0, 0); x.font = '92px "Anton",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 21; x.strokeStyle = '#0d0e19'; x.strokeText('PALAZOO', 0, 8); x.fillStyle = '#fff'; x.fillText('PALAZOO', 0, 8); x.restore();
      x.fillStyle = '#0d0e19'; x.fillRect(dx, h - 74, 512, 74); x.fillStyle = c; x.fillRect(dx, h - 80, 512, 7); x.font = '46px "Anton",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('× 3', dx + 256, h - 34); }
  });
}
const pelota = () => tex(256, 128, (x, w, h) => { x.fillStyle = '#d3f53a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { x.fillStyle = i % 2 ? 'rgba(255,255,190,.22)' : 'rgba(120,150,10,.2)'; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); } x.strokeStyle = '#ffffff'; x.lineWidth = 6; x.beginPath(); for (let i = 0; i <= w; i += 4) x[i ? 'lineTo' : 'moveTo'](i, h / 2 + Math.sin(i / w * Math.PI * 4) * h * .27); x.stroke(); });
const hechos = {}; let bolaT = null;
/** Monta el bote de ese tipo. g: todo; tapa y bolas se mueven aparte. */
export function hazBote(tipo) {
  const [o, m, c] = TONO[tipo], g = new THREE.Group(), R = .5, H = 1.72, metal = new THREE.MeshStandardMaterial({ color: m, metalness: .85, roughness: .24, emissive: o, emissiveIntensity: .35 }), lado = new THREE.MeshStandardMaterial({ map: (hechos[tipo] = hechos[tipo] || etiqueta(tipo)), metalness: .35, roughness: .32, side: THREE.DoubleSide }); lado.emissiveMap = lado.map; lado.emissive = new THREE.Color('#ffffff'); lado.emissiveIntensity = .22;
  const pon = (geo, mt, y, p = g) => { const e = new THREE.Mesh(geo, mt); e.position.y = y; e.castShadow = true; p.add(e); return e; }, aro = (r, w) => new THREE.TorusGeometry(r, w, 10, 48).rotateX(Math.PI / 2);
  const cu = pon(new THREE.CylinderGeometry(R, R, H, 48, 1, true), lado, H / 2); cu.rotation.y = -Math.PI / 2; pon(aro(R, .035), metal, H); pon(aro(R, .04), metal, .03); pon(new THREE.CircleGeometry(R, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#05060c' }), .06);
  const tapa = new THREE.Group(); tapa.position.y = H; g.add(tapa); pon(new THREE.CylinderGeometry(R + .035, R + .05, .17, 40), metal, .06, tapa); pon(aro(R * .72, .03), new THREE.MeshStandardMaterial({ color: c, metalness: .7, roughness: .2 }), .15, tapa); { const an = pon(aro(.13, .03), metal, .2, tapa); an.rotation.x = .5; }
  bolaT = bolaT || pelota(); const bm = new THREE.MeshStandardMaterial({ map: bolaT, roughness: .85, emissive: '#5c7000', emissiveIntensity: .4 }), bolas = [0, 1, 2].map((i) => { const b = pon(new THREE.SphereGeometry(.3, 24, 18), bm, .4 + i * .42); b.rotation.set(i, i * 2, 0); b.visible = false; return b; });
  return { g, tapa, bolas, H, tipo };
}
export function tiraBote(b, scene) { scene.remove(b.g); b.g.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); }
