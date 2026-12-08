/* Ilustração isométrica original da operação (SVG gerado por código).
   Usada no filme de abertura e nas cenas ao vivo. Nada aqui representa
   instalações reais: é uma composição conceitual. */
(function (root) {
  'use strict';
  const U = 20;
  const C = 0.866, S = 0.5;
  const P = (x, y, z = 0) => [(x - y) * C * U, (x + y) * S * U - z * U];
  const pts = a => a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  const poly = (a, fill, extra = '') => `<polygon points="${pts(a)}" fill="${fill}" ${extra}/>`;

  const PAL = {
    wallL: '#EEF1F5', wallR: '#DDE3EB', roof: '#FBFCFD', line: '#C5CEDA',
    green: '#00A651', jr: '#00D862', blue: '#1E3A8A', mid: '#0066CC', deep: '#0F2A5A',
    steel: '#AEB8C6', dark: '#3A4656', tyre: '#2B3442', pad: '#EFF2F6', padEdge: '#E0E5EC',
    road: '#E4E8EE', shadow: 'rgba(15,42,90,.09)', tree: '#BFE9CF', treeD: '#8FD6AB'
  };

  function mulberry(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  const stroke = `stroke="${PAL.line}" stroke-width=".7" stroke-linejoin="round"`;

  function shadow(x, y, w, d, h) {
    const k = Math.min(h * .55, 7);
    return poly([P(x + w, y), P(x + w + k, y + k * .25), P(x + w + k, y + d + k * .25), P(x + k, y + d + k * .25), P(x, y + d)], PAL.shadow);
  }

  function box(x, y, z, w, d, h, o = {}) {
    const top = o.top || PAL.roof, l = o.l || PAL.wallL, r = o.r || PAL.wallR;
    const st = o.noStroke ? '' : stroke;
    return poly([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], l, st) +
      poly([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], r, st) +
      poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], top, st);
  }

  // retângulos sobre as faces visíveis
  const onL = (x, yFace, z, w, h, fill, extra = '') => poly([P(x, yFace, z), P(x + w, yFace, z), P(x + w, yFace, z + h), P(x, yFace, z + h)], fill, extra);
  const onR = (xFace, y, z, d, h, fill, extra = '') => poly([P(xFace, y, z), P(xFace, y + d, z), P(xFace, y + d, z + h), P(xFace, y, z + h)], fill, extra);

  function shed(x, y, w, d, h, r, o = {}) {
    const roofA = o.roofA || '#F7F9FB', roofB = o.roofB || '#E9EDF3';
    let s = shadow(x, y, w, d, h + r);
    s += box(x, y, 0, w, d, h, o);
    // cumeeira ao longo de x
    s += poly([P(x, y, h), P(x + w, y, h), P(x + w, y + d / 2, h + r), P(x, y + d / 2, h + r)], roofB, stroke);
    s += poly([P(x + w, y, h), P(x + w, y + d, h), P(x + w, y + d / 2, h + r)], PAL.wallR, stroke);
    s += poly([P(x, y + d, h), P(x + w, y + d, h), P(x + w, y + d / 2, h + r), P(x, y + d / 2, h + r)], roofA, stroke);
    // ritmo de telhas
    const n = Math.floor(w / 2.4);
    for (let i = 1; i < n; i++) {
      const a = P(x + i * w / n, y + d, h), b = P(x + i * w / n, y + d / 2, h + r);
      s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#E3E8EF" stroke-width=".8"/>`;
    }
    // faixa de identidade
    if (o.band) s += onL(x, y + d, h - .9, w, .32, o.band);
    if (o.band) s += onR(x + w, y, h - .9, d, .32, o.band);
    return s;
  }

  function dock(x, yFace, w, h) {
    let s = onL(x, yFace, 0, w, h, '#C9D2DE');
    const k = 5;
    for (let i = 1; i < k; i++) s += onL(x, yFace, h * i / k, w, .05, '#B5C0CE');
    return s;
  }

  function dumpster(x, y, col, fill) {
    const w = 5, d = 2.6, h = 1.7;
    let s = shadow(x, y, w, d, h);
    s += box(x, y, 0, w, d, h, { l: col, r: shade(col, -.16), top: fill || '#5A6577', noStroke: true });
    for (let i = 1; i < 4; i++) s += onL(x + i * w / 4 - .08, y + d, 0, .16, h, shade(col, -.1));
    s += onL(x, y + d, h - .2, w, .2, shade(col, .12));
    s += onR(x + w, y, h - .2, d, .2, shade(col, -.05));
    return s;
  }

  function shade(hex, k) {
    const n = parseInt(hex.slice(1), 16);
    const f = c => Math.max(0, Math.min(255, Math.round(c + (k > 0 ? (255 - c) * k : c * k))));
    return '#' + [f(n >> 16 & 255), f(n >> 8 & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join('');
  }

  function wheel(x, y, z = .55, r = .6) {
    const c = P(x, y, z);
    return `<ellipse cx="${c[0]}" cy="${c[1]}" rx="${r * U * .72}" ry="${r * U * .95}" fill="${PAL.tyre}" transform="rotate(-30 ${c[0]} ${c[1]})"/>` +
      `<ellipse cx="${c[0]}" cy="${c[1]}" rx="${r * U * .3}" ry="${r * U * .4}" fill="#C9D2DE" transform="rotate(-30 ${c[0]} ${c[1]})"/>`;
  }

  // caminhão poliguindaste com caçamba, voltado para +x, origem na traseira
  function truck(col = PAL.green, load = PAL.blue) {
    const y = -1.15, d = 2.3;
    let s = poly([P(0, y + d + .3), P(10.4, y + d + .3), P(10.4, y + d + 1.1), P(.4, y + d + 1.1)], PAL.shadow);
    s += box(0, y + .1, .75, 7.4, d - .2, .3, { l: '#5A6577', r: '#475264', top: '#6B7687', noStroke: true });
    s += box(.3, y + .1, 1.05, 6.6, d - .2, 1.7, { l: load, r: shade(load, -.2), top: '#5A6577', noStroke: true });
    for (let i = 1; i < 5; i++) s += onL(.3 + i * 1.32 - .05, y + d - .1, 1.05, .1, 1.7, shade(load, -.12));
    s += box(7.5, y, .75, 2.7, d, 2.5, { l: '#FFFFFF', r: '#E7EBF1', top: '#FFFFFF' });
    s += onL(8.4, y + d, 2, 1.5, .95, '#23344E');
    s += onR(10.2, y + .25, 1.95, d - .5, 1, '#23344E');
    s += onL(7.5, y + d, 1.15, 2.7, .22, col);
    s += onR(10.2, y, 1.15, d, .22, col);
    s += box(7.5, y, 3.25, 2.7, d, .1, { top: col, l: col, r: shade(col, -.15), noStroke: true });
    s += wheel(1.6, y + d) + wheel(3.1, y + d) + wheel(8.9, y + d);
    return s;
  }

  // furgão de entrega, voltado para +x
  function van(col = PAL.mid) {
    const y = -1, d = 2;
    let s = poly([P(0, y + d + .25), P(6.2, y + d + .25), P(6.2, y + d + .9), P(.3, y + d + .9)], PAL.shadow);
    s += box(0, y, .45, 4.4, d, 2.4, { l: '#FFFFFF', r: '#E7EBF1' });
    s += box(4.4, y, .45, 1.6, d, 1.7, { l: '#FFFFFF', r: '#E7EBF1' });
    s += onL(4.6, y + d, 1.2, 1.1, .75, '#23344E');
    s += onR(6, y + .2, 1.15, d - .4, .8, '#23344E');
    s += onL(0, y + d, 1.2, 4.4, .24, col);
    s += wheel(1, y + d, .4, .45) + wheel(4.9, y + d, .4, .45);
    return s;
  }

  function forklift(col = '#F2B233') {
    let s = poly([P(0, 1.4), P(4, 1.4), P(4, 2), P(.3, 2)], PAL.shadow);
    s += box(0, -.8, .4, 2.3, 1.6, .9, { l: col, r: shade(col, -.15), top: shade(col, .2), noStroke: true });
    s += box(.2, -.7, 1.3, 1.6, 1.4, 1.1, { l: 'rgba(35,52,78,.35)', r: 'rgba(35,52,78,.5)', top: PAL.dark, noStroke: true });
    s += box(2.3, -.75, .1, .16, 1.5, 3, { l: PAL.dark, r: PAL.dark, top: PAL.dark, noStroke: true });
    s += box(2.46, -.65, .3, 1.5, .3, .08, { l: PAL.dark, r: PAL.dark, top: PAL.steel, noStroke: true });
    s += box(2.46, .35, .3, 1.5, .3, .08, { l: PAL.dark, r: PAL.dark, top: PAL.steel, noStroke: true });
    s += box(2.5, -.8, .4, 1.5, 1.6, 1.2, { l: '#D8B98C', r: '#C5A476', top: '#E6CFAB', noStroke: true });
    s += wheel(.5, .8, .35, .4) + wheel(2, .8, .35, .4);
    return s;
  }

  function person(hat = PAL.jr, vest = PAL.mid) {
    const b = P(0, 0, 0);
    const x = b[0], y = b[1];
    return `<ellipse cx="${x + 5}" cy="${y + 1}" rx="9" ry="3.6" fill="${PAL.shadow}"/>` +
      `<rect x="${x - 4.2}" y="${y - 12}" width="3.4" height="12" rx="1.6" fill="#3A4656"/><rect x="${x + .8}" y="${y - 12}" width="3.4" height="12" rx="1.6" fill="#2F3A49"/>` +
      `<rect x="${x - 5.6}" y="${y - 26}" width="11.2" height="16" rx="4.4" fill="${vest}"/>` +
      `<rect x="${x - 5.6}" y="${y - 19.5}" width="11.2" height="2.2" fill="#fff" opacity=".85"/>` +
      `<circle cx="${x}" cy="${y - 31}" r="4.6" fill="#E2B896"/>` +
      `<path d="M${x - 5.4} ${y - 31.6}a5.4 5.4 0 0 1 10.8 0z" fill="${hat}"/>`;
  }

  function tree(x, y, s = 1) {
    const b = P(x, y), r = 26 * s;
    return `<ellipse cx="${b[0] + 10 * s}" cy="${b[1] + 2}" rx="${20 * s}" ry="${8 * s}" fill="${PAL.shadow}"/>` +
      `<rect x="${b[0] - 2}" y="${b[1] - 24 * s}" width="4" height="${24 * s}" fill="#A9B4C1"/>` +
      `<circle cx="${b[0]}" cy="${b[1] - 38 * s}" r="${r}" fill="${PAL.treeD}"/>` +
      `<circle cx="${b[0] - 6 * s}" cy="${b[1] - 43 * s}" r="${r * .72}" fill="${PAL.tree}"/>`;
  }

  function rack(x, y, w, cols, rng) {
    const d = 2, H = 6;
    let s = shadow(x, y, w, d, H);
    const lv = [.3, 2.2, 4.1];
    const palette = ['#D8B98C', '#C9D2DE', '#AFC6E8', '#BDE7CD', '#E6CFAB', '#FFFFFF'];
    lv.forEach(z => {
      s += box(x, y, z - .12, w, d, .12, { l: PAL.mid, r: shade(PAL.mid, -.2), top: '#D9E2EE', noStroke: true });
      for (let i = 0; i < cols; i++) {
        if (rng() < .16) continue;
        const c = palette[Math.floor(rng() * palette.length)];
        const bw = w / cols - .35, bh = .9 + rng() * .65;
        s += box(x + i * w / cols + .17, y + .2, z, bw, d - .4, bh, { l: c, r: shade(c, -.14), top: shade(c, .25), noStroke: true });
      }
    });
    for (let i = 0; i <= cols; i++) {
      s += box(x + i * w / cols - .06, y + d - .12, 0, .12, .12, H, { l: PAL.deep, r: PAL.deep, top: PAL.deep, noStroke: true });
    }
    return s;
  }

  function pallets(x, y, n, rng) {
    let s = shadow(x, y, 3, 3, n * .6);
    for (let i = 0; i < n; i++) {
      const c = i % 3 === 0 ? '#D8B98C' : '#CBA877';
      s += box(x + (rng() - .5) * .12, y + (rng() - .5) * .12, i * .55, 3, 3, .4, { l: c, r: shade(c, -.16), top: shade(c, .28), noStroke: true });
    }
    return s;
  }

  function office(x, y, w, d, floors) {
    const h = floors * 2.6;
    let s = shadow(x, y, w, d, h);
    s += box(x, y, 0, w, d, h, { l: '#FFFFFF', r: '#E6EBF2', top: '#F2F5F9' });
    for (let f = 0; f < floors; f++) {
      const z = .8 + f * 2.6;
      for (let i = 0; i < Math.floor(w / 2.1); i++) s += onL(x + .7 + i * 2.1, y + d, z, 1.5, 1.35, f === 0 && i === 1 ? PAL.mid : '#BFD2E8');
      for (let i = 0; i < Math.floor(d / 2.1); i++) s += onR(x + w, y + .5 + i * 2.1, z, 1.5, 1.35, '#A7BDD8');
    }
    s += box(x + w * .3, y + d * .3, h, w * .4, d * .4, .55, { l: '#E6EBF2', r: '#D5DCE6', top: '#F7F9FB' });
    return s;
  }

  function tank(x, y, r, h, col = '#E7EBF1') {
    const b = P(x, y), t = P(x, y, h), rx = r * U * 1.22, ry = r * U * .71;
    return `<ellipse cx="${b[0] + 18}" cy="${b[1] + 8}" rx="${rx * 1.2}" ry="${ry * 1.2}" fill="${PAL.shadow}"/>` +
      `<path d="M${b[0] - rx} ${t[1]}V${b[1]}A${rx} ${ry} 0 0 0 ${b[0] + rx} ${b[1]}V${t[1]}z" fill="url(#isoCyl)" stroke="${PAL.line}" stroke-width=".7"/>` +
      `<ellipse cx="${t[0]}" cy="${t[1]}" rx="${rx}" ry="${ry}" fill="#FBFCFD" stroke="${PAL.line}" stroke-width=".7"/>` +
      `<ellipse cx="${t[0]}" cy="${t[1]}" rx="${rx * .55}" ry="${ry * .55}" fill="${col}"/>`;
  }

  function conveyor(x, y, len) {
    let s = '';
    for (let i = 0; i <= len; i += 3) s += box(x + i, y + .3, 0, .2, 1.2, 1.2 + i * .13, { l: PAL.steel, r: PAL.steel, noStroke: true });
    const z0 = 1.3, z1 = 1.3 + len * .13;
    s += poly([P(x, y + 1.8, z0), P(x + len, y + 1.8, z1), P(x + len, y + 1.8, z1 + .3), P(x, y + 1.8, z0 + .3)], PAL.mid);
    s += poly([P(x, y, z0 + .3), P(x + len, y, z1 + .3), P(x + len, y + 1.8, z1 + .3), P(x, y + 1.8, z0 + .3)], '#49566A');
    return s;
  }

  function pad(x, y, w, d, o = {}) {
    const e = .35;
    return poly([P(x, y + d), P(x + w, y + d), P(x + w, y + d + e * .6, -e), P(x, y + d + e * .6, -e)], PAL.padEdge) +
      poly([P(x + w, y), P(x + w, y + d), P(x + w + e * .6, y + d, -e), P(x + w + e * .6, y, -e)], '#D3DAE3') +
      poly([P(x, y), P(x + w, y), P(x + w, y + d), P(x, y + d)], o.fill || PAL.pad, `stroke="#E2E7EE" stroke-width="1"`);
  }

  function road(a, b, wide = 3.4) {
    // a,b em coordenadas de mundo, eixo x ou y
    const dx = b[0] - a[0], dy = b[1] - a[1];
    let s;
    if (Math.abs(dx) > Math.abs(dy)) {
      const y0 = a[1] - wide, y1 = a[1] + wide;
      s = poly([P(a[0], y0), P(b[0], y0), P(b[0], y1), P(a[0], y1)], PAL.road);
      const m0 = P(a[0], a[1]), m1 = P(b[0], a[1]);
      s += `<line x1="${m0[0]}" y1="${m0[1]}" x2="${m1[0]}" y2="${m1[1]}" stroke="#fff" stroke-width="3" stroke-dasharray="28 26"/>`;
    } else {
      const x0 = a[0] - wide, x1 = a[0] + wide;
      s = poly([P(x0, a[1]), P(x0, b[1]), P(x1, b[1]), P(x1, a[1])], PAL.road);
      const m0 = P(a[0], a[1]), m1 = P(a[0], b[1]);
      s += `<line x1="${m0[0]}" y1="${m0[1]}" x2="${m1[0]}" y2="${m1[1]}" stroke="#fff" stroke-width="3" stroke-dasharray="28 26"/>`;
    }
    return s;
  }

  const place = (x, y, inner, attrs = '') => { const p = P(x, y); return `<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})" ${attrs}>${inner}</g>`; };

  /* Mundo completo. Coordenadas: x desce à direita, y desce à esquerda. */
  function world() {
    const rng = mulberry(7);
    let g = '', b = '', f = '';

    // chão: grade discreta
    let grid = '';
    for (let i = -110; i <= 110; i += 10) {
      const a = P(i, -110), c = P(i, 110), e = P(-110, i), f = P(110, i);
      grid += `<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}"/><line x1="${e[0]}" y1="${e[1]}" x2="${f[0]}" y2="${f[1]}"/>`;
    }
    g += `<g stroke="#EDF0F4" stroke-width="1">${grid}</g>`;

    // vias
    g += road([-104, 14], [104, 14]) + road([-104, -46], [104, -46]);
    g += road([-34, -104], [-34, 104]) + road([40, -104], [40, 104]);

    // ALMOXARIFADO CENTRAL (-30..36 × -40..8)
    g += pad(-26, -40, 60, 48);
    b += shed(-22, -36, 40, 20, 8, 3.4, { band: PAL.green });
    b += dock(-16, -16, 6, 5) + dock(-6, -16, 6, 5) + dock(4, -16, 6, 5);
    b += rack(-22, -10, 15, 5, rng) + rack(-22, -4, 15, 5, rng);
    b += rack(0, -10, 15, 5, rng) + rack(0, -4, 15, 5, rng);
    b += place(21, -9, forklift()) ;
    b += pallets(25, -30, 4, rng) + pallets(25, -25, 6, rng) + pallets(29.5, -28, 3, rng);
    b += tree(-27, 5, 1) + tree(31, 4, .9);

    // ADMINISTRATIVO / COMPRAS (46..76 × -40..8)
    g += pad(46, -42, 40, 50);
    b += office(52, -36, 18, 13, 4);
    b += office(72, -30, 10, 9, 2);
    for (let i = 0; i < 6; i++) b += place(50 + i * 5.2, 2, van(i % 2 ? '#8A94A3' : PAL.mid), 'opacity=".0"');
    b += box(52, -16, 0, 10, 3, .2, { top: '#DDE3EB', noStroke: true });
    b += tree(49, -19, 1.1) + tree(66, -18, .9) + tree(80, -16, 1.15) + tree(74, -8, .9) + tree(60, -6, 1);

    // UNIDADE A: transbordo (46..100 × 22..70)
    g += pad(47, 22, 52, 46);
    f += shed(70, 26, 24, 15, 6.5, 2.6, { band: PAL.mid });
    f += dock(74, 41, 6, 4.2) + dock(83, 41, 6, 4.2);
    const cA = [PAL.green, PAL.mid, PAL.blue, '#8A94A3', PAL.green, PAL.mid];
    for (let i = 0; i < 6; i++) f += dumpster(50 + (i % 3) * 6.2, 48 + Math.floor(i / 3) * 5, cA[i]);
    f += tank(58, 34, 3, 6) + tank(65, 31, 2.2, 5);

    // UNIDADE B: triagem (-96..-42 × 22..76)
    g += pad(-96, 22, 54, 52);
    f += shed(-90, 26, 30, 17, 7, 3, { band: PAL.green });
    f += dock(-84, 43, 7, 4.8) + dock(-72, 43, 7, 4.8);
    f += conveyor(-90, 54, 18);
    f += box(-70, 52, 0, 6, 5, 3.6, { l: '#D5DCE6', r: '#C5CEDA' }) + box(-69, 53, 3.6, 4, 3, 1.2, { l: PAL.mid, r: PAL.blue, top: '#fff', noStroke: true });
    for (let i = 0; i < 4; i++) f += pallets(-58 + (i % 2) * 5, 30 + Math.floor(i / 2) * 7, 3 + i, rng);
    f += dumpster(-58, 56, PAL.green) + dumpster(-58, 62, PAL.blue);
    f += tree(-46, 70, 1) + tree(-92, 70, 1.05) + tree(-80, 71, .85);

    // UNIDADE C: oficina e frota (-28..34 × 22..76)
    g += pad(-26, 22, 58, 52);
    f += shed(-22, 26, 26, 14, 6, 2.4, { band: PAL.green });
    f += dock(-18, 40, 6, 4.4) + dock(-9, 40, 6, 4.4);
    f += tank(14, 31, 2.6, 5);
    for (let i = 0; i < 3; i++) f += place(-20 + i * 0, 48 + i * 7, truck(i === 1 ? PAL.mid : PAL.green, [PAL.blue, PAL.green, '#8A94A3'][i]));
    f += dumpster(8, 46, '#8A94A3') + dumpster(8, 52, PAL.mid) + dumpster(16, 58, PAL.green);
    f += tree(27, 70, 1) + tree(-22, 71, .95);

    // UNIDADE D: pátio de paletes (-96..-42 × -92..-54 e -40..6)
    g += pad(-96, -40, 54, 48);
    b += shed(-90, -36, 22, 13, 6, 2.4, { band: PAL.mid });
    b += dock(-84, -23, 6, 4.2);
    for (let i = 0; i < 8; i++) b += pallets(-62 + (i % 4) * 4.4, -34 + Math.floor(i / 4) * 5, 2 + (i * 3) % 5, rng);
    b += dumpster(-88, -12, PAL.blue) + dumpster(-81, -12, PAL.green);
    b += office(-62, -16, 12, 9, 2);
    b += tree(-46, 4, 1) + tree(-92, 4, 1);

    // arborização
    for (let i = 0; i < 44; i++) {
      const x = -104 + rng() * 208, y = -104 + rng() * 208;
      const inside = (y > -44 && y < 12) || (y > 18 && y < 78) ;
      if (inside && x > -100 && x < 100) continue;
      if (Math.abs(y - 14) < 6 || Math.abs(y + 46) < 6 || Math.abs(x + 34) < 6 || Math.abs(x - 40) < 6) continue;
      b += tree(x, y, .7 + rng() * .5);
    }

    const defs = `<defs><linearGradient id="isoCyl" x1="0" x2="1"><stop offset="0" stop-color="#F4F6F9"/><stop offset=".6" stop-color="#E4E9F0"/><stop offset="1" stop-color="#CDD5E0"/></linearGradient></defs>`;

    return { defs, ground: g, build: b, front: f };
  }

  // pontos notáveis do mundo, para a câmera e as conexões
  const NODES = {
    almox: [-4, -22, 8],
    compras: [61, -30, 11],
    uA: [82, 34, 7],
    uB: [-75, 34, 8],
    uC: [-9, 33, 7],
    uD: [-79, -30, 7]
  };

  const BOUNDS = { x: -3200, y: -1900, w: 6400, h: 3600 };

  root.Iso = { U, P, PAL, world, truck, van, person, forklift, NODES, BOUNDS, mulberry };
})(window);
