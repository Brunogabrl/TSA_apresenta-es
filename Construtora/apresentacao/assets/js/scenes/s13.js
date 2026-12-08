/* Cena 13: encerramento. O filme termina no quadro de fundo, e o texto segue vivo em HTML. */
Deck.add({
  n: 13, title: 'Encerramento', icon: '', film: 'encerramento', dark: true, noBrand: true, bed: 0, hold: 9999,
  mount(el) {
    el.innerHTML = `<img class="s13-img" src="assets/video/encerramento-poster.jpg" alt="">
      <div class="s13-c"><img src="assets/img/tsa-logo-branca.png" alt="TSA, Tavares Sistemas e Automação"><i class="s13-r"></i>
      <p>Tecnologia, automação e inovação para transformar ideias em soluções.</p><small>TSA — Tavares Sistemas e Automação.</small></div>`;
  },
  anim(tl, el) {
    /* O quadro final do filme já traz esta composição: nada se move ao trocar. */
    tl.to({}, { duration: .4 }, 0);
  }
});
