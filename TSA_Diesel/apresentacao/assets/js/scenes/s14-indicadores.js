/* Cena 14: gestão e indicadores. Tudo o que as cenas anteriores lançaram vira número de gestão.
   O período (mês, trimestre, semestre) recalcula indicadores e gráficos a partir de data.js. */
Deck.add({
  n: 14, title: 'Gestão e indicadores', icon: Kit.I.painel, chapter: ['Capítulo 4', 'A visão gerencial'], hold: 8, interactive: true,
  mount(el) {
    const K = Kit, { fa, tag, brl0, mil, num, pct, app, head, beats, fitWrap, columns, donut, hbars } = K, F = D.FAT, I = D.IND;
    this.P = { m: [5, 5, 'Novembro, até 25/11'], t: [3, 5, 'Set a nov'], s: [0, 5, 'Jun a nov'] };
    this.calc = k => {
      const [a, b] = this.P[k], r = (arr) => D.sum(arr.slice(a, b + 1));
      const tot = r(F.tot), os = r(F.os), cp = r(F.custoPecas), cm = r(F.custoMO), mg = tot - cp - cm;
      return { tot, os, ticket: tot * 1000 / os, cp, cm, mg, mgp: mg / tot, serv: r(F.serv), pecas: r(F.pecas) };
    };
    this.kpis = k => { const c = this.calc(k); return [
      ['Faturamento', mil(c.tot), `Serviços ${mil(c.serv)} · peças ${mil(c.pecas)}`, 'hero'],
      ['OS concluídas', num(c.os), this.P[k][2], ''],
      ['Ticket médio', brl0(c.ticket), 'por OS concluída', ''],
      ['Margem bruta', pct(c.mgp), `${mil(c.mg)} depois de peças e mão de obra`, ''],
      ['OS em andamento', num(I.emAndamento), `${I.aguardAprov} aguardando aprovação · ${I.aguardPecas} peças`, ''],
      ['Pagamentos em atraso', brl0(I.inadValor), `${I.inadClientes} clientes`, 'bad']
    ].map(x => `<div class="card kpi ${x[3] === 'hero' ? 'hero' : ''}"><span>${x[0]}</span><b class="${x[3] === 'bad' ? 'low' : ''}">${x[1]}</b><small>${x[2]}</small></div>`).join(''); };
    this.cost = k => { const c = this.calc(k); return `<div class="s14-dn">${donut({ r: 74, sw: 24, parts: [{ name: 'Custo das peças', v: c.cp, cls: 'c' }, { name: 'Custo da mão de obra', v: c.cm, cls: 'b' }, { name: 'Margem bruta', v: c.mg, cls: 'a' }], fmt: v => mil(v) })}<div class="s14-dc"><b>${pct(c.mgp)}</b><small>margem</small></div></div>
      <div class="s14-dl"><div><i class="k l"></i><span>Custo das peças</span><b>${mil(c.cp)}</b></div><div><i class="k m"></i><span>Custo da mão de obra</span><b>${mil(c.cm)}</b></div><div><i class="k"></i><span>Margem bruta</span><b>${mil(c.mg)}</b></div><div class="t"><span>Faturamento</span><b>${mil(c.tot)}</b></div></div>`; };
    this.chart = k => columns({ w: 560, h: 215, labels: D.MESES.map((m, i) => i === 5 ? 'Nov*' : m), series: [{ name: 'Serviços', vals: F.serv, cls: 'a' }, { name: 'Peças', vals: F.pecas, cls: 'b' }], stacked: true, fmt: v => num(v), tip: v => mil(v), bw: 44, hl: 5 });
    const prod = hbars(D.MEC.map(m => [m.nome.split(' ')[0] + ' ' + m.nome.split(' ')[1][0] + '.', Math.round(m.prod * 100), `${m.apont} h de ${m.disp} h`]), { max: 100, fmt: v => v + '%', cls: r => r[1] >= 85 ? 'hl' : r[1] < 70 ? 'mut' : '', tip: r => `${r[1]}% · ${r[2]}` });
    const abertas = hbars(D.ABERTAS.map(a => [a[0], a[1]]), { fmt: v => v + ' OS', cls: r => /Aguardando (aprova|peças)/.test(r[0]) ? 'mut' : '' });
    const tipo = hbars(D.POR_TIPO.map(t => [t[0], t[1]]), { fmt: v => mil(v), cls: (r, i) => i === 0 ? 'hl' : '' });
    const pend = [
      ['alerta', 'warn', `${I.aguardAprov} orçamentos aguardando aprovação`, 'Valor em aberto: R$ 14.100'],
      ['cubos', 'warn', `${I.abaixoMin} peças abaixo do estoque mínimo`, `Estoque total: ${brl0(I.estoqueValor)}`],
      ['fin', 'bad', `${I.inadClientes} clientes com pagamento em atraso`, `${brl0(I.inadValor)} · cobrança automática ativa`],
      ['prev', 'info', `${D.ALERTAS.length} veículos com preventiva em até 40 dias`, 'Alertas programados por WhatsApp']
    ].map(p => `<div class="s14-p ${p[1]}">${fa(p[0])}<span><b>${p[2]}</b><small>${p[3]}</small></span></div>`).join('');
    const main = `<div class="s14-g">
      <div class="s14-bar"><span class="s14-ti">${fa('painel')}Painel da oficina</span>${Object.entries(this.P).map(([k, p], i) => `<button class="chip ${i ? '' : 'on'}" data-p="${k}" data-live>${['Mês', 'Trimestre', 'Semestre'][i]} <small>${p[2]}</small></button>`).join('')}</div>
      <div class="s14-k">${this.kpis('m')}</div>
      <div class="card s14-c1"><h4>${fa('rel')}Faturamento mensal <small class="r">serviços e peças, R$ mil</small></h4><div class="legend"><span><i class="k"></i>Serviços</span><span><i class="k l"></i>Peças</span></div><div class="s14-ch">${this.chart('m')}</div></div>
      <div class="card s14-c2"><h4>${fa('calc')}Custos e rentabilidade <small class="r" id="s14pl">${this.P.m[2]}</small></h4><div class="s14-cost">${this.cost('m')}</div></div>
      <div class="card s14-c3"><h4>${fa('equipe')}Produtividade da equipe <small class="r">horas em OS / disponíveis</small></h4>${prod}</div>
      <div class="card s14-c4"><h4>${fa('os')}OS em andamento <small class="r">${I.emAndamento} hoje</small></h4>${abertas}</div>
      <div class="card s14-c5"><h4>${fa('chave')}Receita por tipo de serviço <small class="r">novembro</small></h4>${tipo}</div>
      <div class="card s14-c6"><h4>${fa('sino')}Pendências que pedem atenção</h4>${pend}</div></div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Gestão e indicadores', 'A oficina inteira <em>em números confiáveis.</em>')}</div>${beats(['Indicadores do período', 'Faturamento e margem', 'Equipe e serviços', 'Pendências'])}</div>
      <div class="fitbox">${fitWrap(1792, 840, app({ active: 'painel', crumb: 'Painel / <b>25 de novembro de 2026</b>', user: D.P.ges }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn } = K;
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(qa(el, '.s14-k .kpi'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .45, stagger: .08, ease: 'power3.out' }, .6);
    tl.set(qa(el, '.s14-g > .card'), { opacity: 0, y: 14 }, 0);

    step(tl, el, 1, 2.6);
    tl.to(qa(el, '.s14-c1, .s14-c2'), { opacity: 1, y: 0, duration: .5, stagger: .15, ease: 'power3.out' }, 2.7);
    tl.fromTo(qa(el, '.s14-c1 .bar'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: .6, stagger: .03, ease: 'power3.out' }, 2.9);
    tl.fromTo(qa(el, '.s14-c2 .dn'), { opacity: 0 }, { opacity: 1, duration: .4, stagger: .2 }, 3.1);

    step(tl, el, 2, 5.4);
    tl.to(qa(el, '.s14-c3, .s14-c4, .s14-c5'), { opacity: 1, y: 0, duration: .5, stagger: .15, ease: 'power3.out' }, 5.5);
    tl.fromTo(qa(el, '.s14-c3 .hb-t i, .s14-c4 .hb-t i, .s14-c5 .hb-t i'), { scaleX: 0 }, { scaleX: 1, duration: .7, stagger: .03, ease: 'power3.out' }, 5.7);

    step(tl, el, 3, 8.2);
    tl.to(q(el, '.s14-c6'), { opacity: 1, y: 0, duration: .5, ease: 'power3.out' }, 8.3);
    tl.fromTo(qa(el, '.s14-p'), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: .35, stagger: .2 }, 8.5);
    tl.to({}, { duration: .1 }, 10.2);

    /* Ao vivo: o período recalcula indicadores, custos e o destaque do gráfico */
    K.live(tl, el, '.s14-bar .chip', e => {
      const k = e.dataset.p, [a, b] = this.P[k];
      qa(el, '.s14-bar .chip').forEach(x => x.classList.toggle('on', x === e));
      q(el, '.s14-k').innerHTML = this.kpis(k);
      q(el, '.s14-cost').innerHTML = this.cost(k);
      q(el, '#s14pl').textContent = this.P[k][2];
      qa(el, '.s14-c1 .bar').forEach(br => { const i = +(br.getAttribute('class').match(/b(\d)/) || [0, 0])[1]; br.style.opacity = i >= a && i <= b ? 1 : .3; });
      gsap.fromTo(qa(el, '.s14-k .kpi b'), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: .3, stagger: .04 });
    });
  }
});
