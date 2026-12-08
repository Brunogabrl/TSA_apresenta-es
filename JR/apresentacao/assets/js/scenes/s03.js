/* Cena 03: desafios comuns. Da dispersão à organização. */
Deck.add({
  n: 3, title: 'O desafio da gestão', icon: '', brand: 'O contexto', hold: 5,
  mount(el) {
    const C = [
      ['', 'Solicitações dispersas', 'Pedidos por diferentes canais, sem um ponto único de entrada.'],
      ['', 'Acompanhamento difícil', 'Saber em que etapa está cada pedido exige contato manual.'],
      ['', 'Falta de padronização', 'Cada área solicita de um jeito, com informações diferentes.'],
      ['', 'Informação descentralizada', 'Dados comerciais espalhados em arquivos e conversas.'],
      ['', 'Comparar fornecedores', 'Propostas em formatos distintos dificultam a decisão.'],
      ['', 'Visibilidade das aprovações', 'Pouca clareza sobre quem aprovou, quando e por quê.'],
      ['', 'Materiais e distribuição', 'Controlar saldos e envios entre unidades pede rastreio.']
    ];
    el.innerHTML = `<div class="s3-head">${Kit.head('O desafio da gestão', 'Desafios comuns em operações <em>distribuídas.</em>', '')}</div>
      <div class="s3-wrap"><div class="fit" data-w="${document.getElementById('stage').classList.contains('portrait') ? '876" data-h="1216' : '1776" data-h="584'}" data-max="1.1"><div class="fit-in s3-area">
      ${C.map(c => `<article class="s3-card"><i class="fa">${c[0]}</i><h3>${c[1]}</h3><p>${c[2]}</p></article>`).join('')}
      <article class="s3-card s3-goal"><i class="fa"></i><h3>O que a proposta busca</h3><p>Organizar esse fluxo em um único caminho, do pedido ao recebimento.</p></article>
      </div></div></div>
      <p class="note s3-note">Situações frequentes em operações com várias unidades. Não representam um diagnóstico da JR Ramos.</p>`;
  },
  anim(tl, el) {
    const { q, qa } = Kit;
    const cards = qa(el, '.s3-card'), area = q(el, '.s3-area');
    const W = 426, H = 280, G = 24;
    const port = el.closest('#stage').classList.contains('portrait');
    const cols = port ? 2 : 4;
    const home = i => [(i % cols) * (W + G), Math.floor(i / cols) * (H + G)];
    const seed = Iso.mulberry(3);
    tl.fromTo(qa(el, '.kicker,h2.t'), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .7, stagger: .1, ease: 'power3.out' }, .1);
    tl.set(area, { opacity: 1 }, 0);
    cards.forEach((c, i) => {
      if (i === 7) return;
      const [x, y] = home(i);
      const mx = 30 + seed() * 1300, my = seed() * 310, r = -14 + seed() * 28;
      tl.fromTo(c, { x: mx, y: my - 60, rotation: r * 1.5, opacity: 0, scale: .94 }, { x: mx, y: my, rotation: r, opacity: 1, scale: 1, duration: .5, ease: 'power3.out' }, .35 + i * .18);
      tl.set(c, { zIndex: 10 - i }, 0);
    });
    tl.to({}, { duration: 2.2 }, 2.4);
    tl.addLabel('b2', 4.6);
    cards.forEach((c, i) => {
      if (i === 7) return;
      const [x, y] = home(i);
      tl.to(c, { x, y, rotation: 0, duration: .85, ease: 'power3.inOut' }, 4.6 + i * .05);
    });
    const g = cards[7], [gx, gy] = home(7);
    tl.fromTo(g, { x: gx, y: gy + 30, opacity: 0, scale: .96 }, { x: gx, y: gy, opacity: 1, scale: 1, duration: .6, ease: 'power3.out' }, 5.6);
    tl.fromTo(q(el, '.s3-note'), { opacity: 0 }, { opacity: 1, duration: .5 }, 5.8);
    tl.to({}, { duration: .1 }, 6.6);
  }
});
