/* Massa de dados ILUSTRATIVA e única fonte de verdade da apresentação.
   Tudo aqui é fictício: obras, pessoas, fornecedores, clientes e valores.
   Nada representa a construtora. Totais e saldos são calculados, nunca digitados,
   para que as telas de todas as cenas fechem entre si.
   Valores em reais; as séries mensais e os custos por categoria estão em milhares. */
window.D = (function () {
  const MESES = ['Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov'];
  const CATS = ['Fundação e estrutura', 'Alvenaria e vedação', 'Instalações', 'Acabamentos', 'Mão de obra', 'Equipamentos e apoio'];
  const sum = a => a.reduce((x, y) => x + y, 0);

  const OBRAS = [
    { id: 'A', cod: 'OB-01', nome: 'Obra Residencial A', tipo: 'Residencial', resp: 'Helena Prado', fis: 58,
      rec: 5250000,
      cOrc: [2520, 1092, 1260, 1680, 1428, 420], cReal: [1920, 640, 510, 230, 1040, 196], cComp: [340, 180, 420, 210, 188, 90],
      mRec: [700, 640, 820, 760, 900, 830], mDesp: [620, 680, 700, 740, 780, 720] },
    { id: 'B', cod: 'OB-02', nome: 'Obra Comercial B', tipo: 'Comercial', resp: 'Otávio Reis', fis: 68,
      rec: 3900000,
      cOrc: [1560, 676, 780, 1040, 884, 260], cReal: [1410, 520, 470, 180, 700, 152], cComp: [120, 130, 260, 520, 96, 70],
      mRec: [620, 540, 660, 600, 640, 560], mDesp: [540, 560, 520, 500, 480, 420] },
    { id: 'C', cod: 'OB-03', nome: 'Obra Industrial C', tipo: 'Industrial', resp: 'Tiago Nunes', fis: 27,
      rec: 4410000,
      cOrc: [4410, 1134, 1890, 2268, 2142, 756], cReal: [1860, 160, 190, 0, 980, 338], cComp: [1560, 260, 420, 0, 246, 160],
      mRec: [420, 380, 560, 540, 720, 700], mDesp: [320, 420, 520, 600, 720, 700] },
    { id: 'D', cod: 'OB-04', nome: 'Obra Residencial D', tipo: 'Residencial', resp: 'Lara Souza', fis: 91,
      rec: 3610000,
      cOrc: [1140, 494, 570, 760, 646, 190], cReal: [1180, 486, 540, 610, 520, 122], cComp: [0, 0, 30, 230, 90, 30],
      mRec: [440, 380, 420, 400, 460, 430], mDesp: [380, 360, 370, 400, 370, 340] }
  ];
  OBRAS.forEach(o => {
    o.orc = sum(o.cOrc) * 1000; o.real = sum(o.cReal) * 1000; o.comp = sum(o.cComp) * 1000;
    o.saldo = o.orc - o.real - o.comp;
    o.uso = (o.real + o.comp) / o.orc;
    o.res = o.rec - o.real;
    // Situação derivada do uso do orçamento
    o.status = o.saldo < 0 ? 'Acima do orçado' : o.uso >= .85 ? 'Em atenção' : 'Em andamento';
  });

  const TOT = {
    orc: sum(OBRAS.map(o => o.orc)), real: sum(OBRAS.map(o => o.real)), comp: sum(OBRAS.map(o => o.comp)), rec: sum(OBRAS.map(o => o.rec))
  };
  TOT.saldo = TOT.orc - TOT.real - TOT.comp;
  TOT.uso = (TOT.real + TOT.comp) / TOT.orc;

  const serie = (k, obra) => MESES.map((_, i) => sum((obra ? [obra] : OBRAS).map(o => o[k][i])));
  const obra = id => OBRAS.find(o => o.id === id);

  /* Contas: [documento, descrição, obra, vencimento, valor, já baixado] */
  const PAGAR = [
    ['CP-2291', 'Fornecedor Alfa · Concreto usinado', 'A', '10/11', 186000, 0],
    ['CP-2288', 'Fornecedor Beta · Aço CA-50', 'C', '12/11', 324500, 0],
    ['CP-2284', 'Fornecedor Gama · Material elétrico', 'B', '14/11', 92800, 40000],
    ['CP-2279', 'Fornecedor Delta · Esquadrias, parcela 2 de 4', 'D', '18/11', 68400, 0],
    ['CP-2276', 'Mão de obra · Medição de novembro', 'A', '20/11', 214000, 0],
    ['CP-2270', 'Fornecedor Épsilon · Locação de equipamentos', 'C', '22/11', 38600, 0]
  ].map(r => ({ doc: r[0], desc: r[1], obra: r[2], venc: r[3], valor: r[4], baixado: r[5], aberto: r[4] - r[5] }));
  const RECEBER = [
    ['CR-1184', 'Cliente Obra A · Medição 14', 'A', '08/11', 420000, 0],
    ['CR-1179', 'Cliente Obra B · Medição 09', 'B', '11/11', 286000, 120000],
    ['CR-1176', 'Cliente Obra C · Medição 06', 'C', '15/11', 540000, 0],
    ['CR-1171', 'Cliente Obra D · Medição 12', 'D', '25/11', 190000, 0]
  ].map(r => ({ doc: r[0], desc: r[1], obra: r[2], venc: r[3], valor: r[4], baixado: r[5], aberto: r[4] - r[5] }));
  TOT.pagar = sum(PAGAR.map(p => p.aberto));
  TOT.receber = sum(RECEBER.map(p => p.aberto));

  /* Contas bancárias e caixa: a soma é o resultado acumulado dos seis meses mais o saldo inicial */
  const CONTAS = [
    { nome: 'Conta operacional', sub: 'Pagamentos e fornecedores', saldo: 1214300 },
    { nome: 'Conta de recebimentos', sub: 'Medições e clientes', saldo: 486200 },
    { nome: 'Caixa de obras', sub: 'Pequenas despesas', saldo: 139500 }
  ];
  TOT.caixa = sum(CONTAS.map(c => c.saldo));
  const recMes = serie('mRec'), despMes = serie('mDesp');
  const saldoInicial = TOT.caixa - (sum(recMes) - sum(despMes)) * 1000;
  let acc = saldoInicial; const saldoMes = recMes.map((r, i) => (acc += (r - despMes[i]) * 1000));

  const P = {
    dir: { nome: 'Renata Lima', ini: 'RL', perfil: 'Diretoria' },
    fin: { nome: 'Caio Mendes', ini: 'CM', perfil: 'Financeiro' },
    eng: { nome: 'Helena Prado', ini: 'HP', perfil: 'Engenharia' },
    ges: { nome: 'Otávio Reis', ini: 'OR', perfil: 'Gestão de obras' },
    enc: { nome: 'Davi Rocha', ini: 'DR', perfil: 'Encarregado' },
    ope: { nome: 'Júlia Castro', ini: 'JC', perfil: 'Equipe operacional' }
  };

  /* A compra que atravessa a apresentação: da necessidade na obra ao relatório. */
  const QTD = 9000, PRECOS = [['Fornecedor Alfa', 5.90, 7], ['Fornecedor Beta', 5.40, 5], ['Fornecedor Gama', 5.65, 10]];
  const COTACOES = PRECOS.map(p => ({ forn: p[0], unit: p[1], prazo: p[2], total: p[1] * QTD }));
  const best = COTACOES.reduce((a, b) => (b.total < a.total ? b : a));
  const A = OBRAS[0];
  const COMPRA = {
    sc: 'SC-2026-0148', pc: 'PC-2026-0312', item: 'Aço CA-50, 10 mm', qtd: QTD, un: 'kg', obra: 'A', cat: CATS[0],
    solicitante: P.enc, aprovador: P.dir, alcada: 30000, forn: best.forn, unit: best.unit, prazo: best.prazo, total: best.total,
    parcelas: 3, parcela: best.total / 3, compAntes: A.comp, compDepois: A.comp + best.total,
    saldoAntes: A.saldo, saldoDepois: A.saldo - best.total
  };

  /* Estoque por obra: [código, material, unidade, mínimo por obra, {saldos}] */
  const MATERIAIS = [
    ['MT-010', 'Cimento CP-II, 50 kg', 'saco', 150, { A: 120, B: 340, C: 860, D: 40 }],
    ['MT-024', 'Aço CA-50, 10 mm', 'kg', 1000, { A: 1200, B: 2600, C: 7400, D: 300 }],
    ['MT-031', 'Bloco cerâmico 14 × 19 × 29', 'un', 4000, { A: 18400, B: 6200, C: 2400, D: 900 }],
    ['MT-045', 'Areia média', 'm³', 20, { A: 64, B: 38, C: 92, D: 12 }],
    ['MT-052', 'Cabo flexível 2,5 mm²', 'rolo', 30, { A: 86, B: 54, C: 140, D: 22 }]
  ].map(r => ({ cod: r[0], nome: r[1], un: r[2], min: r[3], saldo: r[4] }));

  const MOVS = [
    ['04/11', 'Saída', 'Bloco cerâmico 14 × 19 × 29', 'Obra Comercial B', '1.800 un'],
    ['03/11', 'Entrada', 'Cabo flexível 2,5 mm²', 'Obra Industrial C', '60 rolos'],
    ['31/10', 'Saída', 'Cimento CP-II, 50 kg', 'Obra Residencial A', '95 sacos']
  ];

  /* Perfis. 2: acesso total, 1: restrito às próprias obras ou à alçada, 0: sem acesso */
  const ACOES = ['Ver todas as obras', 'Custos da obra', 'Solicitar compra', 'Cotar', 'Aprovar compra', 'Lançar pagamento', 'Alterar orçamento', 'Relatórios gerenciais'];
  const PERFIS = [
    { nome: 'Diretoria', p: P.dir, a: [2, 2, 0, 0, 2, 0, 2, 2] },
    { nome: 'Financeiro', p: P.fin, a: [2, 2, 0, 2, 1, 2, 0, 2] },
    { nome: 'Engenharia', p: P.eng, a: [1, 1, 2, 0, 1, 0, 1, 1] },
    { nome: 'Gestão de obras', p: P.ges, a: [1, 1, 2, 1, 1, 0, 0, 1] },
    { nome: 'Encarregado', p: P.enc, a: [0, 0, 1, 0, 0, 0, 0, 0] },
    { nome: 'Equipe operacional', p: P.ope, a: [0, 0, 0, 0, 0, 0, 0, 0] }
  ];

  return { MESES, CATS, OBRAS, TOT, PAGAR, RECEBER, CONTAS, P, COTACOES, COMPRA, MATERIAIS, MOVS, ACOES, PERFIS, serie, obra, saldoMes, recMes, despMes, sum };
})();
