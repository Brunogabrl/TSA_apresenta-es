/* Cena 07: base de fornecedores e comparação de três propostas para a REQ-2026-0148. */
Deck.add({
  n: 7, title: 'Fornecedores e cotações', icon: '', brand: 'O sistema em ação', hold: 6,
  mount(el) {
    const F = D.FORNECEDORES, brl = D.brl;
    const a = `<div class="a-h"><h3>Fornecedores</h3><span class="chip" style="margin-left:6px">Categoria: <b>Todas</b> <i class="fa"></i></span><span class="btn pri sp"><i class="fa"></i> Novo fornecedor</span></div>
      <div class="card" style="overflow:hidden"><table class="tb s7-t"><thead><tr><th>Nome</th><th>CNPJ</th><th>Categoria</th><th>Contato</th><th>Prazo</th><th>Condição</th><th class="num">Compras</th></tr></thead><tbody>
      ${F.map((f, i) => `<tr id="f${i}"><td><b style="font-weight:600">${f.nome}</b></td><td style="color:var(--ink3)">00.000.00${i + 1}/0001-00</td><td>${f.cat}</td><td>${f.contato}</td><td>${f.prazo}</td><td>${f.cond}</td><td class="num">${f.compras}</td></tr>`).join('')}
      </tbody></table></div>
      <div class="card s7-det"><h4>${F[2].nome}</h4><span class="tag ok" style="margin-top:8px"><i class="fa"></i>Cadastro ativo</span>
      <dl><dt>CNPJ</dt><dd>00.000.003/0001-00</dd><dt>Contato</dt><dd>${F[2].contato}</dd><dt>Prazo médio</dt><dd>${F[2].prazo}</dd><dt>Condição</dt><dd>${F[2].cond}</dd></dl>
      <h5>Histórico de compras</h5>
      <div class="s7-mini"><span>PC-2026-0078 · Disco de corte</span><b>${brl(742)}</b></div><div class="s7-mini"><span>PC-2026-0064 · Capacetes</span><b>${brl(1260)}</b></div><div class="s7-mini"><span>PC-2026-0051 · Luvas</span><b>${brl(576)}</b></div></div>`;
    const P = D.PROPOSTAS;
    const rows = [['Preço unitário', p => brl(p.unit)], ['Subtotal (20 pares)', p => brl(p.sub)], ['Frete', p => p.frete ? brl(p.frete) : 'Incluso'], ['Prazo', p => p.prazo], ['Pagamento', p => p.cond]];
    const b = `<div class="a-h"><h3>Comparar propostas</h3><span class="code" style="font-size:17px">${D.REQ}</span><span style="color:var(--ink3);font-size:16px">${D.REQ_ITEM.produto}, ${D.REQ_ITEM.qtd}</span><span class="tag warn sp"><i class="fa"></i>Propostas fictícias de exemplo</span></div>
      <div class="s7-cmp"><div class="s7-lab">${rows.map(r => `<div class="s7-r">${r[0]}</div>`).join('')}<div class="s7-r tot" style="font-size:15px;font-weight:600;letter-spacing:0">Valor total</div></div>
      ${P.map(p => `<div class="s7-col ${p.win ? 'win' : ''}">${p.win ? '<span class="s7-win"><i class="fa"></i>Selecionada</span>' : ''}<h4>${p.f}</h4>${rows.map(r => `<div class="s7-r">${r[1](p)}</div>`).join('')}<div class="s7-r tot" data-v="${p.total}">${brl(0)}</div></div>`).join('')}</div>
      <div class="card s7-dec"><i class="fa"></i><div><b>Escolha documentada</b><small id="dec"></small></div><span class="avatar">AR</span></div>`;
    el.innerHTML = `<div class="lay-rail"><div class="rail">${Kit.head('Fornecedores e cotações', 'Decidir com <em>informação lado a lado.</em>', '')}
      ${Kit.beats(['Base única de fornecedores', 'Histórico de cada parceiro', 'Propostas comparadas', 'Escolha registrada'])}
      <p class="msg">O sistema ajuda a comparar as propostas e a documentar a escolha do fornecedor.</p></div>
      <div class="fitbox">${Kit.fitWrap(1320, 840, Kit.app({ active: 'forn', crumb: 'Compras / <b id="c7">Fornecedores</b>', user: D.P.compras }, `<div class="s7-a">${a}</div><div class="s7-b">${b}</div>`))}</div></div>`;
  },
  anim(tl, el) {
    const { q, qa } = Kit;
    Kit.railIn(tl, el, .1);
    tl.fromTo(q(el, '.msg'), { opacity: 0 }, { opacity: 0, duration: .01 }, .05);
    tl.set(q(el, '.s7-b'), { autoAlpha: 0 }, 0);
    tl.set(q(el, '.s7-det'), { autoAlpha: 0 }, 0);
    Kit.beat(tl, el, 0, .9);
    tl.fromTo(qa(el, '.s7-t tbody tr'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .35, stagger: .09, ease: 'power3.out' }, .9);
    const cur = Kit.cursor(el);
    cur.show(tl, 2.2, 700, 620);
    cur.move(tl, '#f2', 2.3, .7);
    cur.click(tl, '#f2', 3.05);
    tl.addLabel('b2', 3.15);
    Kit.beat(tl, el, 1, 3.15);
    Kit.cls(tl, q(el, '#f2'), 'hl', 3.15);
    tl.fromTo(q(el, '.s7-det'), { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0, duration: .45, ease: 'power3.out' }, 3.2);
    tl.fromTo(qa(el, '.s7-mini'), { opacity: 0, x: 12 }, { opacity: 1, x: 0, duration: .3, stagger: .12 }, 3.6);
    cur.hide(tl, 3.5);
    tl.addLabel('b3', 6.2);
    Kit.beat(tl, el, 2, 6.2);
    Kit.text(tl, q(el, '#c7'), 'Fornecedores', 'Cotação', 6.2);
    tl.to(q(el, '.s7-a'), { autoAlpha: 0, x: -30, duration: .32, ease: 'power2.in' }, 6.2);
    tl.fromTo(q(el, '.s7-b'), { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: .5, ease: 'power3.out' }, 6.45);
    tl.fromTo(qa(el, '.s7-col'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .5, stagger: .16, ease: 'power3.out' }, 6.55);
    tl.fromTo(q(el, '.s7-lab'), { opacity: 0 }, { opacity: 1, duration: .4 }, 6.6);
    tl.set(q(el, '.s7-win'), { opacity: 0 }, 0);
    qa(el, '.s7-r.tot[data-v]').forEach((e, i) => Kit.count(tl, e, +e.dataset.v, 7.2 + i * .2, 1.1, D.brl));
    tl.set(q(el, '.s7-dec'), { opacity: 0 }, 0);
    tl.addLabel('b4', 9);
    Kit.beat(tl, el, 3, 9);
    tl.fromTo(qa(el, '.s7-col').slice(0, 2), { opacity: 1 }, { opacity: .55, duration: .4 }, 9.1);
    tl.fromTo(q(el, '.s7-win'), { opacity: 0, y: 8, scale: .8 }, { opacity: 1, y: 0, scale: 1, duration: .4, ease: 'back.out(2)' }, 9.2);
    tl.fromTo(q(el, '.s7-dec'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .45, ease: 'power3.out' }, 9.5);
    const end = Kit.type(tl, q(el, '#dec'), 'Menor valor total com prazo adequado. Registrado por Ana Ribeiro em 06/11 às 15:10.', 9.8, 42);
    tl.to(q(el, '.msg'), { opacity: 1, duration: .6 }, end - .4);
    tl.to({}, { duration: .1 }, end + .6);
  }
});
