/* Cenas 11 a 14: produção e venda juntas, gestão, a jornada completa e o encerramento. */

Deck.add({
  n: 11, title: 'Produção e venda juntas', icon: Kit.I.muda, hold: 10, interactive: true, chapter: ['Capítulo 5', 'Um sistema só'],
  mount(el) {
    const K = Kit, { fa, app, head, beats, fitWrap, num } = K, L = D.LOTE, P = D.PREV;
    const et = [['semente', 'Semeio', L.semeio, `${L.mudas} mudas`], ['muda', 'Berçário', L.berc, L.estufa], ['tesoura', 'Colheita', L.colheita, `${L.colhidos} pés`]];
    const dest = L.destinos.map(d => `<div class="s11-d ${d[0] === D.FIO.loja ? 'fio' : ''}"><span>${fa('loja')}${d[0]}</span><b>${d[1]} pés</b></div>`).join('');
    const vend = D.sum(L.destinos.map(d => d[1])), sobra = L.colhidos - vend;
    const dia = t => { const [d, m] = t.split('/'); return Date.UTC(2026, m - 1, d); }, ciclo = Math.round((dia(L.colheita) - dia(L.semeio)) / 864e5);
    const kp = [['relogio', 'Ciclo', ciclo + ' dias', 'do semeio à colheita'], ['muda', 'Aproveitamento', K.pct(L.colhidos / L.mudas), 'colhidos sobre semeados'], ['loja', 'Já vendido', vend + ' pés', `em ${L.destinos.length} lojas`]];
    const main = `<div class="s11-g"><div class="card s11-l"><h4>${fa('folha')}Lote ${L.cod} <small>${L.cultura} · ${L.estufa}</small></h4><div class="cb">
        <div class="s11-et">${et.map(e => `<div class="s11-e">${fa(e[0])}<b>${e[1]}</b><small>${e[2]}</small><em>${e[3]}</em></div>`).join('<i class="s11-ar"></i>')}</div>
        <h5>${fa('caminhao')}Para onde foi</h5><div class="s11-ds">${dest}<div class="s11-d sb"><span>${fa('caixa')}Ainda sem destino</span><b>${sobra} pés</b></div></div>
        <div class="s11-kp">${kp.map(k => `<div class="s11-k">${fa(k[0])}<span><small>${k[1]}</small><b>${k[2]}</b><em>${k[3]}</em></span></div>`).join('')}</div></div></div>
      <div class="card s11-p"><h4>${fa('tendencia')}Sugestão de pedido <small>Crespa · ${D.FIO.loja} · terças</small></h4><div class="cb">
        <div class="s11-ch">${K.columns({ w: 760, h: 300, labels: P.semanas, vals: P.vals, hl: 7, top: v => v, fmt: num, tip: v => v + ' pés' })}</div>
        <div class="s11-sg"><span><small>Sugestão para a próxima terça</small><b>${P.sug} pés</b><em>faixa normal ${P.min} a ${P.max}</em></span><span class="s11-cm">${fa('calc')}Mediana das últimas 6 terças. Conta simples, que a equipe confere. Sem inteligência artificial.</span></div>
        <p class="s11-ob">${fa('info')}Sugestão não é pedido. Só vira pedido quando a loja confirma.</p></div></div></div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Produção e venda juntas', 'Da semente à loja, <em>no mesmo cadastro.</em>')}</div>${beats(['O lote conta a história', 'Para onde foi cada pé', 'O histórico sugere o próximo pedido'])}</div>
      <div class="fitbox">${fitWrap(1790, 860, app({ active: 'hist', titulo: 'Rastreio e previsão', icone: 'elo', sub: 'Histórico do lote e das vendas' }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, rise } = K;
    K.railIn(tl, el, .1);
    step(tl, el, 0, .3);
    rise(tl, qa(el, '.s11-e'), .9, { st: .35 });
    rise(tl, qa(el, '.s11-ar'), 1.1, { st: .35, y: 0, x: -10 });
    step(tl, el, 1, 2.8);
    rise(tl, qa(el, '.s11-d'), 2.9, { st: .15, x: -12, y: 0 });
    rise(tl, qa(el, '.s11-k'), 4.1, { st: .15 });
    step(tl, el, 2, 5);
    rise(tl, q(el, '.s11-p'), 5.1);
    K.grow(tl, qa(el, '.s11-ch .bar'), 5.5);
    rise(tl, qa(el, '.s11-ch .vt'), 6, { st: .08, y: 6 });
    rise(tl, q(el, '.s11-sg'), 7);
    rise(tl, q(el, '.s11-ob'), 8);
    tl.to({}, { duration: .1 }, 9.4);
    K.live(tl, el, '.s11-ch .hit', (e, i, ev) => {
      qa(el, '.s11-ch .bar').forEach((b, n) => b.classList.toggle('hl', n === i));
      qa(el, '.s11-ch .ax').forEach((a, n) => a.classList.toggle('hl', n === i + 3));
    });
  }
});

Deck.add({
  n: 12, title: 'Gestão', icon: Kit.I.painel, hold: 9, interactive: true,
  mount(el) {
    const K = Kit, { fa, app, head, beats, fitWrap, brl, pct, dec } = K, P = D.PAINEL;
    this.per = n => {
      const v = P.vendas.slice(-n), a = P.atend.slice(-n);
      return { vendas: D.sum(v), med: D.sum(a) / n, lab: D.SEMANAS.slice(-n), v };
    };
    const r = this.per(8), rec = D.sum(D.RECEBER.map(x => x.vencido));
    const main = `<div class="s12-g"><div class="s12-k">
        <div class="card kpi g"><span>Vendas no período</span><b class="s12-v">R$ ${dec(r.vendas, 1)} mil</b><small>faturado, não pedido</small></div>
        <div class="card kpi"><span>Atendimento</span><b class="s12-a">${pct(r.med)}</b><small>entregue sobre pedido</small></div>
        <div class="card kpi"><span>Vencido</span><b class="low">${brl(rec)}</b><small>${D.TITULOS.filter(t => t.sit === 'Vencido').length} títulos, ${D.RECEBER.filter(x => x.vencido).length} redes</small></div>
        <div class="card kpi"><span>Pedidos de terça</span><b>${D.TOT.lojas} lojas</b><small>${K.num(D.TOT.pes)} pés em ${D.CARGAS.length} cargas</small></div></div>
      <div class="card s12-c"><h4>${fa('tendencia')}Vendas por semana <span class="s12-ch"><button class="chip" data-n="4">4 semanas</button><button class="chip on" data-n="8">8 semanas</button></span></h4><div class="cb s12-cv">${K.columns({ w: 980, h: 360, labels: r.lab, vals: r.v, hl: r.v.length - 1, top: v => dec(v, 1), fmt: v => dec(v, v % 1 ? 1 : 0), tip: v => 'R$ ' + dec(v, 1) + ' mil' })}</div></div>
      <div class="card s12-r"><h4>${fa('alerta')}Motivos de recusa <small>pés, 8 semanas</small></h4><div class="cb">${K.hbars(P.recusa, { fmt: v => v })}<p class="s12-ob">A avaria no transporte lidera. Dá para agir na embalagem ou na carga.</p>
        <div class="s12-cg"><h5>${fa('caminhao')}Cargas de terça <small>pés</small></h5>${K.hbars(D.CARGAS.map(c => [`${c.nome} <small>${c.lojas} lojas</small>`, c.pes]))}</div></div></div></div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Gestão', 'O dono vê <em>a semana inteira</em> em uma tela.')}</div>${beats(['Os números que importam', 'A tendência das vendas', 'Onde a venda se perde'])}</div>
      <div class="fitbox">${fitWrap(1790, 860, app({ active: 'inicio', titulo: 'Painel de vendas', icone: 'painel', sub: 'Números ilustrativos' }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, rise, dec, pct } = K;
    K.railIn(tl, el, .1);
    step(tl, el, 0, .3);
    rise(tl, qa(el, '.s12-k .kpi'), .8, { st: .15 });
    step(tl, el, 1, 2.8);
    rise(tl, q(el, '.s12-c'), 2.9);
    K.grow(tl, qa(el, '.s12-c .bar'), 3.2);
    rise(tl, qa(el, '.s12-c .vt'), 3.8, { st: .08, y: 6 });
    step(tl, el, 2, 5.6);
    rise(tl, q(el, '.s12-r'), 5.7);
    tl.fromTo(qa(el, '.s12-r .cb > .hb .hb-t i'), { scaleX: 0 }, { scaleX: 1, duration: .8, stagger: .12 }, 6);
    rise(tl, q(el, '.s12-ob'), 7.2);
    rise(tl, q(el, '.s12-cg h5'), 7.6);
    tl.fromTo(qa(el, '.s12-cg .hb-t i'), { scaleX: 0 }, { scaleX: 1, duration: .8, stagger: .12 }, 7.8);
    tl.to({}, { duration: .1 }, 8.9);
    K.live(tl, el, '.s12-ch .chip', e => {
      const n = +e.dataset.n, r = this.per(n);
      qa(el, '.s12-ch .chip').forEach(x => x.classList.toggle('on', x === e));
      q(el, '.s12-cv').innerHTML = K.columns({ w: 980, h: 360, labels: r.lab, vals: r.v, hl: r.v.length - 1, top: v => dec(v, 1), fmt: v => dec(v, v % 1 ? 1 : 0), tip: v => 'R$ ' + dec(v, 1) + ' mil' });
      q(el, '.s12-v').textContent = `R$ ${dec(r.vendas, 1)} mil`;
      q(el, '.s12-a').textContent = pct(r.med);
      K.grow(null, qa(el, '.s12-c .bar'), 0, .05, .4);
    });
  }
});

Deck.add({
  n: 13, title: 'A jornada completa', icon: Kit.I.rota, hold: 11,
  mount(el) {
    const K = Kit, { fa, head, beats, brl } = K, N = D.NUM;
    const J = [
      ['Segunda', '17:42', 'carrinho', 'Pedido no portal', `${N.pedido} pés, 15 caixas`],
      ['Segunda', '17:43', 'enviar', 'Confirmação no WhatsApp', 'mensagem de modelo aprovada'],
      ['Segunda', '20:10', 'balanca', 'Fechamento', `colheita lançada, corte de ${D.FIO.corte.pes} pés de trio`],
      ['Terça', '04:50', 'caixa', 'Separação', 'conferida no celular'],
      ['Terça', '05:30', 'caminhao', 'Carga verde sai', `${D.CARGAS[0].resp}, parada 1`],
      ['Terça', '07:48', 'loja', 'Entregue', `${N.entregue} pés, ${D.FIO.recusa.pes} recusados com foto`],
      ['Terça', '09:10', 'fatura', 'Faturado', brl(N.fatura)],
      ['22/12', '10:05', 'dinheiro', 'Pago e baixado', 'título encerrado']];
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('A jornada completa', 'Um pedido, <em>do clique ao dinheiro.</em>', `O pedido da ${D.FIO.loja}, minuto a minuto. Tudo registrado, com quem fez e quando.`)}</div>${beats(['Da loja à fazenda', 'Da fazenda à loja', 'Da loja ao caixa'])}</div>
      <div class="s13-c"><div class="s13-ln"><i></i></div><div class="s13-tr">${J.map((j, i) => `<div class="s13-n ${i % 2 ? 'b' : 'a'}"><div class="s13-cd"><small>${j[0]} · ${j[1]}</small><b>${j[3]}</b><em>${j[4]}</em></div><span class="s13-p">${fa(j[2])}</span></div>`).join('')}</div>
        <div class="s13-rs"><span>${fa('ok')}<b>Uma tela responde</b> quanto a loja pediu, recebeu, devolveu e pagou.</span></div></div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, rise } = K, n = qa(el, '.s13-n');
    K.railIn(tl, el, .1);
    step(tl, el, 0, .3);
    const at = [1, 1.7, 2.4, 3.6, 4.3, 5, 6.6, 7.3];
    tl.fromTo(q(el, '.s13-ln i'), { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 7, ease: 'none' }, .9);
    n.forEach((x, i) => { rise(tl, q(x, '.s13-p'), at[i], { y: 0 }); rise(tl, q(x, '.s13-cd'), at[i] + .1, { y: i % 2 ? -14 : 14 }); });
    step(tl, el, 1, 3.4);
    step(tl, el, 2, 6.4);
    rise(tl, q(el, '.s13-rs'), 8.4);
    tl.to({}, { duration: .1 }, 9.6);
  }
});

Deck.add({
  n: 14, title: 'Encerramento', icon: Kit.I.aperto, film: 'encerramento', hold: 12, dark: true, noBrand: true,
  mount(el) {
    const { fa, marca } = Kit;
    const ps = [['Validar o fluxo com a equipe', 'Responder as dúvidas abertas sobre pedidos, cortes e modalidades.'], ['Definir a regra fiscal', 'Com o contador: qual documento sai em cada caso.'],
      ['Começar por uma carga', 'Piloto com uma carga e poucas lojas, ao lado da planilha, até ela poder sair.']];
    el.innerHTML = `<img class="s14-img" src="assets/video/encerramento-poster.jpg" alt=""><div class="s14-w"><div class="s14-l"><div class="s14-mk">${marca('claro')}</div><div class="kicker">Preparado para a Nature Hidroponia</div>
        <h1 class="s14-h">A venda passa a morar <em>onde a alface nasce.</em></h1>
        <div class="s14-ps">${ps.map((p, i) => `<div class="s14-p"><b>${i + 1}</b><span><strong>${p[0]}</strong>${p[1]}</span></div>`).join('')}</div>
        <div class="s14-tsa"><span>Desenvolvido por</span><img src="assets/img/tsa-logo-branca.png" alt="TSA, Tavares Sistemas e Automação"></div></div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, rise } = K;
    step(tl, el, 0, 0);
    rise(tl, q(el, '.s14-mk'), .1);
    tl.fromTo(q(el, '.kicker'), { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: .5 }, .3);
    K.drift(tl, q(el, '.s14-h'), .4, .02);
    rise(tl, qa(el, '.s14-p'), 2.2, { st: .4, x: -14, y: 0 });
    rise(tl, q(el, '.s14-tsa'), 3.8);
    tl.to({}, { duration: .1 }, 4.4);
  }
});
