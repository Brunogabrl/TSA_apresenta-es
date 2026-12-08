/* Cena 09: almoxarifado central abastecendo unidades. TRF-2026-0063, óculos de proteção. */
Deck.add({
  n: 9, title: 'Estoque central e distribuição', icon: '', brand: 'O sistema em ação', hold: 6,
  mount(el) {
    const E = D.ESTOQUE;
    const stat = r => r.disp < r.min ? `<span class="tag bad"><i class="fa"></i>Abaixo do mínimo</span>` : `<span class="tag ok"><i class="fa"></i>Regular</span>`;
    const tb = `<div class="card" style="overflow:hidden"><table class="tb s9-t"><thead><tr><th>Material</th><th>Un.</th><th class="num">Disponível</th><th class="num">Reservado</th><th class="num">Mínimo</th><th>Situação</th></tr></thead><tbody>
      ${E.map((r, i) => `<tr id="m${i}"><td><b style="font-weight:600">${r.m}</b></td><td>${r.u}</td><td class="num d">${r.disp}</td><td class="num r">${r.res}</td><td class="num">${r.min}</td><td>${stat(r)}</td></tr>`).join('')}</tbody></table></div>`;
    const log = [['Reserva', '10 un'], ['Separação', 'Jorge Lima'], ['Saída do almoxarifado', 'Envio à Unidade 02'], ['Recebido na unidade', 'Marina Alves']];
    const flow = `<div class="s9-flow"><div class="card s9-map"><svg viewBox="0 0 520 238"><defs><linearGradient id="s9g" x1="0" x2="1"><stop offset="0" stop-color="#00A651"/><stop offset="1" stop-color="#0066CC"/></linearGradient></defs>
      <path id="s9p" d="M92 118C190 40 330 196 428 118" fill="none" stroke="#E4E8EE" stroke-width="5" stroke-linecap="round"/>
      <path id="s9f" d="M92 118C190 40 330 196 428 118" fill="none" stroke="url(#s9g)" stroke-width="5" stroke-linecap="round"/>
      <g transform="translate(92 118)"><circle r="42" fill="#E8F8F0"/><text class="fa-t" y="9" text-anchor="middle" fill="#00A651" font-size="26"></text></g>
      <g transform="translate(428 118)"><circle r="42" fill="#E6F0FB"/><text class="fa-t" y="9" text-anchor="middle" fill="#0066CC" font-size="26"></text></g>
      <text x="92" y="190" text-anchor="middle" font-size="15.5" font-weight="600" fill="#171717">Almoxarifado central</text>
      <text x="428" y="190" text-anchor="middle" font-size="15.5" font-weight="600" fill="#171717">Unidade Operacional 02</text>
      <g id="s9v"><circle r="20" fill="#fff" stroke="#00A651" stroke-width="3"/><text class="fa-t" y="6" text-anchor="middle" fill="#171717" font-size="16"></text></g>
      </svg></div>
      <div class="card s9-log"><h4>Movimentações da <span class="code">${D.TRF}</span></h4><div class="hist">${log.map(l => `<div class="h">${l[0]}<small>${l[1]}</small></div>`).join('')}</div></div></div>`;
    const tabs = ['Materiais', 'Entradas', 'Saídas', 'Transferências'];
    el.innerHTML = `<div class="lay-rail"><div class="rail">${Kit.head('Estoque central', 'Do almoxarifado a <em>cada unidade.</em>', '')}
      ${Kit.beats(['Saldos, reservas e mínimos', 'A unidade solicita', 'Separação e envio', 'Recebimento confirmado'])}
      <p class="msg">Controle centralizado, distribuição organizada e histórico de movimentações.</p></div>
      <div class="fitbox">${Kit.fitWrap(1320, 840, Kit.app({ active: 'estoque', crumb: 'Estoque / <b>Almoxarifado central</b>', user: D.P.almox }, `<div class="a-h" style="margin-bottom:12px"><h3>Estoque central</h3><span style="margin-left:6px;display:flex;gap:6px">${tabs.map((t, i) => `<span class="chip s9-tab ${i === 0 ? 'on' : ''}">${t}</span>`).join('')}</span></div>${tb}${flow}`))}</div></div>`;
  },
  anim(tl, el) {
    const { q, qa } = Kit;
    Kit.railIn(tl, el, .1);
    tl.set(q(el, '.msg'), { opacity: 0 }, 0);
    const rows = qa(el, '.s9-t tbody tr'), hs = qa(el, '.s9-log .h');
    tl.fromTo(rows, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .3, stagger: .07, ease: 'power3.out' }, .8);
    tl.fromTo(qa(el, '.s9-flow > *'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .45, stagger: .1, ease: 'power3.out' }, 1.2);
    tl.set(hs, { opacity: 0 }, 0);
    const v = q(el, '#s9v'), p = q(el, '#s9p'), f = q(el, '#s9f'), L = p.getTotalLength(), o = { t: 0 };
    const put = () => { const m = p.getPointAtLength(o.t * L); v.setAttribute('transform', `translate(${m.x} ${m.y})`); };
    put(); f.style.strokeDasharray = L; f.style.strokeDashoffset = L;
    tl.set(v, { opacity: 0 }, 0);
    Kit.beat(tl, el, 0, 1);
    tl.addLabel('b2', 3.4);
    Kit.beat(tl, el, 1, 3.4);
    const tabs = qa(el, '.s9-tab');
    Kit.cls(tl, tabs[0], 'on', 3.4, true); Kit.cls(tl, tabs[3], 'on', 3.4);
    Kit.cls(tl, rows[1], 'hl', 3.5);
    tl.to(hs[0], { opacity: 1, duration: .3 }, 3.7);
    const R = q(rows[1], '.r'), Dd = q(rows[1], '.d');
    tl.fromTo(R, { scale: 1 }, { scale: 1.25, duration: .18, yoyo: true, repeat: 1 }, 3.8);
    Kit.text(tl, R, '0', '10', 3.85);
    tl.addLabel('b3', 5.3);
    Kit.beat(tl, el, 2, 5.3);
    tl.to(hs[1], { opacity: 1, duration: .3 }, 5.4);
    tl.to(v, { opacity: 1, duration: .25 }, 6.1);
    tl.to(hs[2], { opacity: 1, duration: .3 }, 6.1);
    Kit.text(tl, Dd, '46', '36', 6.15);
    Kit.text(tl, R, '10', '0', 6.15);
    tl.fromTo(Dd, { scale: 1 }, { scale: 1.25, duration: .18, yoyo: true, repeat: 1 }, 6.15);
    tl.to(o, { t: 1, duration: 2.1, ease: 'sine.inOut', onUpdate: put }, 6.3);
    tl.to(f, { strokeDashoffset: 0, duration: 2.1, ease: 'sine.inOut' }, 6.3);
    tl.addLabel('b4', 8.5);
    Kit.beat(tl, el, 3, 8.5);
    tl.to(hs[3], { opacity: 1, duration: .3 }, 8.55);
    tl.to(v, { opacity: 0, duration: .25 }, 8.6);
    tl.to(q(el, '.msg'), { opacity: 1, duration: .6 }, 9);
    tl.to({}, { duration: .1 }, 10);
  }
});
