/* Cena 04: painel geral. Tela cheia, como o dia a dia de quem dirige a empresa. */
Deck.add({
  n: 4, title: 'Visão geral da plataforma', icon: '', hold: 6,
  mount(el) {
    const { brl, mi, app, head, beats, fitWrap, columns, bud, status, budLegend, pct } = Kit;
    const T = D.TOT, last = D.MESES.length - 1, G = D.COMPRA;
    const kpis = [
      ['Saldo em bancos e caixa', T.caixa, '3 contas', 1],
      ['Receitas em novembro', D.recMes[last] * 1000, 'Medições recebidas', 0],
      ['Despesas em novembro', D.despMes[last] * 1000, 'Pagamentos realizados', 0],
      ['Contas a pagar', T.pagar, 'Próximos 30 dias', 0],
      ['Contas a receber', T.receber, 'Próximos 30 dias', 0]
    ];
    const obras = D.OBRAS.map(o => `<div class="d-ob"><div class="d-ob-h"><b>${o.nome}</b>${status(o.status)}</div>${bud(o)}<div class="d-ob-f"><span>${pct(o.uso)} do orçado</span><span>Saldo ${mi(o.saldo)}</span></div></div>`).join('');
    const pend = [
      ['bad', '', 'Obra Residencial D acima do orçado', `Excedente de ${brl(-D.obra('D').saldo)}`, 'pendD'],
      ['', '', '3 aprovações aguardando', 'Compras, despesas e orçamento', ''],
      ['', '', 'CP-2291 vence em 4 dias', `${brl(D.PAGAR[0].valor)}, Obra Residencial A`, '']
    ];
    const main = `<div class="d-g">
      <div class="d-k">${kpis.map(k => `<div class="card kpi ${k[3] ? 'hero' : ''}"><span>${k[0]}</span><b data-v="${k[1]}">R$ 0</b><small>${k[2]}</small></div>`).join('')}</div>
      <div class="card d-flow"><h4>Receitas e despesas <small>últimos 6 meses</small></h4>
        <div class="legend d-leg"><span><i class="k r"></i>Receitas</span><span><i class="k c"></i>Despesas</span></div>
        ${columns({ w: 560, h: 500, labels: D.MESES, series: [{ name: 'Receitas', vals: D.recMes, cls: 's' }, { name: 'Despesas', vals: D.despMes, cls: 'h' }] })}</div>
      <div class="card d-obras"><h4>Orçamento e execução <small>${D.OBRAS.length} obras em andamento</small><span class="r mono d-com">Comprometimento ${pct(T.uso)}</span></h4>
        <div class="d-list">${obras}</div>${budLegend}</div>
      <div class="card d-pend"><h4>Alertas e pendências</h4>
        ${pend.map(p => `<div class="d-p ${p[0]} ${p[4]}"><i class="fa">${p[1]}</i><span><b>${p[2]}</b><small>${p[3]}</small></span></div>`).join('')}</div>
      <div class="modal-bg"></div>
      <div class="modal d-mod"><span class="tag bad"><i class="fa"></i>Acima do orçado</span><h3 style="margin-top:12px">Obra Residencial D</h3>
        <p class="m-sub">Onde o orçamento foi ultrapassado</p>
        <table class="tbl" style="margin-top:14px"><tr><th>Categoria</th><th class="n">Orçado</th><th class="n">Realizado + comprometido</th></tr>
        ${[0, 3].map(i => { const o = D.obra('D'); return `<tr><td><b>${D.CATS[i]}</b></td><td class="n">${brl(o.cOrc[i] * 1000)}</td><td class="n" style="color:var(--red-dark);font-weight:600">${brl((o.cReal[i] + o.cComp[i]) * 1000)}</td></tr>`; }).join('')}</table>
      </div></div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Painel geral', 'A empresa inteira, <em>em uma tela.</em>')}</div>${beats(['Indicadores financeiros', 'Evolução e orçamento', 'Alertas e pendências'])}</div>
      <div class="fitbox">${fitWrap(1792, 812, app({ active: 'painel', crumb: 'Painel geral / <b>Novembro de 2026</b>' }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const { q, qa, step, railIn, count, brl } = Kit;
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(qa(el, '.d-k .card'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .5, stagger: .07, ease: 'power3.out' }, .7);
    qa(el, '.d-k b').forEach((b, i) => count(tl, b, +b.dataset.v, .8 + i * .07, 1.4, brl));
    tl.fromTo(qa(el, '.d-flow,.d-obras,.d-pend'), { opacity: 0 }, { opacity: 1, duration: .5, stagger: .1 }, 1.5);
    tl.set(qa(el, '.d-flow .bar'), { scaleY: 0, transformOrigin: '50% 100%' }, 0);
    tl.set(qa(el, '.bud i'), { scaleX: 0 }, 0);
    tl.set(qa(el, '.d-p'), { opacity: 0 }, 0);
    tl.fromTo(qa(el, '.d-ob'), { opacity: 0 }, { opacity: 1, duration: .3, stagger: .08 }, 1.7);

    step(tl, el, 1, 3.2);
    tl.to(qa(el, '.d-flow .bar'), { scaleY: 1, duration: .7, stagger: .035, ease: 'power3.out' }, 3.3);
    tl.to(qa(el, '.bud i'), { scaleX: 1, duration: .8, stagger: .03, ease: 'power3.out' }, 3.5);

    step(tl, el, 2, 6);
    tl.to(qa(el, '.d-p'), { opacity: 1, duration: .4, stagger: .16 }, 6.1);
    const c = Kit.cursor(el);
    c.show(tl, 7);
    c.go(tl, '.pendD', 7.1, .8);
    tl.to(q(el, '.modal-bg'), { autoAlpha: 1, duration: .25 }, 8.05);
    tl.fromTo(q(el, '.d-mod'), { autoAlpha: 0, yPercent: -46 }, { autoAlpha: 1, yPercent: -50, duration: .4, ease: 'power3.out' }, 8.1);
    tl.to({}, { duration: .1 }, 11.2);
    c.hide(tl, 11);
    tl.to([q(el, '.modal-bg'), q(el, '.d-mod')], { autoAlpha: 0, duration: .25 }, 11.2);
    tl.to({}, { duration: .1 }, 11.6);
  }
});
