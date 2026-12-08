/* Cena 15: a jornada completa. O mesmo caminhão percorre todas as áreas, da entrada à próxima revisão,
   com os números que apareceram nas cenas anteriores. */
Deck.add({
  n: 15, title: 'Do pátio à próxima revisão', icon: Kit.I.rota, dark: true, hold: 8,
  mount(el) {
    const K = Kit, { fa, brl, km } = K, O = D.OS;
    this.N = [
      ['caminhao', 'Entrada', '16/11 · 07:52', `${km(O.km)} · OS ${O.n}`],
      ['chip', 'Diagnóstico', 'Injeção e válvula relé', 'Anderson Lima · 11:40'],
      ['calc', 'Orçamento', brl(O.total), '5 serviços · 6 peças'],
      ['ok', 'Aprovação', 'Pelo WhatsApp · 15:02', 'Sérgio Paiva'],
      ['cubos', 'Peças', `${D.PEDIDO.n} · NF ${D.PEDIDO.nf}`, 'Reservadas no estoque'],
      ['equipe', 'Execução', `${K.dec(6.2)} h apontadas`, '2 mecânicos'],
      ['lista', 'Conferência', 'Teste de 18 km', D.P.che.nome],
      ['fiscal', 'Notas fiscais', `NFS-e ${brl(O.totServ)}`, `NF-e ${brl(O.totPecas)}`],
      ['fin', 'Recebimento', `PIX ${brl(O.pag.entrada)}`, `Boleto ${brl(O.pag.resto)} · 25/11`],
      ['prev', 'Próxima revisão', 'Filtros em 500.318 km', 'Bicos em 600.318 km']
    ];
    el.innerHTML = `<div class="s15-w">${K.head('Do pátio à próxima revisão', 'Um atendimento. <em>Uma plataforma.</em>')}
      <div class="s15-f"><div class="s15-line"><u></u></div>${this.N.map((n, i) => `<div class="s15-n" data-i="${i}"><div class="s15-ic">${fa(n[0])}</div><small>${String(i + 1).padStart(2, '0')}</small><h3>${n[1]}</h3><b>${n[2]}</b><span>${n[3]}</span></div>`).join('')}<div class="s15-tok">${fa('caminhao')}</div></div>
      <div class="s15-tr">${K.truck({ ground: true })}</div>
      <p class="s15-p">Cada área recebe a informação <em>no momento em que ela nasce.</em> Ninguém digita duas vezes.</p>
      <span class="a-demo s15-d">${fa('info')}Dados ilustrativos</span></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, railIn, flip } = K;
    railIn(tl, el, .1);
    const n = qa(el, '.s15-n'), tok = q(el, '.s15-tok'), W = 1792, xs = n.map((_, i) => W * (i + .5) / n.length);
    tl.fromTo(q(el, '.s15-line'), { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: 1, ease: 'expo.out' }, .4);
    tl.fromTo(qa(el, '.s15-ic'), { scale: .6, opacity: 0 }, { scale: 1, opacity: 1, duration: .4, stagger: .06, ease: 'back.out(1.6)' }, .6);
    tl.fromTo(qa(el, '.s15-n h3, .s15-n small'), { opacity: 0 }, { opacity: 1, duration: .3, stagger: .03 }, .8);
    tl.set(qa(el, '.s15-n b, .s15-n span'), { opacity: 0, y: 8 }, 0);
    tl.set(q(el, '.s15-p'), { opacity: 0, y: 14 }, 0);
    tl.fromTo(q(el, '.s15-tr .tk-body'), { x: -700 }, { x: 0, duration: 1.6, ease: 'power3.out' }, .5);
    qa(el, '.s15-tr .tk-wheel').forEach(w => tl.fromTo(w, { x: -700, rotation: -420, transformOrigin: '50% 50%' }, { x: 0, rotation: 0, duration: 1.6, ease: 'power3.out' }, .5));
    tl.fromTo(tok, { left: xs[0], opacity: 0 }, { left: xs[0], opacity: 1, duration: .3 }, 1.6);
    tl.set(q(el, '.s15-line u'), { width: xs[0] }, 0);
    const go = (i, t) => {
      if (i) {
        if (i % 2 === 0) tl.addLabel('e' + i / 2, t);
        tl.to(tok, { left: xs[i], duration: .75, ease: 'power3.inOut' }, t);
        tl.to(q(el, '.s15-line u'), { width: xs[i], duration: .75, ease: 'power3.inOut' }, t);
      }
      K.cls(tl, n[i], 'on', t + (i ? .6 : 0));
      tl.to(qa(n[i], 'b,span'), { opacity: 1, y: 0, duration: .4, stagger: .08, ease: 'power3.out' }, t + (i ? .65 : .05));
    };
    go(0, 1.8);
    for (let i = 1; i < n.length; i++) go(i, 2.6 + (i - 1) * 1.35);
    const tf = 2.6 + (n.length - 1) * 1.35 + .6;
    tl.addLabel('e5', tf);
    tl.to(tok, { opacity: 0, duration: .3 }, tf);
    tl.to(q(el, '.s15-p'), { opacity: 1, y: 0, duration: .8, ease: 'power4.out' }, tf + .1);
    tl.to({}, { duration: .1 }, tf + 1.4);
    void flip;
  }
});
