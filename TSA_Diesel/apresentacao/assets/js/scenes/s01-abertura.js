/* Cena 01: o filme de abertura é a primeira etapa; depois, a tese da apresentação sobre o desenho técnico. */
Deck.add({
  n: 1, title: 'Abertura', icon: Kit.I.caminhao, film: 'abertura', dark: true, noBrand: true, hold: 6,
  mount(el) {
    const S = Kit.TRUCK_SPOTS;
    /* Sistemas do caminhão que a oficina atende: número no desenho e legenda no espaço livre */
    this.co = [
      ['Motor e injeção', [640, 268]],
      ['Cabine e elétrica', [690, 128]],
      ['Combustível e filtros', [450, 348]],
      ['Freios pneumáticos', [232, 334]],
      ['Rodagem e suspensão', [165, 298]]
    ];
    const W = 860, H = 440;
    const mk = this.co.map((c, i) => `<b class="s1-mk" style="left:${c[1][0] / W * 100}%;top:${c[1][1] / H * 100}%">${i + 1}</b>`).join('');
    const lg = `<ol class="s1-lg">${this.co.map((c, i) => `<li><b>${i + 1}</b>${c[0]}</li>`).join('')}</ol>`;
    el.innerHTML = `
      <div class="s1-t"><div class="s1-marca">${Kit.marca()}</div><div class="kicker">Proposta conceitual de sistema</div>
        <h1>Gestão integrada<br>para oficinas<br><em>diesel pesadas.</em></h1>
        <i class="s1-rule"></i>
        <p>Uma plataforma integrada para conectar serviços, frotas, estoque, financeiro e relacionamento com clientes.</p></div>
      <div class="s1-art">${Kit.truck({ cotas: true, cls: 'solid' })}<div class="s1-co">${mk}${lg}</div></div>
      <div class="s1-sign"><span>Desenvolvido por</span><img src="assets/img/tsa-logo-branca.png" alt="TSA, Tavares Sistemas e Automação"></div>`;
    void S;
  },
  anim(tl, el) {
    const { q, qa, drift } = Kit;
    tl.fromTo(q(el, '.s1-marca .marca'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, .05);
    tl.fromTo(q(el, '.s1-marca i'), { scaleY: 0 }, { scaleY: 1, duration: .5, ease: 'expo.out' }, .3);
    tl.fromTo(q(el, '.kicker'), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: .5, ease: 'power3.out' }, .15);
    drift(tl, q(el, 'h1'), .25, .024);
    tl.fromTo(q(el, '.s1-rule'), { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: .7, ease: 'expo.out' }, 1.2);
    tl.fromTo(q(el, '.s1-t p'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, 1.35);
    tl.fromTo(q(el, '.s1-sign'), { opacity: 0 }, { opacity: 1, duration: .6 }, 1.8);

    /* O desenho técnico se traça; o preenchimento vem depois */
    const paths = qa(el, '.truck path, .truck circle:not(.tk-nut)');
    tl.fromTo(paths, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, stagger: .018, ease: 'power2.inOut' }, .3);
    tl.fromTo(qa(el, '.tk-nut, .tk-cota text'), { opacity: 0 }, { opacity: 1, duration: .4, stagger: .01 }, 1.6);
    tl.fromTo(qa(el, '.truck.solid .tk-cab, .truck.solid .tk-tank, .truck.solid .tk-chassis, .truck.solid .tk-tire, .truck.solid .tk-win'), { fillOpacity: 0 }, { fillOpacity: 1, duration: .8 }, 2.2);

    tl.addLabel('e1', 3.4);
    tl.to(q(el, '.tk-cota'), { opacity: .35, duration: .4 }, 3.4);
    tl.fromTo(qa(el, '.s1-mk'), { scale: 0 }, { scale: 1, duration: .4, stagger: .12, ease: 'back.out(2)' }, 3.5);
    tl.fromTo(qa(el, '.s1-lg li'), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: .4, stagger: .12, ease: 'power3.out' }, 3.6);
    tl.to({}, { duration: .1 }, 5);
  }
});
