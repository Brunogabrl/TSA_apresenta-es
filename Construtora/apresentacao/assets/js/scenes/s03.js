/* Cena 03: a proposta. Elevação técnica de quatro obras, com duas cotas: a empresa e a obra. */
Deck.add({
  n: 3, title: 'A proposta', icon: '', film: 'transicao', hold: 6,
  mount(el) {
    const GROUND = 640;
    // Edifícios em elevação: [x, largura, pavimentos, pavimentos concluídos]
    const B = [[60, 260, 9, 5], [380, 230, 7, 5], [670, 420, 4, 1], [1150, 210, 12, 11]];
    const FH = 42;
    const bld = B.map((b, k) => {
      const [x, w, n, done] = b, h = n * FH, top = GROUND - h; let s = '';
      for (let i = 0; i < n; i++) {
        const y = GROUND - (i + 1) * FH, ok = i < done;
        s += `<rect class="fl ${ok ? 'ok' : ''}" x="${x}" y="${y}" width="${w}" height="${FH}"/>`;
        const c = Math.floor(w / 46);
        for (let j = 0; j < c; j++) s += `<rect class="wn ${ok ? '' : 'off'}" x="${x + 13 + j * (w - 26) / c}" y="${y + 11}" width="${(w - 26) / c - 12}" height="${FH - 22}"/>`;
      }
      return `<g class="bd b${k}">${s}</g>`;
    }).join('');
    const svg = `<svg class="s3-svg" viewBox="0 20 1420 790" aria-hidden="true">
      <g class="cota ce"><line x1="60" x2="1360" y1="70" y2="70"/><line x1="60" x2="60" y1="56" y2="84"/><line x1="1360" x2="1360" y1="56" y2="84"/>
        <text x="710" y="50" text-anchor="middle">Visão da empresa: todas as obras, um só painel</text></g>
      ${bld}
      <line class="gr" x1="0" x2="1420" y1="${GROUND}" y2="${GROUND}"/>
      <g class="cota co"><line x1="60" x2="320" y1="712" y2="712"/><line x1="60" x2="60" y1="698" y2="726"/><line x1="320" x2="320" y1="698" y2="726"/>
        <text x="60" y="760">Visão de cada obra: orçamento, custos e equipe</text></g>
      ${D.OBRAS.map((o, i) => `<text class="lb" x="${B[i][0]}" y="${GROUND + 30}">${o.nome}</text>`).join('')}
    </svg>`;
    el.innerHTML = `<div class="s3-l">${Kit.head('A proposta', 'Uma plataforma. <em>Duas escalas de leitura.</em>', 'Centraliza as informações financeiras e operacionais em um só lugar.')}
      ${Kit.beats(['Tudo em um só lugar', 'A empresa consolidada', 'Cada obra individualizada'])}</div><div class="s3-r">${svg}</div>`;
  },
  anim(tl, el) {
    const { q, qa, step, railIn } = Kit;
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(q(el, '.gr'), { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: .9, ease: 'expo.out' }, .5);
    tl.fromTo(qa(el, '.fl,.wn'), { opacity: 0 }, { opacity: 1, duration: .25, stagger: { amount: 1.3, from: 'end' }, ease: 'none' }, .7);
    tl.fromTo(qa(el, '.lb'), { opacity: 0 }, { opacity: 1, duration: .4, stagger: .1 }, 1.7);
    const cota = (s, t) => {
      tl.fromTo(qa(el, s + ' line')[0], { scaleX: 0, transformOrigin: '50% 50%' }, { scaleX: 1, duration: .8, ease: 'expo.out' }, t);
      tl.fromTo(qa(el, s + ' line').slice(1), { opacity: 0 }, { opacity: 1, duration: .2 }, t + .1);
      tl.fromTo(q(el, s + ' text'), { opacity: 0 }, { opacity: 1, duration: .4 }, t + .3);
    };
    tl.addLabel('e1', 2.9);
    step(tl, el, 1, 2.9);
    cota('.ce', 3);
    tl.addLabel('e2', 5);
    step(tl, el, 2, 5);
    tl.to(qa(el, '.bd:not(.b0)'), { opacity: .22, duration: .5 }, 5.1);
    cota('.co', 5.2);
    tl.to({}, { duration: .1 }, 6.2);
  }
});
