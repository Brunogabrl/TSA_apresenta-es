/* Cena 02: dimensão da operação. Solicitações de vários pontos convergem em Compras. */
Deck.add({
  n: 2, title: 'A operação', icon: '', brand: 'O contexto', hold: 7, loud: true,
  mount(el) {
    const { P, NODES } = Iso;
    const chip = (id, txt, x, y, sub, strong) => {
      const w = Math.max(txt.length, (sub || '').length * .82) * 36 + 110, h = sub ? 176 : 112;
      return `<g class="ov-chip" id="${id}" transform="translate(${x} ${y})"><g transform="translate(${-w / 2} ${-h - 56})">
       <rect width="${w}" height="${h}" rx="30" fill="${strong ? '#171717' : '#fff'}" stroke="${strong ? 'none' : '#DCE2EA'}" stroke-width="3"/>
       <text x="${w / 2}" y="74" text-anchor="middle" font-size="62" font-weight="700" fill="${strong ? '#fff' : '#171717'}">${txt}</text>
       ${sub ? `<text x="${w / 2}" y="142" text-anchor="middle" font-size="52" fill="${strong ? '#D1D5DB' : '#6B7280'}">${sub}</text>` : ''}</g>
       <circle r="20" fill="#fff" stroke="${strong ? '#00A651' : '#0066CC'}" stroke-width="9"/></g>`;
    };
    const units = [['uB', 'Unidade operacional', 'Operações'], ['uC', 'Unidade operacional', 'Manutenção'], ['uD', 'Unidade operacional', 'Frota'], ['uA', 'Unidade operacional', 'Operações']];
    let over = `<rect class="tint" x="-7000" y="-5000" width="14000" height="10000" fill="#fff" opacity=".42"/>`;
    const rng = Iso.mulberry(5);
    let dots = '';
    units.forEach(u => {
      const n = NODES[u[0]];
      for (let i = 0; i < 14; i++) {
        const p = P(n[0] + (rng() - .5) * 42, n[1] + 14 + (rng() - .5) * 34);
        dots += `<circle class="emp" cx="${p[0]}" cy="${p[1]}" r="20" fill="${i % 2 ? '#00A651' : '#0066CC'}" stroke="#fff" stroke-width="6"/>`;
      }
    });
    const c = P(...NODES.compras), a = P(...NODES.almox), f = [c[0] + 400, c[1] - 700];
    let paths = '';
    units.forEach((u, i) => {
      const p = P(...NODES[u[0]]);
      paths += `<path class="route" id="r${i}" d="M${p[0]} ${p[1]}Q${(p[0] + c[0]) / 2} ${Math.min(p[1], c[1]) - 420} ${c[0]} ${c[1]}" fill="none" stroke="#B7C6D9" stroke-width="5" stroke-dasharray="4 18" stroke-linecap="round"/>`;
    });
    const sup = `<path class="link2" d="M${f[0]} ${f[1]}Q${c[0] + 420} ${c[1] - 120} ${c[0]} ${c[1]}" fill="none" stroke="url(#grad)" stroke-width="9" stroke-linecap="round"/>
      <path class="link2" d="M${c[0]} ${c[1]}Q${(a[0] + c[0]) / 2} ${a[1] - 190} ${a[0]} ${a[1]}" fill="none" stroke="url(#grad)" stroke-width="9" stroke-linecap="round"/>`;
    let pk = '';
    for (let i = 0; i < 16; i++) pk += `<g class="pk" opacity="0"><rect x="-34" y="-42" width="68" height="84" rx="10" fill="#fff" stroke="#0066CC" stroke-width="5"/><rect x="-20" y="-22" width="40" height="7" rx="3" fill="#00A651"/><rect x="-20" y="-4" width="40" height="7" rx="3" fill="#C9D2DE"/><rect x="-20" y="14" width="26" height="7" rx="3" fill="#C9D2DE"/></g>`;
    over += paths + sup + dots + pk;
    units.forEach((u, i) => { const p = P(...NODES[u[0]]); over += chip('u' + i, u[1], p[0], p[1], u[2]); });
    over += chip('nA', 'Almoxarifado central', a[0], a[1]);
    over += `<circle class="halo" cx="${c[0]}" cy="${c[1]}" r="80" fill="#00D862" opacity="0"/>`;
    over += chip('nC', 'Departamento de compras', c[0], c[1], null, true);
    over += chip('nF', 'Fornecedores', f[0], f[1]);
    el.innerHTML = `<div class="s2-map">${Kit.worldSvg({ vb: [-4700, -1980, 7000, 3938], over })}</div><div class="s2-veil"></div>
      <div class="s2-txt">${Kit.head('A operação', 'Muitas frentes. <em>Uma só operação.</em>', '')}
      ${Kit.beats(['Pessoas distribuídas nas unidades', 'Departamentos com necessidades diferentes', 'Solicitações que chegam ao mesmo lugar', 'Almoxarifado, compras e fornecedores'])}
      <p class="note s2-ill">Ilustração conceitual da operação.</p><p class="msg">Quando a operação cresce, organizar as solicitações e controlar os recursos se torna essencial.</p></div>`;
  },
  anim(tl, el) {
    const { q, qa } = Kit;
    tl.fromTo(q(el, '.s2-map'), { scale: 1.1, opacity: 0, transformOrigin: '62% 45%' }, { scale: 1, opacity: 1, duration: 2, ease: 'power3.out' }, 0);
    Kit.railIn(tl, el, .2);
    tl.fromTo(q(el, '.msg'), { opacity: 0, y: 18 }, { opacity: 0, y: 18, duration: .01 }, .1);
    tl.set(qa(el, '.ov-chip, .route, .link2'), { opacity: 0 }, 0);
    tl.set(qa(el, '.emp'), { opacity: 0 }, 0);

    Kit.beat(tl, el, 0, 1.5);
    tl.fromTo(qa(el, '.emp'), { opacity: 0, scale: 0, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: .4, stagger: { each: .022, from: 'random' }, ease: 'back.out(3)' }, 1.6);

    tl.addLabel('b2', 3.4);
    Kit.beat(tl, el, 1, 3.4);
    ['#u0', '#u1', '#u2', '#u3'].forEach((s, i) => tl.fromTo(q(el, s), { opacity: 0, y: '+=30' }, { opacity: 1, y: '-=30', duration: .5, ease: 'power3.out' }, 3.5 + i * .18));

    tl.addLabel('b3', 5.2);
    Kit.beat(tl, el, 2, 5.2);
    tl.fromTo(q(el, '#nC'), { opacity: 0 }, { opacity: 1, duration: .5, ease: 'power2.out' }, 5.3);
    tl.to(qa(el, '.route'), { opacity: 1, duration: .6, stagger: .08 }, 5.4);
    const routes = qa(el, '.route');
    qa(el, '.pk').forEach((g, i) => {
      const r = routes[i % routes.length], L = r.getTotalLength(), o = { t: 0 };
      const put = () => { const m = r.getPointAtLength(o.t * L); g.setAttribute('transform', `translate(${m.x} ${m.y}) scale(${1.7 - .5 * o.t})`); };
      put();
      const s = 5.7 + i * .26;
      tl.set(g, { opacity: 1 }, s);
      tl.to(o, { t: 1, duration: 1.4, ease: 'sine.in', onUpdate: put }, s);
      tl.to(g, { opacity: 0, duration: .15 }, s + 1.32);
      tl.fromTo(q(el, '.halo'), { opacity: .3, scale: .7, transformOrigin: '50% 50%' }, { opacity: 0, scale: 1.5, duration: .5, ease: 'power2.out', immediateRender: false }, s + 1.35);
    });

    tl.addLabel('b4', 11.2);
    Kit.beat(tl, el, 3, 11.2);
    tl.fromTo(q(el, '#nA'), { opacity: 0 }, { opacity: 1, duration: .5 }, 11.3);
    tl.fromTo(q(el, '#nF'), { opacity: 0 }, { opacity: 1, duration: .5 }, 11.5);
    tl.to(qa(el, '.link2'), { opacity: 1, duration: .4 }, 11.6);
    qa(el, '.link2').forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; tl.fromTo(p, { strokeDashoffset: L }, { strokeDashoffset: 0, duration: .9, ease: 'power2.inOut' }, 11.6); });
    tl.to(q(el, '.msg'), { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, 12.3);
    tl.to({}, { duration: .1 }, 13.2);
  }
});
