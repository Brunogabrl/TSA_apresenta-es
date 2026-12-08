/* Cena 12: a visão integrada. A mesma compra percorre os cinco módulos, em uma única linha. */
Deck.add({
  n: 12, title: 'A visão integrada', icon: '', dark: true, hold: 6,
  mount(el) {
    const G = D.COMPRA, A = D.obra('A'), { brl } = Kit;
    const N = [
      ['', 'Obras', A.nome, `Necessidade: ${Kit.num(G.qtd)} ${G.un} de aço`],
      ['', 'Compras', G.pc, `${G.forn}, aprovado pela diretoria`],
      ['', 'Custos', `Comprometido +${brl(G.total)}`, `Saldo da obra: ${brl(G.saldoDepois)}`],
      ['', 'Financeiro', `${G.parcelas} parcelas de ${brl(G.parcela)}`, 'Em contas a pagar'],
      ['', 'Relatórios', 'Orçado e realizado', 'Atualizados sem nova digitação']
    ];
    el.innerHTML = `<div class="s12b"><div class="s12-h">${Kit.head('A visão integrada', 'A informação <em>não precisa ficar isolada.</em>')}</div>
      <div class="flow"><div class="f-line"><u></u></div>
        ${N.map((n, i) => `<div class="f-n" data-i="${i}"><div class="f-ic"><i class="fa">${n[0]}</i></div><h3>${n[1]}</h3><b>${n[2]}</b><span>${n[3]}</span></div>`).join('')}
        <div class="token"><i class="fa"></i>${brl(G.total)}</div></div>
      <p class="s12-f">Um lançamento na origem. <em>A mesma informação para toda a gestão.</em></p>
      <span class="a-demo s12-d"><i class="fa"></i>Dados ilustrativos</span></div>`;
  },
  anim(tl, el) {
    const { q, qa, railIn } = Kit;
    railIn(tl, el, .1);
    const n = qa(el, '.f-n'), tok = q(el, '.token'), W = 1792, xs = n.map((_, i) => W * (i + .5) / 5);
    tl.fromTo(q(el, '.f-line'), { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: 1, ease: 'expo.out' }, .4);
    tl.fromTo(qa(el, '.f-ic'), { scale: .6, opacity: 0 }, { scale: 1, opacity: 1, duration: .45, stagger: .08, ease: 'back.out(1.4)' }, .7);
    tl.fromTo(qa(el, '.f-n h3'), { opacity: 0 }, { opacity: 1, duration: .3, stagger: .08 }, .9);
    tl.set(qa(el, '.f-n b,.f-n span'), { opacity: 0, y: 8 }, 0);
    tl.fromTo(tok, { x: xs[0], opacity: 0 }, { x: xs[0], opacity: 1, duration: .3 }, 1.5);
    tl.set(q(el, '.f-line u'), { width: xs[0] }, 0);
    const go = (i, t) => {
      if (i) {
        tl.addLabel('e' + i, t);
        tl.to(tok, { x: xs[i], duration: .85, ease: 'power3.inOut' }, t);
        tl.to(q(el, '.f-line u'), { width: xs[i], duration: .85, ease: 'power3.inOut' }, t);
      }
      Kit.cls(tl, n[i], 'on', t + (i ? .7 : 0));
      tl.to(qa(n[i], 'b,span'), { opacity: 1, y: 0, duration: .4, stagger: .08, ease: 'power3.out' }, t + (i ? .75 : 0.05));
    };
    go(0, 1.7);
    [1, 2, 3, 4].forEach(i => go(i, 3.1 + (i - 1) * 2.1));
    tl.addLabel('e5', 11.6);
    tl.to(tok, { opacity: 0, duration: .3 }, 11.6);
    tl.fromTo(q(el, '.s12-f'), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .8, ease: 'power4.out' }, 11.7);
    tl.to({}, { duration: .1 }, 12.8);
  }
});
