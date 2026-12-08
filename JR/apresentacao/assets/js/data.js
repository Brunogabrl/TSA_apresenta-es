/* Massa de dados ILUSTRATIVA, única fonte de verdade para todas as cenas.
   Pessoas, fornecedores, códigos e valores são fictícios. */
window.D = (function () {
  const REQ = 'REQ-2026-0148', PC = 'PC-2026-0091', TRF = 'TRF-2026-0063';
  const P = {
    func: { nome: 'Rafael Souza', ini: 'RS', cargo: 'Operações' },
    gestor: { nome: 'Paulo Nogueira', ini: 'PN', cargo: 'Gestor da unidade' },
    compras: { nome: 'Ana Ribeiro', ini: 'AR', cargo: 'Departamento de compras' },
    gerencia: { nome: 'Helena Prado', ini: 'HP', cargo: 'Gerência' },
    almox: { nome: 'Jorge Lima', ini: 'JL', cargo: 'Almoxarifado central' },
    u2: { nome: 'Marina Alves', ini: 'MA', cargo: 'Unidade Operacional 02' }
  };
  const REQ_ITEM = {
    unidade: 'Unidade Operacional 01', depto: 'Operações', produto: 'Luvas de proteção',
    qtd: '20 pares', prioridade: 'Normal', just: 'Reposição de materiais operacionais'
  };
  const KANBAN = [
    { id: 'novas', nome: 'Novas solicitações', cards: [['0151', 'Disco de corte 7"', 'U. Op. 02', 'Manutenção', 'Normal', 'AR'], ['0152', 'Uniforme operacional', 'U. Op. 03', 'Operações', 'Baixa', 'MC']] },
    { id: 'analise', nome: 'Em análise', cards: [['0149', 'Sacos de ráfia', 'U. Op. 01', 'Operações', 'Normal', 'MC']] },
    { id: 'aprov', nome: 'Aguardando aprovação', cards: [['0146', 'Lona 6 x 4 m', 'U. Op. 03', 'Frota', 'Alta', 'AR']] },
    { id: 'cotacao', nome: 'Em cotação', cards: [['0144', 'Capacete de segurança', 'U. Op. 02', 'Operações', 'Normal', 'AR']] },
    { id: 'decisao', nome: 'Aguardando decisão', cards: [['0142', 'Filtro de ar', 'U. Op. 01', 'Frota', 'Alta', 'MC']] },
    { id: 'pedido', nome: 'Pedido realizado', cards: [['0139', 'Óleo hidráulico 20 L', 'U. Op. 02', 'Manutenção', 'Normal', 'AR']] },
    { id: 'entrega', nome: 'Aguardando entrega', cards: [['0136', 'Botina de segurança', 'U. Op. 03', 'Operações', 'Normal', 'MC']] },
    { id: 'concl', nome: 'Concluídas', cards: [['0131', 'Óculos de proteção', 'U. Op. 01', 'Operações', 'Normal', 'AR'], ['0128', 'Cinta de amarração', 'U. Op. 02', 'Frota', 'Baixa', 'MC']] }
  ];
  const FORNECEDORES = [
    { nome: 'Alfa Suprimentos', cat: 'EPI e segurança', contato: 'Lucas Prates', prazo: '5 dias', cond: '30 dias', compras: 14 },
    { nome: 'Beta EPI', cat: 'EPI e segurança', contato: 'Sônia Duarte', prazo: '9 dias', cond: 'À vista', compras: 6 },
    { nome: 'Gama Industrial', cat: 'EPI e ferramentas', contato: 'Vítor Campos', prazo: '6 dias', cond: '28 dias', compras: 21 },
    { nome: 'Delta Lubrificantes', cat: 'Óleos e fluidos', contato: 'Renata Paiva', prazo: '4 dias', cond: '30 dias', compras: 11 },
    { nome: 'Ômega Peças', cat: 'Manutenção', contato: 'Igor Teles', prazo: '7 dias', cond: '30/60 dias', compras: 9 },
    { nome: 'Sigma Embalagens', cat: 'Consumíveis', contato: 'Bianca Reis', prazo: '8 dias', cond: '28 dias', compras: 12 }
  ];
  const brl = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const PROPOSTAS = [
    { f: 'Alfa Suprimentos', unit: 18.90, frete: 35, prazo: '5 dias úteis', cond: '30 dias' },
    { f: 'Beta EPI', unit: 17.50, frete: 60, prazo: '9 dias úteis', cond: 'À vista' },
    { f: 'Gama Industrial', unit: 19.40, frete: 0, prazo: '6 dias úteis', cond: '28 dias', win: true }
  ].map(p => ({ ...p, sub: p.unit * 20, total: p.unit * 20 + p.frete }));
  const ESTOQUE = [
    { m: 'Luvas de proteção', u: 'par', disp: 12, res: 0, min: 30 },
    { m: 'Óculos de proteção', u: 'un', disp: 46, res: 0, min: 20 },
    { m: 'Capacete de segurança', u: 'un', disp: 18, res: 0, min: 15 },
    { m: 'Sacos de ráfia', u: 'un', disp: 640, res: 120, min: 300 },
    { m: 'Óleo hidráulico 20 L', u: 'bd', disp: 7, res: 0, min: 8 },
    { m: 'Botina de segurança', u: 'par', disp: 22, res: 0, min: 12 }
  ];
  const DASH = {
    kpis: [
      { k: 'Compras no período', v: 184320, fmt: 'brl0', ic: '' },
      { k: 'Solicitações pendentes', v: 23, ic: '' },
      { k: 'Pedidos em andamento', v: 14, ic: '' },
      { k: 'Fornecedores ativos', v: 38, ic: '' }
    ],
    mes: [['jun', 26.1], ['jul', 29.4], ['ago', 31.8], ['set', 27.6], ['out', 35.2], ['nov', 34.2]],
    unidade: [['Unidade Operacional 01', 62000], ['Unidade Operacional 02', 48000], ['Unidade Operacional 03', 41000], ['Demais unidades', 33320]],
    categoria: [['EPI e segurança', 58000], ['Manutenção', 46000], ['Óleos e fluidos', 39000], ['Consumíveis', 27000], ['Ferramentas', 14320]],
    forn: [['Gama Industrial', 21], ['Alfa Suprimentos', 14], ['Sigma Embalagens', 12], ['Delta Lubrificantes', 11]],
    abaixo: [['Filtro de ar', 3, 6, 'un'], ['Lona 6 x 4 m', 2, 4, 'un'], ['Óleo hidráulico 20 L', 7, 8, 'bd']]
  };
  return { REQ, PC, TRF, P, REQ_ITEM, KANBAN, FORNECEDORES, PROPOSTAS, ESTOQUE, DASH, brl };
})();
