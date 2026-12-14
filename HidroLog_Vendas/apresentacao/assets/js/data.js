/* Massa de dados ilustrativa: a única fonte dos números da apresentação.
   Lojas, redes, pessoas, quantidades, preços e datas são FICTÍCIOS. O formato (pedido por loja em grade,
   cargas por cor, pés por caixa, falta no fechamento) segue a operação de uma fazenda hidropônica que
   vende para redes de supermercado. Altere aqui: as telas recalculam. */
window.D = (function () {
  const sum = a => a.reduce((x, y) => x + y, 0);
  const r2 = v => Math.round(v * 100) / 100;

  const HOJE = { dia: 'Terça', data: '01/12/2026', ontem: 'Segunda, 30/11/2026' };

  /* Pessoas (fictícias) e perfis no HidroLog */
  const P = {
    ges: { nome: 'Gestão', ini: 'G', perfil: 'Dono da conta' },
    com: { nome: 'Bianca', ini: 'B', perfil: 'Vendas' },
    exp: { nome: 'Caio', ini: 'C', perfil: 'Expedição' },
    fin: { nome: 'Renata', ini: 'R', perfil: 'Financeiro' }
  };

  /* Produtos de venda: pés por caixa e preço por pé (ilustrativo) */
  const PROD = [
    ['cre', 'Crespa', 12, 2.2], ['lis', 'Lisa', 16, 2.2], ['ame', 'Americana', 10, 2.6], ['rox', 'Roxa', 16, 2.4],
    ['ruc', 'Rúcula', 30, 2.1], ['mim', 'Mimosa', 16, 2.4], ['agr', 'Agrião', 16, 2.3], ['tri', 'Trio', 12, 3.2],
    ['coe', 'Coentro', 30, 1.8], ['ceb', 'Cebolinha', 30, 1.8], ['sal', 'Salsa', 30, 1.8], ['hor', 'Hortelã', 20, 2.0]
  ].map(p => ({ id: p[0], nome: p[1], div: p[2], preco: p[3] }));
  const prod = id => PROD.find(p => p.id === id);
  const GRADE = ['cre', 'lis', 'ame', 'rox', 'ruc', 'mim', 'tri', 'coe', 'hor'];

  /* Redes e prazos de pagamento (ilustrativos) */
  const REDES = {
    sol: { nome: 'Rede Sol Nascente', prazo: 21 }, hor: { nome: 'Atacado Horizonte', prazo: 28 },
    alv: { nome: 'Mercado Alvorada', prazo: 28 }, bom: { nome: 'Supermercado Bom Lugar', prazo: 14 },
    mar: { nome: 'Hiper Maré Alta', prazo: 30 }, ind: { nome: 'Independentes', prazo: 7 }
  };

  /* Cargas por cor, como a equipe já chama; capacidade em caixas */
  const CARGAS = [
    { id: 'verde', nome: 'Carga verde', resp: 'Caio', cap: 200, cor: 'verde', saida: '05:30' },
    { id: 'azul', nome: 'Carga azul', resp: 'Rafael', cap: 160, cor: 'azul', saida: '05:45' },
    { id: 'vermelha', nome: 'Carga vermelha', resp: 'Júlia', cap: 220, cor: 'vermelha', saida: '06:00' },
    { id: 'amarela', nome: 'Carga amarela', resp: 'Marcos', cap: 120, cor: 'amarela', saida: '06:15' }
  ];

  /* Lojas: [rede, nome, carga, porte]. O porte multiplica a quantidade base. */
  const LOJAS = [
    ['sol', 'Sol Nascente Itapuã', 'verde', 0], ['hor', 'Horizonte Camaçari', 'verde', 1.4], ['sol', 'Sol Nascente Stella Maris', 'verde', .8],
    ['hor', 'Horizonte Lauro', 'verde', 1.1], ['bom', 'Bom Lugar Piatã', 'verde', .7], ['ind', 'Restaurante Mandacaru', 'verde', .4], ['sol', 'Sol Nascente Lauro', 'verde', .9],
    ['alv', 'Alvorada Barra', 'azul', 1], ['alv', 'Alvorada Graça', 'azul', .8], ['alv', 'Alvorada Canela', 'azul', .6], ['mar', 'Maré Alta Ondina', 'azul', 1.2],
    ['mar', 'Maré Alta Rio Vermelho', 'azul', .9], ['ind', 'Café Varanda', 'azul', .3],
    ['sol', 'Sol Nascente Pituba', 'vermelha', 1.3], ['sol', 'Sol Nascente Imbuí', 'vermelha', 1], ['sol', 'Sol Nascente Paralela', 'vermelha', 1.2],
    ['hor', 'Horizonte Pirajá', 'vermelha', .9], ['hor', 'Horizonte Brotas', 'vermelha', .8], ['alv', 'Alvorada Horto', 'vermelha', .7],
    ['bom', 'Bom Lugar Patamares', 'vermelha', 1], ['bom', 'Bom Lugar Vilas', 'vermelha', .6],
    ['hor', 'Horizonte Cajazeiras', 'amarela', 1.1], ['ind', 'Empório Jardim', 'amarela', .5], ['ind', 'Hortifruti Boa Safra', 'amarela', .8],
    ['ind', 'Cantina Dona Lia', 'amarela', .3], ['ind', 'Quitanda do Bairro', 'amarela', .4]
  ];
  const BASE = { cre: 48, lis: 16, ame: 20, rox: 16, ruc: 30, mim: 16, agr: 16, tri: 24, coe: 30, ceb: 30, sal: 15, hor: 20 };

  /* O fio condutor: o pedido da Sol Nascente Itapuã para terça */
  const FIO = {
    loja: 'Sol Nascente Itapuã', itens: { cre: 72, ame: 20, ruc: 30, mim: 16, tri: 24, coe: 30, ceb: 30, hor: 20 },
    hora: '17:42', canal: 'Portal do cliente', recusa: { id: 'cre', pes: 24, motivo: 'Avaria no transporte' },
    corte: { id: 'tri', pes: 2 }, entrega: '07:48', parada: 1, vence: '22/12/2026', pago: '22/12/2026 10:05'
  };

  let seed = 11;
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const PEDIDOS = LOJAS.map(([rede, nome, carga, porte], i) => {
    let itens;
    if (nome === FIO.loja) itens = Object.assign({}, FIO.itens);
    else {
      itens = {};
      PROD.forEach(p => {
        if (rnd() < .28) return;
        const meio = p.div / 2, q = Math.max(meio, Math.round(BASE[p.id] * porte * (.7 + rnd() * .6) / meio) * meio);
        itens[p.id] = q;
      });
    }
    const pes = sum(Object.values(itens));
    const cx = sum(Object.entries(itens).map(([k, v]) => v / prod(k).div));
    return { id: i + 1, rede, nome, carga, itens, pes, cx, valor: r2(sum(Object.entries(itens).map(([k, v]) => v * prod(k).preco))) };
  });
  const ped = nome => PEDIDOS.find(p => p.nome === nome);
  CARGAS.forEach(c => { const L = PEDIDOS.filter(p => p.carga === c.id); c.lojas = L.length; c.pes = sum(L.map(p => p.pes)); c.cx = sum(L.map(p => p.cx)); });
  const totalProd = id => sum(PEDIDOS.map(p => p.itens[id] || 0));
  const TOT = { lojas: PEDIDOS.length, pes: sum(PEDIDOS.map(p => p.pes)), cx: sum(PEDIDOS.map(p => p.cx)), valor: sum(PEDIDOS.map(p => p.valor)) };

  /* Fechamento: o disponível vem das colheitas lançadas no HidroLog (ilustrativo) */
  const FALTA_PCT = { tri: .9, agr: .86 };
  const FECH = PROD.map(p => {
    const pedido = totalProd(p.id);
    const disp = FALTA_PCT[p.id] ? Math.floor(pedido * FALTA_PCT[p.id]) : pedido + Math.round(pedido * .06);
    return { id: p.id, nome: p.nome, pedido, disp, falta: Math.max(0, pedido - disp) };
  }).filter(f => f.pedido);
  const corteProp = id => {
    const f = FECH.find(x => x.id === id), L = PEDIDOS.filter(p => p.itens[id]);
    const v = L.map(p => Math.floor(p.itens[id] * f.disp / f.pedido));
    let sobra = f.disp - sum(v);
    L.map((p, k) => [p.itens[id], k]).sort((a, b) => b[0] - a[0]).forEach(([, k]) => { if (sobra > 0) { v[k]++; sobra--; } });
    return L.map((p, k) => ({ loja: p.nome, id: p.id, pediu: p.itens[id], vai: v[k] }));
  };

  FIO.corte.pes = (c => c.pediu - c.vai)(corteProp(FIO.corte.id).find(x => x.loja === FIO.loja));

  /* Os quatro números do pedido do fio condutor */
  const fio = ped(FIO.loja);
  const NUM = (() => {
    const pedido = fio.pes, atendido = pedido - FIO.corte.pes, entregue = atendido - FIO.recusa.pes;
    const itensEnt = Object.assign({}, fio.itens); itensEnt.tri -= FIO.corte.pes; itensEnt.cre -= FIO.recusa.pes;
    const fatura = r2(sum(Object.entries(itensEnt).map(([k, v]) => v * prod(k).preco)));
    return { pedido, atendido, entregue, fatura, itensEnt };
  })();

  /* Faturamento e contas a receber (ilustrativo) */
  const venc = dias => { const d = 1 + dias; return d > 31 ? String(d - 31).padStart(2, '0') + '/01' : String(d).padStart(2, '0') + '/12'; };
  const TITULOS = PEDIDOS.map(p => ({
    fat: 'F-0112-' + String(p.id).padStart(3, '0'), loja: p.nome, rede: p.rede,
    valor: p.nome === FIO.loja ? NUM.fatura : p.valor, venc: venc(REDES[p.rede].prazo), sit: 'A vencer'
  }));
  [['Alvorada Graça', 412.8, '24/11'], ['Maré Alta Ondina', 688.4, '27/11'], ['Quitanda do Bairro', 96.5, '24/11'], ['Bom Lugar Vilas', 254.1, '28/11']]
    .forEach(([loja, valor, v], k) => { const p = ped(loja); TITULOS.push({ fat: 'F-' + v.replace('/', '') + '-' + String(80 + k), loja, rede: p.rede, valor, venc: v, sit: 'Vencido' }); });
  const RECEBER = Object.keys(REDES).map(r => {
    const t = TITULOS.filter(x => x.rede === r);
    const vencido = sum(t.filter(x => x.sit === 'Vencido').map(x => x.valor)), aberto = sum(t.map(x => x.valor));
    return { id: r, rede: REDES[r].nome, prazo: REDES[r].prazo, titulos: t.length, aberto: r2(aberto), vencido: r2(vencido), avencer: r2(aberto - vencido) };
  }).filter(r => r.titulos);

  /* Sugestão de pedido: crespa da Sol Nascente Itapuã às terças (semanas anteriores ilustrativas) */
  const PREV = { semanas: ['13/10', '20/10', '27/10', '03/11', '10/11', '17/11', '24/11', '01/12'], vals: [60, 72, 66, 72, 84, 72, 66, 72] };
  const med = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  PREV.base = PREV.vals.slice(-6); PREV.sug = med(PREV.base); PREV.min = Math.min(...PREV.base); PREV.max = Math.max(...PREV.base);

  /* O jeito de pedir da Sol Nascente Itapuã: as últimas 6 terças, por produto (ilustrativo).
     A sugestão é a mediana de cada produto; produto que parou de vir sai da sugestão e vira alerta. */
  const HIST = {
    semanas: PREV.semanas.slice(-6),
    itens: { cre: PREV.vals.slice(-6), ame: [20, 20, 30, 20, 20, 20], ruc: [30, 30, 30, 45, 30, 30], mim: [16, 16, 8, 16, 16, 16],
      tri: [24, 24, 24, 24, 36, 24], coe: [30, 15, 30, 30, 30, 30], ceb: [30, 30, 30, 30, 30, 30], hor: [20, 20, 10, 20, 20, 20], rox: [16, 16, 16, 0, 0, 0] }
  };
  const parou = v => { let n = 0; for (let i = v.length - 1; i >= 0 && !v[i]; i--) n++; return n; };
  const CLI = (() => {
    const L = Object.entries(HIST.itens).map(([id, v]) => ({ id, v, sug: parou(v) ? 0 : med(v), min: Math.min(...v.filter(Boolean)), max: Math.max(...v), parou: parou(v) }));
    const sug = L.filter(x => x.sug), pes = sum(sug.map(x => x.sug)), cx = sum(sug.map(x => x.sug / prod(x.id).div));
    const valor = r2(sum(sug.map(x => x.sug * prod(x.id).preco)));
    const irmas = PEDIDOS.filter(p => p.rede === 'sol' && p.nome !== FIO.loja);
    const nunca = PROD.filter(p => !HIST.itens[p.id]).map(p => ({ id: p.id, n: irmas.filter(x => x.itens[p.id]).length })).sort((a, b) => b.n - a.n)[0];
    return { loja: FIO.loja, para: '08/12', L, pes, cx, valor, irmas: irmas.length, nunca, parado: L.find(x => x.parou) };
  })();

  /* Lista de aprovação: o que o sistema preparou e espera um OK da equipe (ilustrativo) */
  const fatSol = TITULOS.filter(t => t.rede === 'sol' && t.sit === 'A vencer');
  const vencidos = TITULOS.filter(t => t.sit === 'Vencido');
  const APROV = [
    { id: 'sug', icone: 'tendencia', tipo: 'Sugestão de pedido', quem: FIO.loja, txt: `${CLI.pes} pés em ${CLI.cx} caixas para terça, ${CLI.para}, pela mediana das últimas 6 terças.`, ok: 'Aprovar e enviar',
      msg: `*Sugestão de pedido para terça, ${CLI.para}*\nOlá, ${FIO.loja}. Pelo seu histórico, sugerimos ${CLI.pes} pés em ${CLI.cx} caixas: crespa 6 cx, americana 2 cx, trio 2 cx e mais 5 itens.`, botoes: ['Confirmar pedido', 'Ajustar no portal'] },
    { id: 'fora', icone: 'alerta', tipo: 'Pedido fora do normal', quem: 'Maré Alta Ondina', txt: 'Pediu 30 caixas de rúcula para terça, 08/12. O normal dela é 1 caixa. Pode ter digitado caixas no lugar de pés.', ok: 'Perguntar à loja',
      msg: '*Confirmação de pedido*\nOlá, Maré Alta Ondina. O pedido de terça, 08/12, veio com 30 caixas de rúcula (900 pés). Está correto?', botoes: ['Sim, está certo', 'Corrigir'] },
    { id: 'pag', icone: 'fatura', tipo: 'Dados de pagamento', quem: REDES.sol.nome, txt: `Hoje é dia de faturar a rede: ${fatSol.length} faturas, ${'R$ ' + sum(fatSol.map(t => t.valor)).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}, vencimento ${fatSol[0].venc}. Encaminhar ao financeiro da rede?`, ok: 'Aprovar e enviar',
      msg: `*Faturas de 01/12*\nOlá, financeiro da ${REDES.sol.nome}. Seguem as ${fatSol.length} faturas de hoje, com vencimento em ${fatSol[0].venc}, e os dados para pagamento.`, anexo: ['pdf', 'Faturas de 01/12', fatSol.length + ' arquivos'] },
    { id: 'venc', icone: 'relogio', tipo: 'Lembrete de vencimento', quem: vencidos.length + ' lojas', txt: `${vencidos.length} faturas vencidas, ${'R$ ' + r2(sum(vencidos.map(t => t.valor))).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}. Um lembrete para cada loja, com o boleto atualizado.`, ok: 'Enviar lembretes',
      msg: '*Lembrete de pagamento*\nOlá, Alvorada Graça. A fatura F-2411-80 de R$ 412,80 venceu em 24/11. Segue o boleto atualizado.', anexo: ['pdf', 'Boleto F-2411-80', 'R$ 412,80'] }
  ];

  /* Venda prevista x colheita prevista: crespa, próximas 6 terças (ilustrativo).
     A venda prevista é a soma das sugestões das lojas; a colheita vem dos lotes em produção. */
  const PLANO = { semanas: ['08/12', '15/12', '22/12', '29/12', '05/01', '12/01'], venda: totalProd('cre'), colheita: [1080, 980, 820, 1010, 880, 990] };

  /* Rastreio do lote: de onde veio a crespa da Itapuã (ilustrativo) */
  const LOTE = { cod: 'L-2026-0412', cultura: 'Crespa', estufa: 'Estufa 12', semeio: '15/10', berc: '29/10', colheita: '30/11', mudas: 480, colhidos: 432,
    destinos: [['Sol Nascente Itapuã', 72], ['Horizonte Camaçari', 84], ['Sol Nascente Pituba', 72], ['Alvorada Barra', 48], ['Maré Alta Ondina', 60], ['Bom Lugar Patamares', 48]] };

  /* Painel do dono: últimas 8 semanas (ilustrativo) */
  const SEMANAS = ['13/10', '20/10', '27/10', '03/11', '10/11', '17/11', '24/11', '01/12'];
  const PAINEL = {
    vendas: [16.2, 17.1, 16.8, 18.4, 19.0, 18.2, 19.6, 20.1], atend: [.94, .95, .93, .96, .97, .95, .96, .97],
    recusa: [['Avaria no transporte', 96], ['Produto fora do padrão', 58], ['Loja sem espaço', 34], ['Pedido errado', 12]]
  };

  /* WhatsApp oficial (Cloud API): mensagens de modelo aprovadas pela Meta */
  const WA = {
    pedido: `*Pedido recebido*\nOlá, Sol Nascente Itapuã. Recebemos o seu pedido para terça, 01/12: ${fio.pes} pés em ${Math.round(fio.cx)} caixas.`,
    saida: '*Saiu para entrega*\nA carga verde saiu às 05:30. Previsão de chegada entre 07:00 e 08:30.',
    entregue: `*Entregue*\nEntrega feita às 07:48. ${NUM.entregue} pés recebidos e ${FIO.recusa.pes} recusados por avaria. Canhoto em anexo.`,
    cobranca: '*Lembrete de pagamento*\nA fatura F-2411-80 de R$ 412,80 venceu em 24/11. Segue o boleto atualizado.'
  };

  const STATUS_CLS = {
    'Recebido': 'azul', 'Confirmado': 'verde', 'Na rua': 'azul', 'Pronta': 'verde', 'Separando': 'ambar', 'Entregue': 'verde',
    'Falta': 'vermelho', 'Atende': 'verde', 'A faturar': 'azul', 'Faturado': 'verde', 'A vencer': 'azul', 'Vencido': 'vermelho', 'Pago': 'verde',
    'Recusa parcial': 'ambar', 'Pendente': 'ambar', 'Enviado': 'verde', 'Respondeu': 'azul', 'Extra': 'azul', 'Doação': 'cinza', 'Autorizada': 'verde'
  };

  return { sum, r2, HOJE, P, PROD, prod, GRADE, REDES, CARGAS, LOJAS, FIO, PEDIDOS, ped, totalProd, TOT, FECH, corteProp, NUM, TITULOS, RECEBER, PREV, HIST, CLI, APROV, PLANO, LOTE, SEMANAS, PAINEL, WA, STATUS_CLS };
})();
