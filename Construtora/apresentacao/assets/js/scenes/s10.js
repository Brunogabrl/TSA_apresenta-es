/* Cena 10: materiais e estoque. O aço aprovado chega à obra, e um desequilíbrio se resolve entre obras. */
Deck.add({
  n: 10, title: 'Materiais e estoque', icon: '', hold: 6, interactive: true,
  mount(el) {
    const { app, head, beats, fitWrap, num } = Kit, G = D.COMPRA;
    const low = (m, o) => m.saldo[o] < m.min;
    const rows = D.MATERIAIS.map((m, i) => `<tr id="m${i}"><td class="code">${m.cod}</td><td><b>${m.nome}</b></td><td>${m.un}</td>${D.OBRAS.map(o => `<td class="n cel ${low(m, o.id) ? 'low' : ''}" data-o="${o.id}">${num(m.saldo[o.id])}</td>`).join('')}<td class="n"><b class="tot">${num(D.sum(Object.values(m.saldo)))}</b></td></tr>`).join('');
    const mov = r => `<tr><td>${r[0]}</td><td><span class="tag ${r[1] === 'Entrada' ? 'done' : ''}">${r[1]}</span></td><td><b>${r[2]}</b></td><td>${r[3]}</td><td class="n">${r[4]}</td></tr>`;
    const main = `<div class="m-g2">
      <div class="m-bar"><button class="chip on" data-o="">Todas as obras</button>${D.OBRAS.map(o => `<button class="chip" data-o="${o.id}">Obra ${o.id}</button>`).join('')}<span class="m-hint"><span class="m-dot"></span>Abaixo do estoque mínimo</span></div>
      <div class="card"><h4>Estoque disponível por obra</h4><table class="tbl" style="margin-top:8px"><tr><th>Código</th><th>Material</th><th>Un.</th>${D.OBRAS.map(o => `<th class="n">Obra ${o.id}</th>`).join('')}<th class="n">Total</th></tr>${rows}</table></div>
      <div class="card"><h4>Histórico de movimentações</h4><table class="tbl" id="mH" style="margin-top:8px"><tr><th>Data</th><th>Tipo</th><th>Material</th><th>Obra</th><th class="n">Quantidade</th></tr>
        <tr id="hT"><td>06/11</td><td><span class="tag part"><i class="fa"></i>Transferência</span></td><td><b>${D.MATERIAIS[0].nome}</b></td><td>Obra Industrial C → Obra Residencial A</td><td class="n">300 sacos</td></tr>
        <tr id="hE"><td>06/11</td><td><span class="tag done">Entrada</span></td><td><b>${G.item}</b></td><td>Obra Residencial A, ${G.pc}</td><td class="n">${num(G.qtd)} kg</td></tr>
        ${D.MOVS.map(mov).join('')}</table></div>
      <div class="modal-bg"></div><div class="modal t-m"><h3>Transferir entre obras</h3><p class="m-sub">${D.MATERIAIS[0].nome}</p><div class="m-g">
        <div class="field ro"><label>Obra de origem</label><div>Obra Industrial C</div></div><div class="field ro"><label>Obra de destino</label><div>Obra Residencial A</div></div>
        <div class="field foc" style="grid-column:1/3"><label>Quantidade</label><div id="tQ"></div></div></div><div class="m-f"><button class="btn">Cancelar</button><button class="btn pri" id="tOk">Confirmar transferência</button></div></div></div>`;
    el.innerHTML = `<div class="lay lay-rail"><div class="rail">${head('Materiais e estoque', 'O material também <em>tem endereço.</em>', 'Quanto há, em qual obra e por onde passou.')}${beats(['Saldo por obra', 'Entrada do pedido aprovado', 'Alerta de estoque mínimo', 'Transferência entre obras'])}</div>
      <div class="fitbox">${fitWrap(1330, 900, app({ active: 'estoque', crumb: 'Materiais e estoque / <b>Posição atual</b>', user: D.P.ges }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const { q, qa, step, railIn, flip, type, num, count } = Kit, G = D.COMPRA, c = Kit.cursor(el);
    const cell = (i, o) => q(el, `#m${i} [data-o=${o}]`), M = D.MATERIAIS;
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(qa(el, '.m-bar>*'), { opacity: 0 }, { opacity: 1, duration: .3, stagger: .05 }, .7);
    tl.fromTo(qa(el, '.m-g2 tr'), { opacity: 0 }, { opacity: 1, duration: .25, stagger: .05 }, 1);
    tl.set(qa(el, '#hE,#hT'), { display: 'none' }, 0);

    step(tl, el, 1, 3.2);
    tl.set(q(el, '#hE'), { display: 'table-row' }, 3.3);
    tl.fromTo(q(el, '#hE'), { opacity: 0, backgroundColor: 'rgba(198,40,40,.14)' }, { opacity: 1, backgroundColor: 'rgba(198,40,40,0)', duration: 1.2, immediateRender: false }, 3.32);
    count(tl, cell(1, 'A'), M[1].saldo.A + G.qtd, 3.5, .9, num, M[1].saldo.A);
    count(tl, q(el, '#m1 .tot'), D.sum(Object.values(M[1].saldo)) + G.qtd, 3.5, .9, num, D.sum(Object.values(M[1].saldo)));
    cell(1, 'A').textContent = num(M[1].saldo.A); q(el, '#m1 .tot').textContent = num(D.sum(Object.values(M[1].saldo)));

    step(tl, el, 2, 5.4);
    const a = cell(0, 'A');
    tl.fromTo(a, { scale: 1 }, { scale: 1.2, duration: .22, yoyo: true, repeat: 3, ease: 'power1.inOut', transformOrigin: '100% 50%' }, 5.6);

    step(tl, el, 3, 7.2);
    c.show(tl, 7.3, 900, 200);
    c.go(tl, a, 7.4, .55);
    tl.to(q(el, '.modal-bg'), { autoAlpha: 1, duration: .22 }, 8.2);
    tl.fromTo(q(el, '.t-m'), { autoAlpha: 0, yPercent: -46 }, { autoAlpha: 1, yPercent: -50, duration: .38, ease: 'power3.out' }, 8.24);
    let u = type(tl, q(el, '#tQ'), '300 sacos', 8.8, 16);
    c.go(tl, '#tOk', u + .1, .45);
    u += .7;
    tl.to([q(el, '.modal-bg'), q(el, '.t-m')], { autoAlpha: 0, duration: .2 }, u);
    count(tl, a, M[0].saldo.A + 300, u + .25, .8, num, M[0].saldo.A);
    count(tl, cell(0, 'C'), M[0].saldo.C - 300, u + .25, .8, num, M[0].saldo.C);
    a.textContent = num(M[0].saldo.A); cell(0, 'C').textContent = num(M[0].saldo.C);
    Kit.cls(tl, a, 'low', u + .5, true);
    tl.set(q(el, '#hT'), { display: 'table-row' }, u + .25);
    tl.fromTo(q(el, '#hT'), { opacity: 0, backgroundColor: 'rgba(198,40,40,.14)' }, { opacity: 1, backgroundColor: 'rgba(198,40,40,0)', duration: 1.2, immediateRender: false }, u + .27);
    c.hide(tl, u + .9);
    tl.to({}, { duration: .1 }, u + 1.6);

    // Filtro ao vivo: destaca a coluna da obra
    Kit.live(tl, el, '.m-bar .chip', e => {
      const o = e.dataset.o;
      qa(el, '.m-bar .chip').forEach(x => x.classList.toggle('on', x === e));
      qa(el, '.cel').forEach(x => { x.style.opacity = !o || x.dataset.o === o ? 1 : .22; });
    });
  }
});
