/* Cenas 04 a 07: pedidos, o cliente pede, conhecer o cliente e o fechamento. */

Deck.add({
  n: 4, title: 'Pedidos', icon: Kit.I.carrinho, hold: 8, interactive: true, chapter: ['Capítulo 2', 'O pedido'],
  mount(el) {
    const K = Kit, { fa, app, head, beats, fitWrap, num, tag } = K;
    const L = D.PEDIDOS.slice(0, 10), G = D.GRADE;
    const cel = (p, id) => p.itens[id] ? `<td class="n" data-p="${p.id}" data-i="${id}">${p.itens[id]}</td>` : `<td class="n vz" data-p="${p.id}" data-i="${id}">·</td>`;
    const rows = L.map(p => `<tr class="${p.nome === D.FIO.loja ? 'sel' : ''}" data-p="${p.id}"><td><b>${p.nome}</b><small>${D.REDES[p.rede].nome}</small></td>${G.map(id => cel(p, id)).join('')}<td class="n cx">${num(p.cx)}</td><td>${tag(p.nome === D.FIO.loja ? 'Recebido' : 'Confirmado')}</td></tr>`).join('');
    const carg = D.CARGAS.map(c => `<div class="s4-cg" data-c="${c.id}"><span class="s4-cn"><i class="cor ${c.cor}"></i><b>${c.nome}</b><small>${c.lojas} lojas</small></span><span class="meter"><i style="width:${Math.min(100, c.cx / c.cap * 100).toFixed(0)}%"></i></span><em><b class="s4-cx">${num(c.cx)}</b> / ${c.cap} cx</em></div>`).join('');
    const main = `<div class="s4-g"><div class="card s4-t"><h4>${fa('grade')}Pedidos de terça, 01/12 <small>${D.TOT.lojas} lojas · ${num(D.TOT.pes)} pés · ${num(D.TOT.cx)} caixas</small></h4>
        <div class="s4-tw"><table class="tbl"><thead><tr><th>Loja</th>${G.map(id => `<th class="n">${D.prod(id).nome}</th>`).join('')}<th class="n">Caixas</th><th>Situação</th></tr></thead><tbody>${rows}</tbody></table></div></div>
      <div class="s4-side"><div class="card"><h4>${fa('caminhao')}Cargas do dia</h4><div class="cb s4-cgs">${carg}</div></div>
        <div class="card s4-ed"><h4>${fa('caixa')}Pés por caixa</h4><div class="cb"><p>Cada produto tem a sua conta. A crespa fecha caixa a cada <b>12 pés</b>, a rúcula a cada <b>30</b>.</p>
          <div class="s4-pm"><button class="qb" data-live data-d="-6">${fa('menos')}</button><span><small>Crespa, Sol Nascente Itapuã</small><b class="s4-q">${D.FIO.itens.cre}</b> pés · <b class="s4-qc">${D.FIO.itens.cre / 12}</b> caixas</span><button class="qb" data-live data-d="6">${fa('mais')}</button></div>
          <p class="s4-av" hidden>${fa('alerta')}Meia caixa. O sistema avisa, quem decide é a equipe.</p></div></div></div></div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Pedidos', 'A grade da semana, <em>com as contas feitas.</em>')}</div>${beats(['Uma linha por loja', 'Caixas e cargas somam sozinhas', 'Ajuste e o sistema avisa'])}</div>
      <div class="fitbox">${fitWrap(1790, 850, app({ aba: 'Pedidos', titulo: 'Vendas', sub: 'Terça, 01/12/2026', acoes: `<span class="btn">${fa('tendencia')}Preencher com a sugestão</span><span class="btn pri">${fa('mais')}Novo pedido</span>` }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, rise, num } = K, c = K.cursor(el);
    const fio = D.ped(D.FIO.loja), cg = q(el, '.s4-cg[data-c="verde"]');
    const verde = D.CARGAS.find(x => x.id === 'verde');
    const ajusta = (d) => {
      const qv = q(el, '.s4-q'), qc = q(el, '.s4-qc'), v = +qv.textContent + d;
      if (v < 12 || v > 144) return;
      qv.textContent = v; qc.textContent = K.dec(v / 12, v % 12 ? 1 : 0);
      const cel = q(el, `td[data-p="${fio.id}"][data-i="cre"]`); cel.textContent = v;
      const cx = fio.cx + (v - D.FIO.itens.cre) / 12;
      q(el, `tr[data-p="${fio.id}"] .cx`).textContent = num(cx);
      const tot = verde.cx + (v - D.FIO.itens.cre) / 12;
      q(cg, '.s4-cx').textContent = num(tot); q(cg, '.meter i').style.width = Math.min(100, tot / verde.cap * 100) + '%';
      q(el, '.s4-av').hidden = !(v % 12);
    };
    K.railIn(tl, el, .1);
    step(tl, el, 0, .3);
    rise(tl, qa(el, '.s4-t tbody tr'), .9, { st: .06, y: 8 });
    K.cls(tl, q(el, '.s4-t tr.sel'), 'pulsa', 2.2);
    step(tl, el, 1, 3);
    rise(tl, qa(el, '.s4-cg'), 3.1, { st: .15 });
    tl.fromTo(qa(el, '.s4-cg .meter i'), { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: .8, stagger: .15 }, 3.2);
    K.cls(tl, qa(el, '.s4-t .cx'), 'hl', 3.6);
    step(tl, el, 2, 5.2);
    rise(tl, q(el, '.s4-ed'), 5.3);
    c.show(tl, 5.5, 1500, 700);
    c.go(tl, '.s4-pm .qb:last-child', 5.6, .6);
    K.flip(tl, 6.3, on => { if (on) ajusta(6); else ajusta(-6); });
    c.hide(tl, 7.2);
    tl.to({}, { duration: .1 }, 8.2);
    K.live(tl, el, '.s4-pm .qb', e => ajusta(+e.dataset.d));
  }
});

Deck.add({
  n: 5, title: 'O cliente pede', icon: Kit.I.celular, hold: 9,
  mount(el) {
    const K = Kit, { fa, wa, head, beats, phone, phTop, waHead, bubble, num } = K, fio = D.ped(D.FIO.loja);
    const it = Object.entries(D.FIO.itens).slice(0, 6).map(([k, v]) => `<div class="ph-i" data-i="${k}"><span class="gr"><b>${D.prod(k).nome}</b><small>${D.prod(k).div} pés por caixa</small></span><span class="s5-st"><button class="qb">${fa('menos')}</button><b>${v / D.prod(k).div}</b><button class="qb">${fa('mais')}</button></span></div>`).join('');
    const portal = phone(`${phTop()}<div class="ph-h"><small>Portal do cliente</small><b>${D.FIO.loja}</b><span>Entrega na terça, 01/12</span><em class="s5-sg">${fa('tendencia')}Já vem com a sugestão da fazenda</em></div><div class="ph-l">${it}</div>
      <div class="ph-f"><span class="btn pri s5-env">${fa('enviar')}Enviar pedido</span></div>`, 's5-p1');
    const zap = phone(`${waHead('Fazenda, pedidos', 'Conta comercial verificada')}<div class="wa-b">
      ${bubble({ de: 'out', txt: D.WA.pedido, hora: '17:42', botao: 'Ver pedido' })}
      ${bubble({ de: 'out', txt: D.WA.saida, hora: '05:31' })}
      ${bubble({ de: 'out', txt: D.WA.entregue, hora: '07:49', anexo: ['pdf', 'Canhoto digital', '1 página'] })}</div>`, 's5-p2');
    el.innerHTML = `<div class="lay lay-rail"><div class="rail">${head('O cliente pede', 'O pedido chega <em>já digitado.</em>', 'A loja lança no portal, pelo celular. Ninguém copia mensagem para a planilha.')}${beats(['Portal do cliente', 'Enviado às 17:42', 'Aviso pelo WhatsApp oficial'])}
        <div class="s5-nota">${fa('escudo')}<span>Só pela <b>API oficial do WhatsApp (Meta)</b>, com mensagens de modelo aprovadas. Nada de aplicativo paralelo que arrisque o número da empresa.</span></div></div>
      <div class="s5-c">${portal}<div class="s5-meio"><span class="s5-ln"></span><div class="s5-tk">${fa('check')}<span><b>Pedido nº 1042</b><small>${num(fio.pes)} pés · ${num(fio.cx)} caixas · ${D.FIO.hora}</small></span></div><span class="s5-ln"></span></div>${zap}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, rise } = K;
    K.railIn(tl, el, .1);
    step(tl, el, 0, .3);
    rise(tl, q(el, '.s5-p1'), .5, { y: 40 });
    rise(tl, qa(el, '.s5-p1 .ph-i'), 1.1, { st: .12, x: -10, y: 0 });
    step(tl, el, 1, 3);
    K.cls(tl, q(el, '.s5-env'), 'aperta', 3.2);
    tl.fromTo(qa(el, '.s5-ln'), { scaleX: 0 }, { scaleX: 1, duration: .5, stagger: .4 }, 3.4);
    rise(tl, q(el, '.s5-tk'), 3.7);
    step(tl, el, 2, 5);
    rise(tl, q(el, '.s5-p2'), 5.1, { y: 40 });
    rise(tl, qa(el, '.s5-p2 .wa-m'), 5.7, { st: .8 });
    rise(tl, q(el, '.s5-nota'), 7.2);
    tl.to({}, { duration: .1 }, 8.6);
  }
});

Deck.add({
  n: 6, title: 'Conhecer o cliente', icon: Kit.I.pessoas, hold: 10, interactive: true,
  mount(el) {
    const K = Kit, { fa, app, head, beats, fitWrap, num, brl } = K, C = D.CLI, H = D.HIST, R = D.REDES.sol;
    const linha = x => `<tr data-i="${x.id}" data-s="${x.sug || x.max}" class="${x.sug ? '' : 'fora'} ${x.parou ? 'parou' : ''}"><td><b>${D.prod(x.id).nome}</b></td>
      <td><span class="cli-sp">${x.v.map(v => `<i class="${v ? '' : 'z'}" style="height:${v ? Math.max(12, v / x.max * 100) : 8}%"></i>`).join('')}</span></td>
      <td class="n">${x.parou ? `<span class="cli-pa">parou há ${x.parou} semanas</span>` : x.min === x.max ? x.min : x.min + ' a ' + x.max}</td>
      <td class="n cli-sg"><b>${x.sug || '·'}</b></td></tr>`;
    const perfil = [['cal', 'Entrega', 'terças, carga verde'], ['relogio', 'Costuma pedir', 'segunda, 17h a 18h'], ['carrinho', 'Pedido típico', `${num(C.pes)} pés`], ['dinheiro', 'Valor típico', brl(C.valor)]];
    const nome = id => D.prod(id).nome, op = C.nunca, pa = C.parado;
    const al = [['alerta', 'amb', `${nome(pa.id)} parou de vir`, `Pedia ${pa.max} pés toda terça e está há ${pa.parou} semanas sem pedir. Vale uma ligação.`],
      ['estrela', 'opo', `${nome(op.id)}: oportunidade`, `${op.n === C.irmas ? `As outras ${C.irmas} lojas` : `${op.n} das outras ${C.irmas} lojas`} da ${R.nome} compram ${nome(op.id).toLowerCase()}. A Itapuã nunca pediu.`]];
    const main = `<div class="cli-g"><div class="card cli-l"><h4>${fa('loja')}${C.loja} <small>${R.nome} · prazo de ${R.prazo} dias</small></h4><div class="cb">
        <div class="cli-pf">${perfil.map(p => `<div>${fa(p[0])}<span><small>${p[1]}</small><b>${p[2]}</b></span></div>`).join('')}</div>
        <h5>${fa('lista')}O que costuma pedir <small>últimas 6 terças, de ${H.semanas[0]} a ${H.semanas[5]}</small></h5>
        <table class="tbl cli-tb"><thead><tr><th>Produto</th><th>As 6 terças</th><th class="n">Faixa (pés)</th><th class="n">Sugestão</th></tr></thead><tbody>${C.L.map(linha).join('')}</tbody></table></div></div>
      <div class="card cli-r"><h4>${fa('tendencia')}Sugestão para terça, ${C.para} <small>mediana de cada produto</small></h4><div class="cb">
        <div class="cli-tt"><span><b class="cli-p">${num(C.pes)}</b><small>pés</small></span><span><b class="cli-c">${num(C.cx)}</b><small>caixas</small></span><span><b class="cli-v">${brl(C.valor)}</b><small>valor estimado</small></span></div>
        <div class="cli-al">${al.map(a => `<div class="cli-a ${a[1]}">${fa(a[0])}<span><b>${a[2]}</b>${a[3]}</span></div>`).join('')}</div>
        <div class="cli-ac"><span class="btn">${fa('lista')}Ajustar</span><span class="btn pri cli-env">${fa('aprova')}Mandar para aprovação</span></div>
        <p class="cli-ob">${fa('info')}Sugestão não é pedido. Passa pela aprovação da equipe e só vira pedido quando a loja confirma. Conta simples, sem inteligência artificial.</p></div></div></div>${K.feito()}`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Conhecer o cliente', 'Cada loja tem um jeito <em>de pedir.</em>')}</div>${beats(['O histórico de cada loja', 'A sugestão do próximo pedido', 'Alerta e oportunidade'])}</div>
      <div class="fitbox">${fitWrap(1790, 860, app({ aba: 'Clientes', titulo: 'Vendas', sub: 'Clientes · ' + C.loja, user: D.P.com }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, rise, num, brl } = K, c = K.cursor(el);
    const tot = () => {
      const on = qa(el, '.cli-tb tbody tr').filter(r => !r.classList.contains('fora'));
      const pes = D.sum(on.map(r => +r.dataset.s)), cx = D.sum(on.map(r => +r.dataset.s / D.prod(r.dataset.i).div));
      q(el, '.cli-p').textContent = num(pes); q(el, '.cli-c').textContent = K.dec(cx, cx % 1 ? 1 : 0);
      q(el, '.cli-v').textContent = brl(D.sum(on.map(r => +r.dataset.s * D.prod(r.dataset.i).preco)));
    };
    K.railIn(tl, el, .1);
    step(tl, el, 0, .3);
    rise(tl, qa(el, '.cli-pf > div'), .8, { st: .1 });
    rise(tl, qa(el, '.cli-tb tbody tr'), 1.2, { st: .07, y: 6 });
    tl.fromTo(qa(el, '.cli-sp i'), { scaleY: 0 }, { scaleY: 1, transformOrigin: '50% 100%', duration: .4, stagger: .01, ease: 'power2.out' }, 1.4);
    step(tl, el, 1, 3.4);
    rise(tl, q(el, '.cli-r'), 3.5);
    rise(tl, qa(el, '.cli-tt span'), 3.8, { st: .15 });
    K.cls(tl, qa(el, '.cli-sg'), 'hl', 4);
    step(tl, el, 2, 5.6);
    rise(tl, qa(el, '.cli-a'), 5.7, { st: .4 });
    K.cls(tl, q(el, '.cli-tb tr.parou'), 'pulsa', 5.8);
    rise(tl, q(el, '.cli-ac'), 6.5);
    c.show(tl, 6.9, 1250, 760);
    c.go(tl, '.cli-env', 7, .6);
    K.feitoIn(tl, el, 7.7, 'Foi para a lista de aprovação', 'A equipe confere antes de sair para a loja');
    c.hide(tl, 8);
    rise(tl, q(el, '.cli-ob'), 8.6);
    tl.to({}, { duration: .1 }, 9.6);
    K.live(tl, el, '.cli-tb tbody tr', e => { e.classList.toggle('fora'); q(e, '.cli-sg b').textContent = e.classList.contains('fora') ? '·' : e.dataset.s; tot(); });
  }
});

Deck.add({
  n: 7, title: 'Fechamento', icon: Kit.I.balanca, hold: 9, interactive: true,
  mount(el) {
    const K = Kit, { fa, app, head, beats, fitWrap, num, tag } = K;
    const rows = D.FECH.map(f => `<tr data-f="${f.id}" class="${f.falta ? 'falta' : ''}"><td><b>${f.nome}</b></td><td class="n">${num(f.pedido)}</td><td class="n">${num(f.disp)}</td><td class="n ${f.falta ? 'low' : ''}">${f.falta ? '−' + num(f.falta) : '0'}</td><td>${tag(f.falta ? 'Falta' : 'Atende')}</td></tr>`).join('');
    const all = D.corteProp('tri'), ft = D.FECH.find(f => f.id === 'tri');
    const ctr = all.filter(c => D.ped(c.loja).rede === 'sol'), out = all.filter(c => D.ped(c.loja).rede !== 'sol');
    const resto = ft.disp - D.sum(ctr.map(c => c.pediu)), so = D.sum(out.map(c => c.pediu));
    all.forEach(c => { c.pri = D.ped(c.loja).rede === 'sol' ? c.pediu : Math.floor(c.pediu * resto / so); });
    const corte = all.slice(0, 8);
    const regras = [['prop', 'Proporcional', 'todas as lojas perdem um pouco'], ['pri', 'Por prioridade', 'lojas com contrato recebem tudo primeiro'], ['man', 'Manual', 'a equipe distribui']];
    const main = `<div class="s6-g"><div class="card"><h4>${fa('balanca')}Pedido x colheita de terça <small>colheitas lançadas no HidroLog</small></h4><div class="cb"><table class="tbl s6-tb"><thead><tr><th>Produto</th><th class="n">Pedido</th><th class="n">Disponível</th><th class="n">Diferença</th><th>Situação</th></tr></thead><tbody>${rows}</tbody></table></div></div>
      <div class="card s6-c"><h4>${fa('tesoura')}Trio: como cortar <small>falta de ${num(D.FECH.find(f => f.id === 'tri').falta)} pés</small></h4><div class="cb">
        <div class="s6-rg">${regras.map((r, i) => `<button class="chip ${i ? '' : 'on'}" data-r="${r[0]}">${r[1]}</button>`).join('')}</div><p class="s6-rd">${regras[0][2]}</p>
        <table class="tbl"><thead><tr><th>Loja</th><th class="n">Pediu</th><th class="n">Vai</th></tr></thead><tbody>${corte.map(c => `<tr class="${c.loja === D.FIO.loja ? 'sel' : ''}"><td>${c.loja}</td><td class="n">${c.pediu}</td><td class="n s6-vai" data-v="${c.vai}" data-r="${c.pri}">${c.vai}</td></tr>`).join('')}</tbody></table>
        <p class="s6-ob">${fa('aperto')}A regra de corte é da fazenda. O sistema calcula, mostra e registra quem aprovou.</p></div></div></div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Fechamento', 'Antes de carregar, <em>o pedido encontra a colheita.</em>')}</div>${beats(['A colheita já está no sistema', 'A falta aparece antes', 'O corte segue uma regra'])}</div>
      <div class="fitbox">${fitWrap(1790, 850, app({ aba: 'Fechamento', titulo: 'Vendas', sub: 'Fechamento de terça, 01/12' }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, rise } = K;
    const aplica = r => {
      qa(el, '.s6-rg .chip').forEach(c => c.classList.toggle('on', c.dataset.r === r));
      q(el, '.s6-rd').textContent = { prop: 'todas as lojas perdem um pouco', pri: 'lojas com contrato recebem tudo primeiro', man: 'a equipe distribui' }[r];
      qa(el, '.s6-vai').forEach((t, i) => { t.textContent = r === 'prop' ? t.dataset.v : r === 'pri' ? t.dataset.r : '?'; });
    };
    K.railIn(tl, el, .1);
    step(tl, el, 0, .3);
    rise(tl, qa(el, '.s6-tb tbody tr'), .9, { st: .1, y: 8 });
    step(tl, el, 1, 3);
    K.cls(tl, qa(el, '.s6-tb tr.falta'), 'hl', 3.2);
    step(tl, el, 2, 5);
    rise(tl, q(el, '.s6-c'), 5.1);
    rise(tl, qa(el, '.s6-c tbody tr'), 5.6, { st: .08, y: 6 });
    rise(tl, q(el, '.s6-ob'), 7);
    tl.to({}, { duration: .1 }, 8.4);
    K.live(tl, el, '.s6-rg .chip', e => aplica(e.dataset.r));
  }
});
