/* Cenas 01 a 03: abertura, o desafio e a proposta. */

/* Ilustração do caminho da alface: estufa, caminhão e loja, ligados pela rota. Usada na tela inicial e nas cenas 01 e 14. */
window.Arte = function (cls = '') {
  const plantas = (x0, y0, n, dx) => Array.from({ length: n }, (_, i) => `<circle cx="${x0 + i * dx}" cy="${y0}" r="7"/>`).join('');
  return `<svg class="arte ${cls}" viewBox="0 0 960 520" aria-hidden="true">
    <ellipse class="ar-sombra" cx="480" cy="452" rx="440" ry="34"/>
    <g class="ar-estufa ar-e2"><path class="ar-vidro" d="M150 300V230Q150 168 232 168Q314 168 314 230V300Z"/><path class="ar-rib" d="M192 300V184M232 300V168M272 300V184"/></g>
    <g class="ar-estufa ar-e1"><path class="ar-vidro" d="M40 440V318Q40 228 168 228Q296 228 296 318V440Z"/><path class="ar-rib" d="M88 440V250M136 440V232M200 440V232M248 440V250"/>
      <g class="ar-banc"><rect x="66" y="380" width="204" height="12" rx="4"/><rect x="66" y="412" width="204" height="12" rx="4"/></g>
      <g class="ar-pl">${plantas(80, 372, 12, 16.5)}${plantas(80, 404, 12, 16.5)}</g></g>
    <path class="ar-rota" d="M300 420C360 420 360 384 420 384H560C600 384 610 420 660 420"/>
    <path class="ar-rota on" d="M300 420C360 420 360 384 420 384H560C600 384 610 420 660 420" pathLength="1"/>
    <g class="ar-cam"><rect class="ar-bau" x="410" y="300" width="128" height="78" rx="8"/><path class="ar-cab" d="M538 324H578L604 352V378H538Z"/><path class="ar-jan" d="M548 332H574L592 352H548Z"/>
      <circle class="ar-roda" cx="444" cy="384" r="15"/><circle class="ar-roda" cx="574" cy="384" r="15"/><text x="474" y="346" text-anchor="middle">CARGA VERDE</text></g>
    <g class="ar-loja"><rect class="ar-pred" x="660" y="262" width="250" height="178" rx="6"/><path class="ar-tol" d="M648 262H922L906 300H664Z"/>
      <path class="ar-faixa" d="M688 262L680 300M732 262L726 300M776 262L772 300M820 262L818 300M864 262L864 300M906 262L910 300"/>
      <rect class="ar-porta" x="760" y="344" width="52" height="96" rx="4"/><rect class="ar-vit" x="684" y="330" width="58" height="56" rx="4"/><rect class="ar-vit" x="830" y="330" width="58" height="56" rx="4"/>
      <rect class="ar-placa" x="712" y="222" width="146" height="34" rx="8"/><text x="785" y="245" text-anchor="middle">LOJA</text></g>
  </svg>`;
};

Deck.add({
  n: 1, title: 'Abertura', icon: Kit.I.folha, film: 'abertura', hold: 7, noBrand: true,
  mount(el) {
    const { fa, marca } = Kit;
    const mods = [['tendencia', 'Previsão'], ['aprova', 'Aprovações'], ['carrinho', 'Pedidos'], ['balanca', 'Fechamento'], ['caminhao', 'Cargas'], ['loja', 'Entregas'], ['fatura', 'Faturamento'], ['dinheiro', 'A receber']];
    el.innerHTML = `<img class="s1-img" src="assets/video/abertura-poster.jpg" alt=""><div class="s1-w"><div class="s1-l">
        <div class="s1-mk">${marca()}</div>
        <div class="kicker">Proposta para a Nature Hidroponia</div>
        <h1 class="s1-h">Conhecer cada loja. <em>Prever cada pedido.</em></h1>
        <p class="sub">O HidroLog já cuida das estufas. Agora ele mostra o que cada loja costuma pedir, sugere o próximo pedido e cuida da carga, da entrega e da cobrança. Nada vai para o cliente sem o OK da equipe.</p>
        <div class="s1-mods">${mods.map(m => `<span>${fa(m[0])}${m[1]}</span>`).join('')}</div>
        <div class="s1-tsa"><span>Desenvolvido por</span><img src="assets/img/tsa-logo-preta.png" alt="TSA, Tavares Sistemas e Automação"></div></div>
      ${[[1292, 304, 'tesoura', 'Colheita', 'lançada no HidroLog'], [1576, 630, 'caminhao', 'Carga', 'separada no celular'], [1088, 849, 'loja', 'Entrega', 'canhoto e recusa']]
        .map(p => `<i class="s1-dot" style="left:${p[0]}px;top:${p[1]}px"></i><div class="s1-pin" style="left:${p[0]}px;top:${p[1]}px">${fa(p[2])}<span><b>${p[3]}</b><small>${p[4]}</small></span></div>`).join('')}</div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, rise } = K;
    step(tl, el, 0, 0);
    tl.fromTo(q(el, '.s1-mk'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: .6 }, .1);
    tl.fromTo(q(el, '.kicker'), { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: .5 }, .3);
    K.drift(tl, q(el, '.s1-h'), .4, .02);
    rise(tl, q(el, '.sub'), 1.6);
    tl.fromTo(qa(el, '.s1-dot'), { scale: 0 }, { scale: 1, duration: .4, stagger: .35, ease: 'back.out(2)' }, 1.5);
    rise(tl, qa(el, '.s1-pin'), 1.6, { st: .35 });
    rise(tl, q(el, '.s1-tsa'), 2.4);
    step(tl, el, 1, 3.6);
    rise(tl, qa(el, '.s1-mods span'), 3.7, { st: .12, y: 10 });
    tl.to({}, { duration: .1 }, 5);
  }
});

Deck.add({
  n: 2, title: 'O desafio', icon: Kit.I.interroga, hold: 9, chapter: ['Capítulo 1', 'O contexto'],
  mount(el) {
    const { fa, wa, head, beats } = Kit;
    const plan = [['SOL NASC. IMBUÍ', 60, 8, 36, '#REF!'], ['HORIZONTE CAMAÇARI', 84, 10, 12, '15,20'], ['SOL NASC. ITAPUÃ', 72, 20, 24, '#REF!'], ['ALVORADA BARRA', 36, 10, 12, '11,85'], ['BOM LUGAR PIATÃ', 24, 0, 12, '#REF!']];
    el.innerHTML = `<div class="lay lay-rail"><div class="rail">${head('O desafio', 'A venda está <em>em quatro lugares.</em>', 'Planilha, mensagem, caderno e papel. Cada um sabe uma parte da história.')}${beats(['Onde a venda mora hoje', 'Uma pergunta simples', 'Três respostas'])}</div>
      <div class="s2-c">
        <div class="s2-f s2-pl"><div class="s2-lb">${fa('planilha')}Planilha do dia</div><table><tr><th></th><th>CRESP</th><th>USA</th><th>TRIO</th><th>CAIXAS</th></tr>${plan.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2] || ''}</td><td>${r[3]}</td><td class="${r[4] === '#REF!' ? 'ref' : ''}">${r[4]}</td></tr>`).join('')}</table></div>
        <div class="s2-f s2-wa"><div class="s2-lb">${wa()}Mensagem de uma loja</div><p>Bom dia, manda mais 2 cx de crespa amanhã e tira a rúcula, ok?</p><small>21:14 · número pessoal do vendedor</small></div>
        <div class="s2-f s2-cad"><div class="s2-lb">${fa('caderno')}Caderno da carga</div><ul><li>Itapuã: 20 cx</li><li>Camaçari: 24 cx <s>22</s></li><li>Piatã: ver com Bia</li></ul></div>
        <div class="s2-f s2-can"><div class="s2-lb">${fa('papel')}Canhoto de papel</div><p>Recebido. Voltaram 2 cx de crespa amassada.</p><span class="s2-ass">Ass.: J. Santos</span></div>
        <div class="s2-q"><small>A pergunta</small><b>Quanto a Sol Nascente Itapuã recebeu de crespa na terça, e já pagou?</b></div>
        <div class="s2-rs">${[['planilha', 'A planilha', '"72 pés." É o pedido, não a entrega.'], ['caminhao', 'O motorista', '"Voltaram duas caixas." Está no canhoto, na mão dele.'], ['dinheiro', 'O financeiro', '"Ainda não faturei." Falta saber quanto ficou.']]
          .map(r => `<div class="s2-r">${fa(r[0])}<span><b>${r[1]}</b>${r[2]}</span></div>`).join('')}<p class="s2-fim">Três respostas certas. <em>Nenhuma completa.</em></p></div></div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, rise } = K;
    K.railIn(tl, el, .1);
    step(tl, el, 0, .3);
    rise(tl, qa(el, '.s2-f'), .6, { st: .3, y: 26 });
    K.cls(tl, qa(el, '.s2-pl .ref'), 'pisca', 2.2);
    step(tl, el, 1, 3.6);
    rise(tl, q(el, '.s2-q'), 3.7);
    K.cls(tl, qa(el, '.s2-f'), 'apaga', 3.7);
    step(tl, el, 2, 5.6);
    rise(tl, qa(el, '.s2-r'), 5.7, { st: .4 });
    rise(tl, q(el, '.s2-fim'), 7.2);
    tl.to({}, { duration: .1 }, 8.4);
  }
});

Deck.add({
  n: 3, title: 'A proposta', icon: Kit.I.elo, hold: 10,
  mount(el) {
    const { fa, head, beats, brl0 } = Kit, N = D.NUM;
    const abas = [['painel', 'Hoje', 'o dia num painel'], ['aprova', 'Aprovações', 'o que espera um OK'], ['carrinho', 'Pedidos', 'grade e previsão'], ['balanca', 'Fechamento', 'pedido x colheita'], ['caminhao', 'Cargas', 'separação e romaneio'],
      ['loja', 'Entregas', 'canhoto e recusa'], ['fatura', 'Faturamento', 'fatura e NF-e'], ['dinheiro', 'A receber', 'títulos e baixa'], ['pessoas', 'Clientes', 'o jeito de cada loja']];
    const fio = [['carrinho', 'Pedido', `${N.pedido} pés`, 'segunda, 17:42'], ['balanca', 'Fechamento', `${N.atendido} pés`, `corte de ${D.FIO.corte.pes} pés de trio`], ['caminhao', 'Carga verde', 'parada 1', 'terça, 05:30'],
      ['loja', 'Entrega', `${N.entregue} pés`, '24 recusados'], ['fatura', 'Fatura', brl0(N.fatura), 'NF-e pela regra'], ['dinheiro', 'Recebido', '22/12', 'baixa do título']];
    el.innerHTML = `<div class="lay lay-top"><div class="lt-h"><div>${head('A proposta', 'Um item novo no menu. <em>O mesmo HidroLog.</em>')}</div>${beats(['Vendas no menu', 'O pedido percorre o sistema', 'Mesma equipe, mesmo login'])}</div>
      <div class="s3-nav">${Kit.app({ active: 'vendas' }, '').replace(Kit.cursorHtml, '')}<div class="s3-abas">${abas.map(a => `<div>${fa(a[0])}<b>${a[1]}</b><small>${a[2]}</small></div>`).join('')}</div></div>
      <div class="s3-fio"><div class="s3-col">${fa('muda')}<b>Colheita do HidroLog</b><small>as estufas dizem o que há para vender</small></div>
        <div class="s3-tr">${fio.map((f, i) => `<div class="s3-n">${fa(f[0])}<b>${f[1]}</b><em>${f[2]}</em><small>${f[3]}</small></div>${i < fio.length - 1 ? '<i class="s3-ar"></i>' : ''}`).join('')}</div></div>
      <div class="s3-cs">${[['chave', 'Mesmo login e mesmo celular', 'Inclusive a fila offline que os registros diários já usam.'], ['cracha', 'Permissões novas', 'Vendas, Expedição e Financeiro, como Estoque e Histórico hoje.'], ['regua', 'Feito na medida da operação', 'Cargas por cor, pés por caixa e prazo de cada rede.']]
        .map(c => `<div class="s3-c">${fa(c[0])}<span><b>${c[1]}</b>${c[2]}</span></div>`).join('')}</div></div>`;
  },
  anim(tl, el) {
    const K = Kit, { q, qa, step, rise } = K;
    K.railIn(tl, el, .1);
    step(tl, el, 0, .3);
    rise(tl, q(el, '.s3-nav .app'), .5);
    const v = qa(el, '.s3-nav .a-nav li')[4];
    K.cls(tl, v, 'brilho', 1.4);
    rise(tl, qa(el, '.s3-abas > div'), 1.6, { st: .07, y: 10 });
    step(tl, el, 1, 3.4);
    rise(tl, q(el, '.s3-col'), 3.5);
    qa(el, '.s3-n').forEach((n, i) => { rise(tl, n, 3.9 + i * .45); if (i) rise(tl, qa(el, '.s3-ar')[i - 1], 3.75 + i * .45, { y: 0, x: -10 }); });
    K.cls(tl, qa(el, '.s3-n')[1], 'liga', 6.6);
    step(tl, el, 2, 7.4);
    rise(tl, qa(el, '.s3-c'), 7.5, { st: .2 });
    tl.to({}, { duration: .1 }, 8.8);
  }
});
