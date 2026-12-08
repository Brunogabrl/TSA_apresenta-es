/* Cena 07: orçamento e custos. A régua separa o que foi planejado, assumido e pago. */
Deck.add({
  n: 7, title: 'Orçamento e custos', icon: '', hold: 6, interactive: true,
  mount(el) {
    const { head, brl } = Kit;
    el.innerHTML = `<div class="lay s7b">
      <div class="s7-h"><div>${head('Orçamento e custos', 'Orçado, comprometido e pago <em>não são a mesma coisa.</em>')}</div>
        <div class="s7-f"><span class="a-demo"><i class="fa"></i>Dados ilustrativos</span>${D.OBRAS.map(o => `<button class="chip" data-id="${o.id}">${o.nome.replace('Obra ', '')}</button>`).join('')}</div></div>
      <div class="s7-r">
        <div class="r7-top"><span class="r7-tick"></span><span class="r7-line"></span><span class="r7-tick"></span><b id="r7Orc"></b></div>
        <div class="r7-bar"><i class="s-r"></i><i class="s-c"></i><i class="s-o"></i></div>
        <div class="r7-seg">
          <div class="sg s-r"><u></u><b id="r7R"></b><span>Realizado</span><small>Despesa efetivamente paga</small></div>
          <div class="sg s-c"><u></u><b id="r7C"></b><span>Comprometido</span><small>Compra aprovada, ainda não paga</small></div>
          <div class="sg s-s"><u></u><b id="r7S"></b><span id="r7SL">Saldo disponível</span><small id="r7SS">O que ainda pode ser assumido</small></div>
        </div>
      </div>
      <div class="card s7-t"><table class="tbl"><thead><tr><th>Categoria</th><th class="n">Orçado</th><th class="n">Comprometido</th><th class="n">Realizado</th><th class="n">Saldo</th><th style="width:560px">Execução do orçamento</th></tr></thead><tbody id="r7T"></tbody></table></div>
    </div>`;
    const $ = k => el.querySelector('#' + k), W = 1792;
    this.show = (id, soft) => {
      const o = D.obra(id), base = Math.max(o.orc, o.real + o.comp), over = Math.max(0, -o.saldo);
      Kit.qa(el, '.s7-f .chip').forEach(c => c.classList.toggle('on', c.dataset.id === id));
      const w = v => v / base * W;
      el.style.setProperty('--w-orc', w(o.orc) + 'px');
      const set = (c, x, l) => { const e = el.querySelector('.r7-bar .' + c); e.style.left = x + 'px'; e.style.width = Math.max(0, l - 2) + 'px'; };
      set('s-r', 0, w(o.real)); set('s-c', w(o.real), w(o.comp - over)); set('s-o', w(o.real + o.comp - over), w(over));
      const seg = (c, x, l) => { const e = el.querySelector('.r7-seg .' + c); e.style.left = x + 'px'; e.style.setProperty('--u', l + 'px'); };
      seg('s-r', 0, w(o.real)); seg('s-c', w(o.real), w(o.comp - over));
      seg('s-s', over ? w(o.real + o.comp - over) : w(o.real + o.comp), over ? w(over) : w(o.saldo));
      const sEl = el.querySelector('.r7-seg .s-s');
      // Quando sobra pouco à direita, os rótulos recuam para não se sobrepor
      const cEl = el.querySelector('.r7-seg .s-c'), tight = w(o.real + o.comp) > W - 340;
      sEl.classList.toggle('end', tight); if (tight) sEl.style.left = (W - 340) + 'px';
      cEl.classList.toggle('nou', tight); cEl.style.textAlign = tight ? 'right' : ''; if (tight) { cEl.style.left = (W - 720) + 'px'; }
      $('r7Orc').textContent = 'Orçado ' + brl(o.orc); $('r7R').textContent = brl(o.real); $('r7C').textContent = brl(o.comp); $('r7S').textContent = brl(o.saldo);
      $('r7SL').textContent = over ? 'Acima do orçado' : 'Saldo disponível'; $('r7SS').textContent = over ? 'Excedente a ser tratado pela gestão' : 'O que ainda pode ser assumido';
      sEl.classList.toggle('neg', !!over);
      $('r7T').innerHTML = D.CATS.map((c, i) => {
        const r = { nome: c, orc: o.cOrc[i] * 1e3, real: o.cReal[i] * 1e3, comp: o.cComp[i] * 1e3 }, s = r.orc - r.real - r.comp;
        return `<tr><td><b>${c}</b></td><td class="n">${brl(r.orc)}</td><td class="n">${brl(r.comp)}</td><td class="n">${brl(r.real)}</td><td class="n ${s < 0 ? 'neg' : ''}">${brl(s)}</td><td>${Kit.bud(r)}</td></tr>`;
      }).join('');
      if (soft) gsap.fromTo(Kit.qa(el, '.r7-bar i,#r7T .bud i'), { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: .5, stagger: .01, ease: 'power3.out' });
    };
    this.show('A');
  },
  anim(tl, el) {
    const { q, qa, flip, railIn } = Kit, self = this;
    railIn(tl, el, .1);
    tl.fromTo(q(el, '.s7-f'), { opacity: 0 }, { opacity: 1, duration: .5 }, .4);
    // Etapa 1: o orçado, a moldura de tudo
    tl.fromTo(q(el, '.r7-line'), { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: 1, ease: 'expo.out' }, .6);
    tl.fromTo(qa(el, '.r7-tick'), { opacity: 0 }, { opacity: 1, duration: .2 }, .7);
    tl.fromTo(q(el, '#r7Orc'), { opacity: 0 }, { opacity: 1, duration: .4 }, .9);
    tl.fromTo(q(el, '.r7-bar'), { opacity: 0 }, { opacity: 1, duration: .4 }, .8);
    tl.set(qa(el, '.r7-bar i'), { scaleX: 0, transformOrigin: '0 50%' }, 0);
    tl.fromTo(qa(el, '.s7-t tr'), { opacity: 0 }, { opacity: 0, duration: .01 }, 0);
    tl.set(qa(el, '.sg'), { opacity: 0 }, 0);
    // Etapa 2: realizado
    tl.addLabel('e1', 2);
    tl.to(q(el, '.r7-bar .s-r'), { scaleX: 1, duration: 1, ease: 'power3.inOut' }, 2.05);
    tl.to(q(el, '.sg.s-r'), { opacity: 1, duration: .4 }, 2.7);
    // Etapa 3: comprometido
    tl.addLabel('e2', 3.9);
    tl.to(q(el, '.r7-bar .s-c'), { scaleX: 1, duration: .8, ease: 'power3.inOut' }, 3.95);
    tl.to(q(el, '.sg.s-c'), { opacity: 1, duration: .4 }, 4.5);
    // Etapa 4: saldo e custos por categoria
    tl.addLabel('e3', 5.8);
    tl.to(q(el, '.sg.s-s'), { opacity: 1, duration: .4 }, 5.85);
    tl.to(qa(el, '.s7-t tr'), { opacity: 1, duration: .3, stagger: .07 }, 6.1);
    // Etapa 5: a obra que passou do orçado
    tl.addLabel('e4', 8.6);
    flip(tl, 8.7, on => { self.show(on ? 'D' : 'A', on); Kit.qa(el, '.s7-t tr').forEach(t => { t.style.opacity = 1; }); });
    tl.to({}, { duration: .1 }, 10.4);
    Kit.live(tl, el, '.s7-f .chip', e => self.show(e.dataset.id, true));
  }
});
