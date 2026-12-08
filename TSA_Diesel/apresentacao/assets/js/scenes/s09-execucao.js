/* Cena 09: execução do serviço. O quadro da oficina mostra todas as OS por situação; a OS 00251 anda
   do "aguardando peças" ao "concluído", com horas apontadas por mecânico e conferência do chefe de oficina. */
Deck.add({
  n: 9, title: 'Execução e equipe', icon: Kit.I.equipe, hold: 7, interactive: true,
  mount(el) {
    const K = Kit, { fa, wa, tag, plate, brl0, app, head, beats, fitWrap, feito } = K;
    const COLS = D.STATUS;
    const card = (o, x = '') => { const v = D.veic(o.veic); return `<div class="kc ${o.n === '00251' ? 'k251' : ''} ${x}" data-n="${o.n}" data-m="${o.mec}" data-live><div class="kc-h"><b>OS ${o.n}</b>${o.valor ? `<em>${brl0(o.valor)}</em>` : ''}</div><span class="kc-c">${D.cli(o.cli).curto}</span><span class="kc-v">${plate(v.placa)}<small>${v.modelo}</small></span><p>${o.serv}</p><div class="kc-f">${o.mec ? K.avatar(o.mec, 'sm l') : '<span class="kc-nm">sem responsável</span>'}<small>${fa('relogio')}${o.tempo}</small></div></div>`; };
    const O251 = D.QUADRO.find(o => o.n === '00251');
    const copies = { 'Aguardando peças': ['18 h', 'kA'], 'Em execução': ['agora', 'kE'], 'Aguardando conferência': ['16:50', 'kC'], 'Concluído': ['18/11 08:20', 'kO'] };
    const cols = COLS.map(s => `<div class="kcol"><div class="kcol-h">${tag(s)}<b>${D.QUADRO.filter(o => o.status === s && o.n !== '00251').length + (s === 'Aguardando peças' ? 1 : 0)}</b></div>
      ${copies[s] ? card({ ...O251, tempo: copies[s][0] }, copies[s][1]) : ''}${D.QUADRO.filter(o => o.status === s && o.n !== '00251').map(o => card(o)).join('')}</div>`).join('');
    const agora = { AL: ['00251', 'Bicos injetores'], FS: ['00251', 'Válvula relé de freio'], TS: ['00252', 'Cabeçote: orçamento'], DR: ['00249', 'Aguardando peça'], PH: ['00246', 'Embreagem'], WC: ['00246', 'Apoio na embreagem'] };
    const hoje = { AL: 6.2, FS: 7.1, TS: 5.4, DR: 4.8, PH: 6.9, WC: 5.0 };
    const team = D.MEC.map(m => `<div class="tm" data-m="${m.id}">${K.avatar(m.id, 'l')}<span class="tm-n"><b>${m.nome}</b><small>${m.esp}</small></span><span class="tm-a"><small>Agora</small><b>OS ${agora[m.id][0]}</b><em>${agora[m.id][1]}</em></span><span class="tm-h"><small>Hoje: ${K.dec(hoje[m.id])} h de 8,8 h</small>${K.meter(hoje[m.id] / 8.8)}</span></div>`).join('');
    const ap = [['AL', 'Teste e regulagem em bancada', 1.2], ['AL', 'Remoção e instalação dos bicos', 3.5], ['FS', 'Substituição da válvula relé', 1.0], ['FS', 'Troca dos filtros de ar e combustível', .5]];
    const chk = ['Teste de rodagem de 18 km', 'Scanner sem falhas ativas', 'Sem vazamento de ar no sistema de freio', 'Torque de fixação dos bicos conferido', 'Peças substituídas separadas para o cliente'];
    const det = `<div class="card s9-d"><h4>${fa('os')}OS 00251 · Volvo FH 540 <span class="r" id="s9tag">${tag('Aguardando peças')}</span></h4>
      <div class="s9-dc"><div><small class="s9-lb">Horas apontadas</small>${ap.map(a => `<div class="s9-ap">${K.avatar(a[0], 'sm l')}<span>${a[1]}</span><b>${K.dec(a[2])} h</b></div>`).join('')}<div class="s9-tot"><span>Total</span><b>${K.dec(D.sum(ap.map(a => a[2])))} h</b><small>orçado: ${K.dec(D.OS.horas + 1.2)} h</small></div></div>
      <div><small class="s9-lb">Conferência · ${D.P.che.nome}</small>${chk.map(c => `<div class="s9-ck"><i>${fa('check')}</i><span>${c}</span></div>`).join('')}</div></div></div>`;
    const main = `<div class="s9-g">
      <div class="s9-bar"><span class="s9-ti">${fa('grade')}Quadro da oficina <small>17/11/2026 · 10:00</small></span>${[['', 'Toda a equipe']].concat(D.MEC.map(m => [m.id, m.nome.split(' ')[0]])).map((m, i) => `<button class="chip ${i ? '' : 'on'}" data-m="${m[0]}" data-live>${m[0] ? K.avatar(m[0], 'sm l') : ''}${m[1]}</button>`).join('')}</div>
      <div class="kb">${cols}</div>
      <div class="s9-r"><div class="card s9-team"><h4>${fa('equipe')}Equipe agora <small class="r">horas apontadas em OS</small></h4>${team}</div>${det}</div>
      <div class="c5-wa s9-wa">${wa()}<span><b>Aviso de conclusão enviado</b><small>Sérgio Paiva · Horizonte Logística</small><em>${D.MSG.concl}</em></span></div>
      ${feito()}</div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('Execução e equipe', 'Toda a oficina <em>em um quadro só.</em>')}</div>${beats(['O quadro da oficina', 'A peça chegou', 'Horas por mecânico', 'Conferência e conclusão'])}</div>
      <div class="fitbox">${fitWrap(1792, 840, app({ active: 'os', crumb: 'Ordens de serviço / <b>Quadro da oficina</b>', user: D.P.che }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn, flip } = K;
    const tg = q(el, '#s9tag');
    const st = (t, a, b) => flip(tl, t, on => { tg.innerHTML = K.tag(on ? b : a); });
    const show = (t, a, b) => {
      flip(tl, t, on => { q(el, '.' + a).style.display = on ? 'none' : ''; q(el, '.' + b).style.display = on ? '' : 'none'; qa(el, '.kcol').forEach(c => { q(c, '.kcol-h b').textContent = qa(c, '.kc').filter(k => k.style.display !== 'none').length; }); });
      tl.fromTo(q(el, '.' + b), { scale: .9, boxShadow: '0 0 0 0 rgba(31,111,209,0)' }, { scale: 1, boxShadow: '0 0 0 4px rgba(31,111,209,.35)', duration: .45, ease: 'back.out(2)', immediateRender: false }, t + .02);
    };
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    ['kE', 'kC', 'kO'].forEach(k => tl.set(q(el, '.' + k), { display: 'none' }, 0));
    tl.fromTo(qa(el, '.kcol'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .45, stagger: .06, ease: 'power3.out' }, .7);
    tl.fromTo(qa(el, '.tm'), { opacity: 0 }, { opacity: 1, duration: .3, stagger: .06 }, 1.3);
    tl.fromTo(qa(el, '.tm .meter i'), { scaleX: 0 }, { scaleX: 1, duration: .8, stagger: .06 }, 1.4);
    tl.set(qa(el, '.s9-ap, .s9-tot'), { opacity: 0 }, 0);
    K.cls(tl, q(el, '.kA'), 'hl', 1.8);

    step(tl, el, 1, 3.2);
    K.feitoIn(tl, el, 3.3, 'Bico injetor recebido', 'NF 48.211 · reservado para a OS 00251', 'feito', 1.2);
    show(4.8, 'kA', 'kE');
    st(4.8, 'Aguardando peças', 'Em execução');
    K.cls(tl, qa(el, '.tm[data-m=AL], .tm[data-m=FS]'), 'hl', 4.9);

    step(tl, el, 2, 6.6);
    tl.to(qa(el, '.s9-ap'), { opacity: 1, duration: .3, stagger: .35 }, 6.7);
    tl.to(q(el, '.s9-tot'), { opacity: 1, duration: .3 }, 8.2);
    show(8.9, 'kE', 'kC');
    st(8.9, 'Em execução', 'Aguardando conferência');
    K.cls(tl, qa(el, '.tm[data-m=AL], .tm[data-m=FS]'), 'hl', 8.9, true);

    step(tl, el, 3, 10.2);
    qa(el, '.s9-ck').forEach((c, i) => K.cls(tl, c, 'on', 10.4 + i * .4));
    show(12.7, 'kC', 'kO');
    st(12.7, 'Aguardando conferência', 'Concluído');
    tl.fromTo(q(el, '.s9-wa'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: .5, ease: 'power3.out' }, 13.3);
    tl.to({}, { duration: .1 }, 14.8);

    /* Ao vivo: filtrar o quadro por mecânico e ver a OS de cada cartão */
    K.live(tl, el, '.s9-bar .chip', e => {
      const m = e.dataset.m;
      qa(el, '.s9-bar .chip').forEach(x => x.classList.toggle('on', x === e));
      qa(el, '.kc').forEach(k => { k.style.opacity = !m || k.dataset.m === m ? 1 : .22; });
      qa(el, '.tm').forEach(k => k.classList.toggle('hl', !!m && k.dataset.m === m));
    });
    K.live(tl, el, '.kc', e => {
      qa(el, '.kc').forEach(k => k.classList.toggle('sel', k === e));
      const o = D.QUADRO.find(x => x.n === e.dataset.n), v = D.veic(o.veic);
      if (o.n === '00251') { q(el, '.s9-d').classList.remove('alt'); return; }
      const d = q(el, '.s9-d');
      d.classList.add('alt');
      let a = q(d, '.s9-alt'); if (!a) { a = document.createElement('div'); a.className = 's9-alt'; d.appendChild(a); }
      a.innerHTML = `<h4>${K.fa('os')}OS ${o.n} · ${v.nome}<span class="r">${K.tag(o.status)}</span></h4><dl class="s9-dl"><dt>Cliente</dt><dd>${D.cli(o.cli).nome}</dd><dt>Veículo</dt><dd>${K.plate(v.placa)} ${v.tipo}</dd><dt>Serviço</dt><dd>${o.serv}</dd><dt>Responsável</dt><dd>${o.mec ? D.mec(o.mec).nome + ' · ' + D.mec(o.mec).esp : 'A definir no diagnóstico'}</dd><dt>Tempo na etapa</dt><dd>${o.tempo}</dd><dt>Valor orçado</dt><dd>${o.valor ? K.brl(o.valor) : 'Orçamento ainda não elaborado'}</dd></dl><p class="s9-back" data-live>${K.fa('seta')}Voltar para a OS 00251</p>`;
      q(a, '.s9-back').onclick = () => { d.classList.remove('alt'); qa(el, '.kc').forEach(k => k.classList.remove('sel')); };
    });
  }
});
