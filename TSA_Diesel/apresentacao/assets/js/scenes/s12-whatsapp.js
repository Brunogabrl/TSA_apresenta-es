/* Cena 12: WhatsApp. A conversa com a Horizonte conta o atendimento inteiro: cada mensagem nasce de um
   gatilho da OS, do financeiro ou da preventiva. Conceito: nenhuma mensagem é enviada de verdade. */
Deck.add({
  n: 12, title: 'WhatsApp e comunicação', icon: Kit.I.chat, chapter: ['Capítulo 3', 'Relacionamento e continuidade'], hold: 8, interactive: true,
  mount(el) {
    const K = Kit, { fa, wa, tag, plate, brl, app, head, beats, fitWrap, bubble, feito } = K;
    this.ini = n => n.split(' ').map(w => w[0]).slice(0, 2).join('');
    const conv = D.CONVERSAS.map((c, i) => `<div class="s12-cv ${i ? '' : 'on'}" data-c="${c.cli}" data-live><span class="avatar ${i ? 'l' : ''}">${this.ini(D.cli(c.cli).curto)}</span><span class="s12-cv-t"><b>${D.cli(c.cli).curto}</b><small>${c.contato} · ${c.os}</small><em>${c.ult}</em></span><span class="s12-cv-h"><small>${c.hora}</small>${c.nao ? `<b>${c.nao}</b>` : ''}</span></div>`).join('');
    const DIAS = { '16/11': '16 de novembro', '17/11': '17 de novembro', '18/11': '18 de novembro', '25/11': 'Hoje, 25 de novembro' };
    let last = '';
    const msgs = D.CHAT_HZ.map((m, i) => { const d = m.dia !== last ? `<span class="wa-day" data-i="${i}">${DIAS[m.dia]}</span>` : ''; last = m.dia; return d + `<div class="s12-mw" data-i="${i}">${bubble(m)}</div>`; }).join('');
    this.other = c => {
      const C = D.CONVERSAS.find(x => x.cli === c);
      return (C.msgs || []).map(m => `<div class="s12-mw">${bubble({ de: m[0], txt: m[1], gat: m[2], hora: m[3].slice(6) })}</div>`).join('');
    };
    this.head = c => { const C = D.CONVERSAS.find(x => x.cli === c), cl = D.cli(c); return `<span class="avatar">${this.ini(cl.curto)}</span><span><b>${C.contato}</b><small>${cl.nome} · ${C.os}</small></span>${wa()}`; };
    const auto = D.AUTO.map((a, i) => `<div class="s12-au" data-i="${i}"><span><b>${a[0]}</b><small>${a[1]}</small></span><i class="switch ${a[2] ? 'on' : ''}" data-live></i></div>`).join('');
    const ag = D.AGENDADAS.slice(0, 3).map(a => `<div class="s12-ag"><span class="s12-ag-d">${a[0].slice(0, 5)}<small>${a[0].slice(6)}</small></span><span><b>${a[1]}</b><small>${a[2]}</small></span>${fa(a[3] === 'prev' ? 'prev' : 'fin', 's12-ag-i')}</div>`).join('');
    const TPL = [['Segunda via do boleto', 'Olá! Segue a segunda via do boleto da OS 00251, no valor de R$ 2.400,00, com vencimento hoje. Qualquer dúvida, estamos à disposição.'], ['Agendar revisão', 'Olá! Temos horário na quinta, 27/11, às 7h30 para a revisão do Volvo FH 540 da frota 102. Podemos confirmar?'], ['Pesquisa de satisfação', 'Olá! Como foi o atendimento da OS 00251? Sua resposta nos ajuda a melhorar.']];
    this.TPL = TPL;
    const main = `<div class="s12-g">
      <div class="card s12-l"><div class="s12-lh"><b>${wa()}Conversas</b><small>3 não lidas</small></div><div class="a-search s12-s">${fa('busca')}<span>Cliente, contato ou OS</span></div>${conv}</div>
      <div class="card s12-c"><div class="wa-head s12-ch">${this.head('HZ')}</div><div class="wa-body s12-b">${msgs}<div class="s12-man"></div></div>
        <div class="s12-tp"><span>Modelos</span>${TPL.map((t, i) => `<button class="chip" data-t="${i}" data-live>${t[0]}</button>`).join('')}</div>
        <div class="wa-in"><span id="s12in">Escreva uma mensagem ou escolha um modelo</span><i class="send">${fa('enviar')}</i></div></div>
      <div class="s12-r">
        <div class="card s12-ctx"><h4>${fa('elo')}Vinculado a esta conversa</h4><div class="s12-vl"><div><small>Cliente</small><b>Transportadora Horizonte Logística</b></div><div><small>Ordem de serviço</small><b>OS 00251 · ${plate('RTB4E21')}</b><span id="s12os">${tag('Aguardando diagnóstico')}</span></div><div><small>Financeiro</small><b>Boleto BL-1207 · ${brl(2400)}</b><span>${tag('Vence hoje', 'warn')}</span></div></div></div>
        <div class="card s12-au-c"><h4>${fa('raio')}Envios automáticos <small class="r">ligue ou desligue</small></h4>${auto}</div>
        <div class="card s12-ag-c"><h4>${fa('cal')}Programadas</h4>${ag}</div>
        <p class="s12-cpt">${fa('info')}Conceito: envio pela API oficial do WhatsApp Business, a contratar na implantação.</p></div>
      ${feito()}</div>`;
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('WhatsApp e comunicação', 'O cliente informado <em>pelo WhatsApp.</em>')}</div>${beats(['Andamento do serviço', 'Conclusão e notas', 'Cobrança', 'Preventiva', 'Envio manual'])}</div>
      <div class="fitbox">${fitWrap(1792, 840, app({ active: 'wa', crumb: 'WhatsApp / <b>Central de mensagens</b>', user: D.P.con, badges: { os: 14, wa: 3 } }, main), 1)}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, railIn, flip } = K, c = K.cursor(el);
    const mw = qa(el, '.s12-mw'), days = qa(el, '.wa-day'), au = qa(el, '.s12-au');
    const st = q(el, '#s12os');
    const osSt = (t, a, b) => flip(tl, t, on => { st.innerHTML = K.tag(on ? b : a); });
    const msg = (i, t) => {
      const d = days.find(x => +x.dataset.i === i);
      if (d) tl.set(d, { display: '' }, t);
      tl.set(mw[i], { display: '' }, t);
      tl.fromTo(mw[i], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .4, ease: 'power3.out', immediateRender: false }, t + .01);
    };
    const hi = (i, t, d = 2.2) => { K.cls(tl, au[i], 'hl', t); K.cls(tl, au[i], 'hl', t + d, true); };
    railIn(tl, el, .1);
    tl.set([...mw, ...days], { display: 'none' }, 0);
    tl.fromTo(qa(el, '.s12-cv'), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: .35, stagger: .07 }, .6);
    tl.fromTo(qa(el, '.s12-r > *'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .45, stagger: .1 }, .8);

    step(tl, el, 0, .3);
    msg(0, 1.3); hi(0, 1.3, 1.1);
    msg(1, 2.3); hi(1, 2.3, 1); osSt(2.3, 'Aguardando diagnóstico', 'Orçamento em elaboração');
    msg(2, 3.3); hi(2, 3.3, 1.1); osSt(3.3, 'Orçamento em elaboração', 'Aguardando aprovação');
    msg(3, 4.4); msg(4, 4.8); osSt(4.8, 'Aguardando aprovação', 'Aguardando peças');

    step(tl, el, 1, 6);
    msg(5, 6.1); hi(3, 6.1, 1); osSt(6.1, 'Aguardando peças', 'Em execução');
    msg(6, 7.1); hi(3, 7.1, 1); osSt(7.1, 'Em execução', 'Concluído');
    msg(7, 8.1); osSt(8.1, 'Concluído', 'Entregue');

    step(tl, el, 2, 9.6);
    msg(8, 9.7); hi(4, 9.7, 2.4);
    K.cls(tl, q(el, '.s12-vl > div:last-child'), 'hl', 9.8);

    step(tl, el, 3, 12.4);
    msg(9, 12.5); hi(6, 12.5, 2.4);
    tl.fromTo(qa(el, '.s12-ag'), { backgroundColor: 'rgba(31,111,209,.14)' }, { backgroundColor: 'rgba(31,111,209,0)', duration: 1.2, stagger: .15 }, 13);

    step(tl, el, 4, 15.2);
    const tp = q(el, '.s12-tp .chip');
    c.show(tl, 15.25, 700, 500);
    c.go(tl, tp, 15.3, .55);
    const inp = q(el, '#s12in');
    K.text(tl, inp, inp.textContent, this.TPL[0][1], 16);
    K.cls(tl, inp, 'typed', 16);
    c.go(tl, '.s12-c .send', 16.6, .5);
    c.hide(tl, 17.3);
    const man = q(el, '.s12-man');
    K.html(tl, man, '', K.bubble({ de: 'out', txt: this.TPL[0][1], hora: '10:42', gat: 'Envio manual · Marcos Vieira' }), 17.3);
    K.text(tl, inp, this.TPL[0][1], 'Escreva uma mensagem ou escolha um modelo', 17.3);
    K.cls(tl, inp, 'typed', 17.3, true);
    tl.fromTo(man, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .4, immediateRender: false }, 17.32);
    tl.to({}, { duration: .1 }, 18.6);

    /* Ao vivo: trocar de conversa, ligar e desligar envios, mandar modelos */
    let cur = 'HZ';
    el.addEventListener('click', ev => {
      if (tl.progress() < .999) return;
      const cv = ev.target.closest('.s12-cv'), sw = ev.target.closest('.s12-au .switch'), t = ev.target.closest('.s12-tp .chip');
      if (cv) {
        cur = cv.dataset.c;
        qa(el, '.s12-cv').forEach(x => { x.classList.toggle('on', x === cv); q(x, '.avatar').classList.toggle('l', x !== cv); });
        const nb = q(cv, '.s12-cv-h b'); if (nb) nb.remove();
        q(el, '.s12-ch').innerHTML = this.head(cur);
        const b = q(el, '.s12-b');
        if (cur === 'HZ') { qa(b, '.s12-mw, .wa-day, .s12-man').forEach(x => { x.style.display = ''; }); qa(b, '.s12-oth').forEach(x => x.remove()); }
        else { qa(b, '.s12-mw, .wa-day, .s12-man').forEach(x => { x.style.display = 'none'; }); qa(b, '.s12-oth').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 's12-oth'; d.innerHTML = this.other(cur); b.appendChild(d); gsap.fromTo(qa(d, '.s12-mw'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .3, stagger: .1 }); }
      } else if (sw) {
        sw.classList.toggle('on');
        K.flash(el, sw.classList.contains('on') ? 'Envio automático ligado' : 'Envio automático desligado', q(sw.parentElement, 'b').textContent);
      } else if (t) {
        const tx = cur === 'HZ' ? this.TPL[+t.dataset.t][1] : `Olá! Mensagem de ${this.TPL[+t.dataset.t][0].toLowerCase()} para ${D.cli(cur).curto}.`;
        const w = document.createElement('div'); w.className = 's12-mw s12-oth-m';
        w.innerHTML = K.bubble({ de: 'out', txt: tx, hora: 'agora', gat: 'Envio manual · demonstração' });
        (cur === 'HZ' ? q(el, '.s12-b') : q(el, '.s12-oth')).appendChild(w);
        gsap.fromTo(w, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .35 });
      }
    });
  }
});
