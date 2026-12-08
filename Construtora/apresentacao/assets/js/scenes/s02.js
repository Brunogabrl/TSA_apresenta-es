/* Cena 02: o desafio. Uma mesa com controles que não conversam, sem culpar ninguém:
   é o que acontece quando várias obras crescem ao mesmo tempo. */
Deck.add({
  n: 2, title: 'O desafio da gestão', icon: '', hold: 7,
  mount(el) {
    const fmt = (l, v) => `<small>${l}</small><b>${v}</b>`;
    const sheet = `<div class="p-doc p1"><div class="p-tag">custos_obra_rev3.xlsx</div><table>${[['Concreto', '186.000'], ['Aço', '324.500'], ['Elétrica', '92.800'], ['Locação', '38.600'], ['Mão de obra', '214.000']].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table><div class="p-tot">${fmt('Total da planilha', 'R$ 4,21 mi')}</div></div>`;
    const fin = `<div class="p-doc p2"><div class="p-tag">Controle do financeiro</div><ul><li>Pagamentos de outubro</li><li>Medições recebidas</li><li>Parcelas a vencer</li></ul><div class="p-tot">${fmt('Total pago', 'R$ 4,54 mi')}</div></div>`;
    const nf = `<div class="p-doc p3"><div class="p-tag">Notas e recibos</div><div class="p-lines"><i></i><i></i><i></i><i></i></div><div class="p-tot">${fmt('Somado à mão', 'R$ 4,37 mi')}</div></div>`;
    const chat = `<div class="p-doc p4"><div class="p-b l">Comprou o aço da torre?</div><div class="p-b r">Comprei, sai na próxima semana</div><div class="p-b l">Entrou em qual obra?</div></div>`;
    const orc = `<div class="p-doc p5"><div class="p-tag">Orçamento_inicial.pdf</div><div class="p-lines"><i></i><i></i><i></i></div><div class="p-stamp">Versão de março</div></div>`;
    const cad = `<div class="p-doc p6"><div class="p-tag">Caderno da obra</div><div class="p-note">Pedir cimento<br>Conferir nota do frete<br>Falar com o escritório</div></div>`;
    const items = ['Várias obras ao mesmo tempo', 'Informações financeiras espalhadas', 'Despesas difíceis de consolidar', 'Custo real de cada obra pouco claro', 'Compras e pagamentos descentralizados', 'Orçamento difícil de acompanhar'];
    el.innerHTML = `<div class="s2-desk"><div class="s2-papers">${sheet + fin + nf + chat + orc + cad}</div>
      <div class="s2-q"><span>A mesma obra. Três respostas.</span><b>Quanto ela custou até hoje?</b></div></div>
      <div class="s2-rail">${Kit.head('O desafio', 'Quando a empresa cresce, <em>a informação se espalha.</em>', 'Situações comuns em construtoras com várias frentes de trabalho.')}
      ${Kit.beats(items)}</div>`;
  },
  anim(tl, el) {
    const { q, qa, step, railIn } = Kit;
    railIn(tl, el, .1);
    const li = qa(el, '.beats li');
    tl.set(li, { opacity: 0 }, .01);
    const doc = n => q(el, '.p' + n);
    const drop = (nums, t) => nums.forEach((n, i) => {
      const r = [-6, 4, -3, 5, 3, -5][n - 1];
      tl.fromTo(doc(n), { opacity: 0, y: -60, rotation: r * 3, scale: 1.1 }, { opacity: 1, y: 0, rotation: r, scale: 1, duration: .7, ease: 'power3.out' }, t + i * .18);
    });
    const show = (a, b, t) => { tl.to(li.slice(a, b), { opacity: 1, duration: .4, stagger: .22 }, t); };
    show(0, 2, .9); drop([1, 2], 1);
    tl.addLabel('e1', 3.4);
    show(2, 4, 3.4); drop([3, 4], 3.5);
    tl.addLabel('e2', 5.9);
    show(4, 6, 5.9); drop([5, 6], 6);
    tl.addLabel('e3', 8.4);
    // os três totais se destacam: a pergunta nasce deles
    tl.to(qa(el, '.p4,.p5,.p6'), { opacity: .35, duration: .5 }, 8.5);
    tl.fromTo(qa(el, '.p-tot'), { backgroundColor: 'rgba(198,40,40,0)', color: '#252525' }, { backgroundColor: '#C62828', color: '#fff', duration: .35, stagger: .25 }, 8.6);
    tl.fromTo(q(el, '.s2-q'), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, 9.5);
    tl.to({}, { duration: .1 }, 10.4);
  }
});
