/* Mundo de maquete usado nos filmes: terreno, edifícios que sobem por pavimentos,
   gruas e as linhas que ligam as obras. Tudo é função pura do tempo t, porque o
   HyperFrames renderiza quadros fora de ordem. Modo "dia" (maquete branca) e "noite". */
import * as THREE from './three.min.js';

export { THREE };
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const expoOut = x => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
export const cubicOut = x => 1 - Math.pow(1 - x, 3);
export const smooth = x => x * x * (3 - 2 * x);
export function mulberry(a) {
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

const FH = 3.4;           // altura do pavimento
const dummy = new THREE.Object3D();
const box = new THREE.BoxGeometry(1, 1, 1);
box.translate(0, .5, 0);  // cresce a partir da base

export function palette(night) {
  const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .92, metalness: 0, ...o });
  return night ? {
    bg: 0x131314, ground: std(0x1b1b1d), plot: std(0x232325), white: std(0x37383b), slab: std(0x2c2d30), concrete: std(0x2f3033), dark: std(0x3f4043),
    glass: new THREE.MeshBasicMaterial({ color: 0xffffff }), red: new THREE.MeshBasicMaterial({ color: 0xE23A3A }),
    redSolid: std(0xA52323), line: new THREE.MeshBasicMaterial({ color: 0x36373a }), grid: 0x1f1f21, road: std(0x171718), tree: std(0x2a2b2d)
  } : {
    bg: 0xffffff, ground: std(0xffffff), plot: std(0xf1f2f3), white: std(0xfbfbfb), slab: std(0xbcbec2), concrete: std(0xd6d7da), dark: std(0x2b2b2c),
    glass: std(0x6f7379, { roughness: .35 }), red: new THREE.MeshBasicMaterial({ color: 0xC62828 }),
    redSolid: std(0xC62828, { roughness: .6 }), line: new THREE.MeshBasicMaterial({ color: 0x252525 }), grid: 0xe9eaec, road: std(0xf6f6f7), tree: std(0xe6e7e9)
  };
}

export class Edificio {
  /* cfg: { x, z, nx, ny, bay, floors, start, rate, facade, built } — built = pavimentos prontos desde t=0 */
  constructor(scene, pal, cfg) {
    Object.assign(this, { nx: 5, ny: 3, bay: 4.2, floors: 8, start: 0, rate: .4, facade: 1.2, built: 0 }, cfg);
    this.scene = scene;
    const { nx, ny, floors } = this;
    this.W = nx * this.bay; this.D = ny * this.bay; this.H = floors * FH;
    const nc = (nx + 1) * (ny + 1) * floors, ns = nx * ny * floors, per = 2 * (nx + ny);
    this.cols = new THREE.InstancedMesh(box, pal.concrete, nc);
    this.slabs = new THREE.InstancedMesh(box, pal.slab, ns);
    this.walls = new THREE.InstancedMesh(box, pal.white, per * floors);
    this.wins = new THREE.InstancedMesh(box, pal.glass, per * floors);
    [this.cols, this.slabs, this.walls, this.wins].forEach(m => {
      m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m);
    });
    this.wins.castShadow = false;
    if (cfg.lit !== undefined) {
      const r = mulberry(cfg.x * 13 + cfg.z * 7 + 5), c = new THREE.Color();
      for (let i = 0; i < per * floors; i++) { const on = r() < cfg.lit; c.setRGB(on ? 1 : .09, on ? .97 : .09, on ? .9 : .1); this.wins.setColorAt(i, c); }
    }
    const pl = new THREE.Mesh(box, pal.plot);
    pl.scale.set(this.W + 7, .22, this.D + 7); pl.position.set(this.x, 0, this.z); pl.receiveShadow = true; scene.add(pl);
    this.update(0);
  }
  /* instante em que o pavimento i começa */
  t0(i) { return this.start + (i - this.built) * this.rate; }
  update(t) {
    const { nx, ny, floors, bay, x, z, W, D } = this, X0 = x - W / 2, Z0 = z - D / 2;
    let ic = 0, is = 0, iw = 0;
    for (let f = 0; f < floors; f++) {
      const y = .22 + f * FH, t0 = this.t0(f);
      const pc = f < this.built ? 1 : cubicOut(clamp01((t - t0) / (this.rate * .55)));
      for (let a = 0; a <= nx; a++) for (let b = 0; b <= ny; b++) {
        dummy.position.set(X0 + a * bay, y, Z0 + b * bay); dummy.rotation.set(0, 0, 0);
        dummy.scale.set(pc > 0 ? .5 : 1e-4, Math.max(1e-4, pc * (FH - .3)), pc > 0 ? .5 : 1e-4);
        dummy.updateMatrix(); this.cols.setMatrixAt(ic++, dummy.matrix);
      }
      for (let a = 0; a < nx; a++) for (let b = 0; b < ny; b++) {
        const d = (a + b) / (nx + ny) * this.rate * .5;
        const ps = f < this.built ? 1 : expoOut(clamp01((t - t0 - this.rate * .35 - d) / .28));
        dummy.position.set(X0 + (a + .5) * bay, y + FH - .3 + (1 - ps) * 3.5, Z0 + (b + .5) * bay);
        dummy.scale.set(ps > 0 ? bay : 1e-4, .32, ps > 0 ? bay : 1e-4);
        dummy.updateMatrix(); this.slabs.setMatrixAt(is++, dummy.matrix);
      }
      // fachada: painéis de vedação com janela, depois da estrutura
      const tf = t0 + this.facade;
      for (let side = 0; side < 4; side++) {
        const n = side % 2 ? ny : nx;
        for (let k = 0; k < n; k++, iw++) {
          const pf = f < this.built - 2 ? 1 : cubicOut(clamp01((t - tf - k * .02) / .35));
          const u = (k + .5) * bay;
          let px, pz, ry;
          if (side === 0) { px = X0 + u; pz = Z0; ry = 0; } else if (side === 1) { px = X0 + W; pz = Z0 + u; ry = Math.PI / 2; } else if (side === 2) { px = X0 + W - u; pz = Z0 + D; ry = 0; } else { px = X0; pz = Z0 + D - u; ry = Math.PI / 2; }
          dummy.rotation.set(0, ry, 0);
          dummy.position.set(px, y, pz);
          dummy.scale.set(pf > 0 ? bay * .98 : 1e-4, Math.max(1e-4, pf * (FH - .3)), pf > 0 ? .3 : 1e-4);
          dummy.updateMatrix(); this.walls.setMatrixAt(iw, dummy.matrix);
          dummy.position.set(px, y + 1.05, pz);
          const on = pf > .9 ? 1 : 1e-4;
          dummy.scale.set(on > 1e-3 ? bay * .6 : 1e-4, on > 1e-3 ? (FH - .3) * .5 : 1e-4, on > 1e-3 ? .36 : 1e-4);
          dummy.updateMatrix(); this.wins.setMatrixAt(iw, dummy.matrix);
        }
      }
    }
    [this.cols, this.slabs, this.walls, this.wins].forEach(m => { m.instanceMatrix.needsUpdate = true; });
  }
}

export class Grua {
  constructor(scene, pal, { x, z, h, jib = 26, a0 = 0, speed = .25, from = 0, night = false }) {
    Object.assign(this, { h, a0, speed, from, x, z, jib });
    const g = this.g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    const dark = pal.dark, red = pal.redSolid;
    const add = (p, sx, sy, sz, px, py, pz, cast = true) => { const m = new THREE.Mesh(box, p); m.scale.set(sx, sy, sz); m.position.set(px, py, pz); m.castShadow = cast; return m; };
    const tower = new THREE.Group(); g.add(tower);
    const s = .9;
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => tower.add(add(dark, .12, h, .12, a * s / 2, 0, b * s / 2)));
    for (let y = 0; y < h; y += 1.8) {
      tower.add(add(dark, s, .07, .07, 0, y, s / 2)); tower.add(add(dark, s, .07, .07, 0, y, -s / 2));
      tower.add(add(dark, .07, .07, s, s / 2, y, 0)); tower.add(add(dark, .07, .07, s, -s / 2, y, 0));
    }
    tower.add(add(dark, 2.6, .5, 2.6, 0, 0, 0));
    const head = this.head = new THREE.Group(); head.position.y = h; g.add(head);
    head.add(add(red, 1.2, 1.3, 1.2, 0, 0, 0));
    head.add(add(red, jib, .34, .6, jib / 2, 1.3, 0));
    head.add(add(dark, 9, .3, .5, -4.5, 1.3, 0));
    head.add(add(dark, 2.2, 1.2, 1, -8, .4, 0));
    head.add(add(dark, .2, 3.4, .2, 0, 1.3, 0));
    this.cable = add(dark, .05, 1, .05, 18, 0, 0, false); head.add(this.cable);
    this.load = add(pal.white, 3, .3, 3, 18, 0, 0); head.add(this.load);
    if (night) { this.lamp = add(pal.red, .5, .5, .5, jib, 1.5, 0, false); head.add(this.lamp); const l2 = add(pal.red, .4, .4, .4, 0, 4.7, 0, false); head.add(l2); }
    this.update(0);
  }
  update(t) {
    const p = cubicOut(clamp01((t - this.from) / .9));
    this.g.visible = p > 0; this.g.scale.y = Math.max(.001, p);
    this.head.rotation.y = this.a0 + t * this.speed;
    const drop = 10 + 7 * Math.sin(t * .9 + this.a0);
    this.cable.scale.y = drop; this.cable.position.y = 1.3 - drop;
    this.load.position.y = 1.3 - drop - .3;
    const tr = 18 + 4 * Math.sin(t * .4 + this.a0);
    this.cable.position.x = tr; this.load.position.x = tr;
  }
}

/* Traço fino no chão: base de plantas, cotas e linhas de ligação. Desenha-se de a até b. */
export class Tracos {
  constructor(scene) { this.items = []; this.scene = scene; }
  add(a, b, mat, { w = .12, t0 = 0, d = .5, y = .27 } = {}) {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
    const m = new THREE.Mesh(this.geo || (this.geo = (() => { const g = new THREE.BoxGeometry(1, .01, 1); g.translate(.5, 0, 0); return g; })()), mat);
    m.position.set(a[0], y, a[1]); m.rotation.y = -Math.atan2(dz, dx); m.scale.set(1e-4, 1, w);
    this.scene.add(m);
    this.items.push({ m, L, t0, d });
    return m;
  }
  update(t) {
    for (const i of this.items) {
      const p = expoOut(clamp01((t - i.t0) / i.d));
      i.m.visible = p > 0; i.m.scale.x = Math.max(1e-4, p * i.L);
    }
  }
}

/* Planta de um edifício: eixos, contorno e cotas em vermelho */
export function planta(tr, pal, b, t0 = .2, span = 2.2) {
  const X0 = b.x - b.W / 2, Z0 = b.z - b.D / 2, X1 = X0 + b.W, Z1 = Z0 + b.D;
  const axes = [];
  for (let a = 0; a <= b.nx; a++) axes.push([[X0 + a * b.bay, Z0 - 5], [X0 + a * b.bay, Z1 + 5]]);
  for (let c = 0; c <= b.ny; c++) axes.push([[X0 - 5, Z0 + c * b.bay], [X1 + 5, Z0 + c * b.bay]]);
  axes.forEach((l, i) => tr.add(l[0], l[1], pal.line, { w: .07, t0: t0 + i / axes.length * span * .5, d: .8 }));
  [[[X0, Z0], [X1, Z0]], [[X1, Z0], [X1, Z1]], [[X1, Z1], [X0, Z1]], [[X0, Z1], [X0, Z0]]].forEach((l, i) => tr.add(l[0], l[1], pal.line, { w: .24, t0: t0 + span * .45 + i * .14, d: .6 }));
  const c = t0 + span * .75, off = 7;
  tr.add([X0, Z1 + off], [X1, Z1 + off], pal.red, { w: .13, t0: c, d: .7 });
  tr.add([X1 + off, Z0], [X1 + off, Z1], pal.red, { w: .13, t0: c + .12, d: .7 });
  [[X0, Z1 + off - .9, X0, Z1 + off + .9], [X1, Z1 + off - .9, X1, Z1 + off + .9], [X1 + off - .9, Z0, X1 + off + .9, Z0], [X1 + off - .9, Z1, X1 + off + .9, Z1]].forEach(s => tr.add([s[0], s[1]], [s[2], s[3]], pal.red, { w: .13, t0: c + .1, d: .3 }));
}

/* Texto no chão, como anotação de prancha */
export function rotulo(scene, text, x, z, { size = 3, color = '#252525', w = 30, font = "500 56px 'Plex'", anchor = 0, rot = 0 } = {}) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 128;
  const g = c.getContext('2d'); g.font = font; g.fillStyle = color; g.textBaseline = 'middle'; g.textAlign = anchor ? 'center' : 'left';
  g.fillText(text, anchor ? 512 : 0, 64);
  const tex = new THREE.CanvasTexture(c); tex.anisotropy = 8; tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, depthWrite: false });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
  const W = size * 8; m.scale.set(W, size, 1); m.rotation.set(-Math.PI / 2, 0, rot); m.position.set(x + (anchor ? 0 : W / 2), .3, z);
  scene.add(m); return m;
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

/* Montagem padrão: renderizador, luz, chão, árvores e vias */
export function palco(canvas, { night = false, W = 1920, H = 1080 } = {}) {
  const pal = palette(night);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NoToneMapping;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(pal.bg);
  scene.fog = new THREE.Fog(pal.bg, night ? 180 : 240, night ? 520 : 620);
  const camera = new THREE.PerspectiveCamera(32, W / H, 1, 1400);
  const hemi = new THREE.HemisphereLight(0xffffff, night ? 0x202024 : 0xd4d5d9, night ? .9 : 2.0);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, night ? .5 : 1.9);
  sun.position.set(-90, 150, 70); sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  const c = sun.shadow.camera; c.left = -190; c.right = 190; c.top = 190; c.bottom = -190; c.near = 10; c.far = 500;
  sun.shadow.bias = -.0004; sun.shadow.normalBias = .25; sun.shadow.radius = 5;
  scene.add(sun);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400), pal.ground);
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  // quadriculado leve, como papel de prancha
  const lines = [], S = 10, N = 40;
  for (let i = -N; i <= N; i++) { lines.push(-N * S, .01, i * S, N * S, .01, i * S, i * S, .01, -N * S, i * S, .01, N * S); }
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lines, 3));
  scene.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: pal.grid })));

  // Oclusão de ambiente: é ela que dá corpo de maquete. O ruído é semeado para
  // que todos os processos de renderização produzam quadros iguais.
  const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new THREE.EffectComposer(renderer, rt);
  composer.setSize(W, H);
  composer.addPass(new THREE.RenderPass(scene, camera));
  const mr = Math.random; Math.random = mulberry(7);
  const ao = new THREE.GTAOPass(scene, camera, W, H);
  Math.random = mr;
  ao.blendIntensity = night ? .8 : 1.1;
  ao.updateGtaoMaterial({ radius: 5, distanceExponent: 1.3, thickness: 3, scale: 1.3, samples: 16, distanceFallOff: 1, screenSpaceRadius: false });
  ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 5, radiusExponent: 1, rings: 2, samples: 16 });
  composer.addPass(ao);
  composer.addPass(new THREE.OutputPass());
  const draw = () => composer.render();
  return { THREE, renderer, scene, camera, pal, sun, hemi, draw };
}

export function arvores(scene, pal, spots, seed = 3) {
  const r = mulberry(seed), geo = new THREE.SphereGeometry(1, 14, 10);
  const m = new THREE.InstancedMesh(geo, pal.tree, spots.length);
  spots.forEach((s, i) => { const k = .75 + r() * .55; dummy.rotation.set(0, 0, 0); dummy.position.set(s[0], k * 1.4, s[1]); dummy.scale.set(k, k * 1.25, k); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); });
  m.castShadow = true; scene.add(m);
}

export function projetar(v, camera, W = 1920, H = 1080) {
  const p = v.clone().project(camera);
  return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H];
}
