/* Maquete da fazenda hidropônica usada nos dois filmes: estufas com bancadas, alfaces que crescem,
   galpão de expedição com caixas, os quatro caminhões das cargas, ruas e lojas.
   Tudo é função pura do tempo t, porque o HyperFrames renderiza quadros fora de ordem.
   Palco, câmera e traços vêm da maquete da apresentação da Construtora, com as cores do HidroLog. */
import * as THREE from './three.min.js';

export { THREE };
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const expoOut = x => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
export const cubicOut = x => 1 - Math.pow(1 - x, 3);
export const smooth = x => x * x * (3 - 2 * x);
export const inOut = x => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export function mulberry(a) {
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

const dummy = new THREE.Object3D();
const box = new THREE.BoxGeometry(1, 1, 1);
box.translate(0, .5, 0);

export const CORES = { verde: 0x16a34a, azul: 0x3b82f6, vermelha: 0xef4444, amarela: 0xeab308 };

export function palette() {
  const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .9, metalness: 0, ...o });
  return {
    bg: 0xf3f7f5, ground: std(0xf8faf9), plot: std(0xedf3f0), white: std(0xfcfcfc), concrete: std(0xd9dfdc), dark: std(0x2f3b36),
    bench: std(0xcfd8d4), leg: std(0xa9b5b0), rib: std(0x47665a), road: std(0xe8edeb), curb: std(0xdfe5e2), tree: std(0xcde6d8),
    lettuce: std(0xffffff, { roughness: .75 }), crate: std(0x059669, { roughness: .7 }), awning: std(0x10b981, { roughness: .7 }),
    sign: std(0x064e3b), glass: std(0x93a39d, { roughness: .4 }), tank: std(0xe7eeeb),
    film: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .3, transparent: true, opacity: .2, depthWrite: false, side: THREE.DoubleSide }),
    line: new THREE.MeshBasicMaterial({ color: 0x10b981 }), lineDark: new THREE.MeshBasicMaterial({ color: 0x065f46 }),
    grid: 0xe3ebe7
  };
}

/* Estufa em túnel: paredes laterais, arco de filme translúcido, arcos de estrutura e bancadas com alfaces */
export class Estufa {
  /* cfg: { x, z, L, W, cols: cores das bancadas, grow: [t0, t1], seed } */
  constructor(scene, pal, cfg) {
    Object.assign(this, { L: 42, W: 9, wall: 1.7, nb: 3, per: 26, grow: [0, 3], seed: 1 }, cfg);
    const { x, z, L, W, wall } = this, r = W / 2;
    const g = this.g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    const pl = new THREE.Mesh(box, pal.plot); pl.scale.set(W + 3, .12, L + 3); pl.receiveShadow = true; g.add(pl);
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 28, 1, true, -Math.PI / 2, Math.PI), pal.film);
    roof.rotation.x = -Math.PI / 2; roof.position.y = wall; g.add(roof);
    [-1, 1].forEach(s => { const w = new THREE.Mesh(new THREE.PlaneGeometry(L, wall), pal.film); w.rotation.y = Math.PI / 2; w.position.set(s * r, wall / 2, 0); g.add(w); });
    [-1, 1].forEach(s => {
      const a = new THREE.Mesh(new THREE.CircleGeometry(r, 28, 0, Math.PI), pal.film); a.position.set(0, wall, s * L / 2); g.add(a);
      const b = new THREE.Mesh(new THREE.PlaneGeometry(W, wall), pal.film); b.position.set(0, wall / 2, s * L / 2); g.add(b);
    });
    const ribG = new THREE.TorusGeometry(r, .07, 5, 28, Math.PI);
    for (let k = 0; k <= 7; k++) {
      const zz = -L / 2 + k * L / 7;
      const rib = new THREE.Mesh(ribG, pal.rib); rib.position.set(0, wall, zz); rib.castShadow = true; g.add(rib);
      [-1, 1].forEach(s => { const p = new THREE.Mesh(box, pal.rib); p.scale.set(.14, wall, .14); p.position.set(s * r, 0, zz); g.add(p); });
    }
    const ridge = new THREE.Mesh(box, pal.rib); ridge.scale.set(.12, .12, L); ridge.position.set(0, wall + r - .06, 0); g.add(ridge);
    // bancadas
    const bw = 1.5, gap = (W - 1.2) / this.nb, len = L - 5;
    this.cells = [];
    for (let b = 0; b < this.nb; b++) {
      const bx = -W / 2 + .6 + gap * (b + .5);
      const top = new THREE.Mesh(box, pal.bench); top.scale.set(bw, .16, len); top.position.set(bx, .82, 0); top.castShadow = true; top.receiveShadow = true; g.add(top);
      [-1, 1].forEach(s => { const lg = new THREE.Mesh(box, pal.leg); lg.scale.set(.12, .82, len - 1); lg.position.set(bx + s * bw * .3, 0, 0); g.add(lg); });
      for (let k = 0; k < this.per; k++) for (let c = 0; c < 2; c++) this.cells.push([bx + (c ? .36 : -.36), -len / 2 + .8 + k * (len - 1.6) / (this.per - 1), b]);
    }
    const n = this.cells.length, rnd = mulberry(this.seed * 97 + 3), col = new THREE.Color();
    this.pl = new THREE.InstancedMesh(new THREE.SphereGeometry(.42, 12, 8), pal.lettuce, n);
    this.pl.castShadow = true; this.pl.receiveShadow = true; this.pl.frustumCulled = false;
    this.pl.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.jit = this.cells.map(() => rnd());
    this.cells.forEach((cl, i) => { col.setHex(this.cols[cl[2] % this.cols.length]); col.offsetHSL(0, 0, (this.jit[i] - .5) * .06); this.pl.setColorAt(i, col); });
    g.add(this.pl);
    this.update(0);
  }
  /* crescimento de 0 a 1 em cada pé, com pequena defasagem ao longo da bancada */
  growth(t, i) { const [a, b] = this.grow; return cubicOut(clamp01((t - a - this.jit[i] * .5 - (this.cells[i][1] + this.L / 2) / this.L * .6) / (b - a))); }
  update(t) {
    this.cells.forEach((c, i) => {
      const k = .22 + .78 * this.growth(t, i);
      dummy.position.set(c[0], 1.02 + .2 * k, c[1]); dummy.rotation.set(0, this.jit[i] * 6, 0);
      dummy.scale.set(k, k * .72, k); dummy.updateMatrix(); this.pl.setMatrixAt(i, dummy.matrix);
    });
    this.pl.instanceMatrix.needsUpdate = true;
  }
}

/* Caixas plásticas empilhadas no pátio: aparecem com a colheita e somem quando a carga sai */
export class Caixas {
  /* slots: [[x, z, nível, carga]], show(i) e hide(i) devolvem instantes */
  constructor(scene, pal, slots, { show, hide }) {
    Object.assign(this, { slots, show, hide });
    this.m = new THREE.InstancedMesh(box, pal.crate, slots.length);
    this.m.castShadow = true; this.m.receiveShadow = true; this.m.frustumCulled = false;
    this.m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(this.m);
    this.update(0);
  }
  update(t) {
    this.slots.forEach((s, i) => {
      const a = expoOut(clamp01((t - this.show(i)) / .35)), b = 1 - clamp01((t - this.hide(i)) / .25), k = Math.max(1e-4, a * b);
      dummy.position.set(s[0], .12 + s[2] * .5 + (1 - a) * 1.2, s[1]); dummy.rotation.set(0, 0, 0);
      dummy.scale.set(.9 * k, .44 * k, .6 * k); dummy.updateMatrix(); this.m.setMatrixAt(i, dummy.matrix);
    });
    this.m.instanceMatrix.needsUpdate = true;
  }
}

/* Caminhão baú. Percorre uma rota (pontos no chão) entre t0 e t1, com aceleração suave. */
export class Caminhao {
  constructor(scene, pal, { cor, rota, t0, t1, volta }) {
    Object.assign(this, { rota, t0, t1, volta });
    const g = this.g = new THREE.Group(); scene.add(g);
    const add = (mat, sx, sy, sz, px, py, pz) => { const m = new THREE.Mesh(box, mat); m.scale.set(sx, sy, sz); m.position.set(px, py, pz); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
    const cab = new THREE.MeshStandardMaterial({ color: cor, roughness: .6 });
    add(pal.dark, 2.2, .5, 8.2, 0, .55, -.3);
    add(pal.white, 2.5, 2.7, 5.6, 0, 1.05, -1.6);
    add(cab, 2.5, .3, 5.6, 0, 3.75, -1.6);
    add(cab, 2.4, 2.1, 2.1, 0, 1.05, 2.55);
    add(pal.glass, 2.2, .8, .1, 0, 2.15, 3.62);
    const wg = new THREE.CylinderGeometry(.55, .55, .4, 14); wg.rotateZ(Math.PI / 2);
    [[-1.2, 2.5], [1.2, 2.5], [-1.2, -2.2], [1.2, -2.2], [-1.2, -3.4], [1.2, -3.4]].forEach(([x, z]) => { const w = new THREE.Mesh(wg, pal.dark); w.position.set(x, .55, z); g.add(w); });
    const pts = rota.map(p => new THREE.Vector3(p[0], 0, p[1]));
    this.seg = []; let L = 0;
    for (let i = 0; i < pts.length - 1; i++) { const d = pts[i].distanceTo(pts[i + 1]); this.seg.push([pts[i], pts[i + 1], L, d]); L += d; }
    this.L = L;
    this.update(0);
  }
  at(s) {
    s = Math.max(0, Math.min(this.L - 1e-3, s));
    const g = this.seg.find(q => s <= q[2] + q[3]) || this.seg[this.seg.length - 1];
    return g[0].clone().lerp(g[1], (s - g[2]) / g[3]);
  }
  progress(t) {
    const p = inOut(clamp01((t - this.t0) / (this.t1 - this.t0)));
    if (!this.volta) return p;
    return p - inOut(clamp01((t - this.volta[0]) / (this.volta[1] - this.volta[0])));
  }
  update(t) {
    const s = this.progress(t) * this.L, back = this.volta && t > this.volta[0];
    const p = this.at(s), d = this.at(s + (back ? -4 : 4)).sub(p);
    this.g.position.copy(p);
    if (d.lengthSq() > 1e-6) this.g.rotation.y = Math.atan2(d.x, d.z);
  }
  pos() { return this.g.position; }
}

/* Loja de bairro: prédio baixo, toldo verde e placa */
export function loja(scene, pal, { x, z, w = 16, d = 11, h = 6, ry = 0 }) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
  const add = (mat, sx, sy, sz, px, py, pz) => { const m = new THREE.Mesh(box, mat); m.scale.set(sx, sy, sz); m.position.set(px, py, pz); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
  add(pal.plot, w + 6, .12, d + 8, 0, 0, 1.5);
  add(pal.white, w, h, d, 0, .12, 0);
  add(pal.awning, w + .6, .5, 2.4, 0, h - 1.6, d / 2 + 1.1);
  add(pal.glass, w * .55, 2.6, .2, 0, .12, d / 2 + .05);
  add(pal.sign, w * .5, 1.6, .5, 0, h + .12, d / 2 - .6);
  return g;
}

/* Quarteirão de maquete: blocos brancos de alturas variadas */
export function quarteirao(scene, pal, { x, z, w, d, seed = 1, n = 4 }) {
  const r = mulberry(seed);
  for (let i = 0; i < n; i++) {
    const bw = w / n - 2, h = 4 + Math.floor(r() * 5) * 3.2;
    const m = new THREE.Mesh(box, pal.white); m.scale.set(bw, h, d * (.6 + r() * .4)); m.position.set(x - w / 2 + (i + .5) * w / n, .12, z);
    m.castShadow = true; m.receiveShadow = true; scene.add(m);
  }
}

export function rua(scene, pal, a, b, w = 9) {
  const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
  const m = new THREE.Mesh(new THREE.BoxGeometry(L + w, .05, w), pal.road);
  m.position.set((a[0] + b[0]) / 2, .025, (a[1] + b[1]) / 2); m.rotation.y = -Math.atan2(dz, dx); m.receiveShadow = true; scene.add(m);
}

/* Traço fino no chão: linhas de ligação. Desenha-se de a até b. */
export class Tracos {
  constructor(scene) { this.items = []; this.scene = scene; }
  add(a, b, mat, { w = .5, t0 = 0, d = .5, y = .12, out = null } = {}) {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
    const m = new THREE.Mesh(this.geo || (this.geo = (() => { const g = new THREE.BoxGeometry(1, .02, 1); g.translate(.5, 0, 0); return g; })()), mat);
    m.position.set(a[0], y, a[1]); m.rotation.y = -Math.atan2(dz, dx); m.scale.set(1e-4, 1, w);
    this.scene.add(m);
    this.items.push({ m, L, t0, d, out });
    return t0 + d;
  }
  /* uma polilinha desenhada em sequência, com velocidade constante */
  path(pts, mat, { t0 = 0, speed = 120, w = .5, y = .12, out = null } = {}) {
    let t = t0;
    for (let i = 0; i < pts.length - 1; i++) { const L = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); t = this.add(pts[i], pts[i + 1], mat, { w, t0: t, d: L / speed, y, out }); }
    return t;
  }
  update(t) {
    for (const i of this.items) {
      let p = clamp01((t - i.t0) / i.d);
      if (i.out) p *= 1 - clamp01((t - i.out) / .4);
      i.m.visible = p > 0; i.m.scale.x = Math.max(1e-4, p * i.L);
    }
  }
}

/* Câmera por chaves [t, pos, alvo, fov]: curva suave com velocidade filtrada */
export function trilha(keys, fps = 30) {
  const pos = new THREE.CatmullRomCurve3(keys.map(k => new THREE.Vector3(...k[1])), false, 'centripetal');
  const tgt = new THREE.CatmullRomCurve3(keys.map(k => new THREE.Vector3(...k[2])), false, 'centripetal');
  const T = keys[keys.length - 1][0], n = Math.ceil(T * fps) + 1, raw = [];
  for (let i = 0; i < n; i++) {
    const t = i / fps; let j = 0;
    while (j < keys.length - 2 && t > keys[j + 1][0]) j++;
    raw.push(j + clamp01((t - keys[j][0]) / (keys[j + 1][0] - keys[j][0])));
  }
  const R = 12, s = raw.map((_, i) => { let a = 0, c = 0; for (let k = -R; k <= R; k++) { const v = raw[Math.max(0, Math.min(n - 1, i + k))]; a += v; c++; } return a / c; });
  const fovAt = u => { const j = Math.min(keys.length - 2, Math.floor(u)); const f = u - j; return keys[j][3] + (keys[j + 1][3] - keys[j][3]) * smooth(f); };
  return (cam, t) => {
    const u = s[Math.max(0, Math.min(n - 1, Math.round(t * fps)))], k = u / (keys.length - 1);
    cam.position.copy(pos.getPoint(k));
    const up = Math.abs(cam.position.y - tgt.getPoint(k).y) / cam.position.distanceTo(tgt.getPoint(k));
    cam.up.set(0, 1, 0).lerp(new THREE.Vector3(0, 0, -1), smooth(clamp01((up - .9) / .1)));
    cam.lookAt(tgt.getPoint(k));
    cam.fov = fovAt(u); cam.updateProjectionMatrix();
  };
}

/* Renderizador, luz, chão e quadriculado de prancha, com oclusão de ambiente semeada */
export function palco(canvas, { W = 1920, H = 1080 } = {}) {
  const pal = palette();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NoToneMapping;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(pal.bg);
  scene.fog = new THREE.Fog(pal.bg, 260, 700);
  const camera = new THREE.PerspectiveCamera(32, W / H, 1, 1600);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd2ddd8, 2.0));
  const sun = new THREE.DirectionalLight(0xfffaf0, 1.9);
  sun.position.set(-90, 160, 80); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096);
  sun.target.position.set(60, 0, -20); scene.add(sun.target);
  const c = sun.shadow.camera; c.left = -200; c.right = 200; c.top = 200; c.bottom = -200; c.near = 10; c.far = 520;
  sun.shadow.bias = -.0004; sun.shadow.normalBias = .25; sun.shadow.radius = 5;
  scene.add(sun);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(2600, 2600), pal.ground);
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const lines = [], S = 10, N = 50;
  for (let i = -N; i <= N; i++) lines.push(-N * S, .01, i * S, N * S, .01, i * S, i * S, .01, -N * S, i * S, .01, N * S);
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lines, 3));
  scene.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: pal.grid })));
  const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new THREE.EffectComposer(renderer, rt);
  composer.setSize(W, H);
  composer.addPass(new THREE.RenderPass(scene, camera));
  const mr = Math.random; Math.random = mulberry(7);
  const ao = new THREE.GTAOPass(scene, camera, W, H);
  Math.random = mr;
  ao.blendIntensity = 1;
  ao.updateGtaoMaterial({ radius: 4, distanceExponent: 1.3, thickness: 3, scale: 1.2, samples: 16, distanceFallOff: 1, screenSpaceRadius: false });
  ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 5, radiusExponent: 1, rings: 2, samples: 16 });
  composer.addPass(ao);
  composer.addPass(new THREE.OutputPass());
  return { THREE, renderer, scene, camera, pal, sun, draw: () => composer.render() };
}

export function arvores(scene, pal, spots, seed = 3) {
  const r = mulberry(seed), geo = new THREE.SphereGeometry(1, 14, 10);
  const m = new THREE.InstancedMesh(geo, pal.tree, spots.length);
  spots.forEach((s, i) => { const k = 1.3 + r() * .9; dummy.rotation.set(0, 0, 0); dummy.position.set(s[0], k * 1.4, s[1]); dummy.scale.set(k, k * 1.25, k); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); });
  m.castShadow = true; scene.add(m);
}

export function projetar(v, camera, W = 1920, H = 1080) {
  const p = v.clone().project(camera);
  return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H];
}

/* ---------- A fazenda e o bairro, iguais nos dois filmes ---------- */
const VERDES = [0x34d399, 0x22c55e, 0x4ade80, 0x86efac, 0x9f4a6a, 0x16a34a];
export const ESTUFAS = [-36, -24, -12, 0, 12, 24].map((x, i) => ({ x, z: 0, seed: i + 1, cols: [VERDES[i % 6], VERDES[(i + 2) % 6], VERDES[(i + 4) % 6]] }));
export const DOCA = [0, -36];
export const HUB = [-6, -50];
/* lojas: [x, z, rotação, carga] */
export const LOJAS = [
  [132, -96, 0, 'verde'], [150, -20, Math.PI / 2, 'verde'],
  [196, -118, 0, 'azul'], [232, -76, -Math.PI / 2, 'azul'],
  [196, 26, Math.PI, 'vermelha'], [252, 6, -Math.PI / 2, 'vermelha'],
  [104, 34, Math.PI, 'amarela'], [140, 66, Math.PI, 'amarela']
];
/* frente de cada loja, onde o caminhão para */
export const frente = l => { const [x, z, ry] = l; return [x + Math.sin(ry) * 13, z + Math.cos(ry) * 13]; };
export const ROTAS = {
  verde: [[-6, -42], [-6, -56], [120, -56], [120, -82], [132, -83]],
  azul: [[2, -42], [2, -56], [180, -56], [180, -104], [196, -105]],
  vermelha: [[10, -42], [10, -56], [180, -56], [180, 12], [196, 13]],
  amarela: [[18, -42], [18, -56], [90, -56], [90, 20], [104, 21]]
};

export function montar(P) {
  const { scene, pal } = P;
  const estufas = ESTUFAS.map(e => new Estufa(scene, pal, { ...e, grow: [.2, 3.2] }));
  // galpão de expedição e reservatório
  const add = (mat, sx, sy, sz, px, py, pz) => { const m = new THREE.Mesh(box, mat); m.scale.set(sx, sy, sz); m.position.set(px, py, pz); m.castShadow = true; m.receiveShadow = true; scene.add(m); return m; };
  add(pal.plot, 64, .1, 26, -6, 0, -42);
  add(pal.white, 30, 6, 9, -20, .1, -32);
  add(pal.awning, 31, .5, 3, -20, 5.4, -37.6);
  add(pal.sign, 12, 1.4, .4, -20, 6.1, -36.9);
  const tg = new THREE.CylinderGeometry(3.2, 3.2, 5, 24); tg.translate(0, 2.5, 0);
  [[34, -28], [34, -38]].forEach(([x, z]) => { const t = new THREE.Mesh(tg, pal.tank); t.position.set(x, .1, z); t.castShadow = true; t.receiveShadow = true; scene.add(t); });
  // ruas
  rua(scene, pal, [-40, -56], [270, -56], 10);
  [[90, -56, 90, 90], [120, -130, 120, 90], [180, -140, 180, 90], [270, -140, 270, 90]].forEach(r => rua(scene, pal, [r[0], r[1]], [r[2], r[3]], 9));
  rua(scene, pal, [90, 46], [270, 46], 9); rua(scene, pal, [120, -130], [270, -130], 9);
  // bairro
  LOJAS.forEach(l => loja(scene, pal, { x: l[0], z: l[1], ry: l[2] }));
  [[158, -100, 24, 14, 2], [236, -100, 46, 12, 4], [150, 20, 30, 12, 6], [236, 26, 18, 12, 8], [164, 70, 20, 14, 10], [236, 70, 46, 14, 12], [104, 70, 18, 12, 14], [224, -20, 20, 12, 16]]
    .forEach(([x, z, w, d, s]) => quarteirao(scene, pal, { x, z, w, d, seed: s, n: Math.max(2, Math.round(w / 10)) }));
  const trees = [];
  for (let i = 0; i < 26; i++) trees.push([-48 + i * 12, -64]);
  for (let i = 0; i < 12; i++) trees.push([-50, -30 + i * 8], [40, 8 + i * 6]);
  for (let i = 0; i < 18; i++) { const z = -125 + i * 12; if (z < 16 || z > 48) trees.push([112, z]); }
  arvores(scene, pal, trees);
  // caixas no pátio: 4 grupos, um por carga
  const ordem = ['verde', 'azul', 'vermelha', 'amarela'], slots = [];
  ordem.forEach((c, gi) => { for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let h = 0; h < 4; h++) slots.push([-26 + gi * 5 + a * 1.1, -40 + b * .8, h, c]); });
  return { estufas, slots, ordem };
}
