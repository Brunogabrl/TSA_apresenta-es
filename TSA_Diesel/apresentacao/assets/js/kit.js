/* Componentes compartilhados e utilitários de animação.
   Toda mudança visual de uma cena passa pela linha do tempo do GSAP, para que pausar,
   voltar e pular etapas funcione sem estado escondido. As interações ao vivo só
   respondem depois que a animação da cena termina (Kit.live). */
window.Kit = (function () {
  const q = (r, s) => r.querySelector(s);
  const qa = (r, s) => Array.from(r.querySelectorAll(s));

  /* ---------- formatos ---------- */
  const brl = v => (v < 0 ? '−' : '') + 'R$ ' + Math.abs(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const brl0 = v => (v < 0 ? '−' : '') + 'R$ ' + Math.round(Math.abs(v)).toLocaleString('pt-BR');
  const mil = v => 'R$ ' + Math.round(v).toLocaleString('pt-BR') + ' mil';
  const num = v => Math.round(v).toLocaleString('pt-BR');
  const dec = (v, d = 1) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const km = v => num(v) + ' km';
  const pct = (v, d = 0) => (v * 100).toLocaleString('pt-BR', { maximumFractionDigits: d }) + '%';
  const qtd = v => Number.isInteger(v) ? num(v) : dec(v, 1);

  /* ---------- ícones (Font Awesome local) ---------- */
  const I = {
    painel: '\uf625', os: '\uf7d9', cli: '\uf0d1', est: '\uf468', comp: '\uf07a', fin: '\uf555', fiscal: '\uf570', prev: '\uf274',
    equipe: '\uf509', rel: '\uf201', busca: '\uf002', sino: '\uf0f3', check: '\uf00c', ok: '\uf058', x: '\uf00d', alerta: '\uf071',
    relogio: '\uf017', clip: '\uf0c6', camera: '\uf030', mais: '\uf067', filtro: '\uf0b0', seta: '\uf061', dir: '\uf054', baixo: '\uf078',
    predio: '\uf1ad', user: '\uf007', fone: '\uf095', local: '\uf3c5', estrada: '\uf018', motor: '\uf013', elo: '\uf0c1', nos: '\ue4e2',
    armazem: '\uf494', barras: '\uf02a', etiqueta: '\uf02b', dinheiro: '\uf53a', recibo: '\uf543', pdf: '\uf1c1', enviar: '\uf1d8', caixa: '\uf466',
    cal: '\uf073', lista: '\uf0ae', chat: '\uf086', olho: '\uf06e', lapis: '\uf304', camadas: '\uf5fd', ampulheta: '\uf252', info: '\uf05a',
    aviso: '\uf06a', cubos: '\uf1b3', gota: '\uf043', doc: '\uf15c', aperto: '\uf2b5', bomba: '\uf52f', chip: '\uf2db', velocimetro: '\uf3fd',
    ponto: '\uf192', subir: '\uf062', descer: '\uf063', engrenagem: '\uf085', cronometro: '\uf2f2', bandeira: '\uf11e', caixaAberta: '\uf49e', carrinho: '\uf474',
    qr: '\uf029', imprimir: '\uf02f', baixar: '\uf019', responder: '\uf3e5', mais3: '\uf142', cartao: '\uf09d', moedas: '\uf51e', cofre: '\uf4d3',
    historico: '\uf1da', escudo: '\uf3ed', raio: '\uf0e7', vento: '\uf72e', pino: '\uf3c5', calc: '\uf1ec', tendencia: '\ue098', tendenciaB: '\ue097',
    toggle: '\uf205', toggleOff: '\uf204', rota: '\uf4d7', caminhao: '\uf0d1', chave: '\uf0ad', grade: '\uf00a', pausa: '\uf04c', play: '\uf04b'
  };
  const fa = (k, c = '') => `<i class="fa ${c}">${I[k] || k}</i>`;
  const wa = (c = '') => `<i class="fab ${c}">\uf232</i>`;
  const pix = (c = '') => `<i class="fab ${c}">\ue43a</i>`;

  /* ---------- casca do software ---------- */
  const NAV = [
    ['painel', 'painel', 'Painel'], ['os', 'os', 'Ordens de serviço'], ['cli', 'cli', 'Clientes e frotas'],
    ['est', 'est', 'Estoque'], ['comp', 'comp', 'Compras'], ['fin', 'fin', 'Financeiro'], ['fiscal', 'fiscal', 'Fiscal'],
    ['wa', 'wa', 'WhatsApp'], ['prev', 'prev', 'Preventiva'], ['equipe', 'equipe', 'Equipe'], ['rel', 'rel', 'Relatórios']
  ];
  const cursorHtml = `<svg class="cursor" viewBox="0 0 26 30"><path d="M3 2l18 15-8.2.8 4.8 9.3-4 2-4.7-9.5L3 25z" fill="#12151B" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg><div class="ripple"></div>`;

  function app(o, inner) {
    const u = o.user || D.P.ges, b = o.badges || { os: 14, wa: 3 };
    return `<div class="app ${o.cls || ''}">
      <aside class="a-side">
        <div class="a-logo"><span>Sua oficina</span></div>
        <nav>${NAV.map(n => `<div class="a-nav ${n[0] === o.active ? 'on' : ''}">${n[1] === 'wa' ? wa() : fa(n[1])}<span>${n[2]}</span>${b[n[0]] ? `<b class="a-badge ${n[0] === 'wa' ? 'g' : ''}">${b[n[0]]}</b>` : ''}</div>`).join('')}</nav>
        <div class="a-side-f">${marca('mk-side')}</div>
      </aside>
      <div class="a-top">
        <div class="a-crumb">${o.crumb || ''}</div>
        <div class="a-search">${fa('busca')}<span>${o.search || 'Buscar placa, OS, cliente ou peça'}</span></div>
        <span class="a-demo">${fa('info')}Dados ilustrativos</span>
        <span class="a-bell">${fa('sino')}${o.bell ? `<b>${o.bell}</b>` : ''}</span>
        <div class="a-user"><span class="avatar">${u.ini}</span><span><b>${u.nome}</b><small>${u.perfil}</small></span></div>
      </div>
      <div class="a-main">${inner}${cursorHtml}</div></div>`;
  }

  function head(kicker, title, sub) {
    return `<div class="kicker">${kicker}</div><h2 class="t">${title}</h2>${sub ? `<p class="sub">${sub}</p>` : ''}`;
  }
  const beats = arr => `<ol class="beats">${arr.map(b => `<li>${b}</li>`).join('')}</ol>`;

  /* Assinatura do produto TSA DIESEL: monograma institucional da TSA (arquivo original, sem alteração),
     fio separador e o nome do produto em Inter. "claro" usa o monograma azul, para fundo claro. */
  const marca = (cls = '') => `<span class="marca ${cls}" role="img" aria-label="TSA DIESEL"><img class="mk-b" src="assets/img/tsa-monograma-branco.png" alt=""><img class="mk-a" src="assets/img/tsa-monograma-azul.png" alt=""><i></i><b>TSA <em>DIESEL</em></b></span>`;

  /* Selo de situação: marcador quadrado e texto na cor do estado, sem pílula */
  const tag = (s, cls) => `<span class="tag ${cls || D.STATUS_CLS[s] || 'neu'}">${s}</span>`;
  const avatar = (ini, c = '') => `<span class="avatar ${c}">${ini}</span>`;
  const plate = p => `<span class="plate"><i>BR</i>${p}</span>`;

  /* ---------- gráficos SVG ---------- */
  const niceMax = v => { const m = 10 ** Math.floor(Math.log10(v)); const n = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(x => x * m >= v); return n * m; };

  /* Colunas empilhadas ou agrupadas. series: [{name, vals, cls}] */
  function columns(o) {
    const W = o.w, H = o.h, L = o.left || 56, B = 30, T = 14, ih = H - B - T, iw = W - L - 6;
    const stacked = !!o.stacked;
    const tops = o.labels.map((_, i) => stacked ? o.series.reduce((a, s) => a + s.vals[i], 0) : Math.max(...o.series.map(s => s.vals[i])));
    const max = o.max || niceMax(Math.max(...tops));
    const g = iw / o.labels.length, n = stacked ? 1 : o.series.length, bw = Math.min(o.bw || 44, (g - 18) / n - 3);
    const fmt = o.fmt || num, tipf = o.tip || (v => fmt(v));
    let s = `<svg class="ch" viewBox="0 0 ${W} ${H}" role="img">`;
    [0, .5, 1].forEach(k => { const yy = T + ih - ih * k; s += `<line class="gl" x1="${L}" x2="${W}" y1="${yy}" y2="${yy}"/><text class="ax" x="${L - 10}" y="${yy + 5}" text-anchor="end">${k ? fmt(max * k) : '0'}</text>`; });
    o.labels.forEach((m, i) => {
      const cx = L + g * i + g / 2, tot = n * bw + (n - 1) * 3;
      s += `<text class="ax ${o.hl === i ? 'hl' : ''}" x="${cx}" y="${H - 7}" text-anchor="middle">${m}</text>`;
      let acc = 0;
      o.series.forEach((se, k) => {
        const v = se.vals[i], h = Math.max(1, v / max * ih);
        const x = stacked ? cx - bw / 2 : cx - tot / 2 + k * (bw + 3);
        const y0 = T + ih - (stacked ? acc / max * ih : 0), yy = y0 - h;
        const r = !stacked || k === o.series.length - 1 ? 3 : 0;
        s += `<path class="bar ${se.cls} b${i}" d="M${x},${y0}V${yy + r}q0,-${r} ${r},-${r}H${x + bw - r}q${r},0 ${r},${r}V${y0}Z"/>`;
        acc += v;
      });
      s += `<rect class="hit" x="${cx - g / 2}" y="${T}" width="${g}" height="${ih}" data-tip="<b>${o.tipTitle ? o.tipTitle(i) : m}</b><br>${o.series.map(se => `${se.name}: ${tipf(se.vals[i])}`).join('<br>')}${stacked && o.series.length > 1 ? `<br>Total: ${tipf(tops[i])}` : ''}"/>`;
    });
    return s + `<line class="bl" x1="${L}" x2="${W}" y1="${T + ih}" y2="${T + ih}"/></svg>`;
  }

  /* Linha com área. vals em uma série; opcional segunda série tracejada */
  function line(o) {
    const W = o.w, H = o.h, L = o.left || 56, B = 30, T = 16, ih = H - B - T, iw = W - L - 26;
    const all = [...o.vals, ...(o.vals2 || [])];
    const max = o.max || niceMax(Math.max(...all)), min = o.min || 0;
    const x = i => L + 12 + iw * i / (o.vals.length - 1), y = v => T + ih - (v - min) / (max - min) * ih;
    const fmt = o.fmt || num;
    let s = `<svg class="ch" viewBox="0 0 ${W} ${H}" role="img">`;
    [0, .5, 1].forEach(k => { const v = min + (max - min) * k, yy = y(v); s += `<line class="gl" x1="${L}" x2="${W}" y1="${yy}" y2="${yy}"/><text class="ax" x="${L - 10}" y="${yy + 5}" text-anchor="end">${fmt(v)}</text>`; });
    o.labels.forEach((m, i) => { s += `<text class="ax" x="${x(i)}" y="${H - 7}" text-anchor="middle">${m}</text>`; });
    const d = vs => vs.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
    s += `<path class="ar" d="${d(o.vals)}L${x(o.vals.length - 1)},${T + ih}L${x(0)},${T + ih}Z"/>`;
    if (o.vals2) s += `<path class="ln2" pathLength="1" d="${d(o.vals2)}"/>`;
    s += `<path class="ln" pathLength="1" d="${d(o.vals)}"/>`;
    o.vals.forEach((v, i) => {
      s += `<circle class="pt" cx="${x(i)}" cy="${y(v)}" r="5"/><rect class="hit" x="${x(i) - iw / o.vals.length / 2}" y="${T}" width="${iw / o.vals.length}" height="${ih}" data-tip="${o.tip ? o.tip(i) : `<b>${o.labels[i]}</b><br>${fmt(v)}`}"/>`;
    });
    return s + '</svg>';
  }

  /* Rosca: parts [{name, v, cls}] */
  function donut(o) {
    const R = o.r || 70, w = o.sw || 22, C = 2 * Math.PI * R, tot = o.parts.reduce((a, p) => a + p.v, 0);
    let acc = 0, s = `<svg class="ch donut" viewBox="0 0 ${R * 2 + w + 4} ${R * 2 + w + 4}"><g transform="translate(${R + w / 2 + 2},${R + w / 2 + 2}) rotate(-90)">`;
    s += `<circle r="${R}" fill="none" class="dn-bg" stroke-width="${w}"/>`;
    o.parts.forEach(p => {
      const len = p.v / tot * C;
      s += `<circle r="${R}" fill="none" class="dn ${p.cls}" stroke-width="${w}" stroke-dasharray="${len - 2} ${C}" stroke-dashoffset="${-acc}" data-tip="<b>${p.name}</b><br>${o.fmt ? o.fmt(p.v) : num(p.v)} · ${pct(p.v / tot)}"/>`;
      acc += len;
    });
    return s + '</g></svg>';
  }

  /* Barras horizontais em HTML: rows [[rótulo, valor, extra]] */
  const hbars = (rows, o = {}) => {
    const max = o.max || Math.max(...rows.map(r => r[1]));
    return `<div class="hb">${rows.map((r, i) => `<div class="hb-r ${o.cls ? o.cls(r, i) : ''}" data-tip="<b>${r[0]}</b><br>${o.tip ? o.tip(r) : (o.fmt || num)(r[1])}"><span class="hb-l">${r[0]}</span><span class="hb-t"><i style="width:${(r[1] / max * 100).toFixed(1)}%"></i></span><b class="hb-v">${(o.fmt || num)(r[1])}</b>${r[2] !== undefined ? `<small>${r[2]}</small>` : ''}</div>`).join('')}</div>`;
  };

  /* Medidor de uso: barra fina com marcador do limite */
  const meter = (v, cls = '') => `<span class="meter ${cls} ${v >= 1 ? 'over' : v >= .85 ? 'near' : ''}"><i style="width:${Math.min(100, v * 100).toFixed(1)}%"></i></span>`;

  /* ---------- desenho técnico do caminhão (cavalo mecânico 6x4, vista lateral) ----------
     Escala aproximada: 1 unidade = 1 cm. Frente à direita. Cada traço tem pathLength=1
     para ser desenhado na animação. */
  function wheel(cx, cy, k) {
    let nuts = '';
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; nuts += `<circle cx="${(cx + Math.cos(a) * 19).toFixed(1)}" cy="${(cy + Math.sin(a) * 19).toFixed(1)}" r="2.3" class="tk-nut"/>`; }
    return `<g class="tk-wheel w${k}" style="transform-origin:${cx}px ${cy}px"><circle pathLength="1" cx="${cx}" cy="${cy}" r="50" class="tk-tire"/><circle pathLength="1" cx="${cx}" cy="${cy}" r="41"/><circle pathLength="1" cx="${cx}" cy="${cy}" r="29" class="tk-rim"/><circle pathLength="1" cx="${cx}" cy="${cy}" r="10"/>${nuts}</g>`;
  }
  const TRUCK_SPOTS = { motor: [655, 262], injecao: [690, 286], valvula: [232, 334], filtros: [584, 300], freios: [165, 346], tanque: [450, 348], cabine: [670, 140] };
  function truck(o = {}) {
    const p = (d, c = '') => `<path pathLength="1" class="${c}" d="${d}"/>`;
    const cotas = o.cotas ? `<g class="tk-cota">
        <path pathLength="1" d="M96,22V34M780,22V34M96,28H780"/><text x="438" y="18" text-anchor="middle">6.840</text>
        <path pathLength="1" d="M300,404V416M665,404V416M300,410H665"/><text x="482" y="432" text-anchor="middle">3.650</text>
        <path pathLength="1" d="M790,42H802M790,396H802M796,42V396"/><text x="812" y="224" text-anchor="start">3.540</text>
      </g>` : '';
    return `<svg class="truck ${o.cls || ''}" viewBox="0 0 ${o.cotas ? 860 : 800} ${o.cotas ? 440 : 400}" fill="none" aria-hidden="true">
      ${o.ground !== false ? '<path pathLength="1" class="tk-ground" d="M20,396H800"/>' : ''}
      <g class="tk-body">
        ${p('M96,318H756V340H96Z', 'tk-chassis')}
        ${p('M168,296H296V306H168Z M176,306V318M288,306V318M206,301H258', 'tk-fifth')}
        ${p('M104,300V290Q104,282 112,282H356Q364,282 364,290V300', 'tk-mud')}
        ${p('M96,300V372H104V300Z', 'tk-flap')}
        ${p('M380,336Q380,322 394,322H506Q520,322 520,336V360Q520,374 506,374H394Q380,374 380,360Z M410,322V374M490,322V374', 'tk-tank')}
        ${p('M524,324H554V366H524Z', 'tk-box')}
        ${p('M532,64Q532,58 538,58H544V296H532Z', 'tk-intake')}
        ${p('M548,318V58Q548,42 564,42H738Q752,42 754,56L766,252L768,318H720.3A62,62 0 0 0 609.7,318Z', 'tk-cab')}
        ${p('M552,70H750', 'tk-seam')}
        ${p('M612,92H734L740,178H612Z', 'tk-win')}
        ${p('M604,86H741L748,256H604Z M616,198H640 M602,130V240', 'tk-door')}
        ${p('M556,150H596V262H556Z', 'tk-hatch')}
        ${p('M558,262H606V334H558Z M566,284H598M566,306H598M566,326H598', 'tk-steps')}
        ${p('M742,282H772Q780,282 780,290V330Q780,338 772,338H728', 'tk-bumper')}
        ${p('M752,100L784,94 M782,74Q782,70 786,70H790Q794,70 794,74V140Q794,144 790,144H786Q782,144 782,140Z', 'tk-mirror')}
        ${p('M758,256H768V272H759Z', 'tk-lamp')}
      </g>
      ${wheel(165, 346, 1)}${wheel(300, 346, 2)}${wheel(665, 346, 3)}
      ${cotas}
    </svg>`;
  }

  /* ---------- celular ---------- */
  const phone = (inner, cls = '') => `<div class="phone ${cls}"><div class="ph-notch"></div><div class="ph-s">${inner}</div></div>`;

  /* ---------- WhatsApp ---------- */
  const tick = '<svg class="wa-tick" viewBox="0 0 18 11"><path d="M1 6l3 3 6-7M7 9l1 1 7-8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function bubble(m) {
    const at = m.anexo === 'orc' ? `<div class="wa-att">${fa('doc')}<span><b>Orçamento OS 00251</b><small>Ver itens e aprovar</small></span></div><div class="wa-btn">${fa('ok')}Aprovar orçamento</div>`
      : m.anexo === 'nf' ? `<div class="wa-att">${fa('pdf')}<span><b>NFS-e e NF-e da OS 00251</b><small>2 documentos em PDF</small></span></div>` : '';
    return `<div class="wa-m ${m.de}">${m.gat ? `<span class="wa-gat">${m.de === 'out' ? fa('raio') : ''}${m.gat}</span>` : ''}${at}<p>${m.txt}</p><span class="wa-h">${m.hora}${m.de === 'out' ? tick : ''}</span></div>`;
  }

  /* ---------- confirmação animada (visto, X) ---------- */
  const feito = (id = 'feito') => `<div class="feito" id="${id}"><div class="feito-c"><svg viewBox="0 0 52 52"><circle class="circ" cx="26" cy="26" r="24" pathLength="1"/><path class="marca" d="M15 27 l7 7 l15 -15" pathLength="1"/></svg><b></b><span></span></div></div>`;
  function feitoIn(tl, root, t, titulo, texto, id = 'feito', dur = 1.4) {
    const f = q(root, '#' + id);
    flip(tl, t, on => { if (on) { q(f, 'b').textContent = titulo; q(f, 'span').textContent = texto || ''; } });
    tl.fromTo(f, { autoAlpha: 0 }, { autoAlpha: 1, duration: .18, immediateRender: false }, t);
    tl.fromTo(q(f, '.feito-c'), { scale: .9 }, { scale: 1, duration: .3, ease: 'back.out(2)', immediateRender: false }, t);
    tl.fromTo(q(f, '.circ'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .38, ease: 'power2.out', immediateRender: false }, t + .05);
    tl.fromTo(q(f, '.marca'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .26, ease: 'power2.out', immediateRender: false }, t + .32);
    tl.to(f, { autoAlpha: 0, duration: .2 }, t + dur);
    return t + dur + .2;
  }

  /* ---------- janela (modal) ---------- */
  const modal = (id, title, sub, body, foot, w) => `<div class="modal-bg" data-for="${id}"></div><div class="modal" id="${id}" ${w ? `style="width:${w}px;margin-left:-${w / 2}px"` : ''}><div class="m-h"><div><h3>${title}</h3>${sub ? `<p class="m-sub">${sub}</p>` : ''}</div><span class="m-x">${fa('x')}</span></div><div class="m-b">${body}</div><div class="m-f">${foot}</div></div>`;
  function modalIn(tl, root, id, t) {
    tl.to(q(root, `.modal-bg[data-for=${id}]`), { autoAlpha: 1, duration: .22 }, t);
    tl.fromTo(q(root, '#' + id), { autoAlpha: 0, yPercent: -50, y: 24 }, { autoAlpha: 1, yPercent: -50, y: 0, duration: .38, ease: 'power3.out' }, t + .04);
  }
  function modalOut(tl, root, id, t) {
    tl.to([q(root, `.modal-bg[data-for=${id}]`), q(root, '#' + id)], { autoAlpha: 0, duration: .2 }, t);
  }
  const field = (label, val, cls = '', id = '') => `<div class="field ${cls}"><label>${label}</label><div ${id ? `id="${id}"` : ''}>${val}</div></div>`;

  /* ---------- animação ---------- */
  /* Revelação "pixel drift" do kit TSA: cada letra nasce desfocada e assenta no lugar */
  function splitLetters(el) {
    if (el.dataset.split) return qa(el, '.ch-l');
    el.dataset.split = 1;
    const walk = n => Array.from(n.childNodes).forEach(c => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return;
          if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; }
          const wd = document.createElement('span'); wd.className = 'ch-w';
          w.split('').forEach(ch => { const s = document.createElement('span'); s.className = 'ch-l'; s.textContent = ch; wd.appendChild(s); });
          f.appendChild(wd);
        });
        c.replaceWith(f);
      } else if (c.nodeType === 1) walk(c);
    });
    walk(el);
    return qa(el, '.ch-l');
  }
  let seed = 7;
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  function drift(tl, el, t, st = .022) {
    const L = splitLetters(el);
    L.forEach((l, i) => {
      tl.fromTo(l, { opacity: 0, x: (rnd() - .5) * 28, y: -4 - rnd() * 10, filter: 'blur(6px)' }, { opacity: 1, x: 0, y: 0, filter: 'blur(0px)', duration: .5, ease: 'power3.out' }, t + i * st);
    });
    return t + L.length * st + .5;
  }

  function railIn(tl, root, t = .15) {
    const k = qa(root, '.kicker'), h = q(root, 'h2.t'), s = qa(root, 'p.sub');
    tl.fromTo(k, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: .5, ease: 'power3.out' }, t);
    if (h) drift(tl, h, t + .08, Math.min(.022, .9 / h.textContent.length));
    if (s.length) tl.fromTo(s, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, t + .55);
    const b = qa(root, '.beats li');
    if (b.length) tl.fromTo(b, { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: .4, stagger: .06, ease: 'power2.out' }, t + .6);
    const f = q(root, '.fit-in');
    if (f) tl.fromTo(f, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: .85, ease: 'power4.out' }, t + .3);
  }

  /* Alterna um estado de forma reversível: funciona ao avançar, voltar e saltar. */
  function flip(tl, t, apply) {
    const o = { v: 0 };
    tl.to(o, { v: 1, duration: .001, ease: 'none', onUpdate() { apply(o.v >= 1); } }, t);
  }
  const text = (tl, el, a, b, t) => flip(tl, t, on => { el.textContent = on ? b : a; });
  const html = (tl, el, a, b, t) => flip(tl, t, on => { el.innerHTML = on ? b : a; });
  const cls = (tl, el, c, t, off) => flip(tl, t, on => [].concat(el).forEach(e => e.classList.toggle(c, off ? !on : on)));
  /* Troca o selo de situação de forma reversível */
  const status = (tl, el, a, b, t) => flip(tl, t, on => { const s = on ? b : a; el.className = 'tag ' + (D.STATUS_CLS[s] || 'neu'); el.textContent = s; });

  function beat(tl, root, i, t) {
    const li = qa(root, '.beats li');
    flip(tl, t, on => li.forEach((e, n) => {
      if (n === i) e.classList.toggle('on', on);
      if (n === i - 1) e.classList.toggle('on', !on);
    }));
  }
  /* Abre uma etapa: rótulo e destaque na lista lateral */
  function step(tl, root, i, t) {
    if (i > 0) tl.addLabel('e' + i, t);
    beat(tl, root, i, t);
  }

  function type(tl, el, str, t, cps = 34) {
    const o = { n: 0 }, d = str.length / cps;
    tl.to(o, { n: str.length, duration: d, ease: 'none', onUpdate() { el.textContent = str.slice(0, Math.round(o.n)); } }, t);
    return t + d;
  }

  function count(tl, el, to, t, d = 1.2, fmt = num, from = 0) {
    const o = { v: from };
    el.textContent = fmt(from);
    tl.to(o, { v: to, duration: d, ease: 'power3.out', onUpdate() { el.textContent = fmt(o.v); } }, t);
  }

  /* Linha que chega: entra com um destaque azul que esmaece */
  function arrive(tl, el, t) {
    if (typeof el === 'function') {
      tl.call(() => { const e = el(); if (e && tl.progress() < .999) gsap.fromTo(e, { opacity: 0, backgroundColor: 'rgba(31,111,209,.16)' }, { opacity: 1, backgroundColor: 'rgba(31,111,209,0)', duration: 1.3 }); }, null, t);
      return;
    }
    tl.set(el, { display: '' }, t);
    tl.fromTo(el, { opacity: 0, backgroundColor: 'rgba(31,111,209,.16)' }, { opacity: 1, backgroundColor: 'rgba(31,111,209,0)', duration: 1.3, immediateRender: false }, t + .01);
  }

  /* Cursor demonstrativo: posições relativas a .a-main */
  function cursor(root, hostSel) {
    const c = q(root, '.cursor'), r = q(root, '.ripple'), host = hostSel ? q(root, hostSel) : c.parentElement;
    const at = sel => {
      const el = typeof sel === 'string' ? q(root, sel) : sel;
      const a = host.getBoundingClientRect(), b = el.getBoundingClientRect();
      const k = a.width / host.offsetWidth || 1;
      return [(b.left - a.left + b.width / 2) / k, (b.top - a.top + b.height / 2) / k];
    };
    return {
      at,
      show(tl, t, x = 900, y = 560) { tl.set(c, { x, y }, t - .01); tl.to(c, { opacity: 1, duration: .25 }, t); },
      hide(tl, t) { tl.to(c, { opacity: 0, duration: .2 }, t); },
      move(tl, sel, t, d = .6) { const p = Array.isArray(sel) ? sel : at(sel); tl.to(c, { x: p[0], y: p[1], duration: d, ease: 'power2.inOut' }, t); return p; },
      click(tl, sel, t) {
        const p = Array.isArray(sel) ? sel : at(sel);
        tl.fromTo(c, { scale: 1 }, { scale: .86, duration: .09, yoyo: true, repeat: 1, ease: 'power1.inOut', immediateRender: false }, t);
        tl.fromTo(r, { x: p[0], y: p[1], opacity: .55, scale: .3 }, { x: p[0], y: p[1], opacity: 0, scale: 1.4, duration: .45, ease: 'power2.out', immediateRender: false }, t);
      },
      /* Move e clica; devolve o instante seguinte */
      go(tl, sel, t, d = .6) { this.move(tl, sel, t, d); this.click(tl, sel, t + d); return t + d + .2; }
    };
  }

  /* Ajusta telas de tamanho fixo à área disponível */
  function fit(root) {
    qa(root, '.fit').forEach(f => {
      const box = f.parentElement, w = +f.dataset.w, h = +f.dataset.h;
      const s = Math.min(box.clientWidth / w, box.clientHeight / h, +f.dataset.max || 1.12);
      f.style.width = w + 'px'; f.style.height = h + 'px';
      f.style.transform = `translate(${-w * s / 2}px,${-h * s / 2}px) scale(${s})`;
      f.style.setProperty('--s', s);
    });
  }
  /* .fit recebe a escala; .fit-in é o que anima */
  const fitWrap = (w, h, inner, max) => `<div class="fit" data-w="${w}" data-h="${h}" ${max ? `data-max="${max}"` : ''}><div class="fit-in">${inner}</div></div>`;

  /* Liga uma interação que só responde depois da animação da cena */
  function live(tl, root, sel, fn, ev = 'click') {
    qa(root, sel).forEach((e, i) => {
      e.setAttribute('data-live', '');
      e.addEventListener(ev, x => { if (tl.progress() >= .999) fn(e, i, x); });
    });
  }
  /* Pequena confirmação para as interações ao vivo (fora da linha do tempo) */
  function flash(root, titulo, texto, id = 'feito') {
    const f = q(root, '#' + id);
    if (!f) return;
    q(f, 'b').textContent = titulo; q(f, 'span').textContent = texto || '';
    gsap.killTweensOf([f, q(f, '.circ'), q(f, '.marca')]);
    gsap.set(f, { autoAlpha: 1 });
    gsap.fromTo(q(f, '.circ'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .38, ease: 'power2.out' });
    gsap.fromTo(q(f, '.marca'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .26, delay: .28, ease: 'power2.out' });
    gsap.to(f, { autoAlpha: 0, duration: .2, delay: 1.3 });
  }

  return { marca, q, qa, brl, brl0, mil, num, dec, km, pct, qtd, I, fa, wa, pix, app, head, beats, tag, avatar, plate, columns, line, donut, hbars, meter, truck, TRUCK_SPOTS, phone, bubble, feito, feitoIn, modal, modalIn, modalOut, field, drift, splitLetters, railIn, flip, text, html, cls, status, beat, step, type, count, arrive, cursor, fit, fitWrap, live, flash };
})();
