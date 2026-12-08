/* Cena 04: clientes e frotas. Da transportadora à frota e da frota à ficha do caminhão, em três cliques.
   O momento é a véspera da chegada: o histórico do Volvo FH 540 vai até a OS 00084/26. */
Deck.add({
  n: 4, title: 'Clientes e frotas', icon: Kit.I.cli, chapter: ['Capítulo 2', 'A operação conectada'], hold: 7, interactive: true,
  mount(el) {
    const K = Kit, { fa, wa, tag, plate, brl, num, km, app, head, beats, fitWrap } = K;
    const ANTES = '00251';
    const fin = c => {
      const r = D.RECEBER.filter(x => x.cli === c && x.os !== ANTES);
      return { aberto: D.sum(r.map(x => x.valor)), vencido: D.sum(r.filter(x => x.situ === 'Vencido').map(x => x.valor)) };
    };
    /* km do FH 540 antes da chegada: última registrada e estimada pela média */
    const V = D.V, hist = D.HIST.filter(h => h.os !== ANTES), ult = hist[hist.length - 1];
    const est = ult.km + 222 * V.kmDia;
    this.kmInfo = v => v.id === 'v1' ? { km: ult.km, quando: ult.data, est } : { km: v.km, quando: 'Visita recente', est: v.km };

    const list = D.CLIENTES.map(c => {
      const f = fin(c.id), n = D.frota(c.id).length;
      return `<div class="c4-li ${c.id === 'HZ' ? 'on' : ''}" data-c="${c.id}"><span class="avatar l">${c.curto.split(' ').map(w => w[0]).slice(0, 2).join('')}</span>
        <span class="c4-li-t"><b>${c.curto}</b><small>${c.seg.split(' · ')[0]} · ${n} ${n > 1 ? 'veículos' : 'veículo'}</small></span>${f.vencido ? '<i class="c4-dot bad" title="Pagamento vencido"></i>' : '<i class="c4-dot"></i>'}</div>`;
    }).join('');

    this.overview = c => {
      const C = D.cli(c), f = fin(c), uso = f.aberto / C.limite;
      return `<div class="c4-ov">
        <div class="card c4-k"><h4>${fa('user')}Contatos</h4>${C.contatos.map(x => `<div class="c4-ct"><span class="avatar sm l">${x[0].split(' ').map(w => w[0]).slice(0, 2).join('')}</span><span><b>${x[0]}</b><small>${x[1]}</small></span><em>${x[3] ? wa('c4-wa') : fa('fone')}${x[2]}</em></div>`).join('')}</div>
        <div class="card c4-k"><h4>${fa('aperto')}Comercial</h4><dl class="c4-dl"><dt>Tabela de preço</dt><dd>${C.tabela}</dd><dt>Prazo de pagamento</dt><dd>${C.prazo}</dd><dt>Limite de crédito</dt><dd>${brl(C.limite)}</dd><dt>Consultor</dt><dd>${C.consultor}</dd></dl></div>
        <div class="card c4-k"><h4>${fa('fin')}Situação financeira</h4>
          <div class="c4-fin"><div><small>Em aberto</small><b>${brl(f.aberto)}</b></div><div><small>Vencido</small><b class="${f.vencido ? 'low' : ''}">${brl(f.vencido)}</b></div></div>
          <div class="c4-lim"><span>Limite usado</span><b>${K.pct(uso)}</b></div>${K.meter(uso)}
          ${f.vencido ? `<p class="c4-al bad">${fa('alerta')}Pagamento vencido. Cobrança automática ativa.</p>` : `<p class="c4-al">${fa('ok')}Pagamentos em dia</p>`}</div>
        <div class="card c4-nx"><h4>${fa('prev')}Próximas manutenções da frota <small class="r">pela média de rodagem de cada veículo</small></h4>
          ${(() => { const a = D.ALERTAS.filter(x => x.v.cli === c).slice(0, 4); return a.length ? `<table class="tbl"><tr><th>Veículo</th><th>Serviço</th><th class="n">Faltam</th><th class="n">Previsão</th></tr>${a.map(x => `<tr><td>${plate(x.v.placa)} <span style="margin-left:8px;font-weight:700">${x.v.modelo}</span></td><td>${x.v.prox}</td><td class="n"><b>${km(x.faltam)}</b></td><td class="n">${tag(x.dias + ' dias', x.dias <= 7 ? 'warn' : 'info')}</td></tr>`).join('')}</table>` : `<p class="c4-empty">${fa('ok')}Nenhuma manutenção prevista nos próximos 40 dias.</p>`; })()}</div>
        <div class="card c4-sv"><div><small>OS nos últimos 12 meses</small><b>${C.os12}</b></div><div><small>Ticket médio</small><b>${brl(C.ticket)}</b></div><div><small>Última visita</small><b>${c === 'HZ' ? ult.data : C.ultima}</b></div><div><small>Cliente desde</small><b>${C.desde}</b></div></div>
      </div>`;
    };
    this.fleet = c => `<table class="tbl c4-fl"><tr><th>Frota</th><th>Placa</th><th>Veículo</th><th>Ano</th><th class="n">Km registrada</th><th>Próximo serviço</th><th>Situação</th></tr>
      ${D.frota(c).map(v => { const k = this.kmInfo(v); return `<tr data-v="${v.id}" data-live><td class="code">${v.frota || 'Único'}</td><td>${plate(v.placa)}</td><td><b>${v.nome}</b><small>${v.tipo} · ${v.tracao}</small></td><td>${v.ano.slice(0, 4)}</td><td class="n"><b>${km(k.km)}</b><small>${v.id === 'v1' ? 'estimada ' + num(k.est / 1000) + ' mil' : k.quando}</small></td><td><span class="c4-px">${v.prox}<small>em ${km(v.id === 'v1' ? 465740 : v.proxKm)}</small></span></td><td>${tag(v.situ, v.situ === 'Na oficina' ? 'run' : 'ok')}</td></tr>`; }).join('')}</table>`;
    this.histTab = c => {
      const rows = c === 'HZ' ? hist.slice().reverse().map(h => [h.data, h.os, D.veic('v1'), h.desc, h.tipo]) : [];
      D.QUADRO.filter(o => o.cli === c && o.n !== ANTES).forEach(o => rows.push(['Nov/2026', o.n, D.veic(o.veic), o.serv, o.status]));
      return `<table class="tbl"><tr><th>Data</th><th>OS</th><th>Veículo</th><th>Serviço</th><th>Tipo ou situação</th></tr>${rows.map(r => `<tr><td>${r[0]}</td><td class="code">${r[1]}</td><td>${plate(r[2].placa)} <small>${r[2].nome}</small></td><td><b>${r[3]}</b></td><td>${D.STATUS_CLS[r[4]] ? tag(r[4]) : tag(r[4], r[4] === 'Preventiva' ? 'info' : 'neu')}</td></tr>`).join('')}</table>`;
    };
    this.finTab = c => {
      const r = D.RECEBER.filter(x => x.cli === c && x.os !== ANTES);
      return r.length ? `<table class="tbl"><tr><th>Documento</th><th>OS</th><th>Forma</th><th>Vencimento</th><th class="n">Valor</th><th>Situação</th></tr>${r.map(x => `<tr><td class="code">${x.doc}</td><td>${x.os}</td><td>${x.forma}</td><td>${x.venc}</td><td class="n"><b>${brl(x.valor)}</b></td><td>${tag(x.situ, x.situ === 'Vencido' ? 'bad' : 'info')}</td></tr>`).join('')}</table>` : `<p class="c4-empty">${fa('ok')}Nenhum valor em aberto.</p>`;
    };
    this.detail = (c, tab) => {
      const C = D.cli(c), n = D.frota(c).length;
      const body = tab === 'frota' ? this.fleet(c) : tab === 'hist' ? this.histTab(c) : tab === 'fin' ? this.finTab(c) : this.overview(c);
      return `<div class="c4-dh"><span class="c4-ava">${C.curto.split(' ').map(w => w[0]).slice(0, 2).join('')}</span><div><h3>${C.nome}</h3><p>${C.doc} · ${C.cidade} · ${C.seg}</p></div><button class="btn sm pri c4-nova">${fa('mais')}Nova OS</button></div>
        <div class="tabs c4-tabs"><button class="tab ${tab === 'ov' ? 'on' : ''}" data-t="ov" data-live>Visão geral</button><button class="tab ${tab === 'frota' ? 'on' : ''}" data-t="frota" data-live>Frota <small>${n}</small></button><button class="tab ${tab === 'hist' ? 'on' : ''}" data-t="hist" data-live>Histórico de serviços</button><button class="tab ${tab === 'fin' ? 'on' : ''}" data-t="fin" data-live>Financeiro</button></div>
        <div class="c4-body">${body}</div>`;
    };
    this.drawer = vid => {
      const v = D.veic(vid), k = this.kmInfo(v), C = D.cli(v.cli);
      const prox = vid === 'v1' ? D.PLANO.filter(p => p.origem !== 'OS 00251').map(p => ({ item: p.item, at: p.proxKm, uso: (est - p.ultKm) / p.int }))
        : [{ item: v.prox, at: v.proxKm, uso: Math.min(.98, 1 - (v.proxKm - v.km) / 60000) }];
      const hv = vid === 'v1' ? hist.slice().reverse() : D.QUADRO.filter(o => o.veic === vid).map(o => ({ data: 'Nov/2026', km: v.km, os: o.n, desc: o.serv, comp: o.status, tipo: 'Corretiva' }));
      return `<div class="c4-dr-h"><div>${plate(v.placa)}<h3>${v.nome} <span>${v.tracao}</span></h3><p>${C.curto}${v.frota ? ' · frota ' + v.frota : ''} · ${v.tipo}</p></div><span class="m-x" data-live>${fa('x')}</span></div>
        <div class="c4-dr-b">
          <div class="c4-spec">${[['Ano', v.ano], ['Motor', v.motor], ['Câmbio', v.cambio], ['Chassi', v.chassi], ['Km registrada', km(k.km) + ' · ' + k.quando], ['Média de rodagem', num(v.kmDia) + ' km por dia']].map(x => `<div><small>${x[0]}</small><b>${x[1]}</b></div>`).join('')}</div>
          ${vid === 'v1' ? `<div class="c4-est">${fa('velocimetro')}<span>Quilometragem estimada hoje: <b>${km(Math.round(est / 100) * 100)}</b>, pela média das últimas visitas.</span></div>` : ''}
          <h4 class="c4-h4">${fa('cal')}Próximas manutenções previstas</h4>
          ${prox.map(p => `<div class="c4-pv"><span><b>${p.item}</b><small>em ${km(p.at)}</small></span>${K.meter(p.uso)}<em>${K.pct(Math.min(p.uso, 1))}</em></div>`).join('')}
          <h4 class="c4-h4">${fa('historico')}Histórico de serviços e peças substituídas</h4>
          <div class="c4-tl">${hv.length ? hv.map(h => `<div class="c4-ti"><i></i><span class="c4-td">${h.data}<small>${km(h.km)}</small></span><span><b>${h.desc}</b><small>OS ${h.os} · ${h.comp}</small></span>${tag(h.tipo, h.tipo === 'Preventiva' ? 'info' : 'neu')}</div>`).join('') : '<p class="c4-empty">Sem intervenções nesta demonstração.</p>'}</div>
        </div>`;
    };

    const main = `<div class="c4-g">
      <div class="card c4-l"><h4>${fa('cli')}Clientes <small class="r">${D.CLIENTES.length} ativos</small></h4><div class="a-search c4-s">${fa('busca')}<span>Nome, CNPJ ou placa</span></div><div class="c4-list">${list}</div></div>
      <div class="card c4-d">${this.detail('HZ', 'ov')}</div>
      <div class="c4-dr">${this.drawer('v1')}</div></div>`;
    el.innerHTML = `<div class="lay lay-rail"><div class="rail">${head('Clientes e frotas', 'A empresa, a frota e <em>cada caminhão.</em>', 'Cadastro centralizado: contatos, condições comerciais, situação financeira e o histórico técnico de cada veículo.')}${beats(['Cadastro da transportadora', 'Comercial e financeiro', 'Frota vinculada', 'Ficha do caminhão', 'Histórico e próximas manutenções'])}</div>
      <div class="fitbox">${fitWrap(1330, 900, app({ active: 'cli', crumb: 'Clientes e frotas / <b>Transportadora Horizonte Logística</b>', user: D.P.con }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn } = K, c = K.cursor(el);
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    tl.fromTo(qa(el, '.c4-li'), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: .35, stagger: .06 }, .8);
    tl.fromTo(qa(el, '.c4-ov > .card'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .45, stagger: .1, ease: 'power3.out' }, 1.1);
    tl.set(q(el, '.c4-dr'), { xPercent: 105 }, 0);

    step(tl, el, 1, 3.2);
    const ks = qa(el, '.c4-ov > .card');
    [1, 2].forEach((i, n) => { K.cls(tl, ks[i], 'hl', 3.3 + n * 1.2); K.cls(tl, ks[i], 'hl', 4.5 + n * 1.2, true); });

    /* A aba Frota é desenhada pela própria linha do tempo, para voltar sem resíduo */
    step(tl, el, 2, 6);
    const body = q(el, '.c4-body'), tabs = qa(el, '.c4-tabs .tab');
    c.show(tl, 6.05, 700, 400);
    c.go(tl, tabs[1], 6.1, .6);
    K.flip(tl, 6.9, on => {
      tabs.forEach(t => t.classList.toggle('on', t.dataset.t === (on ? 'frota' : 'ov')));
      body.innerHTML = on ? this.fleet('HZ') : this.overview('HZ');
      if (!on) qa(el, '.c4-ov > .card').forEach(e => { e.style.opacity = 1; e.style.transform = 'none'; });
    });
    tl.fromTo({ v: 0 }, { v: 0 }, { v: 1, duration: .6, onUpdate() { qa(body, '.c4-fl tr').forEach((r, i) => { r.style.opacity = Math.min(1, Math.max(0, this.progress() * 8 - i)); }); } }, 6.95);

    step(tl, el, 3, 9.2);
    const rowPos = () => { const r = q(el, '.c4-fl tr[data-v=v1]'); return r ? c.at(r) : [800, 300]; };
    tl.to(q(el, '.cursor'), { x: () => rowPos()[0] - 120, y: () => rowPos()[1], duration: .6, ease: 'power2.inOut' }, 9.3);
    tl.fromTo(q(el, '.cursor'), { scale: 1 }, { scale: .86, duration: .09, yoyo: true, repeat: 1, immediateRender: false }, 9.9);
    K.flip(tl, 9.95, on => { const r = q(el, '.c4-fl tr[data-v=v1]'); if (r) r.classList.toggle('sel', on); });
    tl.to(q(el, '.c4-dr'), { xPercent: 0, duration: .55, ease: 'power3.out' }, 10.1);
    c.hide(tl, 10.4);
    tl.fromTo(qa(el, '.c4-spec > div'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .35, stagger: .05 }, 10.4);

    step(tl, el, 4, 12.4);
    tl.fromTo(qa(el, '.c4-dr .meter i'), { scaleX: 0 }, { scaleX: 1, duration: .9, stagger: .12, ease: 'power3.out' }, 12.5);
    tl.fromTo(qa(el, '.c4-ti'), { opacity: 0, x: 12 }, { opacity: 1, x: 0, duration: .35, stagger: .09 }, 12.6);
    tl.to({}, { duration: .1 }, 14.2);

    /* Ao vivo: trocar de cliente, de aba, abrir a ficha de qualquer veículo */
    const S = { c: 'HZ', t: 'frota' };
    const openV = vid => {
      const d = q(el, '.c4-dr');
      d.innerHTML = this.drawer(vid);
      qa(el, '.c4-fl tr').forEach(r => r.classList.toggle('sel', r.dataset.v === vid));
      gsap.fromTo(d, { xPercent: 105 }, { xPercent: 0, duration: .45, ease: 'power3.out' });
      gsap.fromTo(qa(d, '.meter i'), { scaleX: 0 }, { scaleX: 1, duration: .7, delay: .2 });
    };
    const render = () => {
      q(el, '.c4-d').innerHTML = this.detail(S.c, S.t);
      gsap.fromTo(q(el, '.c4-body'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .3 });
      q(el, '.a-crumb').innerHTML = `Clientes e frotas / <b>${D.cli(S.c).nome}</b>`;
    };
    el.addEventListener('click', ev => {
      if (tl.progress() < .999) return;
      const t = ev.target.closest('.c4-tabs .tab'), r = ev.target.closest('.c4-fl tr[data-v]'), x = ev.target.closest('.c4-dr .m-x');
      if (t) { S.t = t.dataset.t; render(); }
      else if (r) openV(r.dataset.v);
      else if (x) gsap.to(q(el, '.c4-dr'), { xPercent: 105, duration: .35, ease: 'power2.in' });
    });
    K.live(tl, el, '.c4-li', e => {
      S.c = e.dataset.c; S.t = 'ov';
      qa(el, '.c4-li').forEach(x => x.classList.toggle('on', x === e));
      gsap.to(q(el, '.c4-dr'), { xPercent: 105, duration: .3 });
      render();
    });
  }
});
