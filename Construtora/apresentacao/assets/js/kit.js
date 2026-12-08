/* Componentes compartilhados e utilitários de animação.
   Toda mudança visual passa por uma linha do tempo do GSAP, para que pausar,
   voltar e pular etapas funcione sem estado escondido. */
window.Kit = (function () {
  const q = (r, s) => r.querySelector(s);
  const qa = (r, s) => Array.from(r.querySelectorAll(s));

  /* ---------- formatos ---------- */
  const brl = v => (v < 0 ? '−' : '') + 'R$ ' + Math.abs(Math.round(v)).toLocaleString('pt-BR');
  const brl2 = v => 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const mi = v => (v < 0 ? '−' : '') + 'R$ ' + (Math.abs(v) / 1e6).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' mi';
  const mil = v => (v < 0 ? '−' : '') + 'R$ ' + Math.round(Math.abs(v) / 1e3).toLocaleString('pt-BR') + ' mil';
  const num = v => Math.round(v).toLocaleString('pt-BR');
  const pct = v => (v * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%';

  /* ---------- casca do software ---------- */
  const NAV = [
    ['painel', '', 'Painel geral'],
    ['obras', '', 'Obras'],
    ['fin', '', 'Financeiro'],
    ['custos', '', 'Orçamento e custos'],
    ['compras', '', 'Compras'],
    ['estoque', '', 'Materiais e estoque'],
    ['equipe', '', 'Equipe e acessos'],
    ['aprov', '', 'Aprovações'],
    ['rel', '', 'Relatórios']
  ];
  const cursorHtml = `<svg class="cursor" viewBox="0 0 26 30"><path d="M3 2l18 15-8.2.8 4.8 9.3-4 2-4.7-9.5L3 25z" fill="#252525" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg><div class="ripple"></div>`;

  function app(o, inner) {
    const u = o.user || D.P.dir;
    return `<div class="app">
      <aside class="a-side">
        <div class="a-logo"><span>Sua marca</span></div>
        ${NAV.map(n => `<div class="a-nav ${n[0] === o.active ? 'on' : ''}"><i class="fa">${n[1]}</i><span>${n[2]}</span>${n[0] === 'aprov' ? `<b class="a-badge">${o.pend === undefined ? 3 : o.pend}</b>` : ''}</div>`).join('')}
      </aside>
      <div class="a-top">
        <div class="a-crumb">${o.crumb || ''}</div>
        <span class="a-demo"><i class="fa"></i>Dados ilustrativos</span>
        <span class="a-bell"><i class="fa"></i></span>
        <div class="a-user"><span class="avatar">${u.ini}</span><span><b>${u.nome}</b><small>${u.perfil}</small></span></div>
      </div>
      <div class="a-main">${inner}${cursorHtml}</div></div>`;
  }

  function head(kicker, title, sub) {
    return `<div class="kicker">${kicker}</div><h2 class="t">${title}</h2>${sub ? `<p class="sub">${sub}</p>` : ''}`;
  }
  const beats = arr => `<ol class="beats">${arr.map(b => `<li>${b}</li>`).join('')}</ol>`;

  const STATUS = { 'Em andamento': ['', ''], 'Em atenção': ['warn', ''], 'Acima do orçado': ['bad', ''] };
  const status = s => `<span class="tag ${STATUS[s][0]}"><i class="fa">${STATUS[s][1]}</i>${s}</span>`;

  /* Barra do orçamento. A moldura é o orçado; sólido é realizado, hachura é comprometido.
     Quando o total passa do orçado, a moldura recua e o excedente aparece em vermelho. */
  function bud(o, cls) {
    const base = Math.max(o.orc, o.real + o.comp);
    const w = v => (v / base * 100).toFixed(2) + '%';
    const over = Math.max(0, o.real + o.comp - o.orc);
    return `<div class="bud ${cls || ''}" data-tip="<b>${o.nome || 'Consolidado'}</b><br>Orçado ${brl(o.orc)}<br>Realizado ${brl(o.real)}<br>Comprometido ${brl(o.comp)}">
      <span class="bf" style="width:${w(o.orc)}"></span>
      <i class="br" style="width:${w(o.real)}"></i><i class="bc" style="width:${w(o.comp - over)}"></i>${over ? `<i class="bo" style="width:${w(over)}"></i>` : ''}</div>`;
  }
  const budLegend = `<div class="legend"><span><i class="k r"></i>Realizado</span><span><i class="k c"></i>Comprometido</span><span><i class="k f"></i>Orçado</span></div>`;

  /* ---------- gráficos SVG ---------- */
  const niceMax = v => { const m = 10 ** Math.floor(Math.log10(v)); const n = [1, 2, 2.5, 3, 4, 5, 8, 10].find(x => x * m >= v); return n * m; };

  function columns(o) {
    const W = o.w, H = o.h, L = 62, B = 30, T = 12, ih = H - B - T, iw = W - L - 6;
    const max = o.max || niceMax(Math.max(...o.series.flatMap(s => s.vals)));
    const y = v => T + ih - v / max * ih;
    const g = iw / o.labels.length, bw = Math.min(30, (g - 22) / o.series.length - 2);
    const fmt = o.fmt || (v => (v / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mi');
    let s = `<svg class="ch" viewBox="0 0 ${W} ${H}" role="img">`;
    [0, .5, 1].forEach(k => { const yy = y(max * k); s += `<line class="gl" x1="${L}" x2="${W}" y1="${yy}" y2="${yy}"/><text class="ax" x="${L - 12}" y="${yy + 5}" text-anchor="end">${k ? fmt(max * k) : '0'}</text>`; });
    o.labels.forEach((m, i) => {
      const cx = L + g * i + g / 2, tot = o.series.length * bw + (o.series.length - 1) * 3;
      s += `<text class="ax" x="${cx}" y="${H - 6}" text-anchor="middle">${m}</text>`;
      o.series.forEach((se, k) => {
        const v = se.vals[i], x = cx - tot / 2 + k * (bw + 3), h = Math.max(1, v / max * ih), yy = T + ih - h;
        s += `<path class="bar ${se.cls}" d="M${x},${T + ih}V${yy + 4}q0,-4 4,-4H${x + bw - 4}q4,0 4,4V${T + ih}Z"/>`;
      });
      s += `<rect class="hit" x="${cx - g / 2}" y="${T}" width="${g}" height="${ih}" data-tip="<b>${m}</b><br>${o.series.map(se => `${se.name}: R$ ${num(se.vals[i])} mil`).join('<br>')}"/>`;
    });
    return s + `<line class="bl" x1="${L}" x2="${W}" y1="${T + ih}" y2="${T + ih}"/></svg>`;
  }

  function line(o) {
    const W = o.w, H = o.h, L = 62, B = 30, T = 16, ih = H - B - T, iw = W - L - 24;
    const max = o.max || niceMax(Math.max(...o.vals));
    const x = i => L + iw * i / (o.vals.length - 1), y = v => T + ih - v / max * ih;
    let s = `<svg class="ch" viewBox="0 0 ${W} ${H}" role="img">`;
    [0, .5, 1].forEach(k => { const yy = y(max * k); s += `<line class="gl" x1="${L}" x2="${W}" y1="${yy}" y2="${yy}"/><text class="ax" x="${L - 12}" y="${yy + 5}" text-anchor="end">${k ? mi(max * k).replace('R$ ', '').replace(',00', '') : '0'}</text>`; });
    o.labels.forEach((m, i) => { s += `<text class="ax" x="${x(i)}" y="${H - 6}" text-anchor="middle">${m}</text>`; });
    const d = o.vals.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
    s += `<path class="ln" pathLength="1" d="${d}"/>`;
    o.vals.forEach((v, i) => {
      s += `<circle class="pt" cx="${x(i)}" cy="${y(v)}" r="5"/><rect class="hit" x="${x(i) - iw / o.vals.length / 2}" y="${T}" width="${iw / o.vals.length}" height="${ih}" data-tip="<b>${o.labels[i]}</b><br>Saldo: ${brl(v)}"/>`;
    });
    return s + '</svg>';
  }

  /* ---------- animação ---------- */
  function railIn(tl, root, t = .15) {
    tl.fromTo(qa(root, '.kicker,h2.t,p.sub'), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .7, stagger: .1, ease: 'power4.out' }, t);
    const b = qa(root, '.beats li');
    if (b.length) tl.fromTo(b, { opacity: 0 }, { opacity: 1, duration: .4, stagger: .06, ease: 'power2.out' }, t + .35);
    const f = q(root, '.fit-in');
    if (f) tl.fromTo(f, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: .85, ease: 'power4.out' }, t + .2);
  }

  /* Alterna um estado de forma reversível: funciona ao avançar, voltar e saltar. */
  function flip(tl, t, apply) {
    const o = { v: 0 };
    tl.to(o, { v: 1, duration: .001, ease: 'none', onUpdate() { apply(o.v >= 1); } }, t);
  }
  const text = (tl, el, a, b, t) => flip(tl, t, on => { el.textContent = on ? b : a; });
  const cls = (tl, el, c, t, off) => flip(tl, t, on => el.classList.toggle(c, off ? !on : on));

  function beat(tl, root, i, t) {
    const li = qa(root, '.beats li');
    flip(tl, t, on => li.forEach((e, n) => {
      if (n === i) e.classList.toggle('on', on);
      if (n === i - 1) e.classList.toggle('on', !on);
    }));
  }

  /* Abre uma etapa: rótulo, destaque na lista lateral */
  function step(tl, root, i, t) {
    if (i > 0) tl.addLabel('e' + i, t);
    beat(tl, root, i, t);
  }

  function type(tl, el, str, t, cps = 30) {
    const o = { n: 0 }, d = str.length / cps;
    tl.to(o, { n: str.length, duration: d, ease: 'none', onUpdate() { el.textContent = str.slice(0, Math.round(o.n)); } }, t);
    return t + d;
  }

  function count(tl, el, to, t, d = 1.3, fmt = num, from = 0) {
    const o = { v: from };
    el.textContent = fmt(from);
    tl.to(o, { v: to, duration: d, ease: 'power3.out', onUpdate() { el.textContent = fmt(o.v); } }, t);
  }

  /* Cursor demonstrativo: posições relativas a .a-main */
  function cursor(root) {
    const c = q(root, '.cursor'), r = q(root, '.ripple'), host = c.parentElement;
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
  function live(tl, root, sel, fn) {
    qa(root, sel).forEach((e, i) => {
      e.setAttribute('data-live', '');
      e.addEventListener('click', ev => { if (tl.progress() >= .999) fn(e, i, ev); });
    });
  }

  return { q, qa, brl, brl2, mi, mil, num, pct, app, head, beats, status, bud, budLegend, columns, line, railIn, flip, text, cls, beat, step, type, count, cursor, fit, fitWrap, live };
})();
