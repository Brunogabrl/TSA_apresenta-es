/* Cena 09: equipe e aprovações. A matriz mostra quem faz o quê; o celular decide a compra da cena anterior. */
Deck.add({
  n: 9, title: 'Equipe e aprovações', icon: '', hold: 6, interactive: true,
  mount(el) {
    const { head, beats, brl } = Kit, G = D.COMPRA, A = D.obra('A');
    const glyph = v => v === 2 ? '<span class="pm full" title="Acesso completo"></span>' : v === 1 ? '<span class="pm part" title="Restrito às próprias obras ou alçada"></span>' : '<span class="pm none" title="Sem acesso"></span>';
    const matrix = `<div class="card e-m"><table class="tbl"><tr><th>Perfil</th>${D.ACOES.map(a => `<th class="ct">${a.replace(' ', '<br>')}</th>`).join('')}</tr>
      ${D.PERFIS.map((p, i) => `<tr class="row r${i}"><td><span class="e-p"><span class="avatar">${p.p.ini}</span><b>${p.nome}</b></span></td>${p.a.map(v => `<td class="ct">${glyph(v)}</td>`).join('')}</tr>`).join('')}</table>
      <div class="legend" style="margin-top:12px"><span>${glyph(2)}Completo</span><span>${glyph(1)}Limitado às próprias obras ou à alçada</span><span>${glyph(0)}Sem acesso</span></div></div>`;
    const inbox = [['Compra', G.item, brl(G.total), 'x-c'], ['Despesa', 'Frete extra, Obra C', 'R$ 8.400', ''], ['Pagamento', 'CP-2288, Fornecedor Beta', 'R$ 324.500', ''], ['Orçamento', 'Remanejamento, Obra B', 'R$ 60.000', '']];
    const phone = `<div class="phone"><div class="ph-notch"></div><div class="ph-s">
      <div class="ph-h"><span>Aprovações</span><b class="a-badge" id="phN">${inbox.length}</b></div>
      <div class="ph-l">${inbox.map(i => `<div class="ph-i ${i[3]}"><small>${i[0]}</small><b>${i[1]}</b><span>${i[2]}</span></div>`).join('')}</div>
      <div class="ph-d">
        <span class="tag warn" id="phT"><i class="fa"></i>Aguardando decisão</span>
        <h3>${G.item}</h3><p>${A.nome}<br>${G.forn}</p><b class="ph-v">${brl(G.total)}</b>
        <dl><dt>Solicitante</dt><dd>${G.solicitante.nome}</dd><dt>Cotações</dt><dd>${D.COTACOES.length}, menor preço</dd><dt>Saldo da categoria</dt><dd>suficiente</dd></dl>
        <div class="ph-a"><button class="btn" id="phN2">Reprovar</button><button class="btn red" id="phY">Aprovar</button></div>
      </div></div></div>`;
    const fx = `<div class="e-fx">
      <div><small>Pedido de compra</small><b>${G.pc}</b><span>${G.forn}, entrega em ${G.prazo} dias</span></div>
      <div><small>Comprometido, ${A.nome}</small><b id="fxC">${brl(G.compAntes)}</b><span>+${brl(G.total)}</span></div>
      <div><small>Saldo disponível da obra</small><b id="fxS">${brl(G.saldoAntes)}</b><span>Atualizado na hora</span></div>
      <div><small>Contas a pagar</small><b>${G.parcelas} × ${brl(G.parcela)}</b><span>30, 60 e 90 dias</span></div></div>`;
    el.innerHTML = `<div class="lay s9b"><div class="e-l"><div class="e-h">${head('Equipe e aprovações', 'Cada perfil vê e executa <em>somente o que lhe cabe.</em>')}</div><span class="a-demo e-demo"><i class="fa"></i>Dados ilustrativos</span>${matrix}${fx}</div>
      <div class="e-r">${phone}</div>
      <div class="e-b">${beats(['Perfis e permissões', 'Exemplo: encarregado', 'Pendências da diretoria', 'A decisão', 'O efeito imediato'])}</div></div>`;
  },
  anim(tl, el) {
    const { q, qa, step, railIn, flip, count, brl } = Kit, G = D.COMPRA;
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(q(el, '.e-m'), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, .6);
    tl.fromTo(qa(el, '.pm'), { scale: 0 }, { scale: 1, duration: .22, stagger: .009, ease: 'power3.out' }, .9);
    tl.set(qa(el, '.e-fx>div'), { opacity: 0, y: 12 }, 0);
    tl.fromTo(q(el, '.phone'), { opacity: 0, y: 40 }, { opacity: 0, y: 40, duration: .01 }, 0);

    step(tl, el, 1, 3.2);
    tl.addLabel('b', 3.2);
    const rows = qa(el, '.row');
    const others = rows.filter((_, i) => i !== 4);
    tl.to(others, { opacity: .25, duration: .4 }, 3.3);
    Kit.cls(tl, rows[4], 'sel', 3.3);
    tl.to(others, { opacity: 1, duration: .4 }, 5.4);
    Kit.cls(tl, rows[4], 'sel', 5.4, true);

    step(tl, el, 2, 5.9);
    tl.to(q(el, '.phone'), { opacity: 1, y: 0, duration: .8, ease: 'power3.out' }, 6);
    tl.fromTo(qa(el, '.ph-i'), { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: .35, stagger: .12, ease: 'power3.out' }, 6.5);
    tl.set(q(el, '.ph-d'), { yPercent: 100 }, 0);
    tl.to(q(el, '.ph-i.x-c'), { backgroundColor: '#FBEDED', duration: .3 }, 7.6);
    tl.to(q(el, '.ph-d'), { yPercent: 0, duration: .55, ease: 'power3.inOut' }, 8);

    step(tl, el, 3, 9.6);
    const y = q(el, '#phY'), tag = q(el, '#phT');
    tl.fromTo(y, { scale: 1 }, { scale: .95, duration: .1, yoyo: true, repeat: 1 }, 10);
    flip(tl, 10.2, on => {
      tag.className = 'tag ' + (on ? 'done' : 'warn');
      tag.innerHTML = on ? '<i class="fa"></i>Aprovada' : '<i class="fa"></i>Aguardando decisão';
      q(el, '#phN').textContent = on ? 3 : 4;
    });

    step(tl, el, 4, 11.2);
    tl.to(qa(el, '.e-fx>div'), { opacity: 1, y: 0, duration: .5, stagger: .14, ease: 'power3.out' }, 11.3);
    count(tl, q(el, '#fxC'), G.compDepois, 11.7, 1, brl, G.compAntes);
    count(tl, q(el, '#fxS'), G.saldoDepois, 11.85, 1, brl, G.saldoAntes);
    tl.to({}, { duration: .1 }, 13.4);

    // Demonstração ao vivo: a decisão pode ser refeita, sem persistir nada
    const decide = ok => {
      tag.className = 'tag ' + (ok ? 'done' : 'bad');
      tag.innerHTML = ok ? '<i class="fa"></i>Aprovada' : '<i class="fa"></i>Reprovada';
      q(el, '#fxC').textContent = brl(ok ? G.compDepois : G.compAntes);
      q(el, '#fxS').textContent = brl(ok ? G.saldoDepois : G.saldoAntes);
      gsap.to(qa(el, '.e-fx>div'), { opacity: ok ? 1 : .35, duration: .3 });
    };
    Kit.live(tl, el, '#phY', () => decide(true));
    Kit.live(tl, el, '#phN2', () => decide(false));
  }
});
