/* Cena 06: diagnóstico e orçamento. O diagnóstico vira serviços e peças; o bico injetor puxa as vedações
   vinculadas no estoque; o orçamento vai por WhatsApp e o cliente aprova pelo celular. */
Deck.add({
  n: 6, title: 'Diagnóstico e orçamento', icon: Kit.I.calc, hold: 7, interactive: true,
  mount(el) {
    const K = Kit, { fa, wa, tag, plate, brl, km, num, app, head, beats, fitWrap, modal, feito, bubble } = K;
    const O = D.OS, V = D.V, C = D.cli('HZ');
    const track = D.STATUS.map((s, i) => `<span class="s6-st" data-i="${i}"><i></i>${s}</span>`).join('');
    const srv = O.servicos.map(s => `<tr class="s6-sr"><td><b>${s.desc}</b></td><td><span class="c5-m">${K.avatar(s.mec, 'sm l')}${D.mec(s.mec).nome.split(' ')[0]}</span></td><td class="n">${K.qtd(s.qtd)} ${s.un}</td><td class="n">${brl(s.unit)}</td><td class="n"><b>${brl(s.total)}</b></td></tr>`).join('');
    const est = i => i.saldo >= i.qtd ? `<span class="s6-ok">${fa('check')}${num(i.saldo)} em estoque</span>` : `<span class="s6-no">${fa('alerta')}Sem saldo · comprar</span>`;
    const pc = O.itens.map(i => `<tr class="s6-pr" data-c="${i.cod}"><td class="code">${i.cod}</td><td><b>${i.desc}</b>${i.cod === 'JV-1308' || i.cod === 'AR-1309' ? `<small class="s6-lk">${fa('elo')}vinculado ao bico injetor</small>` : ''}</td><td class="n">${num(i.qtd)} ${i.un}</td><td class="n">${brl(i.unit)}</td><td class="n"><b>${brl(i.total)}</b></td><td>${est(i)}</td></tr>`).join('');
    const sug = `<div class="s6-sug"><div class="s6-sug-h">${fa('nos')}<b>Itens vinculados ao bico injetor</b><small>relacionamento técnico do cadastro de peças</small></div>
      <div class="s6-sug-l"><span>${fa('check')}Jogo de anéis de vedação do bico <em>× 6</em></span><span>${fa('check')}Arruela de vedação de cobre <em>× 6</em></span></div><button class="btn sm pri" id="s6add">${fa('mais')}Adicionar os dois</button></div>`;
    const diag = `<div class="s6-p s6-diag on">
      <div class="card"><h4>${fa('alerta')}Defeitos identificados</h4><ul class="s6-def">${O.defeitos.map(d => `<li>${d}</li>`).join('')}</ul></div>
      <div class="card"><h4>${fa('chip')}Diagnóstico técnico <small class="r">${K.avatar('AL', 'sm l')} Anderson Lima · 16/11 11:40</small></h4><p class="s6-dt" id="s6dt"></p>
        <div class="s6-codes"><span>Scanner</span><b>Falha de balanceamento · cilindro 4</b><span>Bancada</span><b>Bico 4: retorno 38 ml/min (limite 25)</b><span>Pneumática</span><b>Válvula relé traseira: vazamento interno</b></div></div>
      <div class="card s6-fot"><h4>${fa('camera')}Fotos e documentos <small>6 anexos</small></h4><div class="c5-th">${[['velocimetro', 'Painel com falha ativa'], ['estrada', 'Hodômetro 450.318 km'], ['chip', 'Bico 4 na bancada'], ['vento', 'Válvula relé com vazamento'], ['vento', 'Filtro de ar saturado'], ['lista', 'Checklist de entrada']].map(f => `<div>${fa(f[0])}<span>${f[1]}</span></div>`).join('')}</div></div></div>`;
    const itens = `<div class="s6-p s6-itens">
      <div class="card"><h4>${fa('chave')}Serviços e mão de obra <small class="r">${K.dec(O.horas, 1)} h apontadas</small></h4><table class="tbl"><tr><th>Serviço</th><th>Mecânico</th><th class="n">Qtd</th><th class="n">Unitário</th><th class="n">Total</th></tr>${srv}</table></div>
      <div class="card"><h4>${fa('cubos')}Peças e componentes <small class="r">consulta ao estoque em tempo real</small></h4><table class="tbl"><tr><th>Código</th><th>Descrição</th><th class="n">Qtd</th><th class="n">Unitário</th><th class="n">Total</th><th>Estoque</th></tr>${pc}</table>${sug}</div></div>`;
    const linha = `<div class="s6-p s6-tl"><div class="card"><h4>${fa('historico')}Linha do tempo da OS</h4><div class="c4-tl" style="margin-top:12px">${D.LINHA.slice(0, 4).map(l => `<div class="c4-ti"><i></i><span class="c4-td">${l[0]}<small>${l[1]}</small></span><span><b>${l[2]}</b><small>${l[3]}</small></span>${tag(l[4])}</div>`).join('')}</div></div></div>`;
    const msgs = `<div class="s6-p s6-msg"><div class="card"><h4>${wa()}Mensagens desta OS</h4><div class="s6-prev" style="margin-top:12px;gap:8px">${D.CHAT_HZ.slice(0, 3).map(m => bubble(m)).join('')}</div></div></div>`;
    const side = `<div class="s6-side">
      <div class="card s6-sum"><h4>${fa('recibo')}Orçamento</h4>
        <div class="s6-l"><span>Serviços</span><b id="s6s">${brl(0)}</b></div><div class="s6-l"><span>Peças</span><b id="s6p">${brl(0)}</b></div>
        <div class="s6-l tot"><span>Total</span><b id="s6t">${brl(0)}</b></div>
        <div class="s6-cond">${fa('cartao')}Condição: entrada no PIX + boleto em 7 dias</div>
        <button class="btn pri s6-env" id="s6env">${wa()}Enviar para aprovação</button>
        <div class="s6-apr"><span>Aprovação</span><b id="s6apr">Ainda não enviada</b></div></div>
      <div class="card s6-res"><h4>${fa('caixa')}Reserva no estoque</h4><p id="s6res">As peças são reservadas quando o cliente aprova.</p></div></div>`;
    const main = `<div class="s6-g">
      <div class="card s6-h"><div class="s6-h1"><h3>OS ${O.n}</h3><span class="tag" id="s6tag"></span><span class="s6-meta">${plate(V.placa)}<b>${V.nome}</b>· ${C.curto} · entrada 16/11 07:52 · ${km(O.km)}</span></div><div class="s6-track">${track}</div></div>
      <div class="s6-c"><div class="s6-m"><div class="tabs s6-tabs"><button class="tab on" data-t="diag" data-live>Diagnóstico</button><button class="tab" data-t="itens" data-live>Serviços e peças <small>11</small></button><button class="tab" data-t="tl" data-live>Linha do tempo</button><button class="tab" data-t="msg" data-live>Mensagens <small>3</small></button></div>${diag}${itens}${linha}${msgs}</div>${side}</div>
      ${modal('s6m', 'Enviar orçamento por WhatsApp', 'Para Sérgio Paiva, gerente de frota · Horizonte Logística', `<div class="s6-prev">${bubble({ de: 'out', txt: D.MSG.orc, hora: '14:15', gat: 'Orçamento disponível', anexo: 'orc' })}</div><p class="s6-note">${fa('info')}O link abre o orçamento detalhado com os botões Aprovar e Reprovar. A resposta volta para a OS.</p>`, `<button class="btn">Cancelar</button><button class="btn wa" id="s6send">${fa('enviar')}Enviar</button>`, 560)}
      ${feito()}</div>`;
    /* O celular do cliente: a oficina fala à esquerda, o cliente responde à direita */
    const inv = m => bubble({ ...m, de: m.de === 'out' ? 'in' : 'out' });
    const M = D.CHAT_HZ;
    const ph = `<div class="wa-head"><span class="avatar">SO</span><span><b>Sua oficina</b><small>conta comercial</small></span>${wa()}</div>
      <div class="wa-body"><span class="wa-day">16 de novembro</span>${inv(M[0])}${inv(M[1])}<div class="s6-m3">${inv(M[2])}</div><div class="s6-m4">${inv(M[3])}</div><div class="s6-m5">${inv(M[4])}</div></div>
      <div class="wa-in"><span>Mensagem</span><i class="send">${K.fa('enviar')}</i></div>
      <div class="s6-sheet"><div class="s6-sh-h"><b>Orçamento OS 00251</b><small>Volvo FH 540 · RTB4E21</small></div>
        <div class="s6-sh-l"><span>Serviços · 5 itens</span><b>${brl(O.totServ)}</b></div><div class="s6-sh-l"><span>Peças · 6 itens</span><b>${brl(O.totPecas)}</b></div><div class="s6-sh-l tot"><span>Total</span><b>${brl(O.total)}</b></div>
        <div class="s6-sh-st" id="s6sh">${fa('relogio')}Aguardando sua decisão</div>
        <div class="s6-sh-a"><button class="btn" id="s6no">Reprovar</button><button class="btn ok" id="s6yes">${fa('check')}Aprovar</button></div></div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Diagnóstico e orçamento', 'Do diagnóstico ao <em>orçamento aprovado.</em>')}</div>${beats(['Diagnóstico registrado', 'Serviços e peças', 'Enviado por WhatsApp', 'Aprovado pelo cliente'])}</div>
      <div class="s6-row"><div class="fitbox">${fitWrap(1380, 820, app({ active: 'os', crumb: `Ordens de serviço / <b>OS ${O.n}</b>`, user: D.P.con }, main), 1)}</div>
      <div class="s6-phb"><div class="s6-phs">${K.phone(ph)}</div><p class="note">${fa('\uf3cf')}Celular do cliente</p></div></div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn, type, flip, count, brl } = K, c = K.cursor(el), O = D.OS;
    const tag = q(el, '#s6tag'), sts = qa(el, '.s6-st');
    const setSt = s => { tag.className = 'tag ' + D.STATUS_CLS[s]; tag.textContent = s; const k = D.STATUS.indexOf(s); sts.forEach((e, i) => { e.classList.toggle('done', i < k); e.classList.toggle('cur', i === k); }); };
    setSt('Aguardando diagnóstico');
    const at = (t, a, b) => flip(tl, t, on => setSt(on ? b : a));
    railIn(tl, el, .1);
    tl.fromTo(q(el, '.s6-phs'), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .8, ease: 'power3.out' }, .5);
    step(tl, el, 0, .3);
    tl.fromTo(qa(el, '.s6-def li'), { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: .3, stagger: .25 }, 1);
    let t = type(tl, q(el, '#s6dt'), O.diagnostico, 1.9, 95);
    tl.fromTo(qa(el, '.s6-codes > *'), { opacity: 0 }, { opacity: 1, duration: .3, stagger: .06 }, t - .6);
    tl.fromTo(qa(el, '.s6-diag .c5-th > div'), { opacity: 0, scale: .9 }, { opacity: 1, scale: 1, duration: .3, stagger: .08 }, t - .2);
    at(t + .3, 'Aguardando diagnóstico', 'Orçamento em elaboração');
    qa(el, '.s6-m3, .s6-m4, .s6-m5').forEach(e => tl.set(e, { display: 'none' }, 0));
    tl.set(q(el, '.s6-sheet'), { yPercent: 105 }, 0);

    step(tl, el, 1, 5.8);
    const tabs = qa(el, '.s6-tabs .tab');
    c.show(tl, 5.85, 600, 300);
    c.go(tl, tabs[1], 5.9, .5);
    flip(tl, 6.6, on => { tabs[0].classList.toggle('on', !on); tabs[1].classList.toggle('on', on); q(el, '.s6-diag').classList.toggle('on', !on); q(el, '.s6-itens').classList.toggle('on', on); });
    c.hide(tl, 6.7);
    const sr = qa(el, '.s6-sr'), pr = qa(el, '.s6-pr');
    sr.forEach((r, i) => K.arrive(tl, r, 6.7 + i * .22));
    count(tl, q(el, '#s6s'), O.totServ, 6.8, 1.2, brl);
    const by = cod => pr.find(r => r.dataset.c === cod);
    pr.forEach(r => tl.set(r, { display: 'none' }, 0));
    tl.set(q(el, '.s6-sug'), { autoAlpha: 0 }, 0);
    K.arrive(tl, by('BI-1307'), 8);
    tl.to(q(el, '.s6-sug'), { autoAlpha: 1, duration: .3 }, 8.4);
    c.show(tl, 8.9, 900, 700);
    c.go(tl, '#s6add', 9, .5);
    tl.to(q(el, '.s6-sug'), { autoAlpha: 0, duration: .25 }, 9.8);
    K.arrive(tl, by('JV-1308'), 9.85); K.arrive(tl, by('AR-1309'), 10);
    c.hide(tl, 10);
    ['VR-0412', 'FC-2104', 'FA-2110'].forEach((cd, i) => K.arrive(tl, by(cd), 10.3 + i * .2));
    const pP = O.itens.find(i => i.cod === 'BI-1307').total;
    count(tl, q(el, '#s6p'), pP, 8.1, .6, brl);
    count(tl, q(el, '#s6p'), O.totPecas, 9.9, 1, brl, pP);
    q(el, '#s6p').textContent = brl(0);
    count(tl, q(el, '#s6t'), O.total, 10.4, 1, brl, O.totServ);
    q(el, '#s6t').textContent = brl(0);
    tl.fromTo(q(el, '#s6t'), { opacity: 0 }, { opacity: 1, duration: .01 }, 10.4);

    step(tl, el, 2, 12.2);
    c.show(tl, 12.25, 1100, 500);
    c.go(tl, '#s6env', 12.3, .55);
    K.modalIn(tl, el, 's6m', 13);
    c.go(tl, '#s6send', 13.9, .5);
    K.modalOut(tl, el, 's6m', 14.6);
    c.hide(tl, 14.6);
    t = K.feitoIn(tl, el, 14.65, 'Orçamento enviado', 'WhatsApp para Sérgio Paiva', 'feito', 1.2);
    at(14.7, 'Orçamento em elaboração', 'Aguardando aprovação');
    K.text(tl, q(el, '#s6apr'), 'Ainda não enviada', 'Enviada às 14:15', 14.7);
    tl.set(q(el, '.s6-m3'), { display: '' }, 15);
    tl.fromTo(q(el, '.s6-m3'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .45, ease: 'power3.out', immediateRender: false }, 15.01);

    step(tl, el, 3, 16.6);
    const pc = K.cursor(el, '.s6-phb');
    tl.fromTo(q(el, '.s6-m3 .wa-btn'), { backgroundColor: 'rgba(37,211,102,0)' }, { backgroundColor: 'rgba(37,211,102,.25)', duration: .2, yoyo: true, repeat: 1 }, 16.8);
    tl.to(q(el, '.s6-sheet'), { yPercent: 0, duration: .5, ease: 'power3.out' }, 17.2);
    tl.fromTo(q(el, '#s6yes'), { scale: 1 }, { scale: .93, duration: .1, yoyo: true, repeat: 1 }, 18.4);
    const sh = q(el, '#s6sh');
    K.html(tl, sh, sh.innerHTML, `${K.fa('ok')}Aprovado em 16/11 às 15:02`, 18.6);
    K.cls(tl, sh, 'ok', 18.6);
    tl.to(q(el, '.s6-sheet'), { yPercent: 105, duration: .45, ease: 'power3.in' }, 19.5);
    tl.set(q(el, '.s6-m4'), { display: '' }, 19.9); tl.set(q(el, '.s6-m5'), { display: '' }, 20.5);
    at(19.9, 'Aguardando aprovação', 'Aguardando peças');
    K.text(tl, q(el, '#s6apr'), 'Enviada às 14:15', 'Aprovado pelo cliente · 15:02', 19.9);
    K.cls(tl, q(el, '.s6-apr'), 'ok', 19.9);
    K.html(tl, q(el, '#s6res'), 'As peças são reservadas quando o cliente aprova.', `<b>5 de 6 itens reservados.</b> O bico injetor está sem saldo: pedido de compra aberto para a OS 00251.`, 20.2);
    K.cls(tl, q(el, '.s6-res'), 'hl', 20.2);
    tl.to({}, { duration: .1 }, 21.6);
    void pc;

    /* Ao vivo: abas e a decisão do cliente, que pode ser refeita sem gravar nada */
    K.live(tl, el, '.s6-tabs .tab[data-t]', e => {
      tabs.forEach(x => x.classList.toggle('on', x === e));
      ['diag', 'itens', 'tl', 'msg'].forEach(k => q(el, '.s6-' + k).classList.toggle('on', e.dataset.t === k));
    });
    const decide = ok => {
      gsap.to(q(el, '.s6-sheet'), { yPercent: 0, duration: .35 });
      sh.className = 's6-sh-st ' + (ok ? 'ok' : 'bad');
      sh.innerHTML = ok ? `${K.fa('ok')}Aprovado em 16/11 às 15:02` : `${K.fa('x')}Reprovado pelo cliente`;
      setSt(ok ? 'Aguardando peças' : 'Reprovado');
      q(el, '#s6apr').textContent = ok ? 'Aprovado pelo cliente · 15:02' : 'Reprovado · consultor avisado';
      q(el, '.s6-apr').classList.toggle('ok', ok);
      q(el, '#s6res').innerHTML = ok ? '<b>5 de 6 itens reservados.</b> O bico injetor está sem saldo: pedido de compra aberto para a OS 00251.' : 'Reserva cancelada. As peças voltam a ficar disponíveis.';
    };
    K.live(tl, el, '#s6yes', () => decide(true));
    K.live(tl, el, '#s6no', () => decide(false));
    K.live(tl, el, '.s6-m3 .wa-btn', () => gsap.to(q(el, '.s6-sheet'), { yPercent: 0, duration: .35 }));
  }
});
