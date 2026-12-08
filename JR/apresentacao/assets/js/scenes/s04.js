/* Cena 04: a solução. Seis módulos ligados em um único ciclo. */
Deck.add({
  n: 4, title: 'A solução proposta', icon: '', brand: 'A solução', film: 'transicao', loud: true, hold: 5,
  mount(el) {
    const M = [
      ['', 'Portal do funcionário', 'Solicitar e acompanhar'],
      ['', 'Requisições de compra', 'Padrão e numeração'],
      ['', 'Central de compras', 'Fluxo em um só painel'],
      ['', 'Fornecedores e cotações', 'Base e comparação'],
      ['', 'Estoque central', 'Saldos e distribuição'],
      ['', 'Gestão e indicadores', 'Visão para decidir']
    ];
    const cx = 640, cy = 410, rx = 462, ry = 306;
    const pos = M.map((m, i) => { const b = (-120 + i * 60) * Math.PI / 180; return [cx + rx * Math.cos(b), cy + ry * Math.sin(b)]; });
    let ring = '';
    pos.forEach((p, i) => { ring += `<line class="spoke" x1="${cx}" y1="${cy}" x2="${p[0]}" y2="${p[1]}" stroke="#DCE2EA" stroke-width="2"/>`; });
    const loop = `M${pos[0]}` + pos.slice(1).map(p => `L${p}`).join('') + 'Z';
    ring += `<path id="s4loop" d="${loop}" fill="none" stroke="url(#s4g)" stroke-width="4" stroke-linejoin="round"/>`;
    el.innerHTML = `<div class="lay-rail"><div class="rail">${Kit.head('A solução proposta', 'Uma plataforma <em>centralizada.</em>', 'Cada etapa alimenta a seguinte, sem retrabalho e sem perda de informação.')}
      <p class="msg">Uma única plataforma para acompanhar o ciclo completo de suprimentos.</p></div>
      <div class="fitbox">${Kit.fitWrap(1280, 820, `<div class="s4-hub">
      <svg viewBox="0 0 1280 820"><defs><linearGradient id="s4g" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#00D862"/><stop offset=".35" stop-color="#00A651"/><stop offset=".75" stop-color="#0066CC"/><stop offset="1" stop-color="#1E3A8A"/></linearGradient></defs>${ring}<circle id="s4dot" r="10" fill="#fff" stroke="#00A651" stroke-width="5"/></svg>
      <div class="s4-core"><img src="assets/img/logo-jr-ramos.png" alt="JR Ramos"><span>Plataforma de suprimentos</span></div>
      ${M.map((m, i) => `<div class="s4-mod" style="left:${pos[i][0] - 142}px;top:${pos[i][1] - 56}px"><b>${i + 1}</b><i class="fa">${m[0]}</i><div><h3>${m[1]}</h3><p>${m[2]}</p></div></div>`).join('')}
      </div>`, 1.15)}</div></div>`;
  },
  anim(tl, el) {
    const { q, qa } = Kit;
    Kit.railIn(tl, el, .1);
    tl.fromTo(q(el, '.msg'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, 4.2);
    tl.fromTo(q(el, '.s4-core'), { opacity: 0, scale: .8 }, { opacity: 1, scale: 1, duration: .8, ease: 'back.out(1.6)' }, .5);
    tl.fromTo(qa(el, '.spoke'), { opacity: 0 }, { opacity: 1, duration: .4, stagger: .1 }, .9);
    tl.fromTo(qa(el, '.s4-mod'), { opacity: 0, y: 26, scale: .92 }, { opacity: 1, y: 0, scale: 1, duration: .6, stagger: .16, ease: 'back.out(1.5)' }, 1);
    tl.addLabel('b1', 2.3);
    const loop = q(el, '#s4loop'), L = loop.getTotalLength(), dot = q(el, '#s4dot');
    loop.style.strokeDasharray = L;
    tl.fromTo(loop, { strokeDashoffset: L }, { strokeDashoffset: 0, duration: 3, ease: 'none' }, 2.4);
    const o = { t: 0 }, put = () => { const m = loop.getPointAtLength(o.t * L); dot.setAttribute('cx', m.x); dot.setAttribute('cy', m.y); };
    put();
    tl.fromTo(dot, { opacity: 0 }, { opacity: 1, duration: .2 }, 2.3);
    tl.to(o, { t: 2, duration: 6, ease: 'none', onUpdate() { const v = o.t % 1; const m = loop.getPointAtLength(v * L); dot.setAttribute('cx', m.x); dot.setAttribute('cy', m.y); } }, 2.4);
    qa(el, '.s4-mod').forEach((m, i) => {
      tl.fromTo(m, { boxShadow: '0 10px 30px -12px rgba(16,24,40,.14)', borderColor: '#E4E8EE' }, { boxShadow: '0 16px 36px -14px rgba(0,166,81,.5)', borderColor: '#00A651', duration: .25, yoyo: true, repeat: 1 }, 2.4 + i * .5);
    });
  }
});
