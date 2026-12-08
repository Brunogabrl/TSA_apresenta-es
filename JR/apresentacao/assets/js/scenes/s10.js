/* Cena 10: recebimento parcial do PC-2026-0091 e o ciclo que se fecha. */
Deck.add({
  n: 10, title: 'Recebimento e conferência', icon: '', brand: 'O sistema em ação', hold: 6,
  mount(el) {
    const steps = ['Solicitação', 'Análise', 'Aprovação', 'Cotação', 'Pedido', 'Recebimento', 'Estoque'];
    const R = 195, C = 2 * Math.PI * R;
    const labels = steps.map((s, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 7; return `<div class="s10-p" style="left:${235 + 208 * Math.cos(a)}px;top:${235 + 208 * Math.sin(a)}px">${s}</div>`; }).join('');
    const main = `<div class="a-h"><h3>Conferência de recebimento</h3><span class="tag info sp" id="st10"><i class="fa"></i><span>Material entregue</span></span></div>
      <div class="card" style="overflow:hidden"><table class="tb"><thead><tr><th>Pedido</th><th>Fornecedor</th><th>Item</th><th>Origem</th></tr></thead><tbody><tr><td class="code">${D.PC}</td><td>${D.PROPOSTAS[2].f}</td><td>${D.REQ_ITEM.produto}</td><td class="code">${D.REQ}</td></tr></tbody></table></div>
      <div class="s10-q"><div class="card s10-b"><small>Quantidade pedida</small><b>20</b></div><div class="card s10-b"><small>Recebida</small><b id="qR">0</b></div><div class="card s10-b"><small>Pendente</small><b id="qP">20</b></div></div>
      <div class="s10-div" id="dv"><i class="fa"></i><span id="dvT">Divergência registrada: entrega parcial de 16 pares. Saldo de 4 pares pendente com o fornecedor.</span></div>
      <div class="card" style="margin-top:14px;padding:15px 18px"><div style="display:flex;justify-content:space-between;font-size:15px;color:var(--ink3);font-weight:500;margin-bottom:8px"><span>Estoque central: ${D.REQ_ITEM.produto}</span><span>Mínimo 30</span></div>
      <div style="display:flex;align-items:baseline;gap:10px"><b id="sk" style="font-size:36px;letter-spacing:-.03em;font-variant-numeric:tabular-nums">12</b><span style="font-size:17px;color:var(--ink3)">pares disponíveis</span><span class="tag bad" id="skT" style="margin-left:auto"><i class="fa"></i><span>Abaixo do mínimo</span></span></div></div>
      <div class="hist" style="margin-top:16px" id="h10"><div class="h">Parcial de 16 pares conferida por Jorge Lima<small>12/11 às 14:30</small></div><div class="h">Saldo de 4 pares recebido, pedido concluído<small>14/11 às 10:15</small></div></div>`;
    const app = Kit.app({ wide: 1, active: 'estoque', crumb: 'Recebimento / <b>' + D.PC + '</b>', user: D.P.almox }, main);
    el.innerHTML = `<div class="lay-rail"><div class="rail">${Kit.head('Recebimento e conferência', 'O ciclo <em>se fecha.</em>', '')}
      ${Kit.beats(['Pedido entregue', 'Conferência da quantidade', 'Divergência e recebimento parcial', 'Estoque atualizado', 'Saldo recebido, ciclo fechado'])}</div>
      <div class="fitbox">${Kit.fitWrap(1320, 840, `<div class="s10-grid"><div class="s10-app">${app}</div><div class="s10-side"><div class="s10-ring"><svg viewBox="0 0 470 470"><defs><linearGradient id="s10g" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#00D862"/><stop offset=".3" stop-color="#00A651"/><stop offset=".75" stop-color="#0066CC"/><stop offset="1" stop-color="#1E3A8A"/></linearGradient></defs><circle cx="235" cy="235" r="${R - 42}" fill="none" stroke="#EEF1F5" stroke-width="9"/><circle id="arc" cx="235" cy="235" r="${R - 42}" fill="none" stroke="url(#s10g)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${2 * Math.PI * (R - 42)}"/></svg>${labels}<div class="s10-mid"><b id="mid">Ciclo em andamento</b><small id="midS">${D.REQ}</small></div></div></div></div>`)}</div></div>`;
  },
  anim(tl, el) {
    const { q, qa } = Kit;
    Kit.railIn(tl, el, .1);
    const arc = q(el, '#arc'), C = +arc.getAttribute('stroke-dasharray'), ps = qa(el, '.s10-p');
    tl.set(qa(el, '#dv, #h10 .h'), { opacity: 0 }, 0);
    tl.fromTo(q(el, '.s10-app .a-main > .a-h'), { opacity: 0 }, { opacity: 1, duration: .3 }, .4);
    tl.fromTo(arc, { strokeDashoffset: C }, { strokeDashoffset: C * (1 - 5 / 7), duration: 1.5, ease: 'power2.inOut' }, .7);
    tl.fromTo(ps, { opacity: 0, scale: .8 }, { opacity: 1, scale: 1, duration: .3, stagger: .07, ease: 'back.out(2)' }, .6);
    ps.slice(0, 5).forEach((p, i) => Kit.cls(tl, p, 'on', .9 + i * .25));
    Kit.beat(tl, el, 0, .9);
    tl.addLabel('b2', 2.6);
    Kit.beat(tl, el, 1, 2.6);
    Kit.count(tl, q(el, '#qR'), 16, 2.7, 1.1);
    Kit.count(tl, q(el, '#qP'), 4, 2.7, 1.1, undefined, 20);
    tl.addLabel('b3', 4.2);
    Kit.beat(tl, el, 2, 4.2);
    tl.fromTo(q(el, '#dv'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .4, ease: 'power3.out' }, 4.3);
    const st = q(el, '#st10'), hh = qa(el, '#h10 .h');
    Kit.text(tl, q(st, 'span'), 'Material entregue', 'Recebimento parcial', 4.3);
    Kit.cls(tl, st, 'info', 4.3, true); Kit.cls(tl, st, 'warn', 4.3);
    tl.to(hh[0], { opacity: 1, duration: .3 }, 4.6);
    tl.to(arc, { strokeDashoffset: C * (1 - 6 / 7), duration: .9, ease: 'power2.inOut' }, 4.7);
    Kit.cls(tl, ps[5], 'on', 5.1);
    tl.addLabel('b4', 6.3);
    Kit.beat(tl, el, 3, 6.3);
    const sk = q(el, '#sk'), T = q(el, '#skT');
    Kit.count(tl, sk, 28, 6.4, .9, undefined, 12);
    tl.addLabel('b5', 7.8);
    Kit.beat(tl, el, 4, 7.8);
    Kit.text(tl, q(el, '#dvT'), q(el, '#dvT').textContent, 'Saldo de 4 pares recebido. Divergência encerrada.', 8);
    tl.to(hh[1], { opacity: 1, duration: .3 }, 8);
    tl.to(q(el, '#qR'), { scale: 1, duration: .01 }, 8);
    Kit.text(tl, q(el, '#qR'), '16', '20', 8.05); Kit.text(tl, q(el, '#qP'), '4', '0', 8.05);
    { const o = { v: 28 }; tl.to(o, { v: 32, duration: .6, ease: 'power3.out', onUpdate() { sk.textContent = Math.round(o.v); } }, 8.05); }
    Kit.text(tl, q(T, 'span'), 'Abaixo do mínimo', 'Estoque regular', 8.3);
    Kit.cls(tl, T, 'bad', 8.3, true); Kit.cls(tl, T, 'ok', 8.3);
    Kit.text(tl, q(st, 'span'), 'Recebimento parcial', 'Concluída', 8.3);
    Kit.cls(tl, st, 'warn', 8.3, true); Kit.cls(tl, st, 'ok', 8.3);
    tl.to(arc, { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' }, 8.3);
    Kit.cls(tl, ps[6], 'on', 8.9);
    Kit.text(tl, q(el, '#mid'), 'Ciclo em andamento', 'Ciclo concluído', 9.2);
    tl.fromTo(q(el, '.s10-mid'), { scale: 1 }, { scale: 1.07, duration: .22, yoyo: true, repeat: 1, ease: 'power2.inOut' }, 9.2);
    tl.to({}, { duration: .1 }, 10.2);
  }
});
