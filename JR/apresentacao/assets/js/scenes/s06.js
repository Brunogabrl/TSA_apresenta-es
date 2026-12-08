/* Cena 06: central de compras. Filtros e cartões são interativos ao final da animação. */
Deck.add({
  n: 6, title: 'Central de compras e Kanban', icon: '', brand: 'O sistema em ação', hold: 6,
  mount(el) {
    const prio = { Alta: 'bad', Normal: 'mut', Baixa: 'info' };
    const NOMES = { AR: D.P.compras.nome, MC: 'Marcos Costa' };
    const card = (c, hero) => `<article class="kc ${hero ? 'hero' : ''}" data-u="${c[2]}" data-d="${c[3]}" data-p="${c[4]}" data-r="${c[5]}" data-c="${c[0]}" data-t="${c[1]}">
      <div class="kc-top"><span class="code">${hero ? D.REQ : 'REQ-2026-' + c[0]}</span><span class="avatar">${c[5]}</span></div>
      <h5>${c[1]}</h5><div class="kc-meta"><span>${c[2]}</span><span class="tag ${prio[c[4]]}">${c[4]}</span></div></article>`;
    const filt = [['Unidade', 'u', ['Todas', 'U. Op. 01', 'U. Op. 02', 'U. Op. 03']], ['Departamento', 'd', ['Todos', 'Operações', 'Manutenção', 'Frota']], ['Prioridade', 'p', ['Todas', 'Alta', 'Normal', 'Baixa']], ['Responsável', 'r', ['Todos', 'AR', 'MC']]];
    const board = `<div class="kb-bar">${filt.map(f => `<button class="chip kb-f" data-k="${f[1]}" data-v='${JSON.stringify(f[2])}' data-i="0" data-l="${f[0]}">${f[0]}: <b>${f[2][0]}</b> <i class="fa"></i></button>`).join('')}<span class="kb-tot"><b id="kTot">11</b> solicitações</span></div>
      <div class="kb" id="kb">${D.KANBAN.map((col, i) => `<section class="kcol" data-i="${i}"><header><span>${col.nome}</span><b class="kn">${col.cards.length}</b></header><div class="kbody">${i < 8 ? '<div class="kslot"></div>' : ''}${col.cards.map(c => card(c)).join('')}</div></section>`).join('')}
      ${card(['0148', D.REQ_ITEM.produto, 'U. Op. 01', 'Operações', 'Normal', 'AR'], true)}</div>`;
    const hist = [['Criada por Rafael Souza', '05/11 às 09:12'], ['Em análise, responsável Ana Ribeiro', '05/11 às 09:40'], ['Aprovada pelo gestor Paulo Nogueira', '05/11 às 10:05'], ['Enviada para cotação', '05/11 às 11:20']];
    const modal = `<div class="modal-bg"></div><div class="modal kb-modal"><div class="kbm-h"><div><span class="code">${D.REQ}</span><h3>${D.REQ_ITEM.produto}</h3></div><span class="tag info"><i class="fa"></i>Em cotação</span></div>
      <div class="kbm-g"><dl>
      <dt>Solicitante</dt><dd>${D.P.func.nome}</dd><dt>Unidade</dt><dd>${D.REQ_ITEM.unidade}</dd><dt>Departamento</dt><dd>${D.REQ_ITEM.depto}</dd><dt>Quantidade</dt><dd>${D.REQ_ITEM.qtd}</dd><dt>Prioridade</dt><dd>${D.REQ_ITEM.prioridade}</dd><dt>Responsável</dt><dd>${D.P.compras.nome}</dd><dt>Justificativa</dt><dd>${D.REQ_ITEM.just}</dd></dl>
      <div><h4>Histórico</h4><div class="hist">${hist.map(h => `<div class="h">${h[0]}<small>${h[1]}</small></div>`).join('')}</div></div></div></div>`;
    el.innerHTML = `<div class="lay-top"><div class="lt-h"><div>${Kit.head('Central de compras', 'Todo o fluxo, <em>em um só lugar.</em>', '')}</div>${Kit.beats(['Visão por etapa', 'Cada cartão avança', 'Filtros em um clique', 'Detalhes e histórico', 'O cartão segue'])}</div>
      <div class="fitbox">${Kit.fitWrap(1776, 800, Kit.app({ wide: 1, active: 'compras', crumb: 'Compras / <b>Painel de solicitações</b>', user: D.P.compras }, board + modal), 1.05)}</div></div>`;
    Object.assign(this, { NOMES, el });
  },
  anim(tl, el) {
    const { q, qa } = Kit;
    const hero = q(el, '.kc.hero'), kb = q(el, '#kb'), cols = qa(el, '.kcol');
    const slot = i => { const s = q(cols[i], '.kslot'), r = kb.getBoundingClientRect(), b = s.getBoundingClientRect(), k = r.width / kb.offsetWidth || 1; return [(b.left - r.left) / k, (b.top - r.top) / k]; };
    Kit.railIn(tl, el, .1);
    tl.fromTo(qa(el, '.kcol'), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .5, stagger: .06, ease: 'power3.out' }, .45);
    tl.fromTo(qa(el, '.kc:not(.hero)'), { opacity: 0, scale: .94 }, { opacity: 1, scale: 1, duration: .35, stagger: .05, ease: 'back.out(1.6)' }, .8);
    tl.fromTo(qa(el, '.kb-f'), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: .3, stagger: .05 }, 1);
    const [x0, y0] = slot(0);
    tl.fromTo(hero, { x: x0, y: y0 + 20, opacity: 0 }, { x: x0, y: y0, opacity: 1, duration: .5, ease: 'back.out(1.6)' }, 1.5);
    Kit.beat(tl, el, 0, 1.2);
    const kn = cols.map(c => q(c, '.kn')), base = D.KANBAN.map(c => c.cards.length);
    kn[0].textContent = base[0] + 1;
    const stamp = (i, t) => {
      Kit.text(tl, kn[i], String(base[i] + 1), String(base[i]), t);
      Kit.text(tl, kn[i + 1], String(base[i + 1]), String(base[i + 1] + 1), t);
    };
    tl.addLabel('b2', 3);
    Kit.beat(tl, el, 1, 3);
    [1, 2, 3].forEach((c, n) => {
      const [x, y] = slot(c), t = 3.1 + n * 1.1;
      tl.to(hero, { scale: 1.05, rotation: 1.5, boxShadow: '0 22px 40px -16px rgba(15,42,90,.45)', duration: .16, ease: 'power2.out' }, t);
      tl.to(hero, { x, y, duration: .65, ease: 'power3.inOut' }, t + .1);
      tl.to(hero, { scale: 1, rotation: 0, boxShadow: '0 1px 2px rgba(16,24,40,.05)', duration: .2, ease: 'power2.out' }, t + .72);
      stamp(c - 1, t + .6);
    });
    tl.addLabel('b3', 6.7);
    Kit.beat(tl, el, 2, 6.7);
    const f0 = q(el, '.kb-f');
    Kit.cls(tl, f0, 'on', 6.9);
    Kit.text(tl, q(f0, 'b'), 'Todas', 'U. Op. 01', 6.9);
    tl.fromTo(qa(el, '.kc:not(.hero)').filter(c => c.dataset.u !== 'U. Op. 01'), { opacity: 1 }, { opacity: .2, scale: .98, duration: .4, stagger: .02 }, 7);
    Kit.text(tl, q(el, '#kTot'), '11', '4', 7.1);
    tl.addLabel('b4', 8.7);
    Kit.beat(tl, el, 3, 8.7);
    const pr = qa(el, '.kc:not(.hero)').filter(c => c.dataset.u !== 'U. Op. 01');
    tl.to(pr, { opacity: 1, scale: 1, duration: .3 }, 8.7);
    Kit.cls(tl, f0, 'on', 8.7, true);
    Kit.text(tl, q(f0, 'b'), 'U. Op. 01', 'Todas', 8.7);
    Kit.text(tl, q(el, '#kTot'), '4', '11', 8.7);
    tl.fromTo(hero, { scale: 1 }, { scale: 1.04, duration: .14, yoyo: true, repeat: 1 }, 8.85);
    tl.fromTo(q(el, '.modal-bg'), { autoAlpha: 0 }, { autoAlpha: 1, duration: .3 }, 9.05);
    tl.fromTo(q(el, '.kb-modal'), { autoAlpha: 0, y: 26, scale: .97 }, { autoAlpha: 1, y: 0, scale: 1, duration: .45, ease: 'power3.out' }, 9.1);
    tl.fromTo(qa(el, '.kb-modal .hist .h'), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: .3, stagger: .14, ease: 'power3.out' }, 9.5);
    tl.addLabel('b5', 12.4);
    Kit.beat(tl, el, 4, 12.4);
    tl.to(q(el, '.modal-bg'), { autoAlpha: 0, duration: .3 }, 12.6);
    tl.to(q(el, '.kb-modal'), { autoAlpha: 0, y: 16, duration: .25, ease: 'power2.in' }, 12.6);
    const [x4, y4] = slot(4);
    tl.to(hero, { x: x4, y: y4, duration: .65, ease: 'power3.inOut' }, 13);
    stamp(3, 13.5);
    tl.to({}, { duration: .1 }, 13.9);

    // Interatividade real depois da animação
    const live = () => {
      const chips = qa(el, '.kb-f');
      const cards = qa(el, '.kc');
      const apply = () => {
        let vis = 0;
        cards.forEach(c => {
          const ok = chips.every(ch => { const i = +ch.dataset.i; if (!i) return true; const v = JSON.parse(ch.dataset.v)[i]; return c.dataset[ch.dataset.k] === v; });
          gsap.to(c, { opacity: ok ? 1 : .18, duration: .25, overwrite: 'auto' });
          if (ok) vis++;
        });
        q(el, '#kTot').textContent = vis;
      };
      chips.forEach(ch => {
        ch.onclick = () => {
          const v = JSON.parse(ch.dataset.v); ch.dataset.i = (+ch.dataset.i + 1) % v.length;
          q(ch, 'b').textContent = v[ch.dataset.i]; ch.classList.toggle('on', ch.dataset.i !== '0'); apply();
        };
      });
    };
    live();
    const bg = q(el, '.modal-bg'), md = q(el, '.kb-modal');
    const close = () => gsap.to([bg, md], { autoAlpha: 0, duration: .2 });
    bg.onclick = close;
    const closeBtn = document.createElement('button');
    closeBtn.className = 'kbm-x'; closeBtn.setAttribute('aria-label', 'Fechar detalhes'); closeBtn.innerHTML = '<i class="fa"></i>'; closeBtn.onclick = close;
    md.appendChild(closeBtn);
    const heroDD = Kit.qa(md, 'dd').map(e => e.textContent), heroH = q(md, '.hist').innerHTML;
    qa(el, '.kc').forEach(c => {
      c.onclick = () => {
        if (tl.isActive()) return;
        if (c.classList.contains('hero')) {
          q(md, '.code').textContent = D.REQ; q(md, 'h3').textContent = D.REQ_ITEM.produto;
          Kit.qa(md, 'dd').forEach((e, i) => { e.textContent = heroDD[i]; });
          q(md, '.tag').style.display = ''; q(md, '.hist').innerHTML = heroH; gsap.set(qa(md, '.hist .h'), { opacity: 1, x: 0 });
          gsap.to([bg, md], { autoAlpha: 1, duration: .25 }); gsap.set(md, { y: 0, scale: 1 }); return;
        }
        q(md, '.code').textContent = 'REQ-2026-' + c.dataset.c; q(md, 'h3').textContent = c.dataset.t;
        const dd = Kit.qa(md, 'dd'); dd[0].textContent = 'Solicitante da unidade'; dd[1].textContent = c.dataset.u.replace('U. Op.', 'Unidade Operacional'); dd[2].textContent = c.dataset.d; dd[3].textContent = 'Conforme requisição'; dd[4].textContent = c.dataset.p; dd[5].textContent = this.NOMES[c.dataset.r]; dd[6].textContent = 'Exemplo demonstrativo';
        q(md, '.tag').style.display = 'none'; q(md, '.hist').innerHTML = '<div class="h">Cartão ilustrativo<small>Demonstração</small></div>';
        gsap.to([bg, md], { autoAlpha: 1, duration: .25 }); gsap.set(md, { y: 0, scale: 1 });
      };
    });
  }
});
