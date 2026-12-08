/* Cena 05: múltiplas obras. A lista alterna a obra e tudo ao lado acompanha; ao final, responde ao clique. */
Deck.add({
  n: 5, title: 'Gestão de múltiplas obras', icon: '', hold: 6, interactive: true,
  mount(el) {
    const { app, head, beats, fitWrap, bud, status, budLegend, pct, mi } = Kit;
    const list = D.OBRAS.map(o => `<button class="o-card" data-id="${o.id}"><div class="o-c-h"><b>${o.nome}</b><span class="code">${o.cod}</span></div>${status(o.status)}${bud(o)}<div class="o-c-f"><span>${pct(o.uso)} do orçado</span><span>Físico ${o.fis}%</span></div></button>`).join('');
    const main = `<div class="o-g"><div class="o-list">${list}</div>
      <div class="o-d card">
        <div class="o-h"><div><span class="code" id="oCod"></span><h3 id="oNome"></h3><p id="oResp"></p></div><div id="oSt"></div></div>
        <div class="o-s">${['Orçamento previsto', 'Custos realizados', 'Custos comprometidos', 'Saldo disponível'].map((s, i) => `<div><span>${s}</span><b id="oV${i}"></b></div>`).join('')}</div>
        <div id="oBud" class="o-bud"></div>${budLegend}
        <div class="o-ev"><div><h4>Receitas e despesas <small>últimos 6 meses</small></h4><div class="legend d-leg"><span><i class="k r"></i>Receitas</span><span><i class="k c"></i>Despesas</span></div><div id="oCh"></div></div>
        <div class="o-prog"><h4>Evolução</h4>
          <div class="o-pr"><span>Avanço físico</span><b id="oFis"></b><div class="o-tr"><i id="oFisB"></i></div></div>
          <div class="o-pr"><span>Orçamento utilizado</span><b id="oUso"></b><div class="o-tr"><i id="oUsoB"></i></div></div>
          <div class="o-pr o-rs"><span>Receitas recebidas</span><b id="oRec"></b></div>
        </div></div>
      </div></div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Gestão de obras', 'Cada obra com <em>o seu próprio ambiente.</em>')}</div>${beats(['Todas lado a lado', 'Uma obra de cada vez', 'O que pede atenção'])}</div>
      <div class="fitbox">${fitWrap(1792, 812, app({ active: 'obras', crumb: 'Obras / <b id="oCrumb"></b>' }, main), 1)}</div></div>`;

    /* Mostra uma obra. Usada pela animação e pelo clique. */
    this.show = (id, soft) => {
      const o = D.obra(id), $ = k => el.querySelector('#' + k);
      Kit.qa(el, '.o-card').forEach(c => c.classList.toggle('on', c.dataset.id === id));
      $('oCod').textContent = `${o.cod} · ${o.tipo}`; $('oNome').textContent = o.nome; $('oResp').textContent = 'Responsável: ' + o.resp;
      $('oCrumb').textContent = o.nome; $('oSt').innerHTML = status(o.status);
      [o.orc, o.real, o.comp, o.saldo].forEach((v, i) => { $('oV' + i).textContent = Kit.brl(v); });
      $('oV3').classList.toggle('neg', o.saldo < 0);
      $('oBud').innerHTML = bud(o, 'big');
      $('oCh').innerHTML = Kit.columns({ w: 820, h: 330, labels: D.MESES, series: [{ name: 'Receitas', vals: o.mRec, cls: 's' }, { name: 'Despesas', vals: o.mDesp, cls: 'h' }], max: 1000 });
      $('oFis').textContent = o.fis + '%'; $('oUso').textContent = pct(o.uso); $('oRec').textContent = mi(o.rec);
      $('oFisB').style.width = o.fis + '%'; $('oUsoB').style.width = Math.min(100, o.uso * 100) + '%';
      $('oUsoB').classList.toggle('over', o.uso > 1);
      if (soft) gsap.fromTo(Kit.qa(el, '.o-d .bar'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: .45, stagger: .012, ease: 'power3.out' });
    };
    this.show('A');
  },
  anim(tl, el) {
    const { q, qa, step, railIn, flip } = Kit;
    const self = this;
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(qa(el, '.o-card'), { opacity: 0, x: -18 }, { opacity: 1, x: 0, duration: .5, stagger: .1, ease: 'power3.out' }, .8);
    tl.fromTo(q(el, '.o-d'), { opacity: 0 }, { opacity: 1, duration: .5 }, 1.2);
    const c = Kit.cursor(el);
    const card = id => q(el, `.o-card[data-id=${id}]`);
    const pick = (id, from, t) => { c.go(tl, card(id), t, .55); flip(tl, t + .62, on => self.show(on ? id : from, on)); };
    step(tl, el, 1, 3.4);
    c.show(tl, 3.5, 900, 300);
    pick('B', 'A', 3.6);
    pick('C', 'B', 6.2);
    step(tl, el, 2, 8.8);
    pick('D', 'C', 9);
    tl.fromTo(q(el, '.o-s div:last-child'), { backgroundColor: 'rgba(198,40,40,0)' }, { backgroundColor: 'rgba(198,40,40,.1)', duration: .3, yoyo: true, repeat: 3 }, 10);
    c.hide(tl, 11.2);
    tl.to({}, { duration: .1 }, 11.6);
    Kit.live(tl, el, '.o-card', e => self.show(e.dataset.id, true));
  }
});
