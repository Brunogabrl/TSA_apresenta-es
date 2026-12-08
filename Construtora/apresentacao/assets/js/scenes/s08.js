/* Cena 08: compras. A esteira de seis etapas conduz a mesma compra que voltará nas próximas cenas. */
Deck.add({
  n: 8, title: 'Compras e fornecedores', icon: '', hold: 5,
  mount(el) {
    const { app, head, fitWrap, brl, brl2 } = Kit, G = D.COMPRA, A = D.obra('A');
    const ST = ['Necessidade na obra', 'Solicitação', 'Cotação', 'Aprovação', 'Pedido', 'Registro financeiro'];
    const track = `<div class="c-tr">${ST.map((s, i) => `<div class="c-n" data-i="${i}"><i>${String(i + 1).padStart(2, '0')}</i><span>${s}</span></div>`).join('')}<u class="c-prog"></u></div>`;
    const form = `<div class="c-pn p0"><div class="card c-form"><h4>Nova solicitação de compra<span class="r tag"><i class="fa"></i>${A.nome}</span></h4><div class="c-fg">
        <div class="field foc"><label>Material</label><div id="cMat"></div></div>
        <div class="field foc"><label>Quantidade</label><div id="cQtd"></div></div>
        <div class="field ro"><label>Categoria de custo</label><div>${G.cat}</div></div>
        <div class="field ro"><label>Solicitante</label><div>${G.solicitante.nome}, ${G.solicitante.perfil.toLowerCase()}</div></div>
        <div class="field" style="grid-column:1/3"><label>Necessidade</label><div id="cJus"></div></div></div>
        <div class="m-f"><button class="btn pri" id="cSend"><i class="fa"></i>Enviar solicitação</button></div></div>
      <div class="card c-ctx"><h4>Situação na obra</h4><dl><dt>Estoque atual de aço</dt><dd>${Kit.num(D.MATERIAIS[1].saldo.A)} kg</dd><dt>Saldo disponível na categoria</dt><dd>${brl((A.cOrc[0] - A.cReal[0] - A.cComp[0]) * 1000)}</dd><dt>Avanço físico</dt><dd>${A.fis}%</dd></dl><p>A solicitação já nasce ligada à obra e à categoria de custo.</p></div></div>`;
    const quote = `<div class="c-pn p1"><div class="card"><h4>Cotação <span class="code">${G.sc}</span><small>${G.item}, ${Kit.num(G.qtd)} ${G.un}</small></h4>
      <div class="c-qs">${D.COTACOES.map(c => `<div class="c-q ${c.forn === G.forn ? 'best' : ''}" data-f="${c.forn}"><h5>${c.forn}</h5><dl><dt>Preço por kg</dt><dd>${brl2(c.unit)}</dd><dt>Prazo de entrega</dt><dd>${c.prazo} dias</dd></dl><b>${brl(c.total)}</b><span class="c-win"><i class="fa"></i>Menor preço e prazo</span></div>`).join('')}</div></div></div>`;
    const appr = `<div class="c-pn p2"><div class="card c-sum"><span class="tag warn" id="cStat"><i class="fa"></i>Aguardando aprovação</span><h3>${G.item}</h3>
      <dl><dt>Obra</dt><dd>${A.nome}</dd><dt>Fornecedor</dt><dd>${G.forn}</dd><dt>Quantidade</dt><dd>${Kit.num(G.qtd)} ${G.un}</dd><dt>Valor do pedido</dt><dd><b>${brl(G.total)}</b></dd></dl></div>
      <div class="card c-rule"><h4>Regra de aprovação</h4><p>Compras acima de <b>${brl(G.alcada)}</b> dependem da diretoria.</p>
      <div class="c-who"><span class="avatar">${G.aprovador.ini}</span><span><b>${G.aprovador.nome}</b><small>${G.aprovador.perfil}, notificada</small></span></div>
      <div class="c-rf"><h4>Ao aprovar, o sistema gera</h4><ul><li>Pedido de compra ao fornecedor</li><li>Compromisso no orçamento da obra</li><li>${G.parcelas} parcelas em contas a pagar</li></ul></div></div></div>`;
    const main = track + `<div class="c-st">${form + quote + appr}</div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Compras e fornecedores', 'Da necessidade na obra <em>ao registro financeiro.</em>')}</div></div>
      <div class="fitbox">${fitWrap(1792, 812, app({ active: 'compras', crumb: 'Compras / <b>' + G.sc + '</b>', user: G.solicitante }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const { q, qa, railIn, type, flip } = Kit, G = D.COMPRA, c = Kit.cursor(el);
    railIn(tl, el, .1);
    const nodes = qa(el, '.c-n'), pn = i => q(el, '.c-pn.p' + i);
    const light = (i, t) => flip(tl, t, on => nodes.forEach((n, k) => { n.classList.toggle('done', k < (on ? i : i - 1)); n.classList.toggle('cur', k === (on ? i : i - 1)); }));
    nodes[0].classList.add('cur');
    tl.fromTo(nodes, { opacity: 0 }, { opacity: 1, duration: .3, stagger: .08 }, .6);
    tl.fromTo(pn(0), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .5, ease: 'power3.out' }, .9);
    tl.set([pn(1), pn(2)], { autoAlpha: 0 }, 0);
    const wid = i => `${(i / 5) * 100}%`;
    tl.set(q(el, '.c-prog'), { width: wid(0) }, 0);

    // 1. A necessidade vira solicitação
    let t = type(tl, q(el, '#cMat'), G.item, 1.4, 22);
    t = type(tl, q(el, '#cQtd'), `${Kit.num(G.qtd)} ${G.un}`, t + .15, 22);
    t = type(tl, q(el, '#cJus'), 'Armação das vigas do 6º pavimento', t + .15, 34);
    tl.addLabel('e1', t + .5);
    c.show(tl, t + .5, 900, 620);
    t = c.go(tl, '#cSend', t + .6, .55);
    light(1, t); tl.to(q(el, '.c-prog'), { width: wid(1), duration: .4, ease: 'power2.inOut' }, t);
    tl.to(pn(0), { autoAlpha: 0, y: -10, duration: .25 }, t + .35);
    tl.to({}, { duration: .1 }, t + .6);

    // 2. Cotação com fornecedores
    t += .9;
    light(2, t); tl.to(q(el, '.c-prog'), { width: wid(2), duration: .4, ease: 'power2.inOut' }, t);
    tl.to(pn(1), { autoAlpha: 1, duration: .3 }, t);
    tl.fromTo(qa(el, '.c-q'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .45, stagger: .16, ease: 'power3.out' }, t + .1);
    tl.addLabel('e2', t + 1.9);
    const b = q(el, '.c-q.best');
    Kit.cls(tl, b, 'win', t + 2.1);
    c.go(tl, b, t + 2.3, .55);

    // 3. Vai para aprovação: a cena seguinte continua daqui
    t += 3.6;
    tl.addLabel('e3', t);
    light(3, t); tl.to(q(el, '.c-prog'), { width: wid(3), duration: .4, ease: 'power2.inOut' }, t);
    tl.to(pn(1), { autoAlpha: 0, y: -10, duration: .25 }, t);
    tl.to(pn(2), { autoAlpha: 1, duration: .3 }, t + .25);
    c.hide(tl, t);
    tl.fromTo(qa(el, '.c-sum dl>*,.c-rule>*'), { opacity: 0 }, { opacity: 1, duration: .3, stagger: .05 }, t + .3);
    tl.to({}, { duration: .1 }, t + 2);
  }
});
