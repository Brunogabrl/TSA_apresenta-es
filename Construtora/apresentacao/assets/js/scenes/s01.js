/* Cena 01: o filme de abertura é a primeira etapa; depois, a tese da apresentação. */
Deck.add({
  n: 1, title: 'Abertura', icon: '', film: 'abertura', noBrand: true, hold: 5,
  mount(el) {
    el.innerHTML = `<img class="s1-img" src="assets/img/maquete.jpg" alt="">
      <div class="s1-t"><div class="kicker">Proposta conceitual de sistema</div>
      <h1>Toda obra tem dois projetos: <em>o de engenharia e o financeiro.</em></h1>
      <p>Uma visão integrada da empresa, com controle financeiro e acompanhamento individual de cada obra.</p>
      <div class="s1-sign"><img src="assets/img/tsa-logo-preta.png" alt="TSA"><span>Apresentação desenvolvida pela TSA</span></div></div>`;
  },
  anim(tl, el) {
    const { q, qa } = Kit;
    tl.fromTo(q(el, '.s1-img'), { opacity: 0 }, { opacity: 1, duration: .8, ease: 'power1.inOut' }, 0);
    tl.fromTo(qa(el, '.kicker,h1'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .9, stagger: .15, ease: 'power4.out' }, .25);
    tl.addLabel('e1', 2.3);
    tl.fromTo(q(el, '.s1-t p'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, 2.3);
    tl.fromTo(q(el, '.s1-sign'), { opacity: 0 }, { opacity: 1, duration: .6 }, 2.8);
    tl.to({}, { duration: .1 }, 3.4);
  }
});
