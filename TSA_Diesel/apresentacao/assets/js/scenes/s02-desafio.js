/* Cena 02: o desafio da operação. Frentes comuns a toda oficina pesada, sem presumir problemas do cliente. */
Deck.add({
  n: 2, title: 'O desafio da operação', icon: Kit.I.camadas, chapter: ['Capítulo 1', 'O contexto'], hold: 7,
  mount(el) {
    const { head, beats, fa } = Kit;
    const C = [
      ['caminhao', 'Caminhões no pátio', 'Qual está em diagnóstico, qual espera peça e qual pode sair hoje?', 'Quadro na parede'],
      ['os', 'Serviços e diagnósticos', 'O que foi encontrado, o que o cliente aprovou e o que ainda falta?', 'Ordem de serviço em papel'],
      ['cubos', 'Peças e componentes', 'Tem em estoque? Qual vedação acompanha esta válvula?', 'Memória de quem está no balcão'],
      ['comp', 'Compras e fornecedores', 'Quem entrega mais rápido quando o caminhão está parado?', 'Cotações por telefone'],
      ['equipe', 'Equipe e horas', 'Quem está em qual serviço e quanto tempo cada um levou?', 'Anotações soltas'],
      ['fiscal', 'Notas e faturamento', 'Serviço e peça saem nas notas certas, sem digitar de novo?', 'Sistema fiscal separado'],
      ['dinheiro', 'Pagamentos e cobranças', 'O que vence hoje e quem está com pagamento em atraso?', 'Planilha do financeiro'],
      ['historico', 'Histórico do veículo', 'Quando foi a última troca deste componente neste caminhão?', 'Pastas e arquivos']
    ];
    el.innerHTML = `<div class="lay lay-top s2"><div class="lt-h"><div>${head('O desafio da operação', 'Uma oficina pesada funciona em <em>muitas frentes ao mesmo tempo.</em>')}</div>${beats(['As frentes', 'As perguntas do dia', 'Onde a informação costuma ficar', 'O ponto central'])}</div>
      <div class="s2-g">${C.map(c => `<div class="s2-c"><div class="ic">${fa(c[0])}</div><h3>${c[1]}</h3><p>${c[2]}</p><div class="src">${fa('aviso')}<span>Costuma ficar em: <b>${c[3]}</b></span></div></div>`).join('')}</div>
      <div class="s2-msg">${fa('elo')}<p>O desafio não é a falta de informação. <em>É fazer cada informação chegar à área certa, no momento certo.</em></p><small>Desafios comuns do setor</small></div></div>`;
  },
  anim(tl, el) {
    const { q, qa, step, railIn } = Kit;
    railIn(tl, el, .1);
    step(tl, el, 0, .3);
    const cards = qa(el, '.s2-c');
    tl.fromTo(cards, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .6, stagger: .07, ease: 'power3.out' }, .5);
    tl.set(qa(el, '.s2-c p, .s2-c .src'), { opacity: 0 }, 0);
    tl.set(q(el, '.s2-msg'), { opacity: 0, y: 20 }, 0);

    step(tl, el, 1, 2.6);
    cards.forEach((c, i) => {
      const t = 2.7 + i * .42;
      tl.to(q(c, 'p'), { opacity: 1, duration: .35 }, t);
      Kit.cls(tl, c, 'hl', t);
      Kit.cls(tl, c, 'hl', t + .42, true);
    });

    step(tl, el, 2, 6.6);
    tl.fromTo(qa(el, '.s2-c .src'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .4, stagger: .08, ease: 'power3.out' }, 6.7);

    step(tl, el, 3, 9.2);
    tl.to(cards, { opacity: .82, duration: .5 }, 9.3);
    tl.to(q(el, '.s2-msg'), { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, 9.35);
    tl.to({}, { duration: .1 }, 10.6);
  }
});
