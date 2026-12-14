/* Cenas 09 e 10: faturamento e contas a receber. */

Deck.add({
  n: 9, title: 'Faturamento e NF-e', icon: Kit.I.fatura, hold: 9, interactive: true, chapter: ['Capítulo 4', 'O dinheiro'],
  mount(el) {
    const K = Kit, { fa, app, head, beats, fitWrap, brl, num, tag } = K, N = D.NUM;
    const L = D.PEDIDOS.filter(p => p.carga === 'verde');
    const val = p => p.nome === D.FIO.loja ? N.fatura : p.valor;
    const rows = L.map(p => `<tr data-v="${val(p)}" class="${p.nome === D.FIO.loja ? 'sel fio' : ''}"><td><span class="ck">${fa('check')}</span></td><td><b>${p.nome}</b><small>${D.REDES[p.rede].nome}</small></td><td class="n">${num(p.nome === D.FIO.loja ? N.entregue : p.pes)}</td><td class="n">${brl(val(p))}</td><td>${D.REDES[p.rede].prazo} dias</td><td class="st">${tag('A faturar')}</td></tr>`).join('');
    const itens = Object.entries(N.itensEnt).map(([k, v]) => `<tr><td>${D.prod(k).nome}</td><td class="n">${v}</td><td class="n">${brl(D.prod(k).preco)}</td><td class="n">${brl(v * D.prod(k).preco)}</td></tr>`).join('');
    const main = `<div class="s9-g"><div class="card"><h4>${fa('lista')}Entregas confirmadas, carga verde <small><b class="s9-sel">0</b> selecionadas · <b class="s9-tot">${brl(0)}</b></small></h4>
        <div class="cb"><table class="tbl s9-tb"><thead><tr><th></th><th>Loja</th><th class="n">Pés entregues</th><th class="n">Valor</th><th>Prazo</th><th>Situação</th></tr></thead><tbody>${rows}</tbody></table>
        <div class="s9-ac"><span class="btn pri s9-ger">${fa('fatura')}Gerar faturas</span></div></div></div>
      <div class="card s9-f"><h4>${fa('recibo')}Fatura F-0112-001 <small>${D.FIO.loja}</small></h4><div class="cb">
        <table class="tbl"><thead><tr><th>Produto</th><th class="n">Pés</th><th class="n">Preço</th><th class="n">Total</th></tr></thead><tbody>${itens}</tbody><tfoot><tr><td>Total</td><td class="n">${N.entregue}</td><td></td><td class="n">${brl(N.fatura)}</td></tr></tfoot></table>
        <p class="s9-v">${fa('cal')}Vence em <b>${D.FIO.vence}</b>, prazo da rede (21 dias)</p>
        <div class="s9-nf"><span class="s9-nfi">${fa('papel')}</span><span><b>NF-e</b><small>Regra fiscal definida com o contador da fazenda: natureza, CFOP e impostos. Emissão por um emissor homologado.</small></span><b class="s9-nfs">${tag('A faturar')}</b></div></div></div></div>${K.feito()}`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Faturamento e NF-e', 'Fatura o que foi <em>entregue,</em> não o que foi pedido.')}</div>${beats(['Só entra o que a loja aceitou', 'Faturas em lote', 'A nota segue a regra do contador'])}</div>
      <div class="fitbox">${fitWrap(1790, 860, app({ aba: 'Faturamento', titulo: 'Vendas', sub: 'Terça, 01/12/2026', user: D.P.fin }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, rise, brl } = K, c = K.cursor(el);
    const tr = qa(el, '.s9-tb tbody tr');
    const total = () => { const s = tr.filter(r => r.classList.contains('ok')); q(el, '.s9-sel').textContent = s.length; q(el, '.s9-tot').textContent = brl(D.sum(s.map(r => +r.dataset.v))); };
    const marca = on => { tr.forEach(r => r.classList.toggle('ok', on)); total(); };
    const fatura = on => tr.forEach(r => { const s = q(r, '.st .selo'); s.className = 'selo ' + (on ? 'verde' : 'azul'); s.textContent = on ? 'Faturado' : 'A faturar'; });
    K.railIn(tl, el, .1);
    step(tl, el, 0, .3);
    rise(tl, tr, .9, { st: .08, y: 8 });
    K.cls(tl, q(el, '.s9-tb tr.fio'), 'pulsa', 2);
    rise(tl, q(el, '.s9-f'), 2.2);
    step(tl, el, 1, 3.6);
    c.show(tl, 3.65, 200, 300);
    c.go(tl, '.s9-tb thead th', 3.7, .6);
    K.flip(tl, 4.4, marca);
    c.go(tl, '.s9-ger', 5, .6);
    K.flip(tl, 5.7, fatura);
    K.feitoIn(tl, el, 5.8, `${tr.length} faturas geradas`, 'Cada uma com o valor entregue');
    c.hide(tl, 6);
    step(tl, el, 2, 7.6);
    K.cls(tl, q(el, '.s9-nf'), 'hl', 7.7);
    tl.to({}, { duration: .1 }, 8.8);
    K.live(tl, el, '.s9-tb tbody tr', e => { e.classList.toggle('ok'); total(); });
  }
});

Deck.add({
  n: 10, title: 'A receber', icon: Kit.I.dinheiro, hold: 10, interactive: true,
  mount(el) {
    const K = Kit, { fa, app, head, beats, fitWrap, brl, tag, phone, waHead, bubble } = K;
    const R = D.RECEBER, tot = D.sum(R.map(r => r.aberto)), venc = D.sum(R.map(r => r.vencido));
    const T = D.TITULOS.filter(t => t.sit === 'Vencido').concat(D.TITULOS.filter(t => t.loja === D.FIO.loja));
    const kpis = [['Em aberto', brl(tot), `${D.TITULOS.length} títulos`, ''], ['Vencido', brl(venc), `${D.TITULOS.filter(t => t.sit === 'Vencido').length} títulos`, 'low'], ['A vencer', brl(tot - venc), 'nos próximos 30 dias', 'g']];
    const tb = T.map(t => `<tr data-s="${t.sit}" class="${t.loja === D.FIO.loja ? 'fio' : ''}"><td class="mono">${t.fat}</td><td><b>${t.loja}</b></td><td>${t.venc}</td><td class="n">${brl(t.valor)}</td><td class="st">${tag(t.sit)}</td><td>${t.sit === 'Vencido' ? `<span class="btn sm s10-co">${K.wa()}Lembrar</span>` : `<span class="btn sm s10-bx">${fa('check')}Baixar</span>`}</td></tr>`).join('');
    const main = `<div class="s10-g"><div class="s10-k">${kpis.map(k => `<div class="card kpi ${k[3]}"><span>${k[0]}</span><b class="${k[3] === 'low' ? 'low' : ''}">${k[1]}</b><small>${k[2]}</small></div>`).join('')}</div>
      <div class="card s10-r"><h4>${fa('banco')}Por rede <small>prazo combinado</small></h4><div class="cb">${K.hbars(R.map(r => [`${r.rede} <small>${r.prazo}d</small>`, r.aberto]), { fmt: v => brl(v).replace(',00', '') })}</div></div>
      <div class="card s10-t"><h4>${fa('lista')}Títulos <span class="s10-ch"><button class="chip on" data-f="">Todos</button><button class="chip" data-f="Vencido">Vencidos</button><button class="chip" data-f="A vencer">A vencer</button></span></h4><div class="cb"><table class="tbl"><thead><tr><th>Fatura</th><th>Loja</th><th>Vence</th><th class="n">Valor</th><th>Situação</th><th></th></tr></thead><tbody>${tb}</tbody></table></div></div></div>${K.feito()}`;
    const zap = phone(`${waHead('Fazenda, financeiro', 'Conta comercial verificada')}<div class="wa-b">${bubble({ de: 'out', txt: D.WA.cobranca, hora: '09:00', anexo: ['pdf', 'Boleto F-2411-80', 'R$ 412,80'] })}</div>`, 's10-ph');
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('A receber', 'Quem deve, quanto e <em>desde quando.</em>')}</div>${beats(['O que está em aberto', 'Lembrete pelo WhatsApp oficial', 'Pagou, baixou'])}</div>
      <div class="fitbox">${fitWrap(1790, 860, `<div class="s10-w"><div class="s10-a">${app({ aba: 'A receber', titulo: 'Vendas', sub: 'Posição em 22/12/2026', user: D.P.fin }, main)}</div>${zap}</div>`, 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, rise } = K, c = K.cursor(el, '.s10-a .a-main');
    const fio = q(el, 'tr.fio');
    K.railIn(tl, el, .1);
    step(tl, el, 0, .3);
    rise(tl, qa(el, '.s10-k .kpi'), .8, { st: .12 });
    tl.fromTo(qa(el, '.s10-r .hb-t i'), { scaleX: 0 }, { scaleX: 1, duration: .8, stagger: .08 }, 1.2);
    rise(tl, qa(el, '.s10-t tbody tr'), 1.6, { st: .08, y: 6 });
    step(tl, el, 1, 3.4);
    c.show(tl, 3.45, 900, 300);
    c.go(tl, qa(el, '.s10-co')[0], 3.5, .6);
    rise(tl, q(el, '.s10-ph'), 4.3, { y: 40 });
    rise(tl, q(el, '.s10-ph .wa-m'), 4.8);
    step(tl, el, 2, 6.4);
    c.go(tl, q(fio, '.s10-bx'), 6.5, .6);
    K.status(tl, q(fio, '.st .selo'), 'A vencer', 'Pago', 7.2);
    K.feitoIn(tl, el, 7.2, 'Título baixado', `Pago em ${D.FIO.pago}`);
    c.hide(tl, 7.6);
    tl.to({}, { duration: .1 }, 9.2);
    K.live(tl, el, '.s10-ch .chip', e => {
      qa(el, '.s10-ch .chip').forEach(x => x.classList.toggle('on', x === e));
      qa(el, '.s10-t tbody tr').forEach(r => { r.style.display = !e.dataset.f || r.dataset.s === e.dataset.f ? '' : 'none'; });
    });
  }
});
