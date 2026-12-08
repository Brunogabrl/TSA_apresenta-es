/* Cena 05: a chegada do caminhão. O Volvo FH 540 entra no pátio e a OS 00251 é aberta em uma janela,
   escolhendo o que já está cadastrado: cliente, veículo da frota e responsáveis. */
Deck.add({
  n: 5, title: 'A chegada do caminhão', icon: Kit.I.os, hold: 7, interactive: true,
  mount(el) {
    const K = Kit, { fa, wa, tag, plate, km, num, app, head, beats, fitWrap, modal, field, feito } = K;
    const O = D.OS, V = D.V, C = D.cli('HZ'), ult = D.HIST[D.HIST.length - 2];
    const lista = D.QUADRO.filter(o => !['00251', '00252', '00253', '00254'].includes(o.n));
    const row = (o, novo) => { const v = D.veic(o.veic); return `<tr class="${novo ? 'c5-new sel' : ''}" data-s="${o.status}"><td class="code">${o.n}</td><td><b>${D.cli(o.cli).curto}</b></td><td>${plate(v.placa)}<small>${v.nome}</small></td><td class="wrap">${o.serv}</td><td>${o.mec ? `<span class="c5-m">${K.avatar(o.mec, 'sm l')}${D.mec(o.mec).nome.split(' ')[0]}</span>` : '<span class="muted">A definir</span>'}</td><td>${tag(o.status)}</td><td>${o.ent}</td></tr>`; };
    lista.forEach((o, i) => { o.ent = ['14/11', '13/11', '12/11', '11/11', '10/11', '09/11', '06/11'][i] || '05/11'; });
    const novo = { n: O.n, cli: 'HZ', veic: 'v1', serv: 'Injeção e freios: perda de potência', status: 'Aguardando diagnóstico', mec: 'AL', ent: '16/11 07:52' };
    const counts = D.STATUS.slice(0, 6).map(s => [s, lista.filter(o => o.status === s).length + (s === 'Aguardando diagnóstico' ? 1 : 0)]);
    const fotos = [['velocimetro', 'Painel com falha ativa'], ['estrada', 'Hodômetro 450.318 km'], ['caminhao', 'Frente e placa'], ['vento', 'Escape de ar na traseira'], ['gota', 'Vazamentos: nenhum'], ['lista', 'Checklist assinado']];
    const body = `<div class="c5-f">
        <div class="field foc c5-cli"><label>Cliente</label><div><span id="c5q" class="c5-q"></span><span class="c5-sel">${fa('predio')}<b>${C.nome}</b><small>${C.doc}</small></span></div>
          <div class="c5-dd">${D.CLIENTES.filter(c => c.id !== 'JC').slice(0, 3).map((c, i) => `<div class="${i ? '' : 'on'}"><b>${c.nome}</b><small>${D.frota(c.id).length} veículos · ${c.cidade}</small></div>`).join('')}<div class="c5-add">${fa('mais')}Não achou? Cadastrar cliente aqui</div></div></div>
        <div class="field c5-vei"><label>Veículo da frota</label><div><span class="ph" id="c5vph">Escolha um dos 7 veículos</span><span class="c5-sel c5-vs">${plate(V.placa)}<b>${V.nome} ${V.tracao}</b><small>frota ${V.frota}</small></span></div>
          <div class="c5-dd c5-dv">${D.frota('HZ').slice(0, 4).map((v, i) => `<div class="${i ? '' : 'on'}">${plate(v.placa)}<b>${v.nome}</b><small>frota ${v.frota}</small></div>`).join('')}</div></div>
        <div class="c5-vinfo">${fa('historico')}<span>Última visita <b>${ult.data}</b> com <b>${km(ult.km)}</b> · OS ${ult.os} · média de ${num(V.kmDia)} km por dia</span></div>
        <div class="c5-row">
          ${field('Quilometragem de entrada', '<span id="c5km"></span><em>km</em>', 'c5-km')}
          ${field('Consultor técnico', `${K.avatar(O.consultor.ini, 'sm')}${O.consultor.nome}`, 'ro')}
          ${field('Mecânico responsável', `${K.avatar('AL', 'sm l')}Anderson Lima <small class="muted">Motor e injeção</small>`, 'ro c5-mec')}
        </div>
        <div class="c5-ok">${fa('ok')}<span>${num(O.km - ult.km)} km desde a última visita: coerente com a média de rodagem do veículo.</span></div>
        ${field('Reclamação do cliente', '<span id="c5rec"></span>', 'area c5-rec')}
        <div class="c5-ph"><label>Fotos do checklist de entrada <small>6 anexos</small></label><div class="c5-th">${fotos.map(f => `<div>${fa(f[0])}<span>${f[1]}</span></div>`).join('')}</div></div>
      </div>`;
    const foot = `<button class="btn">Cancelar</button><span class="c5-pr">${fa('relogio')}Diagnóstico previsto até 12h</span><button class="btn pri" id="c5ok">${fa('check')}Abrir OS</button>`;
    const main = `<div class="c5-g">
      <div class="c5-bar">${counts.map(c => `<button class="chip" data-s="${c[0]}">${c[0]} <b>${c[1]}</b></button>`).join('')}<button class="chip on" data-s="">Todas <b>${lista.length + 1}</b></button><button class="btn pri c5-nova">${fa('mais')}Nova OS</button></div>
      <div class="card c5-t"><table class="tbl"><tr><th>OS</th><th>Cliente</th><th>Veículo</th><th>Serviço</th><th>Responsável</th><th>Situação</th><th>Entrada</th></tr>
        ${row(novo, 1)}${lista.map(o => row(o)).join('')}</table></div>
      <div class="c5-wa">${wa()}<span><b>Mensagem automática enviada</b><small>Sérgio Paiva · Horizonte Logística</small><em>${D.MSG.entrada}</em></span></div>
      ${modal('c5m', 'Nova ordem de serviço', 'Escolha o que já está cadastrado. O que falta se cadastra aqui mesmo.', body, foot, 780)}
      ${feito()}</div>`;
    el.innerHTML = `<div class="lay lay-rail"><div class="rail">${head('A chegada do caminhão', 'O caminhão entra. <em>A OS nasce completa.</em>', 'Cliente, veículo, quilometragem, reclamação, fotos e responsáveis em uma única janela.')}${beats(['Entrada no pátio', 'Cliente e veículo da frota', 'Quilometragem conferida', 'Reclamação e fotos', 'OS aberta e cliente avisado'])}
        <div class="c5-in"><div class="c5-tk">${K.truck({ ground: true })}</div><div class="c5-tag"><span>${fa('relogio')}16/11/2026 · 07:52</span><span>${plate(V.placa)}</span><span>${fa('velocimetro')}${km(O.km)}</span></div></div></div>
      <div class="fitbox">${fitWrap(1330, 900, app({ active: 'os', crumb: 'Ordens de serviço / <b>Em andamento</b>', user: D.P.con }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn, type, flip, cls } = K, c = K.cursor(el), O = D.OS;
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    /* O caminhão chega da esquerda, as rodas giram e ele assenta */
    tl.fromTo(q(el, '.c5-tk .tk-body'), { x: -900 }, { x: 0, duration: 1.8, ease: 'power3.out' }, .5);
    qa(el, '.c5-tk .tk-wheel').forEach(w => {
      tl.fromTo(w, { x: -900, rotation: -540, transformOrigin: '50% 50%' }, { x: 0, rotation: 0, duration: 1.8, ease: 'power3.out' }, .5);
    });
    tl.fromTo(qa(el, '.c5-tag span'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .35, stagger: .12 }, 2.1);
    tl.fromTo(qa(el, '.c5-t tr:not(.c5-new)'), { opacity: 0 }, { opacity: 1, duration: .3, stagger: .05 }, 1);
    tl.set(q(el, '.c5-new'), { display: 'none' }, 0);
    tl.set(q(el, '.c5-wa'), { autoAlpha: 0, y: 20 }, 0);
    qa(el, '.c5-dd, .c5-sel, .c5-vinfo, .c5-ok, .c5-th > div').forEach(e => tl.set(e, { autoAlpha: 0 }, 0));

    step(tl, el, 1, 3.4);
    c.show(tl, 3.45, 900, 300);
    c.go(tl, '.c5-nova', 3.5, .6);
    K.modalIn(tl, el, 'c5m', 4.2);
    let t = type(tl, q(el, '#c5q'), 'Horiz', 4.9, 14);
    tl.to(q(el, '.c5-cli .c5-dd'), { autoAlpha: 1, duration: .2 }, t);
    c.go(tl, '.c5-cli .c5-dd div.on', t + .1, .45);
    t += .8;
    tl.to(q(el, '#c5q'), { autoAlpha: 0, duration: .1 }, t);
    tl.to(q(el, '.c5-cli .c5-dd'), { autoAlpha: 0, duration: .15 }, t);
    tl.to(q(el, '.c5-cli .c5-sel'), { autoAlpha: 1, duration: .25 }, t);
    cls(tl, q(el, '.c5-cli'), 'foc', t, true);
    cls(tl, q(el, '.c5-vei'), 'foc', t);
    c.go(tl, '.c5-vei > div', t + .2, .5);
    tl.to(q(el, '.c5-dv'), { autoAlpha: 1, duration: .2 }, t + .9);
    c.go(tl, '.c5-dv div.on', t + 1.2, .4);
    t += 2;
    tl.to(q(el, '.c5-dv'), { autoAlpha: 0, duration: .15 }, t);
    tl.to(q(el, '#c5vph'), { autoAlpha: 0, duration: .1 }, t);
    tl.to(q(el, '.c5-vs'), { autoAlpha: 1, duration: .25 }, t);
    tl.to(q(el, '.c5-vinfo'), { autoAlpha: 1, duration: .35 }, t + .15);
    cls(tl, q(el, '.c5-vei'), 'foc', t, true);

    step(tl, el, 2, 8.8);
    cls(tl, q(el, '.c5-km'), 'foc', 8.9);
    c.go(tl, '.c5-km > div', 8.9, .5);
    t = type(tl, q(el, '#c5km'), K.num(O.km), 9.5, 10);
    tl.to(q(el, '.c5-ok'), { autoAlpha: 1, duration: .35 }, t + .1);
    cls(tl, q(el, '.c5-km'), 'foc', t + .3, true);

    step(tl, el, 3, 11.4);
    cls(tl, q(el, '.c5-rec'), 'foc', 11.4);
    c.move(tl, '.c5-rec > div', 11.4, .45);
    t = type(tl, q(el, '#c5rec'), O.reclamacao, 11.9, 60);
    cls(tl, q(el, '.c5-rec'), 'foc', t, true);
    tl.to(qa(el, '.c5-th > div'), { autoAlpha: 1, duration: .25, stagger: .12 }, t + .1);
    tl.fromTo(qa(el, '.c5-th > div'), { scale: .85 }, { scale: 1, duration: .3, stagger: .12, ease: 'power3.out', immediateRender: false }, t + .1);

    step(tl, el, 4, 15.6);
    c.go(tl, '#c5ok', 15.6, .55);
    K.modalOut(tl, el, 'c5m', 16.35);
    t = K.feitoIn(tl, el, 16.4, 'OS 00251 aberta', 'Situação: aguardando diagnóstico', 'feito', 1.5);
    c.hide(tl, 16.4);
    K.arrive(tl, q(el, '.c5-new'), t);
    tl.to(q(el, '.c5-wa'), { autoAlpha: 1, y: 0, duration: .5, ease: 'power3.out' }, t + .4);
    flip(tl, t, on => { const b = q(el, '.c5-bar .chip[data-s=""] b'); b.textContent = on ? qa(el, '.c5-t tr[data-s]').length : qa(el, '.c5-t tr[data-s]').length - 1; });
    tl.to({}, { duration: .1 }, t + 1.6);

    /* Ao vivo: filtrar a lista pela situação */
    K.live(tl, el, '.c5-bar .chip', e => {
      const s = e.dataset.s;
      qa(el, '.c5-bar .chip').forEach(x => x.classList.toggle('on', x === e));
      qa(el, '.c5-t tr[data-s]').forEach(r => { r.style.display = !s || r.dataset.s === s ? '' : 'none'; });
    });
  }
});
