/* Caminhão em linhas de engenharia para os filmes. O perfil da cabine é o mesmo do desenho técnico
   das telas (Kit.truck em assets/js/kit.js), convertido de centímetros da vista lateral para metros:
   x = comprimento (frente em +x), y = altura (chão em 0), z = largura.
   Tudo é função do tempo t: o HyperFrames renderiza quadros fora de ordem. */
import * as THREE from './three.min.js';
export { THREE };

export const clamp01 = x => Math.max(0, Math.min(1, x));
export const smooth = x => { x = clamp01(x); return x * x * (3 - 2 * x); };
export const cubicOut = x => 1 - Math.pow(1 - clamp01(x), 3);
export const C = { bg: 0x08284f, face: 0x0b3466, edge: 0x7ea6d8, hi: 0xffffff, vivo: 0x4c9bff, grid: 0x1b4a85 };

const P = (sx, sy) => [sx / 100, (396 - sy) / 100];

export function palco(canvas, W = 1920, H = 1080) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false);
  renderer.localClippingEnabled = true;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(C.bg);
  scene.fog = new THREE.Fog(C.bg, 18, 46);
  const camera = new THREE.PerspectiveCamera(30, W / H, .1, 200);
  /* piso em grade de 1 m, como prancha técnica */
  const v = [], N = 30;
  for (let i = -N; i <= N; i++) v.push(-N, 0, i, N, 0, i, i, 0, -N, i, 0, N);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  const grid = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: C.grid, transparent: true, opacity: .55 }));
  scene.add(grid);
  return { renderer, scene, camera, grid, draw: () => renderer.render(scene, camera) };
}

/* Peça: faces discretas + arestas. Cada material recebe o plano de corte da revelação. */
function peca(group, geo, pos, clip, o = {}) {
  const fm = new THREE.MeshBasicMaterial({ color: o.face || C.face, transparent: true, opacity: o.fo ?? .82, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, clippingPlanes: [clip], depthWrite: o.dw ?? true });
  const em = new THREE.LineBasicMaterial({ color: o.edge || C.edge, transparent: true, opacity: o.eo ?? 1, clippingPlanes: [clip] });
  const mesh = new THREE.Mesh(geo, fm);
  const lines = new THREE.LineSegments(new THREE.EdgesGeometry(geo, o.ang || 24), em);
  const g = new THREE.Group(); g.add(mesh, lines); g.position.set(...pos);
  group.add(g);
  return { g, fm, em, base: { fo: fm.opacity, eo: em.opacity } };
}

export function caminhao(scene) {
  const root = new THREE.Group(); scene.add(root);
  const clip = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 100);
  const parts = {};
  /* cabine extrudada do perfil */
  const s = new THREE.Shape();
  s.moveTo(...P(548, 318)); s.lineTo(...P(548, 58)); s.quadraticCurveTo(...P(548, 42), ...P(564, 42)); s.lineTo(...P(738, 42));
  s.quadraticCurveTo(...P(752, 42), ...P(754, 56)); s.lineTo(...P(766, 252)); s.lineTo(...P(768, 318)); s.lineTo(...P(720.3, 318));
  s.absarc(6.65, .5, .62, Math.atan2(.28, .553), Math.PI - Math.atan2(.28, .553), false); s.lineTo(...P(548, 318));
  const cab = new THREE.ExtrudeGeometry(s, { depth: 2.42, bevelEnabled: true, bevelSize: .04, bevelThickness: .04, bevelSegments: 2, curveSegments: 18 });
  cab.translate(0, 0, -1.21);
  parts.cab = peca(root, cab, [0, 0, 0], clip, { fo: .78 });
  /* janelas e porta nas duas laterais, como linhas */
  const loop = (pts, z, mat) => { const g = new THREE.BufferGeometry().setFromPoints(pts.map(p => new THREE.Vector3(...P(...p), z))); const l = new THREE.LineLoop(g, mat); root.add(l); return l; };
  const lm = new THREE.LineBasicMaterial({ color: C.edge, transparent: true, clippingPlanes: [clip] });
  [1.26, -1.26].forEach(z => { loop([[612, 92], [734, 92], [740, 178], [612, 178]], z, lm); loop([[604, 86], [741, 86], [748, 256], [604, 256]], z, lm); loop([[556, 150], [596, 150], [596, 262], [556, 262]], z, lm); });
  const glass = new THREE.MeshBasicMaterial({ color: 0x2a5d9a, transparent: true, opacity: .55, side: THREE.DoubleSide, clippingPlanes: [clip] });
  const ws = new THREE.Shape(); ws.moveTo(...P(612, 92)); ws.lineTo(...P(734, 92)); ws.lineTo(...P(740, 178)); ws.lineTo(...P(612, 178));
  [1.255, -1.255].forEach(z => { const m = new THREE.Mesh(new THREE.ShapeGeometry(ws), glass); m.position.z = z; root.add(m); });
  parts.lm = lm; parts.glass = glass;
  /* chassi, quinta roda, para-lamas, tanque, para-choque, espelhos, tomada de ar */
  parts.chassi = [.42, -.42].map(z => peca(root, new THREE.BoxGeometry(6.6, .22, .1), [4.26, .67, z], clip));
  [1.5, 2.9, 4.3, 5.6].forEach(x => peca(root, new THREE.BoxGeometry(.08, .16, .84), [x, .67, 0], clip));
  parts.quinta = peca(root, new THREE.BoxGeometry(1.28, .1, 1.1), [2.32, .95, 0], clip);
  [.96, -.96].forEach(z => peca(root, new THREE.BoxGeometry(2.1, .04, .62), [2.32, 1.1, z], clip));
  parts.tanque = peca(root, new THREE.CylinderGeometry(.27, .27, 1.4, 28).rotateZ(Math.PI / 2), [4.5, .5, .98], clip, { ang: 40 });
  peca(root, new THREE.BoxGeometry(.3, .42, .46), [5.39, .52, .98], clip);
  peca(root, new THREE.BoxGeometry(.52, .56, 2.5), [7.56, .6, 0], clip);
  [1.42, -1.42].forEach(z => peca(root, new THREE.BoxGeometry(.1, .74, .12), [7.88, 2.88, z], clip));
  peca(root, new THREE.BoxGeometry(.14, 2.36, .3), [5.39, 2.0, 1.02], clip);
  /* rodas: dianteira simples, traseiras duplas */
  parts.rodas = [];
  [[1.65, .6, .94], [3.0, .6, .94], [6.65, .32, 1.06]].forEach(([x, w, z]) => [z, -z].forEach(zz => {
    const r = peca(root, new THREE.CylinderGeometry(.5, .5, w, 40).rotateX(Math.PI / 2), [x, .5, zz], clip, { ang: 30, fo: .9 });
    const rim = peca(root, new THREE.CylinderGeometry(.29, .29, w + .02, 24).rotateX(Math.PI / 2), [x, .5, zz], clip, { ang: 30, fo: 0 });
    parts.rodas.push(r, rim);
  }));
  /* componentes internos, só aparecem no raio X */
  const xr = { face: 0x1f6fd1, edge: 0xffffff, fo: 0, eo: 0, dw: false };
  parts.motor = peca(root, new THREE.BoxGeometry(1.3, .8, .82), [6.15, 1.15, 0], clip, xr);
  parts.bicos = [0, 1, 2, 3, 4, 5].map(i => peca(root, new THREE.CylinderGeometry(.045, .045, .3, 12), [5.62 + i * .21, 1.68, 0], clip, xr));
  parts.valvula = peca(root, new THREE.BoxGeometry(.2, .16, .2), [2.36, .66, .2], clip, xr);
  parts.filtro = peca(root, new THREE.CylinderGeometry(.1, .1, .36, 16), [5.7, .82, .62], clip, xr);
  /* linha de varredura da revelação */
  const scan = new THREE.Mesh(new THREE.PlaneGeometry(.04, 4.4), new THREE.MeshBasicMaterial({ color: C.vivo, transparent: true, opacity: 0, side: THREE.DoubleSide }));
  scan.rotation.y = Math.PI / 2; scan.position.set(0, 2.2, 0);
  const scan2 = scan.clone(); scan2.material = scan.material; scan2.rotation.y = 0; scan2.scale.set(1, 1, 1);
  root.add(scan);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(.06, 4.4), scan.material); halo.position.set(0, 2.2, 0); root.add(halo);

  const all = [];
  root.traverse(o => { if (o.material) all.push(o.material); });
  return {
    root, parts,
    /* x até onde o caminhão já foi desenhado (de trás para a frente) */
    revelar(x) { clip.constant = x; scan.position.x = x; halo.position.x = x; scan.material.opacity = x > -.2 && x < 8.1 ? .9 : 0; },
    /* k de 0 a 1: casca fica translúcida e os componentes acendem */
    raioX(k, foco = {}) {
      const ext = [parts.cab, ...parts.chassi, parts.tanque, parts.quinta];
      ext.forEach(p => { p.fm.opacity = p.base.fo * (1 - .78 * k); });
      glass.opacity = .55 * (1 - .7 * k);
      const on = (p, v) => { p.em.opacity = v; p.fm.opacity = v * .55; };
      on(parts.motor, k * (foco.motor ?? 1));
      parts.bicos.forEach(b => on(b, k * (foco.motor ?? 1)));
      on(parts.valvula, k * (foco.valvula ?? 1));
      on(parts.filtro, k * (foco.filtro ?? 1));
    },
    brilho(k) { all.forEach(m => { if (m.isLineBasicMaterial && m.color.getHex() === C.edge) m.color.setHex(C.edge).lerp(new THREE.Color(0xffffff), k); }); }
  };
}

/* Câmera por quadros-chave [t, posição, alvo, fov], suavizada entre eles */
export function camera(keys) {
  const v = new THREE.Vector3(), w = new THREE.Vector3();
  return (cam, t) => {
    let j = 0; while (j < keys.length - 2 && t > keys[j + 1][0]) j++;
    const a = keys[j], b = keys[j + 1], k = smooth((t - a[0]) / (b[0] - a[0]));
    v.fromArray(a[1]).lerp(w.fromArray(b[1]), k); cam.position.copy(v);
    v.fromArray(a[2]).lerp(w.fromArray(b[2]), k); cam.lookAt(v);
    cam.fov = a[3] + (b[3] - a[3]) * k; cam.updateProjectionMatrix();
  };
}

export function projetar(v, camera, W = 1920, H = 1080) {
  const p = v.clone().project(camera);
  return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H];
}
