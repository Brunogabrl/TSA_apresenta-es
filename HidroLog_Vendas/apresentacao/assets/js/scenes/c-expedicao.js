/* Cenas 07 e 08: cargas e separação, entrega. */

Deck.add({
  n: 7, title: 'Cargas e separação', icon: Kit.I.caminhao, hold: 9, interactive: true, chapter: ['Capítulo 3', 'A expedição'],
  mount(el) {
    const K = Kit, { fa, app, head, beats, fitWrap, phone, phTop, num } = K;
    const card = p => `<div class="s7-lj ${p.nome === D.FIO.loja ? 'fio' : ''}" data-p="${p.id}" data-cx="${p.cx}"><span><b>${p.nome}</b><small>${num(p.pes)} pés</small></span><em>${num(p.cx)} cx</em></div>`;
    const col = c => `<div class="s7-col" data-c="${c.id}"><div class="s7-h"><i class="cor ${c.cor}"></i><span><b>${c.nome}</b><small>${c.resp} · sai ${c.saida}</small></span></div>
      <div class="s7-m"><span class="meter"><i></i></span><small><b class="s7-cx"></b> de ${c.cap} cx</small></div><div class="s7-ls">${D.PEDIDOS.filter(p => p.carga === c.id).map(card).join('')}</div></div>`;
    const fio = D.ped(D.FIO.loja);
    const sep = phone(`${phTop()}<div class="ph-h"><small>Separação · carga verde</small><b>${D.FIO.loja}</b><span>Parada 1 · ${num(fio.cx)} caixas</span></div><div class="ph-l">
      ${Object.entries(D.NUM.itensEnt).map(([k]) => { const v = fio.itens[k] - (k === D.FIO.corte.id ? D.FIO.corte.pes : 0); return `<div class="ph-i s7-it"><span class="ck">${fa('check')}</span><span class="gr"><b>${D.prod(k).nome}</b><small>${v} pés</small></span><em>${K.dec(v / D.prod(k).div, v % D.prod(k).div ? 1 : 0)} cx</em></div>`; }).join('')}</div>
      <div class="ph-f"><span class="btn pri">${fa('check')}Loja separada</span></div>`, 's7-ph');
    const main = `<div class="s7-bd">${D.CARGAS.map(col).join('')}</div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Cargas e separação', 'Cada loja em uma carga, <em>cada caixa conferida.</em>')}</div>${beats(['As cargas do dia', 'Trocar uma loja de carga', 'Separação no celular'])}</div>
      <div class="fitbox">${fitWrap(1790, 860, `<div class="s7-w"><div class="s7-a">${app({ aba: 'Cargas', titulo: 'Vendas', sub: 'Cargas de terça, 01/12', acoes: `<span class="btn">${fa('imprimir')}Romaneios</span>` }, main)}</div>${sep}</div>`, 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, rise, num } = K, c = K.cursor(el, '.s7-a .a-main');
    const soma = () => D.CARGAS.forEach(cg => {
      const col = q(el, `.s7-col[data-c="${cg.id}"]`), t = D.sum(qa(col, '.s7-lj').map(x => +x.dataset.cx));
      q(col, '.s7-cx').textContent = num(t);
      const m = q(col, '.meter'); q(m, 'i').style.width = Math.min(100, t / cg.cap * 100) + '%';
      m.classList.toggle('near', t / cg.cap > .85); m.classList.toggle('over', t > cg.cap);
    });
    const ordem = D.CARGAS.map(x => x.id);
    const mover = (card, para) => { q(el, `.s7-col[data-c="${para}"] .s7-ls`).appendChild(card); soma(); };
    soma();
    const pia = q(el, '.s7-lj[data-p="' + D.ped('Bom Lugar Piatã').id + '"]');
    K.railIn(tl, el, .1);
    step(tl, el, 0, .3);
    rise(tl, qa(el, '.s7-col'), .8, { st: .15 });
    rise(tl, qa(el, '.s7-lj'), 1.2, { st: .03, y: 6 });
    step(tl, el, 1, 3);
    c.show(tl, 3.05, 300, 400);
    c.go(tl, pia, 3.1, .6);
    K.flip(tl, 3.9, on => mover(pia, on ? 'amarela' : 'verde'));
    K.cls(tl, pia, 'novo', 3.9);
    c.hide(tl, 4.6);
    step(tl, el, 2, 5.2);
    rise(tl, q(el, '.s7-ph'), 5.3, { y: 40 });
    qa(el, '.s7-it').forEach((it, i) => K.cls(tl, it, 'ok', 6 + i * .25));
    tl.to({}, { duration: .1 }, 8.6);
    K.live(tl, el, '.s7-lj', e => { const at = e.closest('.s7-col').dataset.c; mover(e, ordem[(ordem.indexOf(at) + 1) % ordem.length]); gsap.fromTo(e, { backgroundColor: '#d1fae5' }, { backgroundColor: '#ffffff', duration: .8 }); });
    K.live(tl, el, '.s7-it', e => e.classList.toggle('ok'));
  }
});

Deck.add({
  n: 8, title: 'Entrega', icon: Kit.I.loja, hold: 10,
  mount(el) {
    const K = Kit, { fa, head, beats, phone, num, brl } = K, N = D.NUM, R = D.FIO.recusa;
    const ent = phone(`${phTop2()}<div class="ph-h"><small>Entrega · parada 1</small><b>${D.FIO.loja}</b><span>Chegada ${D.FIO.entrega}</span></div><div class="ph-l">
      <div class="ph-i s8-r"><span class="gr"><b>Crespa</b><small>${D.FIO.itens.cre} pés enviados</small></span><span class="s8-rc"><small>Recusou</small><b class="s8-rn">0</b></span></div>
      <div class="ph-i s8-ou"><span class="gr"><b>Outros ${Object.keys(D.FIO.itens).length - 1} itens</b><small>${N.atendido - D.FIO.itens.cre} pés aceitos, sem recusa</small></span>${fa('check')}</div>
      <div class="ph-i s8-mo"><span class="gr"><small>Motivo</small><b>${R.motivo}</b></span>${fa('dir')}</div>
      <div class="ph-i s8-ft"><span class="s8-foto">${fa('camera')}</span><span class="gr"><b>Foto das caixas</b><small>anexada ao pedido</small></span></div>
      <div class="ph-i s8-as"><span class="gr"><small>Recebido por</small><svg viewBox="0 0 200 40" class="s8-sig"><path d="M6 28c10-18 18-20 20-8s6 12 14-4 10-10 12 2 8 10 18-6 14-8 18 0 10 8 22-2 18-6 30-2 20 4 36-6" pathLength="1"/></svg></span></div></div>
      <div class="ph-f"><span class="btn pri">${fa('check')}Confirmar entrega</span></div>`, 's8-ph');
    function phTop2() { return `<div class="ph-top"><img src="assets/img/logo-app.png" alt=""><span>${fa('local')} ${D.CARGAS[0].resp}</span></div>`; }
    const nums = [['Pedido', N.pedido + ' pés', 'o que a loja pediu na segunda', 'carrinho'], ['Atendido', N.atendido + ' pés', `o que saiu depois do fechamento (−${D.FIO.corte.pes} de trio)`, 'balanca'],
      ['Entregue', N.entregue + ' pés', `o que a loja aceitou (−${R.pes} de crespa)`, 'loja'], ['Faturado', brl(N.fatura), 'o valor do que foi entregue', 'fatura']];
    el.innerHTML = `<div class="lay lay-rail"><div class="rail">${head('Entrega', 'O canhoto vira <em>informação.</em>', 'A recusa é lançada na porta da loja, com motivo e foto. O escritório sabe antes do caminhão voltar.')}${beats(['O motorista na loja', 'Recusa com motivo e foto', 'Quatro números, sem confusão'])}</div>
      <div class="s8-c">${ent}<div class="s8-n">${nums.map((n, i) => `<div class="s8-k s8-k${i}">${fa(n[3])}<span><small>${n[0]}</small><b>${n[1]}</b><em>${n[2]}</em></span></div>`).join('')}
        <p class="s8-ob">${fa('info')}Pedido, entrega, venda e faturamento são coisas diferentes, e o sistema guarda cada um. Outras saídas além da venda entram com a regra que a fazenda definir.</p></div></div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, rise } = K, R = D.FIO.recusa;
    K.railIn(tl, el, .1);
    step(tl, el, 0, .3);
    rise(tl, q(el, '.s8-ph'), .5, { y: 40 });
    rise(tl, qa(el, '.s8-ph .ph-i'), 1.1, { st: .15, x: -10, y: 0 });
    step(tl, el, 1, 2.8);
    K.count(tl, q(el, '.s8-rn'), R.pes, 3, .8);
    K.cls(tl, q(el, '.s8-r'), 'rec', 3);
    K.cls(tl, q(el, '.s8-ft'), 'ok', 4);
    tl.fromTo(q(el, '.s8-sig path'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, ease: 'power1.inOut' }, 4.5);
    step(tl, el, 2, 5.8);
    rise(tl, qa(el, '.s8-k'), 5.9, { st: .45, x: 20, y: 0 });
    rise(tl, q(el, '.s8-ob'), 8);
    tl.to({}, { duration: .1 }, 9.4);
  }
});
