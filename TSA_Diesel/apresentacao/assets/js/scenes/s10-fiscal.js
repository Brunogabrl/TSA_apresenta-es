/* Cena 10: faturamento e emissão fiscal. A OS concluída gera a NFS-e dos serviços e a NF-e das peças,
   a condição de pagamento vira contas a receber e a entrega fecha o atendimento.
   Demonstração: nenhum documento é transmitido à prefeitura ou à SEFAZ. */
Deck.add({
  n: 10, title: 'Faturamento e emissão fiscal', icon: Kit.I.fiscal, hold: 7, interactive: true,
  mount(el) {
    const K = Kit, { fa, pix, tag, plate, brl, app, head, beats, fitWrap, feito } = K;
    const O = D.OS, C = D.cli('HZ'), V = D.V;
    /* Condições de pagamento: a padrão é a combinada com o cliente */
    this.COND = {
      ent: { nome: 'Entrada + boleto', parc: [['PIX na entrega', '18/11/2026', O.pag.entrada, 'pix'], ['Boleto', '25/11/2026', O.pag.resto, 'bol']] },
      vista: { nome: 'À vista', parc: [['PIX na entrega', '18/11/2026', O.total, 'pix']] },
      b2: { nome: '2 boletos', parc: [['Boleto 1 de 2', '18/12/2026', O.total / 2, 'bol'], ['Boleto 2 de 2', '17/01/2027', O.total / 2, 'bol']] },
      b3: { nome: '3 boletos', parc: [['Boleto 1 de 3', '18/12/2026', 1616.67, 'bol'], ['Boleto 2 de 3', '17/01/2027', 1616.67, 'bol'], ['Boleto 3 de 3', '16/02/2027', 1616.66, 'bol']] }
    };
    this.parc = k => this.COND[k].parc.map(p => `<tr><td>${p[3] === 'pix' ? pix('s10-pix') : fa('barras')}<b>${p[0]}</b></td><td>${p[1]}</td><td class="n"><b>${brl(p[2])}</b></td></tr>`).join('');
    const nfse = { tit: 'NFS-e', sub: 'Nota fiscal de serviço eletrônica', val: O.totServ, n: 'Nº 2026/001.284', obs: 'ISS conforme a alíquota do município', itens: O.servicos.map(s => [s.desc, K.qtd(s.qtd) + ' ' + s.un, s.total]) };
    const nfe = { tit: 'NF-e', sub: 'Nota fiscal eletrônica de peças', val: O.totPecas, n: 'Nº 000.018.477 · série 1', obs: 'Tributação conforme o cadastro fiscal de cada peça', itens: O.itens.map(i => [i.desc, i.qtd + ' ' + i.un, i.total]) };
    this.DOCS = { nfse, nfe };
    const doc = (k, d) => `<div class="s10-doc" data-k="${k}"><div class="s10-dh"><span class="s10-ic">${fa(k === 'nfse' ? 'chave' : 'cubos')}</span><span><b>${d.tit}</b><small>${d.sub}</small></span><em>${brl(d.val)}</em></div>
      <div class="s10-dl"><span>${d.itens.length} itens da OS ${O.n}</span><span>${d.obs}</span></div>
      <div class="s10-ds" id="s10s-${k}">${tag('Rascunho gerado da OS', 'neu')}</div></div>`;
    this.preview = k => {
      const d = this.DOCS[k];
      return `<div class="s10-pv"><div class="s10-wm">SIMULAÇÃO</div><div class="s10-ph"><b>${d.tit}</b><span>${d.n}</span><small>Documento auxiliar de demonstração, sem validade fiscal</small></div>
        <div class="s10-pp"><div><small>Emitente</small><b>Sua oficina</b><span>CNPJ e inscrição da oficina</span></div><div><small>${k === 'nfse' ? 'Tomador' : 'Destinatário'}</small><b>${C.nome}</b><span>${C.doc} · ${C.cidade}</span></div></div>
        <table class="tbl"><tr><th>Descrição</th><th class="n">Qtd</th><th class="n">Valor</th></tr>${d.itens.map(i => `<tr><td>${i[0]}</td><td class="n">${i[1]}</td><td class="n">${brl(i[2])}</td></tr>`).join('')}</table>
        <div class="s10-pt"><span>Referência: OS ${O.n} · ${plate(V.placa)} · ${K.km(O.km)}</span><b>${brl(d.val)}</b></div></div>`;
    };
    const fx = [['cubos', 'Estoque', 'Baixa das 6 peças da OS 00251'], ['fin', 'Contas a receber', 'PIX de R$ 2.450,00 recebido · boleto de R$ 2.400,00 para 25/11'], ['enviar', 'WhatsApp', 'NFS-e, NF-e e comprovante enviados ao cliente'], ['historico', 'Histórico do veículo', 'Intervenção registrada com 450.318 km']];
    const main = `<div class="s10-g">
      <div class="card s10-h"><div><h3>OS ${O.n} ${tag('Concluído')}</h3><p>${plate(V.placa)} ${V.nome} · ${C.nome} · conferida por ${D.P.che.nome} em 18/11 08:20</p></div>
        <div class="s10-tot"><span>Serviços <b>${brl(O.totServ)}</b></span><span>Peças <b>${brl(O.totPecas)}</b></span><span class="t">Total <b>${brl(O.total)}</b></span></div><button class="btn pri" id="s10fat">${fa('recibo')}Faturar OS</button></div>
      <div class="s10-l">
        <div class="card s10-docs"><h4>${fa('fiscal')}Documentos fiscais da OS <small class="r s10-demo">${fa('info')}Demonstração: nada é transmitido</small></h4><div class="s10-dd">${doc('nfse', nfse)}${doc('nfe', nfe)}</div>
          <div class="s10-em"><span>Um faturamento, dois documentos: serviço na NFS-e e peça na NF-e.</span><button class="btn pri" id="s10emit">${fa('enviar')}Emitir documentos</button></div></div>
        <div class="card s10-pay"><h4>${fa('cartao')}Condição de pagamento</h4><div class="s10-ch">${Object.entries(this.COND).map(([k, c]) => `<button class="chip ${k === 'ent' ? 'on' : ''}" data-k="${k}" data-live>${c.nome}</button>`).join('')}</div>
          <table class="tbl s10-pt2">${this.parc('ent')}</table></div>
        <div class="card s10-fx"><h4>${fa('elo')}O que acontece ao faturar</h4><div class="s10-fl">${fx.map(f => `<div>${fa(f[0])}<span><b>${f[1]}</b><small>${f[2]}</small></span></div>`).join('')}</div></div>
      </div>
      <div class="card s10-r"><div class="s10-tg"><button class="chip on" data-d="nfse" data-live>NFS-e · serviços</button><button class="chip" data-d="nfe" data-live>NF-e · peças</button></div><div class="s10-pw">${this.preview('nfse')}</div></div>
      ${feito()}</div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Faturamento e emissão fiscal', 'A nota fiscal faz parte <em>do atendimento.</em>')}</div>${beats(['OS conferida', 'Documentos gerados da OS', 'NFS-e e NF-e', 'Recebimento e entrega'])}</div>
      <div class="fitbox">${fitWrap(1792, 840, app({ active: 'fiscal', crumb: `Fiscal / <b>Faturamento da OS ${O.n}</b>`, user: D.P.fin }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn, flip } = K, c = K.cursor(el);
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.set(qa(el, '.s10-docs, .s10-pay, .s10-fx, .s10-r'), { opacity: .25 }, 0);
    tl.set(qa(el, '.s10-fl > div'), { opacity: 0, x: -10 }, 0);

    step(tl, el, 1, 2.4);
    c.show(tl, 2.45, 900, 300);
    c.go(tl, '#s10fat', 2.5, .55);
    tl.to(qa(el, '.s10-docs, .s10-pay'), { opacity: 1, duration: .4, stagger: .15 }, 3.2);
    tl.fromTo(qa(el, '.s10-doc'), { y: 14 }, { y: 0, duration: .45, stagger: .15, ease: 'power3.out' }, 3.2);
    tl.to(q(el, '.s10-r'), { opacity: 1, duration: .4 }, 3.8);
    c.hide(tl, 4.2);

    step(tl, el, 2, 5.6);
    c.show(tl, 5.65, 700, 500);
    c.go(tl, '#s10emit', 5.7, .55);
    c.hide(tl, 6.5);
    ['nfse', 'nfe'].forEach((k, i) => {
      const s = q(el, '#s10s-' + k), d = this.DOCS[k];
      K.html(tl, s, s.innerHTML, K.tag('Pronta para transmissão', 'info'), 6.5 + i * .2);
      K.html(tl, s, K.tag('Pronta para transmissão', 'info'), `${K.tag('Emitida em simulação', 'ok')}<small>${d.n}</small>`, 7.6 + i * .3);
      K.cls(tl, q(el, `.s10-doc[data-k=${k}]`), 'ok', 7.6 + i * .3);
    });
    K.feitoIn(tl, el, 8.4, 'Documentos emitidos', 'Simulação: NFS-e e NF-e da OS 00251', 'feito', 1.3);

    step(tl, el, 3, 10.2);
    tl.to(q(el, '.s10-fx'), { opacity: 1, duration: .3 }, 10.2);
    tl.to(qa(el, '.s10-fl > div'), { opacity: 1, x: 0, duration: .35, stagger: .3, ease: 'power3.out' }, 10.3);
    const h3 = q(el, '.s10-h h3');
    K.html(tl, h3, h3.innerHTML, `OS ${D.OS.n} ${K.tag('Entregue')}`, 11.8);
    tl.to({}, { duration: .1 }, 12.8);

    /* Ao vivo: alternar a prévia e simular outras condições de pagamento */
    K.live(tl, el, '.s10-tg .chip', e => {
      qa(el, '.s10-tg .chip').forEach(x => x.classList.toggle('on', x === e));
      q(el, '.s10-pw').innerHTML = this.preview(e.dataset.d);
    });
    K.live(tl, el, '.s10-ch .chip', e => {
      qa(el, '.s10-ch .chip').forEach(x => x.classList.toggle('on', x === e));
      q(el, '.s10-pt2').innerHTML = this.parc(e.dataset.k);
      gsap.fromTo(qa(el, '.s10-pt2 tr'), { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: .3, stagger: .08 });
    });
  }
});
