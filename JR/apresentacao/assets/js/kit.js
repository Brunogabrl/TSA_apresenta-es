/* Componentes compartilhados das cenas e utilitários de animação.
   Toda mudança visual passa por uma linha do tempo do GSAP, para que pausar,
   voltar e pular etapas funcione sem estado escondido. */
window.Kit = (function () {
  const q = (r, s) => r.querySelector(s);
  const qa = (r, s) => Array.from(r.querySelectorAll(s));

  const NAV = [
    ['portal', '', 'Portal do funcionário'],
    ['req', '', 'Requisições'],
    ['compras', '', 'Central de compras'],
    ['forn', '', 'Fornecedores'],
    ['estoque', '', 'Estoque central'],
    ['gestao', '', 'Indicadores']
  ];

  function app(o, inner) {
    const u = o.user || D.P.func;
    return `<div class="app ${o.wide ? 'wide' : ''}">
      <aside class="a-side"><div class="a-logo">${o.wide ? '<i class="fa">\uf0c9</i>' : '<img src="assets/img/logo-jr-ramos.png" alt="">'}</div>
      ${NAV.map(n => `<div class="a-nav ${n[0] === o.active ? 'on' : ''}"><i class="fa">${n[1]}</i><span>${n[2]}</span></div>`).join('')}</aside>
      <div class="a-top"><div class="a-crumb">${o.crumb || ''}</div><span class="a-demo">Dados ilustrativos</span>
      <div class="a-user"><span class="avatar">${u.ini}</span>${u.nome}</div></div>
      <div class="a-main">${inner}${cursorHtml}</div></div>`;
  }

  const cursorHtml = `<svg class="cursor" viewBox="0 0 26 30"><path d="M3 2l18 15-8.2.8 4.8 9.3-4 2-4.7-9.5L3 25z" fill="#171717" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg><div class="ripple"></div>`;

  function head(kicker, title, sub, big) {
    return `<div class="kicker">${kicker}</div><h2 class="t ${big ? 'big' : ''}">${title}</h2>${sub ? `<p class="sub">${sub}</p>` : ''}`;
  }

  function beats(arr) { return `<ul class="beats">${arr.map(b => `<li>${b}</li>`).join('')}</ul>`; }

  /* Entrada padrão do trilho lateral */
  function railIn(tl, root, t = .15) {
    tl.fromTo(qa(root, '.kicker,h2.t,p.sub'), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .7, stagger: .1, ease: 'power3.out' }, t);
    const b = qa(root, '.beats li');
    if (b.length) tl.fromTo(b, { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: .45, stagger: .06, ease: 'power3.out' }, t + .35);
    const f = q(root, '.fit-in');
    if (f) tl.fromTo(f, { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: .85, ease: 'power3.out' }, t + .2);
  }

  /* Alterna um valor de forma reversível: funciona ao avançar, voltar e saltar. */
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

  function type(tl, el, str, t, cps = 34) {
    const o = { n: 0 }, d = str.length / cps;
    tl.to(o, { n: str.length, duration: d, ease: 'none', onUpdate() { el.textContent = str.slice(0, Math.round(o.n)); } }, t);
    return t + d;
  }

  function count(tl, el, to, t, d = 1.3, fmt = v => Math.round(v).toLocaleString('pt-BR'), from = 0) {
    const o = { v: from };
    el.textContent = fmt(from);
    tl.to(o, { v: to, duration: d, ease: 'power3.out', onUpdate() { el.textContent = fmt(o.v); } }, t);
  }

  /* Cursor: posições relativas a .a-main */
  function cursor(root) {
    const c = q(root, '.cursor'), r = q(root, '.ripple'), host = c.parentElement;
    const at = sel => {
      const el = typeof sel === 'string' ? q(root, sel) : sel;
      const a = host.getBoundingClientRect(), b = el.getBoundingClientRect();
      const k = a.width / host.offsetWidth || 1;
      return [(b.left - a.left + b.width / 2) / k, (b.top - a.top + b.height / 2) / k];
    };
    return {
      show(tl, t, x = 900, y = 640) { tl.set(c, { x, y }, t - .01); tl.to(c, { opacity: 1, duration: .25 }, t); },
      hide(tl, t) { tl.to(c, { opacity: 0, duration: .2 }, t); },
      move(tl, sel, t, d = .6) { const p = Array.isArray(sel) ? sel : at(sel); tl.to(c, { x: p[0], y: p[1], duration: d, ease: 'power2.inOut' }, t); return p; },
      click(tl, sel, t) {
        const p = Array.isArray(sel) ? sel : at(sel);
        tl.fromTo(c, { scale: 1 }, { scale: .86, duration: .09, yoyo: true, repeat: 1, ease: 'power1.inOut' }, t);
        tl.fromTo(r, { x: p[0], y: p[1], opacity: .75, scale: .3 }, { x: p[0], y: p[1], opacity: 0, scale: 1.5, duration: .5, ease: 'power2.out', immediateRender: false }, t);
      }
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

  /* Mundo isométrico estático, com camada de sobreposição em coordenadas de mundo */
  function worldSvg(o = {}) {
    const w = Iso.world(), b = Iso.BOUNDS;
    const vb = o.vb || [b.x, b.y, b.w, b.h];
    return `<svg class="world" viewBox="${vb.join(' ')}" preserveAspectRatio="${o.par || 'xMidYMid slice'}" aria-hidden="true">${w.defs}
      <defs><linearGradient id="grad" gradientUnits="userSpaceOnUse" x1="-2000" y1="0" x2="2000" y2="0"><stop offset="0" stop-color="#00D862"/><stop offset=".4" stop-color="#00A651"/><stop offset=".7" stop-color="#0066CC"/><stop offset="1" stop-color="#1E3A8A"/></linearGradient></defs>
      <g class="w-base">${w.ground}${w.build}${w.front}</g><g class="w-over">${o.over || ''}</g></svg>`;
  }

  function video(name, cls) {
    return `<video class="${cls || ''}" muted loop playsinline autoplay poster="assets/video/${name}-poster.jpg"><source src="assets/video/${name}.webm" type="video/webm"><source src="assets/video/${name}.mp4" type="video/mp4"></video>`;
  }

  const hexAlpha = (v, n = 2) => v.toFixed(n).replace('.', ',');

  return { q, qa, app, head, beats, railIn, flip, text, cls, beat, type, count, cursor, fit, fitWrap, worldSvg, video, hexAlpha };
})();
