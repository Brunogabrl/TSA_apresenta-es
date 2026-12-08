/* Cena 11: financeiro. O boleto da OS 00251 aparece em contas a receber ao lado do resto da carteira;
   a nota do bico injetor está em contas a pagar; fluxo de caixa e inadimplência fecham a visão. Hoje: 25/11/2026. */
Deck.add({
  n: 11, title: 'Financeiro', icon: Kit.I.fin, hold: 7, interactive: true,
  mount(el) {
    const K = Kit, { fa, wa, tag, brl, brl0, mil, app, head, beats, fitWrap, columns, feito } = K;
    const T = D.TOT, SC = { 'Vencido': 'bad', 'Vence hoje': 'warn', 'A vencer': 'info' };
    this.receber = f => `<table class="tbl s11-tb"><tr><th>Documento</th><th>Cliente</th><th>OS</th><th>Forma</th><th>Vencimento</th><th class="n">Valor</th><th>Situação</th></tr>
      ${D.RECEBER.filter(r => !f || r.situ === f).map(r => `<tr class="${r.os === '00251' ? 's11-251' : ''}"><td class="code">${r.doc}</td><td><b>${D.cli(r.cli).curto}</b></td><td>${r.os}</td><td>${r.forma}</td><td>${r.venc}</td><td class="n"><b>${brl(r.valor)}</b></td><td>${tag(r.situ + (D.DIAS_ATRASO[r.doc] ? ' · ' + D.DIAS_ATRASO[r.doc] + ' dias' : ''), SC[r.situ])}</td></tr>`).join('')}</table>`;
    const pagar = `<table class="tbl s11-tb"><tr><th>Documento</th><th>Descrição</th><th>Categoria</th><th>Vencimento</th><th class="n">Valor</th></tr>${D.PAGAR.map(p => `<tr class="${p.doc === 'NF 48.211' ? 's11-251' : ''}"><td class="code">${p.doc}</td><td><b>${p.desc}</b></td><td>${p.cat}</td><td>${p.venc}</td><td class="n"><b>${brl(p.valor)}</b></td></tr>`).join('')}<tfoot><tr><td colspan="4">Total a pagar</td><td class="n">${brl(T.pagar)}</td></tr></tfoot></table>`;
    const F = D.FLUXO;
    const fluxo = `<div class="s11-fl"><div class="legend"><span><i class="k"></i>Entradas previstas</span><span><i class="k l"></i>Saídas previstas</span></div>
      ${columns({ w: 760, h: 300, labels: F.sem.map(s => 'Semana ' + s), series: [{ name: 'Entradas', vals: F.ent, cls: 'a' }, { name: 'Saídas', vals: F.sai, cls: 'b' }], fmt: v => K.num(v) + ' mil', tip: v => mil(v), bw: 46 })}
      <div class="s11-sd">${F.saldo.map((v, i) => `<div><small>Saldo em ${F.sem[i]}</small><b>${mil(v)}</b></div>`).join('')}</div></div>`;
    const inad = `<div class="s11-in">${D.INADIMPLENTES.map(x => { const c = D.cli(x.cli), d = x.docs[0]; return `<div class="s11-ir" data-c="${x.cli}"><span class="avatar l">${c.curto.split(' ').map(w => w[0]).slice(0, 2).join('')}</span><span class="s11-in-t"><b>${c.nome}</b><small>${x.docs.map(y => `${y.doc} · OS ${y.os} · venceu ${y.venc.slice(0, 5)}`).join(', ')}</small></span><span class="s11-in-d">${tag(D.DIAS_ATRASO[d.doc] + ' dias em atraso', 'bad')}</span><b class="s11-in-v">${brl(x.valor)}</b><button class="btn sm wa s11-cob" data-live>${wa()}Cobrar</button></div>`; }).join('')}
      <p class="s11-in-n">${fa('info')}Cobranças automáticas já enviadas no vencimento, 3 e 15 dias depois. O botão manda uma mensagem manual com a segunda via.</p>
      <h4 class="s11-ph">${fa('calc')}Parcelamentos em andamento</h4><table class="tbl s11-tb"><tr><th>Cliente</th><th>OS</th><th>Parcela</th><th>Vencimento</th><th class="n">Valor</th><th>Situação</th></tr>
      ${D.RECEBER.filter(r => /Parcela/.test(r.forma)).map(r => `<tr><td><b>${D.cli(r.cli).curto}</b></td><td>${r.os}</td><td>${r.forma.replace('Parcela ', '')}</td><td>${r.venc}</td><td class="n"><b>${brl(r.valor)}</b></td><td>${tag(r.situ, SC[r.situ])}</td></tr>`).join('')}</table></div>`;
    this.tabs = { rec: this.receber(''), pag: pagar, flu: fluxo, ina: inad };
    const kpis = [['A receber', brl0(T.receber), `${D.RECEBER.length} títulos em aberto`, 0], ['Vencido', brl0(T.vencido), `${D.INADIMPLENTES.length} clientes em atraso`, 'bad'], ['A pagar', brl0(T.pagar), `${D.PAGAR.length} contas até 20/12`, 0], ['Saldo em caixa e bancos', brl0(T.caixa), 'Conta corrente e caixa da oficina', 'hero']];
    const main = `<div class="s11-g">
      <div class="s11-k">${kpis.map(k => `<div class="card kpi ${k[3] === 'hero' ? 'hero' : ''}"><span>${k[0]}</span><b class="${k[3] === 'bad' ? 'low' : ''}">${k[1]}</b><small>${k[2]}</small></div>`).join('')}</div>
      <div class="card s11-m"><div class="tabs s11-tabs"><button class="tab on" data-t="rec" data-live>Contas a receber <small>${D.RECEBER.length}</small></button><button class="tab" data-t="pag" data-live>Contas a pagar <small>${D.PAGAR.length}</small></button><button class="tab" data-t="flu" data-live>Fluxo de caixa</button><button class="tab" data-t="ina" data-live>Inadimplência <small>${D.INADIMPLENTES.length}</small></button>
        <div class="s11-fi">${['', 'Vencido', 'Vence hoje', 'A vencer'].map((f, i) => `<button class="chip ${i ? '' : 'on'}" data-f="${f}" data-live>${f || 'Todos'}</button>`).join('')}</div></div><div class="s11-b">${this.tabs.rec}</div></div>
      <div class="card s11-c"><h4>${fa('rel')}Faturamento mensal <small class="r">em R$ mil</small></h4><div class="legend"><span><i class="k"></i>Serviços</span><span><i class="k l"></i>Peças</span></div>
        ${columns({ w: 520, h: 330, labels: D.MESES.map((m, i) => i === 5 ? 'Nov*' : m), series: [{ name: 'Serviços', vals: D.FAT.serv, cls: 'a' }, { name: 'Peças', vals: D.FAT.pecas, cls: 'b' }], stacked: true, fmt: v => K.num(v), tip: v => mil(v), hl: 5, bw: 46 })}
        <div class="s11-cf"><div><small>Novembro até hoje</small><b>${mil(D.FAT.tot[5])}</b></div><div><small>OS faturadas</small><b>${D.FAT.os[5]}</b></div><div><small>Ticket médio</small><b>${brl0(D.IND.ticket)}</b></div></div><p class="s11-ast">* novembro parcial, até 25/11</p></div>
      ${feito()}</div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Financeiro', 'O dinheiro da oficina <em>sem planilha paralela.</em>')}</div>${beats(['Contas a receber', 'Contas a pagar', 'Fluxo de caixa', 'Inadimplência e cobrança'])}</div>
      <div class="fitbox">${fitWrap(1792, 840, app({ active: 'fin', crumb: 'Financeiro / <b>25 de novembro de 2026</b>', user: D.P.fin }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn, flip } = K, c = K.cursor(el);
    const B = () => q(el, '.s11-b'), tabs = qa(el, '.s11-tabs .tab');
    const go = (t, k, prev) => {
      flip(tl, t, on => { const key = on ? k : prev; tabs.forEach(x => x.classList.toggle('on', x.dataset.t === key)); B().innerHTML = this.tabs[key]; q(el, '.s11-fi').style.display = key === 'rec' ? '' : 'none'; });
      tl.fromTo({ v: 0 }, { v: 0 }, { v: 1, duration: .5, onUpdate() { qa(B(), 'tr, .s11-ir, .s11-sd > div').forEach((r, i) => { r.style.opacity = Math.min(1, Math.max(0, this.progress() * 10 - i * .6)); }); } }, t + .02);
    };
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(qa(el, '.s11-k .kpi'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .45, stagger: .1, ease: 'power3.out' }, .6);
    tl.fromTo(qa(el, '.s11-tb tr'), { opacity: 0 }, { opacity: 1, duration: .25, stagger: .05 }, 1);
    tl.fromTo(qa(el, '.s11-c .bar'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: .6, stagger: .04, ease: 'power3.out' }, 1.2);
    K.cls(tl, q(el, '.s11-251'), 'sel', 2.4);

    step(tl, el, 1, 4.2);
    c.show(tl, 4.25, 500, 200);
    c.go(tl, tabs[1], 4.3, .5);
    go(5, 'pag', 'rec');
    tl.call(() => { const r = q(el, '.s11-251'); if (r) r.classList.add('sel'); }, null, 5.6);

    step(tl, el, 2, 7.4);
    c.go(tl, tabs[2], 7.4, .5);
    go(8.1, 'flu', 'pag');
    tl.call(() => { if (tl.progress() < .999) gsap.fromTo(qa(el, '.s11-fl .bar'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: .6, stagger: .04 }); }, null, 8.15);

    step(tl, el, 3, 10.6);
    c.go(tl, tabs[3], 10.6, .5);
    go(11.3, 'ina', 'flu');
    tl.to(q(el, '.cursor'), { x: () => c.at(q(el, '.s11-cob'))[0], y: () => c.at(q(el, '.s11-cob'))[1], duration: .55, ease: 'power2.inOut' }, 12.2);
    tl.fromTo(q(el, '.cursor'), { scale: 1 }, { scale: .86, duration: .09, yoyo: true, repeat: 1, immediateRender: false }, 12.75);
    c.hide(tl, 13);
    K.feitoIn(tl, el, 13, 'Cobrança enviada', 'WhatsApp para Renan Dias · segunda via do boleto BL-1184', 'feito', 1.4);
    tl.to({}, { duration: .1 }, 14.8);

    /* Ao vivo: abas, filtro dos títulos e cobrança manual */
    el.addEventListener('click', ev => {
      if (tl.progress() < .999) return;
      const t = ev.target.closest('.s11-tabs .tab'), f = ev.target.closest('.s11-fi .chip'), cb = ev.target.closest('.s11-cob');
      if (t) { tabs.forEach(x => x.classList.toggle('on', x === t)); B().innerHTML = this.tabs[t.dataset.t]; q(el, '.s11-fi').style.display = t.dataset.t === 'rec' ? '' : 'none'; if (t.dataset.t === 'flu') gsap.fromTo(qa(el, '.s11-fl .bar'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: .5, stagger: .04 }); }
      else if (f) { qa(el, '.s11-fi .chip').forEach(x => x.classList.toggle('on', x === f)); B().innerHTML = this.receber(f.dataset.f); tabs.forEach(x => x.classList.toggle('on', x.dataset.t === 'rec')); }
      else if (cb) { const r = cb.closest('.s11-ir'), cl = D.cli(r.dataset.c); K.flash(el, 'Cobrança enviada', `WhatsApp para ${cl.contatos[0][0]} · ${cl.curto}`); cb.innerHTML = K.fa('check') + 'Enviada'; cb.classList.remove('wa'); }
    });
  }
});
