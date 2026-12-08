/* Cena 03: a visão integrada. Uma base única no centro; o atendimento acende as áreas na ordem em que acontece. */
Deck.add({
  n: 3, title: 'A visão integrada', icon: Kit.I.nos, dark: true, hold: 7,
  mount(el) {
    const { fa, wa } = Kit;
    /* Áreas ao redor do centro, a partir do topo, no sentido horário */
    const N = [
      ['cli', 'Clientes e frotas'], ['os', 'Ordens de serviço'], ['est', 'Estoque e componentes'], ['comp', 'Compras e fornecedores'],
      ['equipe', 'Equipe e execução'], ['fiscal', 'Emissão fiscal'], ['fin', 'Financeiro'], ['wa', 'WhatsApp'],
      ['prev', 'Histórico e preventiva'], ['rel', 'Indicadores']
    ];
    const W = 1060, H = 940, cx = W / 2, cy = H / 2, R = 360;
    this.pos = N.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / N.length; return [cx + Math.cos(a) * R * 1.08, cy + Math.sin(a) * R]; });
    /* A cadeia do atendimento, como no exemplo do caminhão que entra na oficina */
    this.chain = [
      ['O caminhão entra e a OS é aberta', [0, 1]],
      ['O diagnóstico é registrado', [1, 4]],
      ['O orçamento é enviado e aprovado', [1, 7]],
      ['As peças são reservadas e utilizadas', [2, 1]],
      ['Estoque e compras se atualizam', [2, 3]],
      ['O serviço é concluído e conferido', [4, 1]],
      ['As notas fiscais são emitidas', [5]],
      ['O financeiro registra o recebimento', [6, 7]],
      ['O histórico do caminhão é atualizado', [8, 0]],
      ['A próxima manutenção fica programada', [8, 7, 9]]
    ];
    const lk = this.pos.map((p, i) => { const dx = p[0] - cx, dy = p[1] - cy, d = Math.hypot(dx, dy), k = (d - 48) / d, k0 = 132 / d; return `<line class="lk" data-i="${i}" x1="${cx + dx * k0}" y1="${cy + dy * k0}" x2="${cx + dx * k}" y2="${cy + dy * k}" pathLength="1"/>`; }).join('');
    const nd = N.map((n, i) => `<div class="nd ${n[0] === 'wa' ? 'wa' : ''} ${this.pos[i][1] < cy - 120 ? 'up' : ''}" data-i="${i}" style="left:${this.pos[i][0]}px;top:${this.pos[i][1]}px"><div class="b">${n[0] === 'wa' ? wa() : fa(n[0])}</div><span>${n[1]}</span></div>`).join('');
    el.innerHTML = `<div class="s3-l">${Kit.head('A visão integrada', 'Uma base única. <em>Todas as áreas conectadas.</em>')}
        <ol class="s3-steps">${this.chain.map((c, i) => `<li><b>${String(i + 1).padStart(2, '0')}</b>${c[0]}</li>`).join('')}</ol></div>
      <div class="s3-net"><svg viewBox="0 0 ${W} ${H}"><ellipse class="ring" cx="${cx}" cy="${cy}" rx="${R * 1.08}" ry="${R}"/>${lk}</svg>
        ${nd}<div class="hub"><small>Plataforma</small><b>TSA <span>DIESEL</span></b><em>Um cadastro, um histórico</em></div><div class="s3-tok">${fa('caminhao')}</div></div>
      <p class="s3-foot">Um lançamento na origem. <em>A mesma informação para a oficina, o estoque, o financeiro e o cliente.</em></p>`;
  },
  anim(tl, el) {
    const { q, qa, railIn, flip } = Kit;
    railIn(tl, el, .1);
    const nds = qa(el, '.nd'), lks = qa(el, '.lk'), li = qa(el, '.s3-steps li'), tok = q(el, '.s3-tok');
    tl.fromTo(q(el, '.hub'), { scale: .7, opacity: 0 }, { scale: 1, opacity: 1, duration: .7, ease: 'power3.out' }, .3);
    tl.fromTo(q(el, '.ring'), { opacity: 0 }, { opacity: 1, duration: .8 }, .4);
    tl.fromTo(lks, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .6, stagger: .05, ease: 'power2.out' }, .6);
    tl.fromTo(nds, { opacity: 0 }, { opacity: 1, duration: .45, stagger: .06, ease: 'power3.out' }, .7);
    tl.fromTo(qa(el, '.nd .b'), { scale: .7 }, { scale: 1, duration: .45, stagger: .06, ease: 'back.out(1.6)' }, .7);
    tl.fromTo(li, { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: .35, stagger: .05 }, 1);
    tl.set(q(el, '.s3-foot'), { opacity: 0, y: 14 }, 0);

    /* Cada item da cadeia acende as áreas envolvidas; a cada dois itens, uma etapa */
    const t0 = 2.6, dt = 1.7;
    this.chain.forEach((c, k) => {
      const t = t0 + k * dt;
      if (k % 2 === 0 && k) tl.addLabel('e' + k / 2, t);
      const p = this.pos[c[1][0]];
      tl.to(tok, { left: p[0], top: p[1], opacity: 1, duration: k ? .6 : .01, ease: 'power3.inOut' }, t);
      flip(tl, t, on => {
        li.forEach((e, n) => { e.classList.toggle('on', on ? n <= k : n < k); e.classList.toggle('cur', on ? n === k : n === k - 1); });
        nds.forEach((e, n) => e.classList.toggle('on', on ? c[1].includes(n) : k > 0 && this.chain[k - 1][1].includes(n)));
        lks.forEach((e, n) => e.classList.toggle('on', on ? c[1].includes(n) : k > 0 && this.chain[k - 1][1].includes(n)));
      });
    });
    const tf = t0 + this.chain.length * dt;
    tl.addLabel('e5', tf);
    tl.to(tok, { opacity: 0, duration: .3 }, tf);
    flip(tl, tf, on => {
      nds.forEach((e, n) => e.classList.toggle('on', on || this.chain[this.chain.length - 1][1].includes(n)));
      lks.forEach((e, n) => e.classList.toggle('on', on || this.chain[this.chain.length - 1][1].includes(n)));
      li.forEach(e => e.classList.toggle('cur', false));
      if (!on) li[li.length - 1].classList.add('cur');
    });
    tl.to(q(el, '.s3-foot'), { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, tf + .2);
    tl.to({}, { duration: .1 }, tf + 1.4);
  }
});
