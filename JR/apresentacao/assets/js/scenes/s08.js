/* Cena 08: aprovação. Botões funcionam ao final da animação. */
Deck.add({
  n: 8, title: 'Aprovações hierárquicas', icon: '', brand: 'O sistema em ação', hold: 6,
  mount(el) {
    const NN = [['', 'Funcionário', D.P.func.nome], ['', 'Gestor da unidade', D.P.gestor.nome], ['', 'Departamento de compras', D.P.compras.nome], ['', 'Gerência / Diretoria', 'conforme a alçada']];
    const h = [['Criada por Rafael Souza', '05/11 às 09:12'], ['Aprovada pelo gestor Paulo Nogueira', '05/11 às 10:05'], ['Fornecedor selecionado por Ana Ribeiro', '06/11 às 15:10']];
    const flow = `<div class="card s8-flow"><div class="s8-line"><div class="s8-fill"></div></div>${NN.map((n, i) => `<div class="s8-n" data-i="${i}"><span class="ic"><i class="fa">${n[0]}</i></span><span>${n[1]}</span></div>`).join('')}</div>`;
    const body = `<div class="s8-g"><div class="card s8-c"><h4>Dados da requisição <span class="code" style="font-size:16px">${D.REQ}</span></h4>
      <dl><dt>Produto</dt><dd>${D.REQ_ITEM.produto}, ${D.REQ_ITEM.qtd}</dd><dt>Unidade</dt><dd>${D.REQ_ITEM.unidade}</dd><dt>Fornecedor</dt><dd>${D.PROPOSTAS[2].f}</dd><dt>Valor estimado</dt><dd class="val">${D.brl(D.PROPOSTAS[2].total)}</dd><dt>Justificativa</dt><dd>${D.REQ_ITEM.just}</dd></dl>
      <div class="s8-acts"><button class="btn grn" id="ok"><i class="fa"></i> Aprovar</button><button class="btn red" id="no"><i class="fa"></i> Reprovar</button><button class="btn out" id="back"><i class="fa"></i> Devolver para ajustes</button></div></div>
      <div class="card s8-c"><h4>Histórico</h4><div class="hist">${h.map(x => `<div class="h">${x[0]}<small>${x[1]}</small></div>`).join('')}<div class="h" id="hN"><span id="hT">Aprovada por Helena Prado, Gerência</span><small id="hS">06/11 às 16:02</small></div></div></div></div>
      <div class="toast"><i class="fa" id="tI"></i><div><b id="tT">Pedido emitido</b><br><span class="code" id="tC">${D.PC}</span></div></div>`;
    el.innerHTML = `<div class="lay-rail"><div class="rail">${Kit.head('Aprovações hierárquicas', 'Quem decide, <em>decide com contexto.</em>', '')}
      ${Kit.beats(['Fluxo conforme a alçada', 'Tudo na mesma tela', 'Aprovar, reprovar ou devolver', 'Decisão registrada'])}
      <p class="msg">Cada decisão registrada, com responsabilidade e histórico.</p>
      <p class="note" style="margin-top:14px">Fluxo ilustrativo. As alçadas serão definidas junto com a JR Ramos.</p></div>
      <div class="fitbox">${Kit.fitWrap(1320, 840, Kit.app({ active: 'compras', crumb: 'Aprovações / <b>Requisição pendente</b>', user: D.P.gerencia }, `<div class="a-h"><h3>Aprovação de compra</h3><span class="tag warn sp" id="st8"><i class="fa"></i><span>Aguardando sua decisão</span></span></div>${flow}${body}`))}</div></div>`;
  },
  anim(tl, el) {
    const { q, qa } = Kit;
    Kit.railIn(tl, el, .1);
    const nodes = qa(el, '.s8-n');
    tl.set(qa(el, '.msg,.rail .note'), { opacity: 0 }, 0);
    tl.fromTo(nodes, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .4, stagger: .1, ease: 'back.out(1.6)' }, .7);
    tl.set(q(el, '#hN'), { opacity: 0 }, 0);
    Kit.beat(tl, el, 0, 1.2);
    const fill = q(el, '.s8-fill');
    tl.fromTo(fill, { scaleX: 0 }, { scaleX: 0, duration: .01 }, 0);
    Kit.cls(tl, nodes[0], 'done', 1.3);
    tl.to(fill, { scaleX: .333, duration: .6, ease: 'power2.inOut' }, 1.4); Kit.cls(tl, nodes[1], 'done', 1.95);
    tl.to(fill, { scaleX: .666, duration: .6, ease: 'power2.inOut' }, 2.1); Kit.cls(tl, nodes[2], 'done', 2.65);
    tl.to(fill, { scaleX: .96, duration: .6, ease: 'power2.inOut' }, 2.8); Kit.cls(tl, nodes[3], 'cur', 3.35);
    tl.addLabel('b2', 3.5);
    Kit.beat(tl, el, 1, 3.5);
    tl.fromTo(qa(el, '.s8-c'), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .5, stagger: .14, ease: 'power3.out' }, 3.6);
    tl.fromTo(qa(el, '.s8-c dl > *'), { opacity: 0 }, { opacity: 1, duration: .25, stagger: .03 }, 3.9);
    tl.addLabel('b3', 6);
    Kit.beat(tl, el, 2, 6);
    const cur = Kit.cursor(el);
    cur.show(tl, 6.05, 860, 640);
    tl.fromTo(qa(el, '.s8-acts .btn'), { scale: 1 }, { scale: 1.05, duration: .18, stagger: .22, yoyo: true, repeat: 1 }, 6.2);
    cur.move(tl, '#ok', 6.9, .6);
    cur.click(tl, '#ok', 7.55);
    tl.addLabel('b4', 7.7);
    Kit.beat(tl, el, 3, 7.7);
    Kit.text(tl, q(el, '#st8 span'), 'Aguardando sua decisão', 'Aprovada', 7.7);
    flipTag(tl, q(el, '#st8'), 7.7);
    tl.to(fill, { scaleX: 1, duration: .3 }, 7.72);
    Kit.cls(tl, nodes[3], 'cur', 7.7, true); Kit.cls(tl, nodes[3], 'done', 7.7);
    tl.fromTo(q(el, '#hN'), { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: .4, ease: 'power3.out' }, 7.9);
    cur.hide(tl, 8);
    tl.fromTo(q(el, '.toast'), { opacity: 0, y: -14, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: .45, ease: 'back.out(1.8)' }, 8.2);
    tl.to(qa(el, '.msg,.rail .note'), { opacity: 1, duration: .6, stagger: .12 }, 8.5);
    tl.to({}, { duration: .1 }, 9.6);
    function flipTag(tl, e, t) { Kit.cls(tl, e, 'ok', t); Kit.cls(tl, e, 'warn', t, true); }

    // botões reais depois da animação
    const res = { ok: ['Aprovada', 'ok', 'Aprovada por Helena Prado, Gerência', 'Pedido emitido', D.PC, ''], no: ['Reprovada', 'bad', 'Reprovada por Helena Prado, Gerência', 'Requisição reprovada', D.REQ, ''], back: ['Devolvida', 'warn', 'Devolvida para ajustes por Helena Prado', 'Devolvida ao solicitante', D.REQ, ''] };
    ['ok', 'no', 'back'].forEach(k => {
      q(el, '#' + k).onclick = () => {
        if (tl.isActive()) return;
        const r = res[k], s = q(el, '#st8');
        s.className = 'tag sp ' + r[1]; q(s, 'span').textContent = r[0];
        q(el, '#hT').textContent = r[2]; q(el, '#tT').textContent = r[3]; q(el, '#tC').textContent = r[4]; q(el, '#tI').textContent = r[5];
        gsap.fromTo(q(el, '.toast'), { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: .3 });
        gsap.set(q(el, '#hN'), { opacity: 1, x: 0 });
      };
    });
  }
});
