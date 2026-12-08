/* Cena 05: portal do funcionário. Nasce aqui a REQ-2026-0148 que atravessa toda a história. */
Deck.add({
  n: 5, title: 'Portal do funcionário', icon: '', brand: 'O sistema em ação', hold: 4,
  mount(el) {
    const I = D.REQ_ITEM;
    const f = (id, label, chev, ta) => `<div class="field ${ta ? 's5-w2' : ''}"><label>${label}</label><div class="input ${ta ? 'ta' : ''}" id="${id}"><span></span>${chev ? '<i class="fa chev"></i>' : ''}</div></div>`;
    const form = `<div class="a-h"><h3>Nova solicitação de compra</h3><span class="tag mut sp">Rascunho</span></div>
      <div class="card s5-form">${f('fU', 'Unidade', 1)}${f('fD', 'Departamento', 1)}${f('fP', 'Produto')}${f('fQ', 'Quantidade')}${f('fR', 'Prioridade', 1)}<div class="field"><label>Solicitante</label><div class="input" style="background:#F6F7F9;color:#6B7280">${D.P.func.nome}</div></div>${f('fJ', 'Justificativa', 0, 1)}
      <div class="s5-act"><span class="btn out">Salvar rascunho</span><span class="btn pri" id="fSend"><i class="fa"></i> Enviar solicitação</span></div></div>`;
    const list = `<div class="a-h"><h3>Minhas solicitações</h3><span class="btn pri sp"><i class="fa"></i> Nova solicitação</span></div>
      <div class="card" style="overflow:hidden"><table class="tb"><thead><tr><th>Número</th><th>Produto</th><th>Qtd.</th><th>Data</th><th>Status</th></tr></thead><tbody>
      <tr class="hl"><td class="code">${D.REQ}</td><td>${I.produto}</td><td>${I.qtd}</td><td>05/11/2026</td><td><span class="tag info" id="st"><i class="fa"></i><span>Nova</span></span></td></tr>
      <tr><td class="code">REQ-2026-0131</td><td>Óculos de proteção</td><td>10 un</td><td>21/10/2026</td><td><span class="tag ok"><i class="fa"></i>Concluída</span></td></tr>
      <tr><td class="code">REQ-2026-0112</td><td>Sacos de ráfia</td><td>200 un</td><td>02/10/2026</td><td><span class="tag ok"><i class="fa"></i>Concluída</span></td></tr>
      </tbody></table></div>
      <div class="card s5-track"><h4>Acompanhamento da ${D.REQ}</h4><div class="s5-steps">
      ${['Enviada', 'Em análise', 'Aprovação', 'Cotação', 'Pedido', 'Entrega', 'Concluída'].map((s, i) => `<div class="s5-step ${i === 0 ? 'done' : ''}" data-i="${i}"><b></b><span>${s}</span></div>`).join('')}
      </div><div class="s5-info"><div><small>Responsável em compras</small><b>Ana Ribeiro</b></div><div><small>Última atualização</small><b>05/11 às 09:40</b></div><div><small>Próxima etapa</small><b>Aprovação do gestor</b></div></div></div>`;
    const login = `<div class="s5-login"><div class="card s5-lg"><img src="assets/img/logo-jr-ramos.png" alt=""><h4>Acesso ao portal</h4>
      <div class="field"><label>Usuário</label><div class="input" id="lU"><span></span></div></div>
      <div class="field"><label>Senha</label><div class="input" id="lP"><span></span></div></div>
      <span class="btn pri" id="lGo">Entrar</span></div></div>`;
    el.innerHTML = `<div class="lay-rail"><div class="rail">${Kit.head('Portal do funcionário', 'Solicitar ficou <em>simples.</em>', '')}
      ${Kit.beats(['Acesso com usuário próprio', 'Formulário padronizado', 'Número gerado automaticamente', 'Acompanhamento pelo solicitante'])}</div>
      <div class="fitbox">${Kit.fitWrap(1320, 840, Kit.app({ active: 'portal', crumb: 'Portal / <b id="crumb">Nova solicitação</b>' }, `<div class="s5-a">${form}</div><div class="s5-b">${list}</div>
      <div class="toast"><i class="fa"></i><div><b>Requisição criada</b><br><span class="code">${D.REQ}</span></div></div>`) + login)}</div></div>`;
  },
  anim(tl, el) {
    const { q, qa } = Kit, I = D.REQ_ITEM;
    Kit.railIn(tl, el, .1);
    const cur = Kit.cursor(el);
    const sp = id => q(el, id + ' span');
    tl.set(q(el, '.s5-b'), { autoAlpha: 0 }, 0);
    tl.fromTo(q(el, '.s5-lg'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, .5);

    Kit.beat(tl, el, 0, 1.1);
    Kit.cls(tl, q(el, '#lU'), 'focus', 1.15);
    let t = Kit.type(tl, sp('#lU'), 'rafael.souza', 1.2, 18);
    Kit.cls(tl, q(el, '#lU'), 'focus', t, true); Kit.cls(tl, q(el, '#lP'), 'focus', t);
    t = Kit.type(tl, sp('#lP'), '••••••••', t + .1, 18);
    const b2 = t + .3;
    tl.addLabel('b2', b2);
    Kit.beat(tl, el, 1, b2);
    tl.to(q(el, '.s5-lg'), { scale: .985, duration: .08, yoyo: true, repeat: 1 }, b2);
    tl.to(q(el, '.s5-login'), { autoAlpha: 0, duration: .4, ease: 'power2.in' }, b2 + .12);
    tl.fromTo(qa(el, '.s5-form .field'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .35, stagger: .04, ease: 'power3.out' }, b2 + .4);
    let c = b2 + .9;
    cur.show(tl, c, 900, 620);
    [['#fU', I.unidade, 0], ['#fD', I.depto, 0], ['#fP', I.produto, 1], ['#fQ', I.qtd, 1], ['#fR', I.prioridade, 0], ['#fJ', I.just, 1]].forEach(([id, val, typed]) => {
      cur.move(tl, id, c, .4);
      Kit.cls(tl, q(el, id), 'focus', c + .35);
      let e;
      if (typed) e = Kit.type(tl, sp(id), val, c + .4, 30);
      else { Kit.text(tl, sp(id), '', val, c + .5); e = c + .55; }
      Kit.cls(tl, q(el, id), 'focus', e + .12, true);
      c = e + .14;
    });
    cur.move(tl, '#fSend', c, .45);
    cur.click(tl, '#fSend', c + .5);

    const b3 = c + .62;
    tl.addLabel('b3', b3);
    Kit.beat(tl, el, 2, b3);
    tl.fromTo(q(el, '.toast'), { opacity: 0, y: -16, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: .5, ease: 'back.out(1.8)' }, b3 + .1);
    tl.to(q(el, '.tag.mut'), { opacity: 0, duration: .2 }, b3);
    const b4 = b3 + 2.2;
    tl.addLabel('b4', b4);
    tl.to(q(el, '.toast'), { opacity: 0, y: -10, duration: .3, ease: 'power2.in' }, b4);
    Kit.beat(tl, el, 3, b4);
    Kit.text(tl, q(el, '#crumb'), 'Nova solicitação', 'Minhas solicitações', b4);
    tl.to(q(el, '.s5-a'), { autoAlpha: 0, x: -30, duration: .35, ease: 'power2.in' }, b4);
    tl.fromTo(q(el, '.s5-b'), { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: .5, ease: 'power3.out' }, b4 + .25);
    tl.fromTo(qa(el, '.s5-b tbody tr'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .35, stagger: .08, ease: 'power3.out' }, b4 + .4);
    cur.move(tl, '.s5-track', b4 + .8, .6);
    cur.hide(tl, b4 + 1.5);
    tl.fromTo(qa(el, '.s5-step'), { opacity: .4 }, { opacity: 1, duration: .3, stagger: .06 }, b4 + .8);
    const st2 = qa(el, '.s5-step')[1];
    Kit.cls(tl, st2, 'done', b4 + 2.2);
    Kit.text(tl, q(el, '#st span'), 'Nova', 'Em análise', b4 + 2.2);
    tl.fromTo(q(el, '#st'), { scale: 1 }, { scale: 1.12, duration: .18, yoyo: true, repeat: 1 }, b4 + 2.2);
    tl.to({}, { duration: .1 }, b4 + 3.2);
  }
});
