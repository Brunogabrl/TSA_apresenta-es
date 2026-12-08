/* Cena 07: estoque e componentes. A válvula relé da OS 00251 e seus relacionamentos configuráveis:
   o que é compatibilidade técnica fica separado do que é só sugestão comercial. */
Deck.add({
  n: 7, title: 'Estoque e componentes', icon: Kit.I.est, hold: 7, interactive: true,
  mount(el) {
    const K = Kit, { fa, tag, brl, num, app, head, beats, fitWrap, modal, feito } = K;
    const NOVO = r => r.de === 'VR-0412' && r.para === 'FS-0301';
    this.S = { sel: 'VR-0412', cat: '', low: false, comSug: false, reserva: false };
    const S = this.S;
    const reservado = cod => S.reserva && cod === 'VR-0412' ? 1 : 0;
    const rowsOf = () => D.PECAS.filter(p => (!S.cat || p.cat === S.cat) && (!S.low || p.qtd - reservado(p.cod) < p.min));
    this.table = () => `<table class="tbl s7-tb"><tr><th>Código</th><th>Descrição</th><th>Local</th><th class="n">Saldo</th><th class="n">Mín.</th><th class="n">Custo</th><th class="n">Preço</th></tr>
      ${rowsOf().map(p => { const disp = p.qtd - reservado(p.cod); return `<tr data-c="${p.cod}" data-live class="${p.cod === S.sel ? 'sel' : ''}"><td class="code">${p.cod}</td><td><b>${p.desc}</b><small>${p.cat} · ${p.fab} · ${p.ref}</small></td><td><span class="s7-loc">${p.loc}</span></td><td class="n ${disp < p.min ? 'low' : ''}"><b>${num(p.qtd)}</b>${reservado(p.cod) ? `<small>${reservado(p.cod)} reservado</small>` : ''}</td><td class="n">${num(p.min)}</td><td class="n">${brl(p.custo)}</td><td class="n"><b>${brl(p.preco)}</b></td></tr>`; }).join('')}</table>`;
    const COR = { vedacao: 'a', conjunto: 'm', substituta: 'v', sugestao: 'g' };
    this.graph = cod => {
      const rs = D.rels(cod).filter(r => S.comSug || !NOVO(r));
      const W = 560, H = 290, cx = W / 2, cy = H / 2;
      const pos = rs.map((_, i) => { const a = -Math.PI / 2 + (i + .5) * 2 * Math.PI / Math.max(rs.length, 1); return [cx + Math.cos(a) * 215, cy + Math.sin(a) * 108]; });
      const p0 = D.peca(cod);
      return `<div class="s7-gr"><svg viewBox="0 0 ${W} ${H}">${rs.map((r, i) => `<line class="ed ${COR[r.tipo]} ${D.TIPOS_REL[r.tipo].nat === 'Comercial' ? 'com' : ''}" x1="${cx}" y1="${cy}" x2="${pos[i][0]}" y2="${pos[i][1]}" pathLength="1"/>`).join('')}</svg>
        <div class="gn c0" style="left:${cx}px;top:${cy}px"><b>${p0.cod}</b><span>${p0.desc}</span></div>
        ${rs.map((r, i) => { const p = D.peca(r.outro); return `<div class="gn ${COR[r.tipo]}" data-c="${p.cod}" data-live style="left:${pos[i][0]}px;top:${pos[i][1]}px"><b>${p.cod}</b><span>${p.desc}</span></div>`; }).join('')}</div>`;
    };
    this.rlist = cod => `<table class="tbl s7-rl">${D.rels(cod).filter(r => S.comSug || !NOVO(r)).map(r => `<tr class="${NOVO(r) ? 's7-new' : ''}"><td><span class="s7-ty ${COR[r.tipo]}">${D.TIPOS_REL[r.tipo].nome}</span><small>${D.TIPOS_REL[r.tipo].nat}</small></td><td><b>${D.peca(r.outro).desc}</b><small>${r.outro} · ${r.obs}</small></td></tr>`).join('')}</table>`;
    this.movs = cod => {
      const m = D.MOVS.filter(x => x.cod === cod && !(x.data === '18/11'));
      const rows = m.filter(x => S.reserva || x.tipo !== 'Reserva');
      return `<table class="tbl s7-mv"><tr><th>Data</th><th>Tipo</th><th>Documento</th><th class="n">Qtd</th></tr>${rows.length ? rows.map(x => `<tr class="${x.tipo === 'Reserva' ? 's7-rv' : ''}"><td>${x.data}</td><td>${tag(x.tipo, x.tipo === 'Entrada' ? 'ok' : x.tipo === 'Reserva' ? 'run' : x.tipo === 'Ajuste' ? 'warn' : 'neu')}</td><td>${x.doc}</td><td class="n"><b>${x.qtd > 0 ? '+' : ''}${x.qtd}</b></td></tr>`).join('') : '<tr><td colspan="4" class="muted">Sem movimentações recentes.</td></tr>'}</table>`;
    };
    this.forn = cod => `<table class="tbl"><tr><th>Fornecedor</th><th>Especialidade</th><th>Prazo</th></tr>${D.peca(cod).forn.map(f => `<tr><td><b>${D.FORN[f].nome}</b><small>${D.FORN[f].cidade}</small></td><td>${D.FORN[f].cat}</td><td>${D.FORN[f].prazo}</td></tr>`).join('')}</table>`;
    this.panel = (cod, tab = 'rel') => {
      const p = D.peca(cod), res = reservado(cod), disp = p.qtd - res, mg = (p.preco - p.custo) / p.preco;
      const body = tab === 'mov' ? this.movs(cod) : tab === 'forn' ? this.forn(cod) : this.graph(cod) + `<div class="legend s7-lg"><span><i class="k"></i>Vedação compatível</span><span><i class="k m"></i>Componente do conjunto</span><span><i class="k v"></i>Substituta equivalente</span><span><i class="k dash"></i>Sugestão comercial</span></div>` + this.rlist(cod);
      return `<div class="s7-ph"><div><span class="code">${p.cod}</span><h3>${p.desc}</h3><p>${p.cat} · ${p.fab} · ref. ${p.ref}</p></div><button class="btn sm s7-cfg">${fa('elo')}Novo relacionamento</button></div>
        <div class="s7-nums"><div><small>Saldo</small><b>${num(p.qtd)} ${p.un}</b></div><div><small>Reservado</small><b id="s7res">${res}</b></div><div class="${disp < p.min ? 'bad' : ''}"><small>Disponível</small><b id="s7disp">${num(disp)}</b></div><div><small>Mínimo</small><b>${p.min}</b></div><div><small>Local</small><b>${p.loc}</b></div><div><small>Custo · preço</small><b>${brl(p.custo)} · ${brl(p.preco)}</b><em>margem ${K.pct(mg)}</em></div></div>
        <div class="s7-apl">${fa('caminhao')}${p.apl.map(a => `<span>${a}</span>`).join('')}</div>
        ${disp < p.min ? `<div class="s7-al">${fa('alerta')}Disponível abaixo do mínimo. Reposição sugerida em Compras.</div>` : ''}
        <div class="tabs s7-tabs"><button class="tab ${tab === 'rel' ? 'on' : ''}" data-t="rel" data-live>Relacionamentos <small>${D.rels(cod).filter(r => S.comSug || !NOVO(r)).length}</small></button><button class="tab ${tab === 'mov' ? 'on' : ''}" data-t="mov" data-live>Movimentações</button><button class="tab ${tab === 'forn' ? 'on' : ''}" data-t="forn" data-live>Fornecedores <small>${p.forn.length}</small></button></div>
        <div class="s7-pb">${body}</div>`;
    };
    const cats = ['Freios pneumáticos', 'Vedações e juntas', 'Injeção diesel', 'Filtros'];
    const tipos = Object.entries(D.TIPOS_REL).map(([k, t]) => `<label class="s7-op ${k === 'sugestao' ? 'on' : ''}"><i></i><span><b>${t.nome}</b><small>${t.nat === 'Técnico' ? 'Técnico: exige validação do chefe de oficina' : 'Comercial: aparece como sugestão no orçamento'}</small></span></label>`).join('');
    const main = `<div class="s7-g">
      <div class="s7-l"><div class="s7-bar"><div class="a-search s7-s">${fa('busca')}<span>Código, descrição, referência ou aplicação</span></div><button class="chip on" data-cat="" data-live>Todas <b>${D.PECAS.length}</b></button>${cats.map(c => `<button class="chip" data-cat="${c}" data-live>${c}</button>`).join('')}<button class="chip s7-low" data-live>${fa('alerta')}Abaixo do mínimo</button></div>
        <div class="card s7-t">${this.table()}</div></div>
      <div class="card s7-p">${this.panel('VR-0412')}</div>
      ${modal('s7m', 'Novo relacionamento', 'O cadastro diz que tipo de vínculo é, e quem pode usá-lo', `<div class="m-g"><div class="field ro"><label>Peça de origem</label><div><b>VR-0412</b>&nbsp;Válvula relé de freio</div></div><div class="field foc"><label>Peça relacionada</label><div><b>FS-0301</b>&nbsp;Filtro secador de ar (APU)</div></div></div><p class="s7-lb">Tipo de relacionamento</p><div class="s7-ops">${tipos}</div><div class="field" style="margin-top:12px"><label>Observação</label><div>Oferecer na revisão do sistema de ar</div></div>`, `<button class="btn">Cancelar</button><button class="btn pri" id="s7ok">${fa('check')}Salvar relacionamento</button>`, 620)}
      ${feito()}</div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Estoque e componentes', 'Cada peça sabe <em>com quem se relaciona.</em>')}</div>${beats(['Consulta do estoque', 'Ficha da peça', 'Relacionamentos', 'Técnico ou comercial', 'Reserva da OS 00251'])}</div>
      <div class="fitbox">${fitWrap(1792, 840, app({ active: 'est', crumb: 'Estoque / <b>Peças e componentes</b>', user: D.P.est }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn, flip } = K, c = K.cursor(el), S = this.S;
    const T = () => q(el, '.s7-t'), P = () => q(el, '.s7-p');
    const redraw = (tab) => { T().innerHTML = this.table(); P().innerHTML = this.panel(S.sel, tab); };
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(qa(el, '.s7-tb tr'), { opacity: 0 }, { opacity: 1, duration: .25, stagger: .04 }, .8);
    tl.set(P(), { opacity: 0, x: 30 }, 0);

    step(tl, el, 1, 3);
    c.show(tl, 3.05, 600, 300);
    c.go(tl, '.s7-bar .chip[data-cat="Freios pneumáticos"]', 3.1, .55);
    flip(tl, 3.85, on => { S.cat = on ? 'Freios pneumáticos' : ''; qa(el, '.s7-bar .chip[data-cat]').forEach(x => x.classList.toggle('on', x.dataset.cat === S.cat)); T().innerHTML = this.table(); });
    const rp = () => c.at(q(el, '.s7-tb tr[data-c="VR-0412"]'));
    tl.to(q(el, '.cursor'), { x: () => rp()[0] - 200, y: () => rp()[1], duration: .5, ease: 'power2.inOut' }, 4.2);
    tl.fromTo(q(el, '.cursor'), { scale: 1 }, { scale: .86, duration: .09, yoyo: true, repeat: 1, immediateRender: false }, 4.7);
    tl.to(P(), { opacity: 1, x: 0, duration: .5, ease: 'power3.out' }, 4.9);
    c.hide(tl, 5.1);

    step(tl, el, 2, 6.2);
    const drawGraph = t0 => {
      tl.fromTo({ v: 0 }, { v: 0 }, { v: 1, duration: 1.6, ease: 'power2.out', onUpdate() {
        const k = this.progress();
        qa(el, '.s7-gr .ed').forEach((e, i, a) => { e.style.strokeDashoffset = Math.max(0, 1 - Math.min(1, k * a.length * .7 - i * .5)); });
        qa(el, '.s7-gr .gn:not(.c0)').forEach((e, i, a) => { e.style.opacity = Math.min(1, Math.max(0, k * a.length * .7 - i * .5 - .3)); });
        qa(el, '.s7-rl tr').forEach((e, i, a) => { e.style.opacity = Math.min(1, Math.max(0, k * a.length - i)); });
      } }, t0);
    };
    flip(tl, 6.25, on => P().classList.toggle('drawn', on));
    drawGraph(6.3);

    step(tl, el, 3, 9);
    c.show(tl, 9.05, 1200, 300);
    tl.to(q(el, '.cursor'), { x: () => c.at(q(el, '.s7-cfg'))[0], y: () => c.at(q(el, '.s7-cfg'))[1], duration: .55, ease: 'power2.inOut' }, 9.1);
    tl.fromTo(q(el, '.cursor'), { scale: 1 }, { scale: .86, duration: .09, yoyo: true, repeat: 1, immediateRender: false }, 9.65);
    K.modalIn(tl, el, 's7m', 9.85);
    tl.fromTo(qa(el, '.s7-op'), { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: .3, stagger: .12 }, 10.3);
    c.go(tl, '#s7ok', 11.6, .5);
    K.modalOut(tl, el, 's7m', 12.25);
    c.hide(tl, 12.25);
    let t = K.feitoIn(tl, el, 12.3, 'Relacionamento salvo', 'Sugestão comercial: não altera a compatibilidade técnica', 'feito', 1.5);
    flip(tl, t, on => { S.comSug = on; P().innerHTML = this.panel(S.sel, 'rel'); qa(el, '.s7-gr .ed').forEach(e => { e.style.strokeDashoffset = 0; }); });
    K.arrive(tl, () => q(el, '.s7-new'), t + .05);

    step(tl, el, 4, t + 1.4);
    t += 1.5;
    flip(tl, t, on => { S.reserva = on; redraw(on ? 'mov' : 'rel'); qa(el, '.s7-gr .ed').forEach(e => { e.style.strokeDashoffset = 0; }); });
    K.arrive(tl, () => q(el, '.s7-rv'), t + .1);
    tl.call(() => { const a = q(el, '.s7-al'); if (a && tl.progress() < .999) gsap.fromTo(a, { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: .4 }); }, null, t + .5);
    tl.to({}, { duration: .1 }, t + 2);

    /* Ao vivo: filtros, linha da tabela, nó do gráfico e abas */
    el.addEventListener('click', ev => {
      if (tl.progress() < .999) return;
      const chip = ev.target.closest('.s7-bar .chip'), tr = ev.target.closest('.s7-tb tr[data-c]'), gn = ev.target.closest('.gn[data-c]'), tab = ev.target.closest('.s7-tabs .tab');
      if (chip) {
        if (chip.classList.contains('s7-low')) { S.low = !S.low; chip.classList.toggle('on', S.low); }
        else { S.cat = chip.dataset.cat; qa(el, '.s7-bar .chip[data-cat]').forEach(x => x.classList.toggle('on', x === chip)); }
        T().innerHTML = this.table();
        gsap.fromTo(qa(el, '.s7-tb tr'), { opacity: 0 }, { opacity: 1, duration: .2, stagger: .02 });
      } else if (tr || gn) {
        S.sel = (tr || gn).dataset.c; redraw('rel');
        gsap.fromTo(qa(el, '.s7-gr .ed'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .6, stagger: .05 });
        gsap.fromTo(qa(el, '.s7-gr .gn'), { opacity: 0, scale: .85 }, { opacity: 1, scale: 1, duration: .35, stagger: .04 });
      } else if (tab) {
        P().innerHTML = this.panel(S.sel, tab.dataset.t);
        qa(el, '.s7-gr .ed').forEach(e => { e.style.strokeDashoffset = 0; });
      }
    });
  }
});
