/* Cena 11: relatórios. Os filtros recalculam tudo a partir de data.js. */
Deck.add({
  n: 11, title: 'Relatórios e visão gerencial', icon: '', hold: 6, interactive: true,
  mount(el) {
    const { app, head, beats, fitWrap } = Kit;
    const main = `<div class="r-w"><div class="r-bar">
        <span class="r-l">Período</span><button class="chip per on" data-p="6">6 meses</button><button class="chip per" data-p="3">3 meses</button>
        <span class="r-l">Obra</span><button class="chip ob on" data-o="">Todas</button>${D.OBRAS.map(o => `<button class="chip ob" data-o="${o.id}">${o.id}</button>`).join('')}
        <button class="btn pri r-x" id="rPdf"><i class="fa"></i>Exportar</button></div>
      <div class="r-k"><div class="card kpi"><span>Receitas no período</span><b id="kR"></b></div><div class="card kpi"><span>Despesas no período</span><b id="kD"></b></div><div class="card kpi hero"><span>Resultado no período</span><b id="kT"></b></div></div>
      <div class="r-g">
        <div class="card"><h4>Fluxo de caixa <small id="tF"></small></h4><div class="legend d-leg"><span><i class="k r"></i>Entradas</span><span><i class="k c"></i>Saídas</span></div><div id="rF"></div></div>
        <div class="card"><h4>Resultado por obra <small>receitas menos despesas no período</small></h4><div id="rO" class="hb"></div></div>
        <div class="card"><h4>Despesas por categoria <small>realizado acumulado</small></h4><div id="rC" class="hb"></div></div>
        <div class="card"><h4>Orçado e realizado</h4><div id="rB" class="r-buds"></div>${Kit.budLegend}</div>
      </div></div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Relatórios', 'Da operação <em>à decisão.</em>')}</div>${beats(['A empresa no semestre', 'Filtrar por obra', 'Recortar o período'])}</div>
      <div class="fitbox">${fitWrap(1792, 812, app({ active: 'rel', crumb: 'Relatórios / <b>Visão gerencial</b>' }, main), 1)}</div></div>`;

    const st = { p: 6, o: '' };
    this.st = st;
    this.render = soft => {
      const { brl, mi, mil } = Kit, $ = k => el.querySelector('#' + k), sel = st.o ? D.obra(st.o) : null;
      const from = 6 - st.p, labels = D.MESES.slice(from);
      const rec = D.serie('mRec', sel).slice(from), desp = D.serie('mDesp', sel).slice(from);
      const R = D.sum(rec) * 1e3, P = D.sum(desp) * 1e3;
      $('kR').textContent = brl(R); $('kD').textContent = brl(P); $('kT').textContent = brl(R - P);
      $('tF').textContent = sel ? sel.nome : 'todas as obras';
      $('rF').innerHTML = Kit.columns({ w: 760, h: 216, labels, series: [{ name: 'Entradas', vals: rec, cls: 's' }, { name: 'Saídas', vals: desp, cls: 'h' }], max: sel ? 1000 : 3000 });
      const res = D.OBRAS.map(o => ({ n: o.nome, v: D.sum(o.mRec.slice(from)) - D.sum(o.mDesp.slice(from)), on: !sel || sel === o }));
      const mx = Math.max(...res.map(r => Math.abs(r.v)));
      $('rO').innerHTML = res.map(r => `<div class="hb-r ${r.on ? '' : 'off'}"><span>${r.n}</span><div><i style="width:${Math.abs(r.v) / mx * 100}%"></i></div><b>${brl(r.v * 1e3)}</b></div>`).join('');
      const cats = D.CATS.map((c, i) => ({ n: c, v: D.sum((sel ? [sel] : D.OBRAS).map(o => o.cReal[i])) })).sort((a, b) => b.v - a.v).slice(0, 4);
      const mc = cats[0].v;
      $('rC').innerHTML = cats.map(r => `<div class="hb-r"><span>${r.n}</span><div><i style="width:${r.v / mc * 100}%"></i></div><b>${mi(r.v * 1e3)}</b></div>`).join('');
      const list = sel ? [sel] : D.OBRAS;
      $('rB').innerHTML = list.map(o => `<div class="r-b"><span>${o.nome.replace('Obra ', '')}</span>${Kit.bud(o)}</div>`).join('');
      Kit.qa(el, '.per').forEach(b => b.classList.toggle('on', +b.dataset.p === st.p));
      Kit.qa(el, '.ob').forEach(b => b.classList.toggle('on', b.dataset.o === st.o));
      if (soft) {
        gsap.fromTo(Kit.qa(el, '#rF .bar'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: .45, stagger: .015, ease: 'power3.out' });
        gsap.fromTo(Kit.qa(el, '.hb-r i,#rB .bud i'), { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: .5, ease: 'power3.out' });
      }
    };
    this.render();
  },
  anim(tl, el) {
    const { q, qa, step, railIn, flip } = Kit, self = this, st = this.st, c = Kit.cursor(el);
    const set = (p, o, on, prev) => { st.p = on ? p : prev[0]; st.o = on ? o : prev[1]; self.render(on); };
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(qa(el, '.r-bar>*'), { opacity: 0 }, { opacity: 1, duration: .25, stagger: .03 }, .7);
    tl.fromTo(qa(el, '.r-k .card'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .4, stagger: .08, ease: 'power3.out' }, .9);
    tl.fromTo(qa(el, '.r-g .card'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .5, stagger: .1, ease: 'power3.out' }, 1.2);
    tl.fromTo(qa(el, '#rF .bar'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: .6, stagger: .03, ease: 'power3.out' }, 1.7);

    step(tl, el, 1, 4.2);
    c.show(tl, 4.3, 900, 500);
    c.go(tl, '.ob[data-o=A]', 4.4, .6);
    flip(tl, 5.05, on => set(6, 'A', on, [6, '']));

    step(tl, el, 2, 7.6);
    c.go(tl, '.per[data-p="3"]', 7.7, .6);
    flip(tl, 8.35, on => set(3, 'A', on, [6, 'A']));
    c.hide(tl, 10);
    tl.to({}, { duration: .1 }, 10.6);

    Kit.live(tl, el, '.per', e => { st.p = +e.dataset.p; self.render(true); });
    Kit.live(tl, el, '.ob', e => { st.o = e.dataset.o; self.render(true); });
  }
});
