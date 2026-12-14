/* Componentes e utilitários de animação. Os utilitários de linha do tempo (drift, flip, step, cursor,
   live, feito) são os mesmos das outras apresentações da TSA; a casca é a do HidroLog (barra de
   navegação branca no topo, verde do produto, Inter). Toda mudança visual de uma cena passa pela linha
   do tempo do GSAP, para que pausar, voltar e pular etapas funcione. */
window.Kit = (function () {
  const q = (r, s) => r.querySelector(s);
  const qa = (r, s) => Array.from(r.querySelectorAll(s));

  /* ---------- formatos ---------- */
  const brl = v => (v < 0 ? '−' : '') + 'R$ ' + Math.abs(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const brl0 = v => (v < 0 ? '−' : '') + 'R$ ' + Math.round(Math.abs(v)).toLocaleString('pt-BR');
  const num = v => Math.round(v).toLocaleString('pt-BR');
  const dec = (v, d = 1) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const pct = (v, d = 0) => (v * 100).toLocaleString('pt-BR', { maximumFractionDigits: d }) + '%';

  /* ---------- ícones (Font Awesome local, código explícito) ---------- */
  const I = {
    inicio: '', mapa: '', hist: '', estufa: '', vendas: '', avisos: '', estoque: '', config: '', chat: '',
    carrinho: '', caminhao: '', loja: '', fatura: '', dinheiro: '', balanca: '', muda: '', folha: '',
    tesoura: '', check: '', ok: '', x: '', alerta: '', relogio: '', cal: '', caixa: '', pessoas: '',
    user: '', celular: '', local: '', camera: '', enviar: '', imprimir: '', rota: '', mais: '', menos: '',
    copiar: '', cadeado: '', sino: '', recibo: '', pdf: '', seta: '', dir: '', esq: '', giro: '',
    elo: '', busca: '', wifi: '', calc: '', tabela: '', aperto: '', chave: '', cracha: '', camadas: '',
    olho: '', info: '', regua: '', bandeira: '', colunas: '', mao: '', etiquetas: '', voltar: '',
    assinatura: '', papel: '', caderno: '', fone: '', painel: '', banco: '', tendencia: '', lista: '',
    aprova: '\uf46c', estrela: '', trocar: '', cronometro: '', interroga: '', escudo: '', semente: '', planilha: '', grade: ''
  };
  const fa = (k, c = '') => `<i class="fa ${c}">${I[k] || k}</i>`;
  const wa = (c = '') => `<i class="fab ${c}"></i>`;

  /* ---------- casca do HidroLog ---------- */
  const NAV = [['inicio', 'inicio', 'Início'], ['mapa', 'mapa', 'Mapa'], ['hist', 'hist', 'Histórico'], ['estufa', 'estufa', 'Estufas'],
    ['vendas', 'vendas', 'Vendas'], ['avisos', 'avisos', 'Avisos'], ['estoque', 'estoque', 'Estoque'], ['config', 'config', 'Configurações']];
  const ABAS = ['Hoje', 'Aprovações', 'Pedidos', 'Fechamento', 'Cargas', 'Entregas', 'Faturamento', 'A receber', 'Clientes'];
  const cursorHtml = `<svg class="cursor" viewBox="0 0 26 30"><path d="M3 2l18 15-8.2.8 4.8 9.3-4 2-4.7-9.5L3 25z" fill="#0f2a22" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg><div class="ripple"></div>`;
  /* o: { active, aba, titulo, icone, sub, acoes, user } */
  function app(o, inner) {
    const u = o.user || D.P.ges;
    const cab = o.titulo ? `<div class="a-cab"><div><h4>${fa(o.icone || 'vendas')}${o.titulo}</h4>${o.sub ? `<p>${o.sub}</p>` : ''}</div><div class="a-ac">${o.acoes || ''}</div></div>` : '';
    const abas = o.aba ? `<div class="a-abas">${ABAS.map(a => `<span class="${a === o.aba ? 'on' : ''}" data-aba="${a}">${a}</span>`).join('')}</div>` : '';
    return `<div class="app ${o.cls || ''}">
      <div class="a-nav"><img src="assets/img/logo-app.png" alt="HidroLog"><ul>${NAV.map(n => `<li class="${n[0] === (o.active || 'vendas') ? 'on' : ''}">${fa(n[1])}${n[2]}${n[0] === 'vendas' ? '<b class="nv">novo</b>' : ''}</li>`).join('')}</ul>
        <span class="a-demo">${fa('info')}Dados ilustrativos</span><span class="a-us"><b>${u.ini}</b><span>${u.nome}<small>${u.perfil}</small></span></span></div>
      <div class="a-main">${cab}${abas}${inner}${cursorHtml}</div></div>`;
  }

  function head(kicker, title, sub) {
    return `<div class="kicker">${kicker}</div><h2 class="t">${title}</h2>${sub ? `<p class="sub">${sub}</p>` : ''}`;
  }
  const beats = arr => `<ol class="beats">${arr.map(b => `<li>${b}</li>`).join('')}</ol>`;

  /* Assinatura: o logotipo do HidroLog e o módulo */
  const marca = (cls = '') => `<span class="marca ${cls}" role="img" aria-label="HidroLog Vendas"><img class="mk-a" src="assets/img/logo.png" alt=""><img class="mk-b" src="assets/img/logo-branco.png" alt=""><i></i><b>Vendas</b></span>`;

  /* Selo do HidroLog: quadrado marcador e texto na cor do estado */
  const tag = (s, cls) => `<span class="selo ${cls || D.STATUS_CLS[s] || 'cinza'}">${s}</span>`;

  /* ---------- gráficos ---------- */
  const niceMax = v => { const m = 10 ** Math.floor(Math.log10(v)); const n = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(x => x * m >= v); return n * m; };
  function columns(o) {
    const W = o.w, H = o.h, L = o.left || 56, B = 30, T = 18, ih = H - B - T, iw = W - L - 6;
    const max = o.max || niceMax(Math.max(...o.vals)), g = iw / o.labels.length, bw = Math.min(o.bw || 46, g - 18);
    const fmt = o.fmt || num;
    let s = `<svg class="ch" viewBox="0 0 ${W} ${H}" role="img">`;
    [0, .5, 1].forEach(k => { const yy = T + ih - ih * k; s += `<line class="gl" x1="${L}" x2="${W}" y1="${yy}" y2="${yy}"/><text class="ax" x="${L - 10}" y="${yy + 5}" text-anchor="end">${k ? fmt(max * k) : '0'}</text>`; });
    o.labels.forEach((m, i) => {
      const cx = L + g * i + g / 2, v = o.vals[i], h = Math.max(1, v / max * ih), x = cx - bw / 2, y0 = T + ih;
      s += `<text class="ax ${o.hl === i ? 'hl' : ''}" x="${cx}" y="${H - 7}" text-anchor="middle">${m}</text>`;
      s += `<path class="bar ${o.hl === i ? 'hl' : ''} b${i}" data-o="${cx} ${y0}" d="M${x},${y0}V${y0 - h + 4}q0,-4 4,-4H${x + bw - 4}q4,0 4,4V${y0}Z"/>`;
      if (o.top) s += `<text class="vt b${i}" x="${cx}" y="${y0 - h - 8}" text-anchor="middle">${o.top(v)}</text>`;
      s += `<rect class="hit" x="${cx - g / 2}" y="${T}" width="${g}" height="${ih}" data-tip="<b>${m}</b><br>${(o.tip || fmt)(v)}"/>`;
    });
    return s + `<line class="bl" x1="${L}" x2="${W}" y1="${T + ih}" y2="${T + ih}"/></svg>`;
  }
  /* Colunas crescem da base: a origem vem da própria conta do gráfico, não de getBBox (zero com a cena escondida) */
  function grow(tl, bars, t, st = .08, d = .5) {
    bars.forEach((b, i) => {
      const a = { scaleY: 0, svgOrigin: b.dataset.o }, z = { scaleY: 1, svgOrigin: b.dataset.o, duration: d, ease: 'power3.out' };
      if (tl) tl.fromTo(b, a, z, t + i * st); else gsap.fromTo(b, a, Object.assign(z, { delay: i * st }));
    });
  }
  const hbars = (rows, o = {}) => {
    const max = o.max || Math.max(...rows.map(r => r[1]));
    return `<div class="hb">${rows.map(r => `<div class="hb-r"><span class="hb-l">${r[0]}</span><span class="hb-t"><i style="width:${(r[1] / max * 100).toFixed(1)}%"></i></span><b class="hb-v">${(o.fmt || num)(r[1])}</b></div>`).join('')}</div>`;
  };

  /* ---------- celular e WhatsApp ---------- */
  const phone = (inner, cls = '') => `<div class="phone ${cls}"><div class="ph-notch"></div><div class="ph-s">${inner}</div></div>`;
  const phTop = (r = 'wifi') => `<div class="ph-top"><img src="assets/img/logo-app.png" alt=""><span>${fa(r)}</span></div>`;
  const tick = '<svg class="wa-tick" viewBox="0 0 18 11"><path d="M1 6l3 3 6-7M7 9l1 1 7-8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const waTxt = t => t.replace(/\*([^*]+)\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  function bubble(m) {
    const at = m.anexo ? `<div class="wa-att">${fa(m.anexo[0])}<span><b>${m.anexo[1]}</b><small>${m.anexo[2] || ''}</small></span></div>` : '';
    const bt = m.botao ? `<span class="wa-bt">${fa('seta')}${m.botao}</span>` : '';
    return `<div class="wa-m ${m.de || ''}">${at}<p>${waTxt(m.txt)}</p><span class="wa-h">${m.hora}${m.de === 'out' ? tick : ''}</span>${bt}</div>`;
  }
  const waHead = (nome, sub) => `<div class="wa-hd"><span class="wa-av">${fa('folha')}</span><span><b>${nome}</b><small>${fa('ok')}${sub}</small></span>${wa('wa-lg')}</div>`;

  /* ---------- confirmação animada (a mesma do HidroLog) ---------- */
  const feito = (id = 'feito') => `<div class="feito" id="${id}"><div class="feito-c"><svg viewBox="0 0 52 52"><circle class="circ" cx="26" cy="26" r="24" pathLength="1"/><path class="marca-v" d="M15 27 l7 7 l15 -15" pathLength="1"/></svg><b></b><span></span></div></div>`;
  function feitoIn(tl, root, t, titulo, texto, id = 'feito', dur = 1.5) {
    const f = q(root, '#' + id);
    flip(tl, t, on => { if (on) { q(f, 'b').textContent = titulo; q(f, 'span').textContent = texto || ''; } });
    tl.fromTo(f, { autoAlpha: 0 }, { autoAlpha: 1, duration: .18, immediateRender: false }, t);
    tl.fromTo(q(f, '.feito-c'), { scale: .9 }, { scale: 1, duration: .3, ease: 'back.out(2)', immediateRender: false }, t);
    tl.fromTo(q(f, '.circ'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .38, ease: 'power2.out', immediateRender: false }, t + .05);
    tl.fromTo(q(f, '.marca-v'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .26, ease: 'power2.out', immediateRender: false }, t + .32);
    tl.to(f, { autoAlpha: 0, duration: .2 }, t + dur);
    return t + dur + .2;
  }
  function flash(root, titulo, texto, id = 'feito') {
    const f = q(root, '#' + id);
    if (!f) return;
    q(f, 'b').textContent = titulo; q(f, 'span').textContent = texto || '';
    gsap.killTweensOf([f, q(f, '.circ'), q(f, '.marca-v')]);
    gsap.set(f, { autoAlpha: 1 });
    gsap.fromTo(q(f, '.circ'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .38, ease: 'power2.out' });
    gsap.fromTo(q(f, '.marca-v'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .26, delay: .28, ease: 'power2.out' });
    gsap.to(f, { autoAlpha: 0, duration: .2, delay: 1.4 });
  }

  /* ---------- animação ---------- */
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
  /* Entrada de um grupo: começa escondido e sobe no tempo t */
  function rise(tl, els, t, o = {}) {
    const a = [].concat(els).filter(Boolean);
    if (!a.length) return;
    tl.fromTo(a, { autoAlpha: 0, y: o.y === undefined ? 16 : o.y, x: o.x || 0 }, { autoAlpha: 1, y: 0, x: 0, duration: o.d || .5, stagger: o.st || .07, ease: 'power3.out', immediateRender: true }, t);
  }
  function flip(tl, t, apply) {
    const o = { v: 0 };
    tl.to(o, { v: 1, duration: .001, ease: 'none', onUpdate() { apply(o.v >= 1); } }, t);
  }
  const text = (tl, el, a, b, t) => flip(tl, t, on => { el.textContent = on ? b : a; });
  const html = (tl, el, a, b, t) => flip(tl, t, on => { el.innerHTML = on ? b : a; });
  const cls = (tl, el, c, t, off) => flip(tl, t, on => [].concat(el).forEach(e => e && e.classList.toggle(c, off ? !on : on)));
  const status = (tl, el, a, b, t) => flip(tl, t, on => { const s = on ? b : a; el.className = 'selo ' + (D.STATUS_CLS[s] || 'cinza'); el.textContent = s; });
  function beat(tl, root, i, t) {
    const li = qa(root, '.beats li');
    flip(tl, t, on => li.forEach((e, n) => {
      if (n === i) e.classList.toggle('on', on);
      if (n === i - 1) e.classList.toggle('on', !on);
    }));
  }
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
  function arrive(tl, el, t) {
    tl.fromTo(el, { autoAlpha: 0, backgroundColor: 'rgba(16,185,129,.2)' }, { autoAlpha: 1, backgroundColor: 'rgba(16,185,129,0)', duration: 1.3, immediateRender: true }, t);
  }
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
      go(tl, sel, t, d = .6) { this.move(tl, sel, t, d); this.click(tl, sel, t + d); return t + d + .2; }
    };
  }
  function fit(root) {
    qa(root, '.fit').forEach(f => {
      const box = f.parentElement, w = +f.dataset.w, h = +f.dataset.h;
      const s = Math.min(box.clientWidth / w, box.clientHeight / h, +f.dataset.max || 1.12);
      f.style.width = w + 'px'; f.style.height = h + 'px';
      f.style.transform = `translate(${-w * s / 2}px,${-h * s / 2}px) scale(${s})`;
      f.style.setProperty('--s', s);
    });
  }
  const fitWrap = (w, h, inner, max) => `<div class="fit" data-w="${w}" data-h="${h}" ${max ? `data-max="${max}"` : ''}><div class="fit-in">${inner}</div></div>`;
  function live(tl, root, sel, fn, ev = 'click') {
    qa(root, sel).forEach((e, i) => {
      e.setAttribute('data-live', '');
      e.addEventListener(ev, x => { if (tl.progress() >= .999) fn(e, i, x); });
    });
  }

  return { q, qa, brl, brl0, num, dec, pct, I, fa, wa, app, ABAS, head, beats, marca, tag, columns, grow, hbars, phone, phTop, bubble, waHead, waTxt, feito, feitoIn, flash,
    drift, splitLetters, railIn, rise, flip, text, html, cls, status, beat, step, type, count, arrive, cursor, fit, fitWrap, live, cursorHtml };
})();
