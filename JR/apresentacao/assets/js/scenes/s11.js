/* Cena 11: painel gerencial. Todos os números são ilustrativos. */
Deck.add({
  n: 11, title: 'Visão gerencial', icon: '', brand: 'A visão gerencial', hold: 6,
  mount(el) {
    const X = D.DASH, brl0 = v => D.brl(v).replace(/,\d{2}$/, '');
    const W = 560, H = 390, m = { l: 46, r: 16, t: 14, b: 30 }, mx = 40;
    const xs = i => m.l + i * (W - m.l - m.r) / (X.mes.length - 1), ys = v => H - m.b - v / mx * (H - m.t - m.b);
    let g = '';
    [0, 10, 20, 30, 40].forEach(v => { g += `<line x1="${m.l}" x2="${W - m.r}" y1="${ys(v)}" y2="${ys(v)}" stroke="#EEF1F5"/><text x="${m.l - 9}" y="${ys(v) + 4}" text-anchor="end" font-size="13" fill="#6B7280">${v}</text>`; });
    const line = X.mes.map((d, i) => `${i ? 'L' : 'M'}${xs(i)} ${ys(d[1])}`).join('');
    const area = `${line}L${xs(5)} ${ys(0)}L${xs(0)} ${ys(0)}Z`;
    const lab = X.mes.map((d, i) => `<text x="${xs(i)}" y="${H - 8}" text-anchor="middle" font-size="13" fill="#6B7280">${d[0]}</text>`).join('');
    const dots = X.mes.map((d, i) => `<circle class="dot" cx="${xs(i)}" cy="${ys(d[1])}" r="5" fill="#0066CC" stroke="#fff" stroke-width="2"/><rect class="hit" data-tip="${d[0]}: R$ ${Kit.hexAlpha(d[1], 1)} mil" x="${xs(i) - 42}" y="${m.t}" width="84" height="${H - m.t - m.b}" fill="transparent"/>`).join('');
    const last = X.mes[5];
    const svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Compras por mês, em milhares de reais, dados ilustrativos: ${X.mes.map(d => d[0] + ' ' + d[1]).join(', ')}"><title>Compras por mês</title>${g}<path class="ar" d="${area}" fill="#0066CC" opacity=".1"/><path class="ln" d="${line}" fill="none" stroke="#0066CC" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>${lab}${dots}<text class="endl" x="${xs(5) - 8}" y="${ys(last[1]) - 14}" text-anchor="end" font-size="14" font-weight="600" fill="#171717">R$ ${Kit.hexAlpha(last[1], 1)} mil</text></svg>`;
    const hb = (arr, fmt, c) => { const M = Math.max(...arr.map(a => a[1])); return `<div class="hb">${arr.map(a => `<span>${a[0]}</span><u class="${c || ''}" data-p="${a[1] / M}" data-tip="${a[0]}: ${fmt(a[1])}" style="width:${a[1] / M * 100}%"></u><span class="v">${fmt(a[1])}</span>`).join('')}</div>`; };
    const kp = X.kpis.map((k, i) => `<div class="card s11-kp"><small><i class="fa">${k.ic}</i>${k.k}</small><b class="kv" data-v="${k.v}" data-f="${k.fmt || ''}">0</b></div>`).join('') + `<div class="card s11-kp"><small><i class="fa"></i>Abaixo do mínimo</small><b class="kv" data-v="3">0</b></div>`;
    const board = `<div class="a-h" style="margin-bottom:12px"><h3>Painel de suprimentos</h3><span class="chip" style="margin-left:6px">Período: <b>últimos 6 meses</b></span></div>
     <div class="s11-k">${kp}</div>
     <div class="s11-g"><div class="card s11-c" style="grid-row:1/3"><h4>Compras por mês</h4><small>R$ mil</small>${svg}</div>
     <div class="card s11-c"><h4>Compras por unidade</h4><small>No período</small>${hb(X.unidade, brl0).replace(/Unidade Operacional/g, 'Unidade Op.')}</div>
     <div class="card s11-c"><h4>Gastos por categoria</h4><small>No período</small>${hb(X.categoria, brl0)}</div>
     <div class="card s11-c"><h4>Fornecedores com mais pedidos</h4><small>Quantidade de pedidos</small>${hb(X.forn, v => v, 'g')}</div>
     <div class="card s11-c"><h4>Materiais abaixo do mínimo</h4><small>Saldo atual e mínimo</small><div style="margin-top:6px">${X.abaixo.map(a => `<div class="low"><span>${a[0]}</span><span class="tag bad"><i class="fa"></i>${a[1]} de ${a[2]} ${a[3]}</span></div>`).join('')}</div></div></div>
     <div class="tip"></div>`;
    el.innerHTML = `<div class="lay-top"><div class="lt-h"><div>${Kit.head('Visão gerencial', 'Mais visibilidade para acompanhar a operação e <em>apoiar decisões.</em>', '')}</div><span class="tag warn" style="height:34px;font-size:16px;padding:0 15px"><i class="fa"></i>Todos os números são ilustrativos</span></div>
      <div class="fitbox">${Kit.fitWrap(1776, 800, Kit.app({ wide: 1, active: 'gestao', crumb: 'Gestão / <b>Indicadores</b>', user: D.P.gerencia }, board), 1.05)}</div></div>`;
  },
  anim(tl, el) {
    const { q, qa } = Kit;
    Kit.railIn(tl, el, .1);
    tl.fromTo(qa(el, '.s11-kp'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .4, stagger: .08, ease: 'power3.out' }, .55);
    qa(el, '.kv').forEach((e, i) => Kit.count(tl, e, +e.dataset.v, .7 + i * .08, 1.5, e.dataset.f ? v => D.brl(Math.round(v)).replace(/,\d{2}$/, '') : undefined));
    tl.addLabel('b1', 2.4);
    const cards = qa(el, '.s11-c');
    tl.fromTo(cards[0], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .45, ease: 'power3.out' }, 2.4);
    tl.addLabel('b2', 4.4);
    tl.fromTo(cards.slice(1), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .45, stagger: .1, ease: 'power3.out' }, 4.4);
    const ln = q(el, '.ln'), L = ln.getTotalLength();
    ln.style.strokeDasharray = L;
    tl.fromTo(ln, { strokeDashoffset: L }, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' }, 2.6);
    tl.fromTo(q(el, '.ar'), { opacity: 0 }, { opacity: .1, duration: .7 }, 3.3);
    tl.fromTo(qa(el, '.dot'), { opacity: 0, scale: 0, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: .3, stagger: .22, ease: 'back.out(2.5)' }, 2.6);
    tl.fromTo(q(el, '.endl'), { opacity: 0 }, { opacity: 1, duration: .4 }, 4);
    tl.fromTo(qa(el, '.hb u'), { scaleX: 0 }, { scaleX: 1, duration: .7, stagger: .04, ease: 'power3.out' }, 4.5);
    tl.to({}, { duration: .1 }, 6);
    // dica ao passar o mouse
    const tip = q(el, '.tip'), host = tip.parentElement;
    host.addEventListener('mousemove', e => {
      const t = e.target.closest && e.target.closest('[data-tip]');
      if (!t) { tip.style.opacity = 0; return; }
      const r = host.getBoundingClientRect(), k = r.width / host.offsetWidth;
      tip.textContent = t.dataset.tip; tip.style.opacity = 1;
      tip.style.left = (e.clientX - r.left) / k + 12 + 'px'; tip.style.top = (e.clientY - r.top) / k - 34 + 'px';
    });
    host.addEventListener('mouseleave', () => { tip.style.opacity = 0; });
  }
});
