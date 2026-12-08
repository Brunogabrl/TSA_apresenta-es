/* Cena 16: encerramento. O filme termina no mesmo quadro desta composição, e o texto segue vivo em HTML. */
Deck.add({
  n: 16, title: 'Encerramento', icon: Kit.I.aperto, film: 'encerramento', dark: true, noBrand: true, bed: .7, hold: 9999,
  mount(el) {
    const K = Kit, { fa } = K;
    const mods = ['Clientes e frotas', 'Ordens de serviço', 'Estoque e componentes', 'Compras', 'Financeiro', 'Emissão fiscal', 'WhatsApp', 'Preventiva', 'Indicadores'];
    el.innerHTML = `<div class="s16-art">${K.truck({ ground: true })}</div>
      <div class="s16-w"><div class="s16-mk">${K.marca()}</div><p class="s16-dev">Desenvolvido por Tavares Sistemas e Automação</p><i class="s16-r"></i>
        <h2>Sua oficina inteira,<br><em>em uma única plataforma.</em></h2>
        <div class="s16-m">${mods.map(m => `<span>${m}</span>`).join('')}</div>
        <p>O próximo passo é conhecer a rotina da sua oficina e desenhar a solução a partir dela.</p>
        <small>${fa('info')}Apresentação conceitual. Telas, nomes e valores são ilustrativos.</small></div>
      <div class="s16-f"><img src="assets/img/tsa-logo-branca.png" alt="TSA, Tavares Sistemas e Automação"><span>Tecnologia, automação e inovação para transformar ideias em soluções.</span></div>`;
  },
  anim(tl, el) {
    const { q, qa } = Kit;
    tl.fromTo(q(el, '.s16-mk .marca'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, .1);
    tl.fromTo(q(el, '.s16-mk i'), { scaleY: 0 }, { scaleY: 1, duration: .5, ease: 'expo.out' }, .35);
    tl.fromTo(q(el, '.s16-dev'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .5, ease: 'power3.out' }, .45);
    tl.fromTo(q(el, '.s16-r'), { scaleX: 0 }, { scaleX: 1, duration: .7, ease: 'expo.out' }, .4);
    Kit.drift(tl, q(el, '.s16-w h2'), .5, .02);
    tl.fromTo(qa(el, '.s16-m span'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .35, stagger: .06 }, 1.4);
    tl.fromTo(qa(el, '.s16-w > p:not(.s16-dev), .s16-w small, .s16-f'), { opacity: 0 }, { opacity: 1, duration: .6, stagger: .2 }, 2);
    tl.fromTo(qa(el, '.s16-art path, .s16-art circle:not(.tk-nut)'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, stagger: .01, ease: 'power2.inOut' }, .2);
  }
});
