/* Cena 13: histórico e manutenção preventiva. Depois da saída, o caminhão continua acompanhado:
   intervenções na régua de quilometragem, plano com intervalos por km ou tempo e alertas da carteira. */
Deck.add({
  n: 13, title: 'Histórico e preventiva', icon: Kit.I.prev, hold: 7, interactive: true,
  mount(el) {
    const K = Kit, { fa, wa, tag, plate, km, num, app, head, beats, fitWrap, modal, feito, bubble } = K;
    const V = D.V, C = D.cli('HZ');
    const W = 1060, X0 = 40, X1 = W - 30, KM = 650000, x = k => X0 + (X1 - X0) * k / KM;
    const ticks = [0, 100, 200, 300, 400, 500, 600].map(k => `<line class="tk" x1="${x(k * 1000)}" x2="${x(k * 1000)}" y1="96" y2="104"/><text class="tx" x="${x(k * 1000)}" y="124" text-anchor="middle">${k ? k + ' mil' : '0'}</text>`).join('');
    const CURTO = ['Revisão 150 mil', 'Embreagem', 'Revisão 250 mil', 'Freios', 'Secador de ar', 'Revisão 400 mil', 'Injeção e freios'];
    const hist = D.HIST.map((h, i) => { const up = i % 2 === 0; return `<g class="hm ${h.os === '00251' ? 'cur' : ''}" data-tip="<b>${h.data} · ${km(h.km)}</b><br>OS ${h.os} · ${h.desc}"><line x1="${x(h.km)}" x2="${x(h.km)}" y1="${up ? 52 : 100}" y2="${up ? 100 : 148}"/><circle cx="${x(h.km)}" cy="100" r="7"/><text x="${x(h.km)}" y="${up ? 26 : 168}" text-anchor="middle"><tspan class="t1">${h.data.slice(3)}</tspan><tspan class="t2" x="${x(h.km)}" dy="15">${CURTO[i]}</tspan></text></g>`; }).join('');
    const fut = D.PLANO.filter(p => p.proxKm < KM).map(p => `<g class="fm" data-tip="<b>Previsto em ${km(p.proxKm)}</b><br>${p.item}"><rect x="${x(p.proxKm) - 6}" y="94" width="12" height="12" transform="rotate(45 ${x(p.proxKm)} 100)"/></g>`).join('');
    const nova = `<g class="fm nv" data-tip="<b>Previsto em ${km(600318)}</b><br>Revisão dos bicos injetores"><rect x="${x(600318) - 7}" y="93" width="14" height="14" transform="rotate(45 ${x(600318)} 100)"/><text x="${x(600318)}" y="78" text-anchor="middle">Bicos · 600 mil</text></g>`;
    const rule = `<svg class="s13-ax" viewBox="0 0 ${W} 190"><line class="ax" x1="${X0}" x2="${X1}" y1="100" y2="100"/><line class="axd" x1="${x(V.kmHoje)}" x2="${X1}" y1="100" y2="100"/>${ticks}${fut}${nova}${hist}
      <g class="hj"><line x1="${x(V.kmHoje)}" x2="${x(V.kmHoje)}" y1="64" y2="136"/><rect x="${x(V.kmHoje) - 34}" y="138" width="68" height="22" rx="5"/><text x="${x(V.kmHoje)}" y="153" text-anchor="middle">hoje</text></g></svg>`;
    const plano = D.PLANO.map(p => `<tr class="${p.origem === 'OS 00251' ? 's13-n' : ''}"><td><b>${p.item}</b><small>última em ${km(p.ultKm)} · ${p.ult} · ${p.origem}</small></td><td>${num(p.int / 1000)} mil km ou ${p.meses} meses</td><td class="n"><b>${km(p.proxKm)}</b></td><td class="s13-u">${K.meter(Math.max(p.uso, .01))}<em>${K.pct(Math.max(p.uso, 0))}</em></td><td class="n">${p.dias < 120 ? tag('cerca de ' + p.dias + ' dias', p.dias < 70 ? 'warn' : 'info') : `<span class="muted">${Math.round(p.dias / 30)} meses</span>`}</td></tr>`).join('');
    const al = D.ALERTAS.slice(0, 6).map((a, i) => `<tr data-v="${a.v.id}" data-live class="${i ? '' : 'sel'}"><td>${plate(a.v.placa)}<small>${a.v.nome}</small></td><td><b>${D.cli(a.v.cli).curto}</b><small>${a.v.prox}</small></td><td class="n"><b>${km(a.faltam)}</b><small>${a.dias} dias</small></td></tr>`).join('');
    this.prev = vid => { const a = D.ALERTAS.find(x => x.v.id === vid), v = a.v; const txt = `Olá! O caminhão ${v.nome} está próximo da quilometragem recomendada para sua próxima manutenção. Entre em contato para programarmos uma revisão.`; return bubble({ de: 'out', txt, hora: vid === 'v2' ? '25/11 09:00' : 'programada', gat: vid === 'v2' ? 'Alerta preventivo · enviado' : 'Alerta preventivo · programado' }) + `<p class="s13-pn">${fa('info')}Para ${D.cli(v.cli).contatos[0][0]} · faltam ${km(a.faltam)} · média de ${num(v.kmDia)} km por dia</p>`; };
    const cfg = `<div class="m-g"><div class="field ro"><label>Item do plano</label><div>Revisão dos bicos injetores</div></div><div class="field ro"><label>Base</label><div>${km(450318)} · 18/11/2026 · OS 00251</div></div>
      <div class="field foc"><label>Intervalo por quilometragem</label><div><b>150.000 km</b></div></div><div class="field"><label>Ou por tempo</label><div><b>24 meses</b>&nbsp;<span class="muted">o que vier primeiro</span></div></div>
      <div class="field"><label>Avisar com antecedência</label><div>2.000 km ou 15 dias</div></div><div class="field"><label>Canal</label><div>${wa('s13-wa')}WhatsApp e tarefa do consultor</div></div></div>
      <div class="s13-calc">${fa('calc')}<span>Próxima revisão em <b>${km(600318)}</b> ou em <b>18/11/2028</b>. Pela média de ${num(V.kmDia)} km por dia, previsão para <b>setembro de 2028</b>, antes do limite de tempo.</span></div>`;
    const main = `<div class="s13-g">
      <div class="card s13-h"><div class="s13-tk">${K.truck({ ground: false })}</div><div class="s13-hi"><span>${plate(V.placa)} <b>${V.nome} ${V.tracao}</b></span><small>${C.nome} · frota ${V.frota} · ${V.motor}</small></div>
        <div class="s13-hk"><div><small>Última quilometragem registrada</small><b>${km(D.OS.kmSaida)}</b><em>saída da OS 00251 em 18/11</em></div><div><small>Estimada hoje</small><b>${km(V.kmHoje)}</b><em>média de ${num(V.kmDia)} km por dia</em></div><div><small>Intervenções registradas</small><b>${D.HIST.length}</b><em>desde 2023</em></div></div></div>
      <div class="card s13-tl"><h4>${fa('estrada')}Histórico técnico na régua de quilometragem <small class="r"><span class="s13-k c"></span>realizado <span class="s13-k d"></span>previsto</small></h4>${rule}</div>
      <div class="card s13-pl"><h4>${fa('prev')}Plano preventivo do veículo <small class="r">o que vier primeiro: quilometragem ou tempo</small></h4><table class="tbl"><tr><th>Item</th><th>Intervalo</th><th class="n">Próximo em</th><th>Uso do intervalo</th><th class="n">Previsão</th></tr>${plano}</table></div>
      <div class="card s13-al"><h4>${fa('alerta')}Alertas da carteira <small class="r">próximos 40 dias</small></h4><table class="tbl"><tr><th>Veículo</th><th>Cliente</th><th class="n">Faltam</th></tr>${al}</table><div class="s13-pv">${this.prev('v2')}</div></div>
      ${modal('s13m', 'Configurar alerta preventivo', 'Volvo FH 540 · RTB4E21 · registrado a partir da OS 00251', cfg, `<button class="btn">Cancelar</button><button class="btn pri" id="s13ok">${fa('check')}Salvar alerta</button>`, 720)}
      ${feito()}</div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Histórico e manutenção preventiva', 'O caminhão sai. <em>O cuidado continua.</em>')}</div>${beats(['Histórico por quilometragem', 'Plano preventivo', 'Novo alerta da OS 00251', 'Alertas da carteira'])}</div>
      <div class="fitbox">${fitWrap(1792, 840, app({ active: 'prev', crumb: 'Preventiva / <b>Volvo FH 540 · RTB4E21</b>', user: D.P.con }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn, flip } = K, c = K.cursor(el);
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(q(el, '.s13-ax .ax'), { strokeDasharray: 1100, strokeDashoffset: 1100 }, { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' }, .6);
    tl.fromTo(qa(el, '.s13-ax .tx'), { opacity: 0 }, { opacity: 1, duration: .3, stagger: .05 }, .9);
    tl.fromTo(qa(el, '.hm'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .35, stagger: .28, ease: 'power3.out' }, 1.2);
    tl.fromTo(q(el, '.hj'), { opacity: 0 }, { opacity: 1, duration: .4 }, 3.2);
    tl.set(qa(el, '.fm, .s13-pl, .s13-al tr, .s13-pv'), { opacity: 0 }, 0);

    step(tl, el, 1, 4.2);
    tl.to(q(el, '.s13-pl'), { opacity: 1, duration: .4 }, 4.3);
    tl.fromTo(qa(el, '.s13-pl tr'), { opacity: 0 }, { opacity: 1, duration: .3, stagger: .1 }, 4.4);
    tl.fromTo(qa(el, '.s13-pl .meter i'), { scaleX: 0 }, { scaleX: 1, duration: .8, stagger: .1, ease: 'power3.out' }, 4.6);
    tl.to(qa(el, '.fm:not(.nv)'), { opacity: 1, duration: .3, stagger: .1 }, 5.2);
    K.cls(tl, qa(el, '.s13-n'), 'hl', 5.8);

    step(tl, el, 2, 7.6);
    c.show(tl, 7.65, 900, 420);
    tl.to(q(el, '.cursor'), { x: () => c.at(qa(el, '.s13-n')[1])[0], y: () => c.at(qa(el, '.s13-n')[1])[1], duration: .5, ease: 'power2.inOut' }, 7.7);
    tl.fromTo(q(el, '.cursor'), { scale: 1 }, { scale: .86, duration: .09, yoyo: true, repeat: 1, immediateRender: false }, 8.2);
    K.modalIn(tl, el, 's13m', 8.4);
    tl.fromTo(q(el, '.s13-calc'), { opacity: 0 }, { opacity: 1, duration: .4 }, 9.2);
    c.go(tl, '#s13ok', 10.2, .5);
    K.modalOut(tl, el, 's13m', 10.9);
    c.hide(tl, 10.9);
    let t = K.feitoIn(tl, el, 10.95, 'Alerta salvo', 'Revisão dos bicos em 600.318 km ou 18/11/2028', 'feito', 1.2);
    tl.to(q(el, '.fm.nv'), { opacity: 1, duration: .4 }, t);
    tl.fromTo(q(el, '.fm.nv rect'), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: .45, ease: 'back.out(2.4)' }, t);

    step(tl, el, 3, t + .9);
    tl.to(qa(el, '.s13-al tr'), { opacity: 1, duration: .3, stagger: .1 }, t + 1);
    tl.to(q(el, '.s13-pv'), { opacity: 1, duration: .5 }, t + 1.9);
    tl.to({}, { duration: .1 }, t + 3.2);

    K.live(tl, el, '.s13-al tr[data-v]', e => {
      qa(el, '.s13-al tr').forEach(r => r.classList.toggle('sel', r === e));
      q(el, '.s13-pv').innerHTML = this.prev(e.dataset.v);
      gsap.fromTo(q(el, '.s13-pv .wa-m'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .3 });
    });
  }
});
