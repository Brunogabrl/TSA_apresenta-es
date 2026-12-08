/* Cena 01: abertura. O filme toca antes; a composição de título fica depois. */
Deck.add({
  n: 1, title: 'Abertura', icon: '', film: 'abertura', loud: true, noBrand: true, hold: 7,
  mount(el) {
    const title = 'Uma operação integrada começa com <em>informação organizada.</em>';
    const words = title.replace(/<em>(.*)<\/em>/, (m, a) => a.split(' ').map(w => `<em>${w}</em>`).join(' ')).split(' ')
      .map(w => `<span class="w"><span>${w}</span></span>`).join(' ');
    el.innerHTML = `<div class="s1-bg">${Kit.video('encerramento')}</div><div class="s1-veil"></div>
      <div class="s1-txt"><img class="s1-logo" src="assets/img/logo-jr-ramos.png" alt="JR Ramos">
      <h1 class="s1-h">${words}</h1>
      <p class="s1-sub">Uma proposta de modernização dos processos de requisições, compras e controle de materiais.</p>
      <div class="s1-sign"><span></span>Apresentação desenvolvida pela TSA</div></div>`;
  },
  anim(tl, el) {
    tl.fromTo(Kit.q(el, '.s1-bg'), { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 1.8, ease: 'power2.out' }, 0);
    tl.fromTo(Kit.q(el, '.s1-logo'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, .2);
    tl.fromTo(Kit.qa(el, '.w > span'), { yPercent: 110 }, { yPercent: 0, duration: .8, stagger: .05, ease: 'power4.out' }, .4);
    tl.fromTo(Kit.q(el, '.s1-sub'), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, 1.15);
    tl.fromTo(Kit.q(el, '.s1-sign'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, 1.45);
    tl.fromTo(Kit.q(el, '.s1-sign span'), { scaleX: 0 }, { scaleX: 1, duration: .7, ease: 'power3.out' }, 1.5);
  }
});
