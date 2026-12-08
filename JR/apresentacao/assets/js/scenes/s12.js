/* Cena 12: encerramento. */
Deck.add({
  n: 12, title: 'Encerramento', icon: '', noBrand: true, loud: true,
  mount(el) {
    el.innerHTML = `<div class="s12-bg">${Kit.video('encerramento')}</div><div class="s12-veil"></div>
      <div class="s12-c"><h2><span class="l">Da solicitação ao recebimento.</span><br><span class="l"><em>Tudo conectado.</em></span></h2>
      <p>Uma solução personalizada para organizar os processos de requisição, compras e estoque da JR Ramos.</p></div>
      <div class="s12-band"><div class="s12-jr"><img src="assets/img/logo-jr-ramos.png" alt="JR Ramos"></div>
      <div class="s12-tsa"><img src="assets/img/tsa-logo-branca.png" alt="TSA, Tavares Sistemas e Automação"><span class="s12-sign">Desenvolvido por TSA — Tavares Sistemas e Automação.</span></div></div>`;
  },
  anim(tl, el) {
    const { q, qa } = Kit;
    tl.fromTo(q(el, '.s12-bg'), { opacity: 0 }, { opacity: 1, duration: 1.6, ease: 'power1.inOut' }, 0);
    tl.fromTo(qa(el, 'h2 .l'), { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: .9, stagger: .35, ease: 'power3.out' }, .3);
    tl.fromTo(q(el, '.s12-c p'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, 1.3);
    tl.addLabel('b1', 2);
    tl.fromTo(q(el, '.s12-band'), { yPercent: 100 }, { yPercent: 0, duration: .9, ease: 'power3.out' }, 2);
    tl.fromTo(qa(el, '.s12-band img'), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .6, stagger: .18, ease: 'power3.out' }, 2.45);
    tl.fromTo(q(el, '.s12-sign'), { opacity: 0 }, { opacity: 1, duration: .6, ease: 'power2.out' }, 2.95);
  }
});
