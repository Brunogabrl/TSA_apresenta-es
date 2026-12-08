/* Cena 06: financeiro. Abas reais, baixa parcial, recebimentos, fluxo de caixa e transferência. */
Deck.add({
  n: 6, title: 'Controle financeiro', icon: '', hold: 6, interactive: true,
  mount(el) {
    const { app, head, beats, fitWrap, brl, columns, line } = Kit;
    const sit = r => r.baixado ? `<span class="tag part"><i class="fa"></i>Parcial</span>` : `<span class="tag"><i class="fa"></i>Em aberto</span>`;
    const rows = (l, pre) => l.map((r, i) => `<tr id="${pre}${i}"><td class="code">${r.doc}</td><td><b>${r.desc}</b></td><td>Obra ${r.obra}</td><td>${r.venc}</td><td class="n">${brl(r.valor)}</td><td class="n aberto">${brl(r.aberto)}</td><td class="sit">${sit(r)}</td></tr>`).join('');
    const hd = `<tr><th>Documento</th><th>Descrição</th><th>Obra</th><th>Vencimento</th><th class="n">Valor</th><th class="n">Em aberto</th><th>Situação</th></tr>`;
    const tot = D.TOT, pay = D.PAGAR[0];
    const pagar = `<div class="f-p" data-tab="0"><div class="f-k"><div class="card kpi"><span>Total em aberto</span><b id="kPag">${brl(tot.pagar)}</b></div><div class="card kpi"><span>Títulos em aberto</span><b>${D.PAGAR.length}</b></div><div class="card kpi"><span>Pagos parcialmente</span><b id="kPar">${D.PAGAR.filter(p => p.baixado).length}</b></div></div>
      <div class="card f-t"><table class="tbl">${hd}${rows(D.PAGAR, 'p')}</table></div></div>`;
    const receber = `<div class="f-p" data-tab="1"><div class="f-k"><div class="card kpi"><span>Total a receber</span><b>${brl(tot.receber)}</b></div><div class="card kpi"><span>Medições em aberto</span><b>${D.RECEBER.length}</b></div><div class="card kpi"><span>Recebidas parcialmente</span><b>${D.RECEBER.filter(p => p.baixado).length}</b></div></div>
      <div class="card f-t"><table class="tbl">${hd.replace('Documento', 'Documento')}${rows(D.RECEBER, 'r')}</table></div></div>`;
    const fluxo = `<div class="f-p" data-tab="2"><div class="f-2"><div class="card"><h4>Entradas e saídas <small>por mês</small></h4><div class="legend d-leg"><span><i class="k r"></i>Entradas</span><span><i class="k c"></i>Saídas</span></div>
      ${columns({ w: 620, h: 560, labels: D.MESES, series: [{ name: 'Entradas', vals: D.recMes, cls: 's' }, { name: 'Saídas', vals: D.despMes, cls: 'h' }] })}</div>
      <div class="card"><h4>Saldo acumulado</h4><div class="legend d-leg"><span><i class="k l"></i>Saldo em bancos e caixa</span></div>${line({ w: 400, h: 560, labels: D.MESES, vals: D.saldoMes, max: 2000000 })}</div></div></div>`;
    const contas = `<div class="f-p" data-tab="3"><div class="f-acc">${D.CONTAS.map((c, i) => `<div class="card kpi"><span>${c.nome}</span><b id="ac${i}">${brl(c.saldo)}</b><small>${c.sub}</small></div>`).join('')}</div>
      <div class="card f-t"><h4>Movimentações recentes<button class="btn sm pri r" id="btnTr"><i class="fa"></i>Transferir</button></h4>
      <table class="tbl" style="margin-top:8px"><tr><th>Data</th><th>Histórico</th><th>Conta</th><th class="n">Valor</th></tr>
      <tr id="mvNew"><td>06/11</td><td><b>Transferência entre contas</b></td><td>Recebimentos → Operacional</td><td class="n">R$ 150.000</td></tr>
      <tr><td>06/11</td><td><b>${pay.doc}, pagamento parcial</b></td><td>Conta operacional</td><td class="n">−R$ 86.000</td></tr>
      <tr><td>05/11</td><td><b>Medição 08, Obra Comercial B</b></td><td>Conta de recebimentos</td><td class="n">R$ 120.000</td></tr>
      <tr><td>04/11</td><td><b>Pequenas despesas, Obra Residencial A</b></td><td>Caixa de obras</td><td class="n">−R$ 3.200</td></tr></table></div></div>`;
    const payModal = `<div class="modal f-m1"><h3>Registrar pagamento</h3><p class="m-sub">${pay.doc} · ${pay.desc}</p><div class="m-g">
      <div class="field ro"><label>Valor do título</label><div>${brl(pay.valor)}</div></div><div class="field foc"><label>Valor pago agora</label><div id="fPago"></div></div>
      <div class="field ro"><label>Categoria</label><div>${D.CATS[0]}</div></div><div class="field ro"><label>Conta de saída</label><div>${D.CONTAS[0].nome}</div></div></div>
      <div class="m-f"><button class="btn">Cancelar</button><button class="btn pri" id="fOk">Confirmar pagamento parcial</button></div></div>`;
    const trModal = `<div class="modal f-m2"><h3>Transferência entre contas</h3><p class="m-sub">Sem efeito nos custos das obras</p><div class="m-g">
      <div class="field ro"><label>Origem</label><div>${D.CONTAS[1].nome}</div></div><div class="field ro"><label>Destino</label><div>${D.CONTAS[0].nome}</div></div><div class="field foc" style="grid-column:1/3"><label>Valor</label><div id="fTr"></div></div></div>
      <div class="m-f"><button class="btn">Cancelar</button><button class="btn pri" id="trOk">Transferir</button></div></div>`;
    const main = `<div class="tabs">${['Contas a pagar', 'Contas a receber', 'Fluxo de caixa', 'Contas e caixa'].map((t, i) => `<button class="tab ${i ? '' : 'on'}" data-i="${i}">${t}</button>`).join('')}</div>
      <div class="f-ps">${pagar + receber + fluxo + contas}</div><div class="modal-bg"></div>${payModal + trModal}`;
    el.innerHTML = `<div class="lay lay-rail"><div class="rail">${head('Financeiro', 'Cada real, <em>com origem e destino.</em>', 'Pagar, receber e acompanhar o caixa no mesmo lugar, sempre ligado a uma obra.')}${beats(['Contas a pagar', 'Pagamento parcial', 'Contas a receber', 'Fluxo de caixa', 'Contas e transferências'])}</div>
      <div class="fitbox">${fitWrap(1330, 900, app({ active: 'fin', crumb: 'Financeiro / <b id="fCrumb">Contas a pagar</b>', user: D.P.fin }, main), 1)}</div></div>`;
    this.tab = i => {
      Kit.qa(el, '.tab').forEach((t, k) => t.classList.toggle('on', k === i));
      Kit.qa(el, '.f-p').forEach((p, k) => { p.style.visibility = k === i ? 'visible' : 'hidden'; });
      el.querySelector('#fCrumb').textContent = Kit.qa(el, '.tab')[i].textContent;
    };
    this.tab(0);
  },
  anim(tl, el) {
    const { q, qa, step, railIn, flip, type, count, brl, text } = Kit;
    const self = this, pay = D.PAGAR[0], c = Kit.cursor(el);
    const tabs = qa(el, '.tab');
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(qa(el, '[data-tab="0"] .kpi'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .4, stagger: .07, ease: 'power3.out' }, .8);
    tl.fromTo(qa(el, '[data-tab="0"] tr'), { opacity: 0 }, { opacity: 1, duration: .3, stagger: .07 }, 1);

    // Pagamento parcial
    step(tl, el, 1, 3);
    c.show(tl, 3.1, 900, 640);
    let t = c.go(tl, '#p0', 3.2, .6);
    Kit.cls(tl, q(el, '#p0'), 'sel', t - .1);
    tl.to(q(el, '.modal-bg'), { autoAlpha: 1, duration: .22 }, t);
    tl.fromTo(q(el, '.f-m1'), { autoAlpha: 0, yPercent: -46 }, { autoAlpha: 1, yPercent: -50, duration: .38, ease: 'power3.out' }, t + .04);
    t = type(tl, q(el, '#fPago'), 'R$ 86.000,00', t + .65, 16);
    c.go(tl, '#fOk', t + .15, .5);
    t += .75;
    tl.to([q(el, '.modal-bg'), q(el, '.f-m1')], { autoAlpha: 0, duration: .2 }, t);
    const pt = q(el, '#p0 .sit'), pa = q(el, '#p0 .aberto');
    flip(tl, t + .2, on => { pt.innerHTML = `<span class="tag ${on ? 'part' : ''}"><i class="fa">${on ? '' : ''}</i>${on ? 'Parcial' : 'Em aberto'}</span>`; pa.textContent = brl(on ? pay.valor - 86000 : pay.valor); });
    text(tl, q(el, '#kPar'), '1', '2', t + .2);
    count(tl, q(el, '#kPag'), D.TOT.pagar - 86000, t + .2, .8, brl, D.TOT.pagar);
    q(el, '#kPag').textContent = brl(D.TOT.pagar);

    // Receber
    const t2 = 9.6;
    step(tl, el, 2, t2);
    c.go(tl, tabs[1], t2 + .1, .5);
    flip(tl, t2 + .68, on => self.tab(on ? 1 : 0));
    tl.fromTo(qa(el, '[data-tab="1"] tr'), { opacity: 0 }, { opacity: 1, duration: .3, stagger: .08 }, t2 + .7);
    tl.fromTo(q(el, '#r1'), { backgroundColor: 'rgba(198,40,40,0)' }, { backgroundColor: 'rgba(198,40,40,.1)', duration: .4, yoyo: true, repeat: 1 }, t2 + 1.6);

    // Fluxo
    const t3 = 12.2;
    step(tl, el, 3, t3);
    c.go(tl, tabs[2], t3 + .1, .5);
    flip(tl, t3 + .68, on => self.tab(on ? 2 : 1));
    tl.fromTo(qa(el, '[data-tab="2"] .bar'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: .6, stagger: .03, ease: 'power3.out' }, t3 + .75);
    tl.fromTo(q(el, '[data-tab="2"] .ln'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut' }, t3 + 1);
    tl.fromTo(qa(el, '[data-tab="2"] .pt'), { opacity: 0 }, { opacity: 1, duration: .2, stagger: .2 }, t3 + 1.1);

    // Contas e transferência
    const t4 = 15.6;
    step(tl, el, 4, t4);
    c.go(tl, tabs[3], t4 + .1, .5);
    flip(tl, t4 + .68, on => self.tab(on ? 3 : 2));
    tl.fromTo(qa(el, '.f-acc .kpi'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .4, stagger: .08, ease: 'power3.out' }, t4 + .72);
    let u = t4 + 1.5;
    tl.set(q(el, '#mvNew'), { display: 'none' }, 0);
    c.go(tl, '#btnTr', u, .55);
    u += .75;
    tl.to(q(el, '.modal-bg'), { autoAlpha: 1, duration: .22 }, u);
    tl.fromTo(q(el, '.f-m2'), { autoAlpha: 0, yPercent: -46 }, { autoAlpha: 1, yPercent: -50, duration: .38, ease: 'power3.out' }, u + .04);
    u = type(tl, q(el, '#fTr'), 'R$ 150.000,00', u + .55, 16);
    c.go(tl, '#trOk', u + .1, .45);
    u += .7;
    tl.to([q(el, '.modal-bg'), q(el, '.f-m2')], { autoAlpha: 0, duration: .2 }, u);
    count(tl, q(el, '#ac0'), D.CONTAS[0].saldo + 150000, u + .2, .8, brl, D.CONTAS[0].saldo);
    count(tl, q(el, '#ac1'), D.CONTAS[1].saldo - 150000, u + .2, .8, brl, D.CONTAS[1].saldo);
    q(el, '#ac0').textContent = brl(D.CONTAS[0].saldo); q(el, '#ac1').textContent = brl(D.CONTAS[1].saldo);
    tl.set(q(el, '#mvNew'), { display: 'table-row' }, u + .2);
    tl.fromTo(q(el, '#mvNew'), { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, u + .22);
    c.hide(tl, u + .8);
    tl.to({}, { duration: .1 }, u + 1.4);
    Kit.live(tl, el, '.tab', (e, i) => self.tab(i));
  }
});
