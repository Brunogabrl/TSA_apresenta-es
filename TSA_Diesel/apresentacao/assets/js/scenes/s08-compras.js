/* Cena 08: compras e fornecedores. O bico injetor sem saldo vira cotação, pedido e entrada de mercadoria;
   a entrada atualiza o estoque, reserva a peça para a OS 00251 e lança a conta a pagar. */
Deck.add({
  n: 8, title: 'Compras e fornecedores', icon: Kit.I.comp, hold: 7, interactive: true,
  mount(el) {
    const K = Kit, { fa, tag, brl, brl0, num, app, head, beats, fitWrap, modal, feito } = K;
    const PD = D.PEDIDO, bi = D.peca('BI-1307');
    const rep = [{ cod: 'BI-1307', desc: bi.desc, saldo: 0, min: 1, sug: 1, motivo: 'OS 00251 aguardando', urg: 1, forn: 'RD' }]
      .concat(D.REPOR.filter(r => r.cod !== 'BI-1307').map(r => ({ cod: r.cod, desc: r.desc, saldo: r.saldo, min: r.min, sug: r.sugerido, motivo: 'Abaixo do mínimo', forn: r.forn })));
    const minP = Math.min(...D.COTACAO.map(c => c.unit)), minD = Math.min(...D.COTACAO.map(c => c.dias));
    this.cot = sel => D.COTACAO.map(c => `<tr data-f="${c.forn}" data-live class="${c.forn === sel ? 'sel' : ''}"><td><span class="s8-rd"></span></td><td><b>${D.FORN[c.forn].nome}</b><small>${D.FORN[c.forn].cidade}</small></td><td class="n"><b>${brl(c.unit)}</b>${c.unit === minP ? '<small class="s8-best">menor preço</small>' : ''}</td><td class="n"><b>${c.dias} ${c.dias > 1 ? 'dias' : 'dia'}</b>${c.dias === minD ? '<small class="s8-best">menor prazo</small>' : ''}</td><td class="n">${brl0(D.FORN[c.forn].compras12)}</td></tr>`).join('');
    const fmax = Math.max(...Object.values(D.FORN).map(f => f.compras12));
    const main = `<div class="s8-g">
      <div class="card s8-rep"><h4>${fa('carrinho')}Necessidades de reposição <small class="r">geradas pelo estoque e pelas OS</small></h4>
        <table class="tbl"><tr><th>Peça</th><th class="n">Saldo · mín.</th><th class="n">Sugerido</th><th>Motivo</th></tr>
        ${rep.map(r => `<tr class="${r.urg ? 's8-u' : ''}"><td><b>${r.desc}</b><small>${r.cod} · ${D.FORN[r.forn].nome}</small></td><td class="n"><b class="low">${num(r.saldo)}</b> · ${num(r.min)}</td><td class="n"><b>${num(r.sug)}</b></td><td>${tag(r.motivo, r.urg ? 'bad' : 'warn')}</td></tr>`).join('')}</table></div>
      <div class="card s8-cot"><h4>${fa('calc')}Cotação · ${bi.desc} <small class="r">1 un · para a OS 00251</small></h4>
        <table class="tbl"><tr><th></th><th>Fornecedor</th><th class="n">Unitário</th><th class="n">Prazo</th><th class="n">Compras em 12 meses</th></tr>${this.cot('')}</table>
        <div class="s8-why">${fa('info')}<span id="s8why">Com o caminhão parado na oficina, o prazo pesa mais que a diferença de preço.</span></div>
        <div class="s8-act"><span id="s8res">Escolha um fornecedor</span><button class="btn pri" id="s8ped">${fa('enviar')}Gerar pedido</button></div></div>
      <div class="card s8-ent"><h4>${fa('caixaAberta')}Entrada de mercadoria <small class="r" id="s8dt">aguardando a nota do fornecedor</small></h4>
        <div class="s8-nf"><div><small>Pedido</small><b>${PD.n}</b></div><div><small>Nota fiscal</small><b id="s8nf">·</b></div><div><small>Fornecedor</small><b>${D.FORN[PD.forn].nome}</b></div><div><small>Valor</small><b>${brl(PD.unit)}</b></div></div>
        <div class="s8-fx">
          <div>${fa('cubos')}<span><small>Estoque BI-1307</small><b><span class="s8-a">0</span> ${fa('seta')} 1 un</b></span></div>
          <div>${fa('elo')}<span><small>Reserva</small><b>Reservado para a OS 00251</b></span></div>
          <div>${fa('fin')}<span><small>Contas a pagar</small><b>${brl(PD.unit)} · vence ${PD.venc}</b></span></div>
          <div>${fa('os')}<span><small>OS 00251</small><b>${K.tag('Em execução')}</b></span></div></div>
        <div class="s8-hist"><small>Histórico de compras</small><table class="tbl"><tr class="s8-h1"><td>17/11</td><td class="code">${PD.n}</td><td>${D.FORN.RD.nome}</td><td class="n"><b>${brl(PD.unit)}</b></td><td>${tag('Recebido', 'ok')}</td></tr>
          <tr><td>03/11</td><td class="code">PC-0139</td><td>${D.FORN.NP.nome}</td><td class="n"><b>${brl(3460)}</b></td><td>${tag('Recebido', 'ok')}</td></tr>
          <tr><td>28/10</td><td class="code">PC-0136</td><td>${D.FORN.LB.nome}</td><td class="n"><b>${brl(2860)}</b></td><td>${tag('Recebido', 'ok')}</td></tr></table></div></div>
      <div class="card s8-fo"><h4>${fa('aperto')}Fornecedores <small class="r">${Object.keys(D.FORN).length} cadastrados</small></h4>
        ${Object.values(D.FORN).map(f => `<div class="s8-fr"><span><b>${f.nome}</b><small>${f.cat} · prazo médio ${f.prazo}</small></span><i><u style="width:${f.compras12 / fmax * 100}%"></u></i><em>${K.mil(f.compras12 / 1000)}</em></div>`).join('')}</div>
      ${modal('s8m', 'Conferir entrada da nota 48.211', `${D.FORN[PD.forn].nome} · pedido ${PD.n}`, `<table class="tbl"><tr><th>Item</th><th class="n">Pedido</th><th class="n">Recebido</th><th class="n">Custo</th><th>Conferência</th></tr><tr><td><b>${bi.desc}</b><small>BI-1307 · ref. ${bi.ref}</small></td><td class="n">1</td><td class="n"><b>1</b></td><td class="n">${brl(PD.unit)}</td><td><span class="s6-ok">${fa('check')}Confere</span></td></tr></table><div class="s8-loc">${fa('armazem')}Local de guarda: <b>${bi.loc}</b> · destino: <b>OS 00251</b></div>`, `<button class="btn">Cancelar</button><button class="btn pri" id="s8ok">${fa('check')}Confirmar entrada</button>`, 700)}
      ${feito()}</div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Compras e fornecedores', 'A peça que falta vira <em>pedido, entrada e reserva.</em>')}</div>${beats(['Necessidade de reposição', 'Cotação', 'Pedido ao fornecedor', 'Entrada e efeitos'])}</div>
      <div class="fitbox">${fitWrap(1792, 840, app({ active: 'comp', crumb: 'Compras / <b>Reposição e pedidos</b>', user: D.P.est }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn, flip } = K, c = K.cursor(el), PD = D.PEDIDO;
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(qa(el, '.s8-rep tr'), { opacity: 0 }, { opacity: 1, duration: .3, stagger: .08 }, .8);
    tl.fromTo(qa(el, '.s8-fr'), { opacity: 0 }, { opacity: 1, duration: .3, stagger: .06 }, 1.1);
    tl.fromTo(qa(el, '.s8-fr u'), { scaleX: 0 }, { scaleX: 1, duration: .8, stagger: .06, ease: 'power3.out' }, 1.2);
    tl.set(qa(el, '.s8-cot tr[data-f], .s8-why'), { opacity: 0 }, 0);
    tl.set(qa(el, '.s8-fx > div'), { opacity: .28 }, 0);
    tl.set(q(el, '.s8-h1'), { display: 'none' }, 0);

    step(tl, el, 1, 3.2);
    K.cls(tl, q(el, '.s8-u'), 'sel', 3.3);
    tl.to(qa(el, '.s8-cot tr[data-f]'), { opacity: 1, duration: .35, stagger: .25 }, 3.6);
    tl.to(q(el, '.s8-why'), { opacity: 1, duration: .4 }, 4.6);

    step(tl, el, 2, 6.2);
    const rd = q(el, '.s8-cot tr[data-f=RD]');
    c.show(tl, 6.25, 1100, 200);
    c.go(tl, rd, 6.3, .55);
    K.cls(tl, rd, 'sel', 6.9);
    K.html(tl, q(el, '#s8res'), 'Escolha um fornecedor', `<b>${D.FORN.RD.nome}</b> · ${K.brl(PD.unit)} · entrega amanhã`, 6.9);
    c.go(tl, '#s8ped', 7.5, .5);
    c.hide(tl, 8.2);
    let t = K.feitoIn(tl, el, 8.2, `Pedido ${PD.n} enviado`, 'Previsão de entrega: 17/11 pela manhã', 'feito', 1.3);
    K.text(tl, q(el, '#s8dt'), 'aguardando a nota do fornecedor', 'pedido enviado · entrega prevista 17/11', t);

    step(tl, el, 3, t + .3);
    t += .4;
    K.text(tl, q(el, '#s8dt'), 'pedido enviado · entrega prevista 17/11', '17/11 às 09:20 · mercadoria recebida', t);
    K.modalIn(tl, el, 's8m', t + .2);
    c.show(tl, t + 1.2, 900, 400);
    c.go(tl, '#s8ok', t + 1.25, .5);
    K.modalOut(tl, el, 's8m', t + 1.95);
    c.hide(tl, t + 1.95);
    K.text(tl, q(el, '#s8nf'), '·', PD.nf, t + 2);
    t = K.feitoIn(tl, el, t + 2, 'Entrada confirmada', 'NF 48.211 · 1 bico injetor', 'feito', 1.1);
    qa(el, '.s8-fx > div').forEach((d, i) => { tl.to(d, { opacity: 1, duration: .35 }, t + i * .45); K.cls(tl, d, 'on', t + i * .45); });
    K.arrive(tl, q(el, '.s8-h1'), t + 1.8);
    tl.to({}, { duration: .1 }, t + 2.4);

    /* Ao vivo: escolher outro fornecedor recalcula o pedido */
    K.live(tl, el, '.s8-cot tr[data-f]', e => {
      qa(el, '.s8-cot tr[data-f]').forEach(x => x.classList.toggle('sel', x === e));
      const cq = D.COTACAO.find(x => x.forn === e.dataset.f), d = new Date(2026, 10, 16 + cq.dias);
      q(el, '#s8res').innerHTML = `<b>${D.FORN[cq.forn].nome}</b> · ${K.brl(cq.unit)} · entrega em ${String(d.getDate()).padStart(2, '0')}/11`;
      const rd = D.COTACAO.find(x => x.forn === 'RD'), dd = cq.dias - rd.dias, dv = cq.unit - rd.unit;
      q(el, '#s8why').textContent = cq.forn === 'RD' ? 'Com o caminhão parado na oficina, o prazo pesa mais que a diferença de preço.'
        : dv < 0 ? `Economia de ${K.brl(-dv)} em troca de ${dd} ${dd > 1 ? 'dias' : 'dia'} a mais com o caminhão parado.` : `Custa ${K.brl(dv)} a mais e chega ${dd} ${dd > 1 ? 'dias' : 'dia'} depois.`;
    });
  }
});
