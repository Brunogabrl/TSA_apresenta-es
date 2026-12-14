/* Cenas 10 a 12: faturamento, contas a receber e a lista de aprovação. */

Deck.add({
  n: 10, title: 'Faturamento e NF-e', icon: Kit.I.fatura, hold: 9, interactive: true, chapter: ['Capítulo 4', 'O dinheiro'],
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
  n: 11, title: 'A receber', icon: Kit.I.dinheiro, hold: 10, interactive: true,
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

Deck.add({
  n: 12, title: 'Aprovações', icon: Kit.I.aprova, hold: 11, interactive: true, chapter: ['Capítulo 5', 'A equipe decide'],
  mount(el) {
    const K = Kit, { fa, app, head, beats, fitWrap, tag, phone, waHead } = K, A = D.APROV;
    const item = (a, i) => `<div class="apv-i ${i ? '' : 'sel'}" data-k="${i}"><span class="apv-ic">${fa(a.icone)}</span><span class="apv-tx"><small>${a.tipo}</small><b>${a.quem}</b><em>${a.txt}</em></span>
      <span class="apv-ac"><span class="st">${tag('Pendente')}</span><span class="apv-bs"><span class="btn sm apv-no">Agora não</span><span class="btn sm pri apv-ok">${fa('check')}${a.ok}</span></span></span></div>`;
    const main = `<div class="apv-g"><div class="apv-k"><span><b class="apv-np">${A.length}</b>esperando um OK</span><span><b class="apv-nf">0</b>aprovados agora</span><span class="apv-reg">${fa('escudo')}Cada OK fica registrado: quem aprovou, quando e o que saiu.</span></div>
      <div class="apv-l">${A.map(item).join('')}</div>
      <div class="apv-rg"><h5>${fa('config')}A fazenda escolhe o que passa por aqui</h5><div class="apv-rc">${['Sugestão de pedido', 'Pedido fora do normal', 'Dados de pagamento', 'Lembrete de vencimento'].map(x => `<span>${fa('check')}${x}</span>`).join('')}<span class="so">${fa('seta')}Aviso de carga saindo<em>sai sozinho</em></span></div></div></div>${K.feito()}`;
    const zap = phone(`${waHead('Fazenda, vendas', 'Conta comercial verificada')}<div class="apv-pv">${fa('olho')}<span class="apv-pvt">Prévia: só sai depois do OK</span></div><div class="wa-b apv-b"></div>`, 'apv-ph');
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Aprovações', 'O sistema prepara. <em>A equipe aprova.</em>')}</div>${beats(['Tudo que pede decisão, numa lista', 'Um toque e a mensagem sai', 'O que foge do normal, pergunta antes'])}</div>
      <div class="fitbox">${fitWrap(1790, 860, `<div class="apv-w"><div class="apv-a">${app({ aba: 'Aprovações', titulo: 'Vendas', icone: 'aprova', sub: 'Terça, 01/12/2026, 09:40', user: D.P.com }, main)}</div>${zap}</div>`, 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, rise, fa } = K, c = K.cursor(el, '.apv-a .a-main'), A = D.APROV, its = qa(el, '.apv-i');
    const box = q(el, '.apv-b'), pv = q(el, '.apv-pv'), pvt = q(el, '.apv-pvt');
    const bolha = (a, env, hora) => {
      const b = K.bubble({ de: 'out', txt: a.msg, hora: env ? hora : 'prévia', anexo: a.anexo }).replace('wa-m out', 'wa-m out' + (env ? '' : ' pv'));
      return a.botoes ? b.replace(/<\/div>$/, a.botoes.map(x => `<span class="wa-bt">${fa('seta')}${x}</span>`).join('') + '</div>') : b;
    };
    const hora = k => '09:4' + (k + 1);
    const mostra = (k, env) => {
      its.forEach((x, i) => x.classList.toggle('sel', i === k));
      box.innerHTML = bolha(A[k], env, hora(k));
      pvt.textContent = env ? 'Enviada pelo WhatsApp oficial' : 'Prévia: só sai depois do OK';
      pv.classList.toggle('ok', env);
    };
    const conta = () => { const f = its.filter(x => x.classList.contains('aprovado')).length; q(el, '.apv-np').textContent = A.length - f; q(el, '.apv-nf').textContent = f; };
    const selo = (x, s, cls) => { const e = q(x, '.st .selo'); e.className = 'selo ' + cls; e.textContent = s; };
    const aprova = (k, on) => { its[k].classList.toggle('aprovado', on); selo(its[k], on ? 'Enviado ' + hora(k) : 'Pendente', on ? 'verde' : 'ambar'); conta(); };
    const em = q(its[1], '.apv-tx em'), em0 = em.textContent;
    const resposta = on => {
      if (on) box.innerHTML = bolha(A[1], true, hora(1)) + K.bubble({ de: 'in', txt: 'Foi engano nosso. Eram 30 pés, já corrigi no portal.', hora: '09:47' });
      else mostra(1, true);
      selo(its[1], on ? 'Respondeu' : 'Enviado ' + hora(1), on ? 'azul' : 'verde');
      em.textContent = on ? 'A loja corrigiu para 1 caixa (30 pés). O pedido errado não chegou a ser separado.' : em0;
    };
    mostra(0, false);
    K.railIn(tl, el, .1);
    step(tl, el, 0, .3);
    rise(tl, q(el, '.apv-k'), .8);
    rise(tl, its, 1, { st: .15, x: -12, y: 0 });
    rise(tl, q(el, '.apv-rg'), 1.7);
    rise(tl, q(el, '.apv-ph'), 1.4, { y: 40 });
    rise(tl, q(el, '.apv-b .wa-m'), 2);
    step(tl, el, 1, 3.2);
    c.show(tl, 3.25, 900, 120);
    c.go(tl, q(its[0], '.apv-ok'), 3.3, .6);
    K.flip(tl, 3.95, on => { aprova(0, on); mostra(0, on); });
    K.feitoIn(tl, el, 4, 'Sugestão enviada para a loja', 'Ela confirma ou ajusta pelo portal', 'feito', 1.1);
    K.flip(tl, 5.3, on => on ? mostra(2, false) : mostra(0, true));
    c.go(tl, q(its[2], '.apv-ok'), 5.4, .6);
    K.flip(tl, 6.05, on => { aprova(2, on); mostra(2, on); });
    step(tl, el, 2, 7);
    K.flip(tl, 7.05, on => on ? mostra(1, false) : mostra(2, true));
    K.cls(tl, its[1], 'alerta', 7.1);
    c.go(tl, q(its[1], '.apv-ok'), 7.4, .6);
    K.flip(tl, 8.05, on => { aprova(1, on); mostra(1, on); });
    K.flip(tl, 8.9, resposta);
    c.hide(tl, 9.1);
    tl.to({}, { duration: .1 }, 10);
    K.live(tl, el, '.apv-i', (x, k, ev) => {
      if (ev.target.closest('.apv-no')) { selo(x, 'Adiado', 'cinza'); return; }
      if (ev.target.closest('.apv-ok') && !x.classList.contains('aprovado')) { aprova(k, true); mostra(k, true); K.flash(el, 'Aprovado e enviado', 'Registrado em nome da Bianca'); return; }
      mostra(k, x.classList.contains('aprovado'));
    });
  }
});
