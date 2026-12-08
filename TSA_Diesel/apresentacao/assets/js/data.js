/* Massa de dados ILUSTRATIVA e única fonte de verdade da apresentação.
   Tudo aqui é fictício: empresas, pessoas, placas, CNPJs, peças, fabricantes, fornecedores e valores.
   Nada representa a oficina do cliente. Totais, saldos e indicadores são calculados a partir da origem,
   para que as telas de todas as cenas fechem entre si.

   O fio da apresentação: o Volvo FH 540 da Transportadora Horizonte Logística entra na oficina
   em 16/11/2026 com 450.318 km e vira a OS 00251. A data de "hoje" nas telas gerenciais é 25/11/2026. */
window.D = (function () {
  const sum = a => a.reduce((x, y) => x + y, 0);
  const r2 = v => Math.round(v * 100) / 100;
  const HOJE = '25/11/2026';

  /* CNPJ fictício com dígito verificador válido */
  const cnpj = base => {
    const d = base.split('').map(Number);
    const dv = w => { const s = sum(d.map((x, i) => x * w[i])) % 11; return s < 2 ? 0 : 11 - s; };
    d.push(dv([5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2])); d.push(dv([6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]));
    const s = d.join('');
    return `${s.slice(0, 2)}.${s.slice(2, 5)}.${s.slice(5, 8)}/${s.slice(8, 12)}-${s.slice(12)}`;
  };

  /* ---------- Equipe ---------- */
  const P = {
    ges: { nome: 'Ricardo Mota', ini: 'RM', perfil: 'Gestão' },
    con: { nome: 'Marcos Vieira', ini: 'MV', perfil: 'Consultor técnico' },
    che: { nome: 'Roberto Almeida', ini: 'RA', perfil: 'Chefe de oficina' },
    est: { nome: 'Juliana Martins', ini: 'JM', perfil: 'Estoque e compras' },
    fin: { nome: 'Carla Nogueira', ini: 'CN', perfil: 'Financeiro' }
  };
  /* Mecânicos: horas disponíveis e apontadas em novembro (até 25/11) */
  const MEC = [
    { id: 'AL', nome: 'Anderson Lima', esp: 'Motor e injeção', disp: 152, apont: 141 },
    { id: 'FS', nome: 'Fábio Santos', esp: 'Freios e suspensão', disp: 152, apont: 132 },
    { id: 'TS', nome: 'Tiago Souza', esp: 'Motor e cabeçote', disp: 152, apont: 137 },
    { id: 'DR', nome: 'Diego Rocha', esp: 'Elétrica e eletrônica', disp: 152, apont: 119 },
    { id: 'PH', nome: 'Paulo Henrique', esp: 'Câmbio e embreagem', disp: 152, apont: 126 },
    { id: 'WC', nome: 'Wesley Costa', esp: 'Auxiliar mecânico', disp: 152, apont: 98 }
  ];
  MEC.forEach(m => { m.prod = m.apont / m.disp; });
  const mec = id => MEC.find(m => m.id === id);

  /* ---------- Clientes e frotas ---------- */
  const CLIENTES = [
    { id: 'HZ', nome: 'Transportadora Horizonte Logística', curto: 'Horizonte Logística', seg: 'Transportadora · carga fracionada e lotação', doc: cnpj('412875530001'), cidade: 'Camaçari · BA', desde: '2019',
      contatos: [['Sérgio Paiva', 'Gerente de frota', '(71) 98•••-4410', 'wa'], ['Fernanda Reis', 'Financeiro', '(71) 3•••-2280', ''], ['Edson Carvalho', 'Motorista líder', '(71) 99•••-1873', 'wa']],
      tabela: 'Frotista A · peças −6%', prazo: '28 dias', limite: 40000, consultor: P.con.nome, ticket: 5120, os12: 38, ultima: '18/11/2026' },
    { id: 'RV', nome: 'Rodoverde Transportes', curto: 'Rodoverde Transportes', seg: 'Transportadora · granéis', doc: cnpj('287416900001'), cidade: 'Feira de Santana · BA', desde: '2021',
      contatos: [['Luana Matos', 'Coordenadora de manutenção', '(75) 98•••-3391', 'wa'], ['Otávio Brito', 'Diretor', '(75) 99•••-0442', '']],
      tabela: 'Frotista A · peças −6%', prazo: '21 dias', limite: 30000, consultor: P.con.nome, ticket: 6380, os12: 24, ultima: '20/11/2026' },
    { id: 'PA', nome: 'Construtora Pedra Alta', curto: 'Pedra Alta', seg: 'Construção · basculantes e betoneiras', doc: cnpj('153098220001'), cidade: 'Lauro de Freitas · BA', desde: '2022',
      contatos: [['Gilson Prado', 'Encarregado de equipamentos', '(71) 98•••-7120', 'wa']],
      tabela: 'Padrão', prazo: '3 parcelas', limite: 25000, consultor: P.con.nome, ticket: 4210, os12: 15, ultima: '19/11/2026' },
    { id: 'EL', nome: 'Expresso Litoral Cargas', curto: 'Expresso Litoral', seg: 'Transportadora · refrigerados', doc: cnpj('398210450001'), cidade: 'Salvador · BA', desde: '2020',
      contatos: [['Renan Dias', 'Supervisor de frota', '(71) 99•••-5536', 'wa']],
      tabela: 'Padrão', prazo: '14 dias', limite: 20000, consultor: P.con.nome, ticket: 4870, os12: 19, ultima: '12/11/2026' },
    { id: 'AS', nome: 'Agro Serra Azul', curto: 'Agro Serra Azul', seg: 'Agronegócio · escoamento de safra', doc: cnpj('224567810001'), cidade: 'Luís Eduardo Magalhães · BA', desde: '2023',
      contatos: [['Patrícia Lemos', 'Compradora', '(77) 98•••-6604', 'wa']],
      tabela: 'Padrão', prazo: '21 dias', limite: 20000, consultor: P.con.nome, ticket: 3940, os12: 11, ultima: '17/11/2026' },
    { id: 'JC', nome: 'José Carlos Andrade', curto: 'José Carlos Andrade', seg: 'Caminhoneiro autônomo', doc: 'CPF •••.482.317-••', cidade: 'Alagoinhas · BA', desde: '2024',
      contatos: [['José Carlos Andrade', 'Proprietário', '(75) 99•••-2058', 'wa']],
      tabela: 'Padrão', prazo: 'À vista ou 3×', limite: 8000, consultor: P.con.nome, ticket: 2860, os12: 6, ultima: '21/11/2026' }
  ];
  const cli = id => CLIENTES.find(c => c.id === id);

  /* Veículos: placas e chassis fictícios. kmDia = média de rodagem calculada pelas visitas */
  const VEICULOS = [
    { id: 'v1', cli: 'HZ', frota: '107', placa: 'RTB4E21', marca: 'Volvo', modelo: 'FH 540', tracao: '6x4', ano: '2021/2021', tipo: 'Cavalo mecânico', motor: 'D13 · 540 cv', cambio: 'I-Shift 12 marchas', chassi: '9BV•••••••••8841', km: 451876, kmDia: 220, prox: 'Troca de óleo e filtros do motor', proxKm: 481540, situ: 'Em operação' },
    { id: 'v2', cli: 'HZ', frota: '102', placa: 'QKM2B87', marca: 'Volvo', modelo: 'FH 540', tracao: '6x4', ano: '2020/2020', tipo: 'Cavalo mecânico', motor: 'D13 · 540 cv', cambio: 'I-Shift 12 marchas', chassi: '9BV•••••••••2207', km: 498420, kmDia: 290, prox: 'Revisão de 500 mil km', proxKm: 500000, situ: 'Em operação' },
    { id: 'v3', cli: 'HZ', frota: '088', placa: 'PJX7C33', marca: 'Scania', modelo: 'R450', tracao: '6x2', ano: '2019/2019', tipo: 'Cavalo mecânico', motor: 'DC13 · 450 cv', cambio: 'Opticruise 12 marchas', chassi: '9BS•••••••••5130', km: 612904, kmDia: 260, prox: 'Freios: lonas traseiras', proxKm: 620000, situ: 'Na oficina' },
    { id: 'v4', cli: 'HZ', frota: '115', placa: 'SDA1A09', marca: 'Mercedes-Benz', modelo: 'Actros 2651', tracao: '6x4', ano: '2022/2022', tipo: 'Cavalo mecânico', motor: 'OM 471 · 510 cv', cambio: 'PowerShift 12 marchas', chassi: '9BM•••••••••7714', km: 287115, kmDia: 230, prox: 'Troca de óleo e filtros', proxKm: 292000, situ: 'Em operação' },
    { id: 'v5', cli: 'HZ', frota: '071', placa: 'OUV5D64', marca: 'Volkswagen', modelo: 'Constellation 24.280', tracao: '6x2', ano: '2018/2018', tipo: 'Caminhão rígido · baú', motor: 'MAN D08 · 280 cv', cambio: 'Manual 16 marchas', chassi: '953•••••••••0392', km: 701552, kmDia: 180, prox: 'Embreagem: inspeção', proxKm: 705000, situ: 'Em operação' },
    { id: 'v6', cli: 'HZ', frota: '090', placa: 'PLN3F12', marca: 'Volvo', modelo: 'FH 460', tracao: '6x2', ano: '2019/2019', tipo: 'Cavalo mecânico', motor: 'D13 · 460 cv', cambio: 'I-Shift 12 marchas', chassi: '9BV•••••••••6650', km: 655230, kmDia: 240, prox: 'Troca de óleo e filtros', proxKm: 664000, situ: 'Em operação' },
    { id: 'v7', cli: 'HZ', frota: '104', placa: 'QRF8G45', marca: 'Scania', modelo: 'R450', tracao: '6x2', ano: '2021/2021', tipo: 'Cavalo mecânico', motor: 'DC13 · 450 cv', cambio: 'Opticruise 12 marchas', chassi: '9BS•••••••••9902', km: 402780, kmDia: 250, prox: 'Troca de óleo e filtros', proxKm: 408000, situ: 'Em operação' },
    { id: 'v8', cli: 'RV', frota: '21', placa: 'RVD0H47', marca: 'Volvo', modelo: 'FH 460', tracao: '6x2', ano: '2020/2020', tipo: 'Cavalo mecânico', motor: 'D13 · 460 cv', cambio: 'I-Shift 12 marchas', chassi: '9BV•••••••••3318', km: 544100, kmDia: 270, prox: 'Cabeçote: retífica em andamento', proxKm: 560000, situ: 'Na oficina' },
    { id: 'v9', cli: 'RV', frota: '14', placa: 'QWE6J20', marca: 'Scania', modelo: 'R450', tracao: '6x4', ano: '2018/2018', tipo: 'Cavalo mecânico', motor: 'DC13 · 450 cv', cambio: 'Opticruise 12 marchas', chassi: '9BS•••••••••1174', km: 788320, kmDia: 260, prox: 'Freios: revisão', proxKm: 795000, situ: 'Em operação' },
    { id: 'v10', cli: 'RV', frota: '25', placa: 'SKT9A31', marca: 'Mercedes-Benz', modelo: 'Actros 2651', tracao: '6x4', ano: '2023/2023', tipo: 'Cavalo mecânico', motor: 'OM 471 · 510 cv', cambio: 'PowerShift 12 marchas', chassi: '9BM•••••••••4021', km: 198400, kmDia: 240, prox: 'Troca de óleo e filtros', proxKm: 200000, situ: 'Em operação' },
    { id: 'v11', cli: 'PA', frota: 'BT-03', placa: 'PQA4C18', marca: 'Volkswagen', modelo: 'Constellation 31.330', tracao: '6x4', ano: '2017/2017', tipo: 'Basculante', motor: 'MAN D08 · 330 cv', cambio: 'Manual 16 marchas', chassi: '953•••••••••6612', km: 392740, kmDia: 160, prox: 'Embreagem em execução', proxKm: 400000, situ: 'Na oficina' },
    { id: 'v12', cli: 'PA', frota: 'BT-05', placa: 'RBC2E90', marca: 'Mercedes-Benz', modelo: 'Axor 3344', tracao: '6x4', ano: '2019/2019', tipo: 'Basculante', motor: 'OM 457 · 440 cv', cambio: 'Manual 16 marchas', chassi: '9BM•••••••••8830', km: 255610, kmDia: 140, prox: 'Freios: diagnóstico', proxKm: 260000, situ: 'Na oficina' },
    { id: 'v13', cli: 'EL', frota: '33', placa: 'QOP7B52', marca: 'Mercedes-Benz', modelo: 'Actros 2546', tracao: '6x2', ano: '2021/2021', tipo: 'Cavalo mecânico', motor: 'OM 471 · 456 cv', cambio: 'PowerShift 12 marchas', chassi: '9BM•••••••••5590', km: 366200, kmDia: 280, prox: 'Suspensão em conferência', proxKm: 380000, situ: 'Na oficina' },
    { id: 'v14', cli: 'EL', frota: '41', placa: 'SFG3D76', marca: 'Mercedes-Benz', modelo: 'Atego 2430', tracao: '6x2', ano: '2022/2022', tipo: 'Caminhão rígido · refrigerado', motor: 'OM 926 · 286 cv', cambio: 'Manual 9 marchas', chassi: '9BM•••••••••2264', km: 214880, kmDia: 200, prox: 'Arrefecimento: diagnóstico', proxKm: 220000, situ: 'Na oficina' },
    { id: 'v15', cli: 'AS', frota: '07', placa: 'PZX1F43', marca: 'Volvo', modelo: 'FM 440', tracao: '6x4', ano: '2018/2018', tipo: 'Cavalo mecânico', motor: 'D13 · 440 cv', cambio: 'I-Shift 12 marchas', chassi: '9BV•••••••••0187', km: 612050, kmDia: 230, prox: 'Elétrica: aguardando peça', proxKm: 620000, situ: 'Na oficina' },
    { id: 'v16', cli: 'AS', frota: '09', placa: 'QAS5H28', marca: 'Volkswagen', modelo: 'Constellation 24.280', tracao: '6x2', ano: '2020/2020', tipo: 'Caminhão rígido · graneleiro', motor: 'MAN D08 · 280 cv', cambio: 'Manual 16 marchas', chassi: '953•••••••••7745', km: 301470, kmDia: 170, prox: 'Troca de óleo e filtros', proxKm: 306000, situ: 'Em operação' },
    { id: 'v17', cli: 'JC', frota: '', placa: 'OJC6E05', marca: 'Scania', modelo: 'R450', tracao: '6x2', ano: '2017/2017', tipo: 'Cavalo mecânico', motor: 'DC13 · 450 cv', cambio: 'Opticruise 12 marchas', chassi: '9BS•••••••••3356', km: 902118, kmDia: 240, prox: 'Injeção: orçamento enviado', proxKm: 910000, situ: 'Na oficina' }
  ];
  VEICULOS.forEach(v => { v.nome = `${v.marca} ${v.modelo}`; });
  const veic = id => VEICULOS.find(v => v.id === id);
  const frota = c => VEICULOS.filter(v => v.cli === c);

  /* ---------- A OS do fio condutor ---------- */
  const V = veic('v1');
  const OS = {
    n: '00251', cli: 'HZ', veic: 'v1', km: 450318, kmSaida: 450336,
    entrada: '16/11/2026 07:52', entrega: '18/11/2026 10:30', consultor: P.con, chefe: P.che,
    mecanicos: ['AL', 'FS'],
    reclamacao: 'Perda de potência em subida, fumaça escura na aceleração e consumo acima do normal. Ar do freio demora a aliviar na carreta.',
    defeitos: ['Luz de falha do motor acesa no painel', 'Marcha lenta irregular com o motor frio', 'Escape de ar contínuo na válvula relé traseira'],
    diagnostico: 'Scanner: falha de balanceamento no cilindro 4. Bancada: bico 4 com retorno acima do limite e bicos 2 e 5 no limite. Filtros de ar e de combustível saturados. Válvula relé traseira com vazamento interno.',
    fotos: ['Painel com falha ativa', 'Hodômetro 450.318 km', 'Bico 4 na bancada', 'Válvula relé com vazamento', 'Filtro de ar saturado', 'Checklist de entrada'],
    /* Mão de obra: [descrição, quantidade, unidade, valor unitário, mecânico] */
    servicos: [
      ['Diagnóstico eletrônico com scanner', 1, 'serv.', 280, 'AL'],
      ['Teste e regulagem de bicos em bancada', 6, 'un', 85, 'AL'],
      ['Remoção e instalação dos bicos injetores', 3.5, 'h', 180, 'AL'],
      ['Substituição da válvula relé de freio', 1, 'h', 180, 'FS'],
      ['Troca dos filtros de ar e de combustível', 0.5, 'h', 180, 'FS']
    ].map(s => ({ desc: s[0], qtd: s[1], un: s[2], unit: s[3], mec: s[4], total: r2(s[1] * s[3]) })),
    /* Peças: [código, quantidade] com preço do cadastro */
    pecas: [['BI-1307', 1], ['JV-1308', 6], ['AR-1309', 6], ['VR-0412', 1], ['FC-2104', 1], ['FA-2110', 1]]
  };

  /* ---------- Estoque ---------- */
  /* [código, descrição, categoria, fabricante, referência, un, saldo, mínimo, local, custo, preço, fornecedores, aplicações] */
  const PECAS = [
    ['VR-0412', 'Válvula relé de freio', 'Freios pneumáticos', 'Aerovia', 'AV-973.011', 'un', 2, 2, 'B-03-2', 438, 712, ['NP', 'RD'], ['Volvo FH (2015 em diante)', 'Scania R e G (2013 em diante)', 'Mercedes-Benz Actros (2012 em diante)']],
    ['KR-0413', 'Jogo de vedação da válvula relé', 'Vedações e juntas', 'Vedamax', 'VM-973K', 'jogo', 6, 4, 'B-03-3', 52, 94, ['VD', 'NP'], ['Válvulas relé AV-973 e PN-4410']],
    ['OR-0711', 'Anel O-ring 32 × 2,5 mm NBR', 'Vedações e juntas', 'Vedamax', 'VM-OR3225', 'un', 120, 50, 'C-01-4', 1.8, 4.5, ['VD'], ['Conexões pneumáticas 22 mm']],
    ['DF-0414', 'Diafragma da válvula relé', 'Freios pneumáticos', 'Aerovia', 'AV-973.D', 'un', 4, 4, 'B-03-3', 46, 86, ['NP'], ['Válvulas relé AV-973']],
    ['VR-0419', 'Válvula relé de freio, linha econômica', 'Freios pneumáticos', 'Pneutra', 'PN-4410', 'un', 1, 1, 'B-03-2', 392, 648, ['RD'], ['Volvo FH (2015 em diante)', 'Scania R e G (2013 em diante)']],
    ['CX-0220', 'Conexão pneumática reta 22 mm', 'Freios pneumáticos', 'Aerovia', 'AV-C22R', 'un', 38, 20, 'C-02-1', 14, 29, ['NP'], ['Linhas de ar de 22 mm']],
    ['SL-0418', 'Silenciador de escape de ar', 'Freios pneumáticos', 'Aerovia', 'AV-SL18', 'un', 9, 4, 'B-03-4', 31, 58, ['NP'], ['Válvulas relé AV-973 e PN-4410']],
    ['FS-0301', 'Filtro secador de ar (APU)', 'Freios pneumáticos', 'Filtrall', 'FT-APU-301', 'un', 5, 3, 'B-04-1', 214, 365, ['RD', 'NP'], ['Volvo FH', 'Scania R', 'Mercedes-Benz Actros']],
    ['BI-1307', 'Bico injetor remanufaturado D13', 'Injeção diesel', 'Fluxdiesel', 'FX-D13-R', 'un', 0, 1, 'A-01-1', 980, 1380, ['RD', 'NP', 'FX'], ['Motor Volvo D13 (FH, FM)']],
    ['JV-1308', 'Jogo de anéis de vedação do bico injetor', 'Vedações e juntas', 'Vedamax', 'VM-D13BI', 'jogo', 14, 12, 'A-01-2', 38, 64, ['VD', 'RD'], ['Bicos do motor Volvo D13']],
    ['AR-1309', 'Arruela de vedação de cobre do bico', 'Vedações e juntas', 'Vedamax', 'VM-CU13', 'un', 46, 36, 'A-01-2', 5.2, 11, ['VD'], ['Bicos do motor Volvo D13']],
    ['FC-2104', 'Filtro de combustível separador de água', 'Filtros', 'Filtrall', 'FT-SEP-2104', 'un', 8, 6, 'D-02-1', 142, 238, ['RD'], ['Motor Volvo D13', 'Motor Scania DC13']],
    ['FA-2110', 'Filtro de ar primário', 'Filtros', 'Filtrall', 'FT-AR-2110', 'un', 5, 4, 'D-02-3', 228, 380, ['RD'], ['Volvo FH e FM (2014 em diante)']],
    ['OL-3001', 'Óleo de motor 15W40, balde 20 L', 'Lubrificantes', 'Lubrinorte', 'LN-15W40-20', 'balde', 12, 10, 'E-01-1', 318, 489, ['LB'], ['Motores diesel pesados']],
    ['LN-0520', 'Lona de freio traseira, jogo', 'Freios', 'Aerovia', 'AV-LN520', 'jogo', 3, 4, 'B-01-2', 286, 470, ['NP'], ['Eixos traseiros 420 mm']],
    ['DE-0601', 'Kit de embreagem 430 mm', 'Transmissão', 'Central', 'CE-K430', 'kit', 1, 1, 'F-01-1', 2940, 4180, ['CE'], ['Volkswagen Constellation', 'Mercedes-Benz Axor']],
    ['MG-0812', 'Mangueira do intercooler', 'Arrefecimento e ar', 'Fluxdiesel', 'FX-MG812', 'un', 2, 2, 'D-03-2', 264, 438, ['RD'], ['Volvo FH (2014 em diante)']],
    ['JT-1410', 'Junta da tampa de válvulas D13', 'Vedações e juntas', 'Vedamax', 'VM-JT1410', 'un', 3, 2, 'A-02-1', 96, 168, ['VD'], ['Motor Volvo D13']]
  ].map(r => ({ cod: r[0], desc: r[1], cat: r[2], fab: r[3], ref: r[4], un: r[5], qtd: r[6], min: r[7], loc: r[8], custo: r[9], preco: r[10], forn: r[11], apl: r[12] }));
  const peca = cod => PECAS.find(p => p.cod === cod);
  const CATS = [...new Set(PECAS.map(p => p.cat))];

  /* Relacionamentos configuráveis. A natureza separa o que é técnico do que é comercial. */
  const TIPOS_REL = {
    vedacao: { nome: 'Vedação compatível', nat: 'Técnico' },
    conjunto: { nome: 'Componente do conjunto', nat: 'Técnico' },
    substituta: { nome: 'Substituta equivalente', nat: 'Técnico' },
    sugestao: { nome: 'Sugestão de venda', nat: 'Comercial' }
  };
  /* [de, para, tipo, observação] */
  const REL = [
    ['VR-0412', 'KR-0413', 'vedacao', 'Jogo completo para reparo da válvula'],
    ['VR-0412', 'OR-0711', 'vedacao', 'Vedação da conexão de entrada'],
    ['VR-0412', 'DF-0414', 'conjunto', 'Diafragma interno da válvula'],
    ['VR-0412', 'SL-0418', 'conjunto', 'Silenciador da descarga de ar'],
    ['VR-0412', 'CX-0220', 'conjunto', 'Conexão de entrada de 22 mm'],
    ['VR-0412', 'VR-0419', 'substituta', 'Equivalência validada pelo chefe de oficina'],
    ['VR-0412', 'FS-0301', 'sugestao', 'Oferecer na revisão do sistema de ar'],
    ['VR-0419', 'KR-0413', 'vedacao', 'Mesmo jogo da AV-973'],
    ['VR-0419', 'SL-0418', 'conjunto', 'Silenciador da descarga de ar'],
    ['KR-0413', 'OR-0711', 'conjunto', 'O-ring incluído no jogo'],
    ['BI-1307', 'JV-1308', 'vedacao', 'Trocar sempre que o bico for removido'],
    ['BI-1307', 'AR-1309', 'vedacao', 'Trocar sempre que o bico for removido'],
    ['BI-1307', 'FC-2104', 'sugestao', 'Recomendar na revisão de injeção'],
    ['BI-1307', 'JT-1410', 'conjunto', 'Remover a tampa para acessar os bicos'],
    ['FC-2104', 'FA-2110', 'sugestao', 'Trocar junto na revisão de filtros'],
    ['FC-2104', 'OL-3001', 'sugestao', 'Revisão de troca de óleo']
  ].map(r => ({ de: r[0], para: r[1], tipo: r[2], obs: r[3] }));
  const rels = cod => REL.filter(r => r.de === cod || r.para === cod).map(r => ({ ...r, outro: r.de === cod ? r.para : r.de }));

  /* ---------- Itens e totais da OS 00251 ---------- */
  OS.itens = OS.pecas.map(([cod, qtd]) => { const p = peca(cod); return { cod, desc: p.desc, qtd, un: p.un, unit: p.preco, total: r2(qtd * p.preco), saldo: p.qtd }; });
  OS.totServ = sum(OS.servicos.map(s => s.total));
  OS.totPecas = sum(OS.itens.map(i => i.total));
  OS.total = OS.totServ + OS.totPecas;                    // 4.850,00
  OS.horas = sum(OS.servicos.filter(s => s.un === 'h').map(s => s.qtd));
  OS.pag = { entrada: 2450, entradaForma: 'PIX', entradaData: '18/11/2026', resto: OS.total - 2450, restoForma: 'Boleto', restoVenc: '25/11/2026' };
  OS.custoPecas = sum(OS.pecas.map(([c, q]) => q * peca(c).custo));
  OS.margemPecas = OS.totPecas - OS.custoPecas;

  /* Situações da OS na ordem do fluxo */
  const STATUS = ['Aguardando diagnóstico', 'Orçamento em elaboração', 'Aguardando aprovação', 'Aguardando peças', 'Em execução', 'Aguardando conferência', 'Concluído', 'Entregue'];
  const STATUS_CLS = { 'Aguardando diagnóstico': 'neu', 'Orçamento em elaboração': 'info', 'Aguardando aprovação': 'warn', 'Aguardando peças': 'warn', 'Em execução': 'run', 'Aguardando conferência': 'info', 'Concluído': 'ok', 'Entregue': 'done', 'Aprovado': 'ok', 'Reprovado': 'bad' };

  /* Linha do tempo da OS 00251: [data, hora, evento, quem, situação depois] */
  const LINHA = [
    ['16/11', '07:52', 'Entrada do veículo com 450.318 km e checklist com 6 fotos', P.con.nome, 'Aguardando diagnóstico'],
    ['16/11', '11:40', 'Diagnóstico concluído: injeção e válvula relé', 'Anderson Lima', 'Orçamento em elaboração'],
    ['16/11', '14:15', 'Orçamento de R$ 4.850,00 enviado por WhatsApp', P.con.nome, 'Aguardando aprovação'],
    ['16/11', '15:02', 'Aprovado pelo cliente no link do orçamento', 'Sérgio Paiva', 'Aguardando peças'],
    ['17/11', '09:20', 'Bico injetor recebido do fornecedor e reservado', P.est.nome, 'Em execução'],
    ['17/11', '16:50', 'Serviços concluídos e horas apontadas', 'Anderson Lima', 'Aguardando conferência'],
    ['18/11', '08:20', 'Conferência e teste de rodagem de 18 km', P.che.nome, 'Concluído'],
    ['18/11', '10:30', 'Faturado e entregue ao motorista', P.fin.nome, 'Entregue']
  ];

  /* ---------- Quadro da oficina (17/11/2026, 10:00) ---------- */
  /* [OS, cliente, veículo, serviço, situação, mecânico, horas na etapa, valor] */
  const QUADRO = [
    ['00253', 'PA', 'v12', 'Freios: ruído e desgaste', 'Aguardando diagnóstico', '', '1 h', 0],
    ['00254', 'EL', 'v14', 'Arrefecimento: superaquecimento', 'Aguardando diagnóstico', '', '0,5 h', 0],
    ['00252', 'RV', 'v8', 'Cabeçote: perda de compressão', 'Orçamento em elaboração', 'TS', '3 h', 0],
    ['00250', 'JC', 'v17', 'Injeção: falha intermitente', 'Aguardando aprovação', 'AL', '1 dia', 3720],
    ['00249', 'AS', 'v15', 'Elétrica: chicote do painel', 'Aguardando peças', 'DR', '2 dias', 2380],
    ['00251', 'HZ', 'v1', 'Injeção e válvula relé de freio', 'Aguardando peças', 'AL', '18 h', OS.total],
    ['00246', 'PA', 'v11', 'Embreagem: substituição do kit', 'Em execução', 'PH', '5 h', 6940],
    ['00248', 'HZ', 'v3', 'Freios: lonas e tambores', 'Em execução', 'FS', '2 h', 4310],
    ['00247', 'EL', 'v13', 'Suspensão: feixe de molas', 'Aguardando conferência', 'FS', '1 h', 5260],
    ['00244', 'RV', 'v9', 'Freios: válvula pedal', 'Concluído', 'FS', '3 h', 2890],
    ['00245', 'AS', 'v16', 'Revisão de 300 mil km', 'Entregue', 'WC', 'Entregue 16/11', 3410]
  ].map(r => ({ n: r[0], cli: r[1], veic: r[2], serv: r[3], status: r[4], mec: r[5], tempo: r[6], valor: r[7] }));

  /* ---------- Compras e fornecedores ---------- */
  const FORN = {
    RD: { nome: 'Rota Diesel Distribuidora', cat: 'Injeção, filtros e arrefecimento', prazo: '1 dia', cidade: 'Simões Filho · BA', compras12: 184200 },
    NP: { nome: 'Norte Peças Pesadas', cat: 'Freios e suspensão', prazo: '2 dias', cidade: 'Salvador · BA', compras12: 126900 },
    VD: { nome: 'Vedamax Distribuidora', cat: 'Vedações e juntas', prazo: '3 dias', cidade: 'Camaçari · BA', compras12: 38400 },
    FX: { nome: 'Fluxdiesel Remanufatura', cat: 'Injeção remanufaturada', prazo: '6 dias', cidade: 'Curitiba · PR', compras12: 52700 },
    LB: { nome: 'Lubrinorte', cat: 'Lubrificantes', prazo: '2 dias', cidade: 'Candeias · BA', compras12: 61300 },
    CE: { nome: 'Central Embreagens', cat: 'Transmissão', prazo: '4 dias', cidade: 'Feira de Santana · BA', compras12: 44800 }
  };
  /* Cotação do bico injetor para a OS 00251: com o caminhão parado, o prazo pesa */
  const COTACAO = [['RD', 980, 1], ['NP', 1045, 2], ['FX', 925, 6]].map(c => ({ forn: c[0], unit: c[1], dias: c[2] }));
  const PEDIDO = { n: 'PC-0143', forn: 'RD', item: 'BI-1307', qtd: 1, unit: 980, os: '00251', nf: '48.211', entrada: '17/11/2026 09:20', venc: '17/12/2026' };

  /* Consumo da OS 00251 e o que precisa de reposição depois dela */
  const consumo = OS.pecas.map(([cod, q]) => ({ cod, q }));
  const saldoApos = cod => {
    const p = peca(cod), c = consumo.find(x => x.cod === cod);
    const entrou = cod === PEDIDO.item ? PEDIDO.qtd : 0;
    return p.qtd + entrou - (c ? c.q : 0);
  };
  const REPOR = PECAS.map(p => ({ cod: p.cod, desc: p.desc, min: p.min, saldo: saldoApos(p.cod), forn: p.forn[0], custo: p.custo, un: p.un }))
    .filter(x => x.saldo < x.min)
    .map(x => ({ ...x, sugerido: Math.max(x.min * 2 - x.saldo, 1) }));
  REPOR.forEach(x => { x.total = r2(x.sugerido * x.custo); });

  /* Movimentações recentes do estoque: [data, tipo, código, documento, quantidade] */
  const MOVS = [
    ['18/11', 'Saída', 'VR-0412', 'OS 00251 · baixa na conclusão', -1],
    ['18/11', 'Saída', 'JV-1308', 'OS 00251 · baixa na conclusão', -6],
    ['17/11', 'Entrada', 'BI-1307', 'NF 48.211 · Rota Diesel · PC-0143', 1],
    ['16/11', 'Reserva', 'VR-0412', 'OS 00251 · reservado na aprovação', -1],
    ['03/11', 'Entrada', 'VR-0412', 'NF 47.902 · Norte Peças Pesadas', 2],
    ['21/10', 'Saída', 'VR-0412', 'OS 00229 · Rodoverde Transportes', -1],
    ['14/10', 'Ajuste', 'OR-0711', 'Inventário do corredor C', -4]
  ].map(r => ({ data: r[0], tipo: r[1], cod: r[2], doc: r[3], qtd: r[4] }));

  /* ---------- Financeiro (valores mensais em R$ mil) ---------- */
  const MESES = ['Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov'];
  const FAT = {
    serv: [58, 61, 66, 59, 69, 49],
    pecas: [84, 88, 97, 85, 101, 72],
    os: [24, 25, 28, 24, 29, 21]
  };
  FAT.tot = FAT.serv.map((v, i) => v + FAT.pecas[i]);
  FAT.custoPecas = FAT.pecas.map(v => Math.round(v * .64));
  FAT.custoMO = [34, 34, 35, 35, 35, 35];
  FAT.margem = FAT.tot.map((v, i) => v - FAT.custoPecas[i] - FAT.custoMO[i]);
  /* Receita de novembro por tipo de serviço (R$ mil) */
  const POR_TIPO = [['Injeção diesel', 29], ['Freios e pneumática', 25], ['Motor e cabeçote', 22], ['Transmissão e embreagem', 17], ['Suspensão', 12], ['Elétrica e eletrônica', 9], ['Revisões preventivas', 7]];

  /* Contas a receber em aberto: [documento, cliente, OS, vencimento, valor, situação, forma] */
  const RECEBER = [
    ['BL-1184', 'EL', '00231', '10/11/2026', 6320, 'Vencido', 'Boleto'],
    ['BL-1196', 'AS', '00236', '18/11/2026', 3180, 'Vencido', 'Boleto'],
    ['PC-0412', 'JC', '00219', '03/11/2026', 1150, 'Vencido', 'Parcela 2 de 3'],
    ['BL-1207', 'HZ', '00251', '25/11/2026', OS.pag.resto, 'Vence hoje', 'Boleto'],
    ['BL-1209', 'PA', '00242', '30/11/2026', 4900, 'A vencer', 'Parcela 2 de 3'],
    ['BL-1211', 'RV', '00244', '08/12/2026', 2890, 'A vencer', 'Boleto'],
    ['BL-1214', 'HZ', '00243', '12/12/2026', 7480, 'A vencer', 'Boleto'],
    ['PC-0418', 'PA', '00242', '30/12/2026', 4900, 'A vencer', 'Parcela 3 de 3']
  ].map(r => ({ doc: r[0], cli: r[1], os: r[2], venc: r[3], valor: r[4], situ: r[5], forma: r[6] }));
  /* Contas a pagar em aberto: [documento, descrição, categoria, vencimento, valor] */
  const PAGAR = [
    ['NF 47.990', 'Norte Peças Pesadas · freios', 'Peças', '28/11/2026', 3460],
    ['FOLHA-11', 'Folha de pagamento de novembro', 'Pessoal', '05/12/2026', 48200],
    ['NF 48.102', 'Lubrinorte · lubrificantes', 'Peças', '08/12/2026', 2860],
    ['ENERGIA', 'Energia elétrica da oficina', 'Despesas fixas', '10/12/2026', 3950],
    ['NF 48.211', 'Rota Diesel · bico injetor (PC-0143)', 'Peças', PEDIDO.venc, PEDIDO.unit],
    ['ALUGUEL', 'Aluguel do galpão', 'Despesas fixas', '20/12/2026', 14500]
  ].map(r => ({ doc: r[0], desc: r[1], cat: r[2], venc: r[3], valor: r[4] }));
  const TOT = {
    receber: sum(RECEBER.map(r => r.valor)),
    vencido: sum(RECEBER.filter(r => r.situ === 'Vencido').map(r => r.valor)),
    pagar: sum(PAGAR.map(p => p.valor)),
    caixa: 92640
  };
  const INADIMPLENTES = ['EL', 'AS', 'JC'].map(c => {
    const t = RECEBER.filter(r => r.cli === c && r.situ === 'Vencido');
    return { cli: c, valor: sum(t.map(r => r.valor)), docs: t };
  });
  const DIAS_ATRASO = { 'BL-1184': 15, 'BL-1196': 7, 'PC-0412': 22 };
  /* Fluxo de caixa das próximas cinco semanas (R$ mil): entradas e saídas previstas */
  const FLUXO = { sem: ['25/11', '02/12', '09/12', '16/12', '23/12'], ent: [38, 31, 42, 36, 33], sai: [18, 57, 21, 34, 29] };
  let acc = TOT.caixa / 1000; FLUXO.saldo = FLUXO.ent.map((e, i) => Math.round(acc += e - FLUXO.sai[i]));

  /* ---------- Indicadores de 25/11/2026 ---------- */
  const IND = {
    fatMes: FAT.tot[5] * 1000, osMes: FAT.os[5],
    ticket: Math.round(FAT.tot[5] * 1000 / FAT.os[5]),
    margemMes: FAT.margem[5] * 1000, margemPct: FAT.margem[5] / FAT.tot[5],
    emAndamento: 14, aguardAprov: 3, aguardPecas: 2, atrasoEntrega: 1,
    estoqueValor: Math.round(sum(PECAS.map(p => p.qtd * p.custo))) + 96160,
    abaixoMin: REPOR.length,
    inadValor: TOT.vencido, inadClientes: INADIMPLENTES.length,
    prodMedia: sum(MEC.map(m => m.apont)) / sum(MEC.map(m => m.disp))
  };
  /* OS em andamento por situação, hoje */
  const ABERTAS = [['Aguardando diagnóstico', 2], ['Orçamento em elaboração', 2], ['Aguardando aprovação', 3], ['Aguardando peças', 2], ['Em execução', 4], ['Aguardando conferência', 1]];

  /* ---------- Manutenção preventiva ---------- */
  /* Histórico técnico do Volvo FH 540 RTB4E21: [data, km, OS, intervenção, componentes, tipo] */
  const HIST = [
    ['14/03/2023', 151240, '00041/23', 'Revisão de 150 mil km', 'Óleo e filtros de óleo, ar e combustível', 'Preventiva'],
    ['22/09/2023', 194930, '00178/23', 'Embreagem e cilindro auxiliar', 'Kit de embreagem 430 mm', 'Corretiva'],
    ['06/05/2024', 247650, '00093/24', 'Revisão de 250 mil km', 'Óleo, filtros e correias', 'Preventiva'],
    ['19/02/2025', 315740, '00037/25', 'Freios: lonas e tambores', 'Lonas traseiras e molas de retorno', 'Corretiva'],
    ['30/07/2025', 353200, '00168/25', 'Secador de ar e mangueira do intercooler', 'Filtro secador (APU), mangueira', 'Corretiva'],
    ['08/04/2026', 401540, '00084/26', 'Revisão de 400 mil km', 'Óleo e filtros, inspeção de freios', 'Preventiva'],
    ['16/11/2026', 450318, '00251', 'Injeção e válvula relé de freio', 'Bico injetor, vedações, válvula relé, filtros', 'Corretiva']
  ].map(r => ({ data: r[0], km: r[1], os: r[2], desc: r[3], comp: r[4], tipo: r[5] }));
  /* Plano preventivo configurado depois da OS 00251: [item, última km, intervalo km, último, intervalo meses, origem] */
  const PLANO = [
    ['Troca de óleo e filtros do motor', 401540, 80000, '08/04/2026', 12, 'OS 00084/26'],
    ['Filtros de ar e de combustível', 450318, 50000, '18/11/2026', 12, 'OS 00251'],
    ['Revisão dos bicos injetores', 450318, 150000, '18/11/2026', 24, 'OS 00251'],
    ['Válvula relé: inspeção de vazamento', 450318, 60000, '18/11/2026', 12, 'OS 00251'],
    ['Lonas de freio traseiras', 315740, 150000, '19/02/2025', 24, 'OS 00037/25'],
    ['Secador de ar (APU)', 353200, 120000, '30/07/2025', 24, 'OS 00168/25']
  ].map(r => ({ item: r[0], ultKm: r[1], int: r[2], ult: r[3], meses: r[4], origem: r[5], proxKm: r[1] + r[2] }));
  /* Quilometragem de hoje estimada pela média de rodagem: 7 dias desde a entrega */
  V.kmHoje = OS.kmSaida + 7 * V.kmDia;
  PLANO.forEach(p => { p.uso = (V.kmHoje - p.ultKm) / p.int; p.faltam = p.proxKm - V.kmHoje; p.dias = Math.round(p.faltam / V.kmDia); });
  /* Alertas da carteira: veículos que chegam ao próximo serviço em até 30 dias pela média de rodagem */
  const ALERTAS = VEICULOS.filter(v => v.situ === 'Em operação').map(v => ({ v, faltam: v.proxKm - v.km, dias: Math.round((v.proxKm - v.km) / v.kmDia) }))
    .filter(a => a.dias <= 40).sort((a, b) => a.dias - b.dias);

  /* ---------- WhatsApp ---------- */
  const MSG = {
    entrada: 'Olá! Recebemos o caminhão Volvo FH 540, placa RTB4E21, com 450.318 km. A OS 00251 foi aberta e o diagnóstico começa em seguida.',
    diag: 'Olá! Seu caminhão já passou pela etapa de diagnóstico. Identificamos os serviços necessários e estamos preparando o orçamento para sua aprovação.',
    orc: 'Olá! O orçamento da OS 00251 está disponível. Valor total: R$ 4.850,00. Aguardamos sua aprovação para iniciar o serviço.',
    aprovRes: 'Aprovado. Pode seguir.',
    aprovOk: 'Aprovação registrada. O bico injetor chega do fornecedor amanhã cedo e avisaremos quando o serviço começar.',
    inicio: 'Olá! O serviço da OS 00251 começou. Previsão de conclusão: hoje às 17h.',
    concl: 'Olá! O serviço do Volvo FH 540 foi concluído e conferido, com teste de rodagem. O caminhão está liberado para retirada.',
    entrega: 'Entrega registrada. Seguem as notas fiscais e o comprovante da OS 00251.',
    cob: 'Olá! Identificamos que existe um pagamento pendente referente à OS 00251. Valor: R$ 2.400,00. Vencimento: 25/11/2026.',
    prev: 'Olá! O caminhão Volvo FH 540 está próximo da quilometragem recomendada para sua próxima manutenção. Entre em contato para programarmos uma revisão.'
  };
  /* Conversa com a Horizonte: [data, hora, de, texto, gatilho, OS, anexo] */
  const CHAT_HZ = [
    ['16/11', '07:58', 'out', MSG.entrada, 'Entrada do veículo', '00251'],
    ['16/11', '11:41', 'out', MSG.diag, 'Diagnóstico concluído', '00251'],
    ['16/11', '14:15', 'out', MSG.orc, 'Orçamento disponível', '00251', 'orc'],
    ['16/11', '15:02', 'in', MSG.aprovRes, '', '00251'],
    ['16/11', '15:02', 'out', MSG.aprovOk, 'Aprovação registrada', '00251'],
    ['17/11', '09:36', 'out', MSG.inicio, 'Serviço iniciado', '00251'],
    ['18/11', '08:21', 'out', MSG.concl, 'Serviço concluído', '00251'],
    ['18/11', '10:31', 'out', MSG.entrega, 'Entrega registrada', '00251', 'nf'],
    ['25/11', '08:00', 'out', MSG.cob, 'Lembrete de vencimento', '00251'],
    ['25/11', '09:00', 'out', MSG.prev, 'Alerta preventivo · frota 102', 'QKM2B87']
  ].map(r => ({ dia: r[0], hora: r[1], de: r[2], txt: r[3], gat: r[4], os: r[5], anexo: r[6] }));
  /* Outras conversas, para alternar na lista */
  const CONVERSAS = [
    { cli: 'HZ', contato: 'Sérgio Paiva', ult: 'Alerta preventivo enviado', hora: '09:00', os: 'OS 00251', nao: 0 },
    { cli: 'RV', contato: 'Luana Matos', ult: 'Orçamento da OS 00252 disponível', hora: '08:47', os: 'OS 00252', nao: 1,
      msgs: [['out', 'Olá! Recebemos o caminhão Volvo FH 460, placa RVD0H47. A OS 00252 foi aberta.', 'Entrada do veículo', '16/11 09:12'],
        ['out', 'Olá! O orçamento da OS 00252 está disponível. Valor total: R$ 9.640,00. Aguardamos sua aprovação para iniciar o serviço.', 'Orçamento disponível', '25/11 08:47'],
        ['in', 'Vou ver com a diretoria e retorno ainda hoje.', '', '25/11 08:52']] },
    { cli: 'EL', contato: 'Renan Dias', ult: 'Cobrança: OS 00231 vencida', hora: '08:05', os: 'OS 00231', nao: 0,
      msgs: [['out', 'Olá! Identificamos que existe um pagamento pendente referente à OS 00231. Valor: R$ 6.320,00. Vencimento: 10/11/2026.', 'Lembrete de vencimento', '10/11 08:00'],
        ['out', 'Olá! O pagamento da OS 00231 está em aberto há 15 dias. Podemos enviar a segunda via do boleto ou combinar um parcelamento.', 'Cobrança de atraso', '25/11 08:05']] },
    { cli: 'AS', contato: 'Patrícia Lemos', ult: 'A peça da OS 00249 chegou', hora: 'Ontem', os: 'OS 00249', nao: 0,
      msgs: [['out', 'Olá! A peça do Volvo FM 440 chegou do fornecedor. O serviço da OS 00249 começa hoje à tarde.', 'Peça recebida', '24/11 10:20'],
        ['in', 'Ótimo, obrigada.', '', '24/11 10:34']] },
    { cli: 'JC', contato: 'José Carlos Andrade', ult: 'Orçamento aguardando aprovação', hora: 'Ontem', os: 'OS 00250', nao: 2,
      msgs: [['out', 'Olá! O orçamento da OS 00250 está disponível. Valor total: R$ 3.720,00. Aguardamos sua aprovação para iniciar o serviço.', 'Orçamento disponível', '24/11 16:30'],
        ['in', 'Consegue parcelar em 3 vezes?', '', '24/11 17:02'],
        ['in', 'Se der, pode fazer.', '', '24/11 17:03']] }
  ];
  /* Automações: [gatilho, quando, ligada] */
  const AUTO = [
    ['Entrada do veículo', 'Ao abrir a OS', 1],
    ['Diagnóstico concluído', 'Ao mudar a situação', 1],
    ['Orçamento com link de aprovação', 'Ao enviar o orçamento', 1],
    ['Serviço iniciado e concluído', 'Ao mudar a situação', 1],
    ['Lembrete de vencimento', 'No dia, às 8h', 1],
    ['Cobrança de atraso', '3 e 15 dias após o vencimento', 1],
    ['Alerta preventivo', 'A 2.000 km ou 15 dias do serviço', 1],
    ['Pesquisa de satisfação', '2 dias após a entrega', 0]
  ];
  /* Mensagens programadas. O alerta preventivo sai no que vier primeiro: 2.000 km ou 15 dias antes */
  const dia0 = new Date(2026, 10, 25);
  const dd = n => { const d = new Date(dia0); d.setDate(d.getDate() + n); return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0'); };
  const AGENDADAS = [['30/11 08:00', 'Construtora Pedra Alta', 'Lembrete de vencimento · parcela 2 de 3', 'cob']];
  ALERTAS.filter(a => a.v.id !== 'v2').forEach(a => {
    const n = Math.max(0, Math.min(a.dias - 15, Math.floor((a.faltam - 2000) / a.v.kmDia)));
    AGENDADAS.push([(n ? dd(n) : dd(0)) + (n ? ' 09:00' : ' 10:00'), cli(a.v.cli).curto, `Alerta preventivo · ${a.v.modelo}${a.v.frota ? ', frota ' + a.v.frota : ''}`, 'prev', n]);
  });
  AGENDADAS.sort((a, b) => { const k = x => x[0].slice(3, 5) + x[0].slice(0, 2) + x[0].slice(6); return k(a) < k(b) ? -1 : 1; });

  return { HOJE, sum, r2, P, MEC, mec, CLIENTES, cli, VEICULOS, veic, frota, V, OS, STATUS, STATUS_CLS, LINHA, QUADRO, PECAS, peca, CATS, TIPOS_REL, REL, rels, FORN, COTACAO, PEDIDO, REPOR, saldoApos, MOVS, MESES, FAT, POR_TIPO, RECEBER, PAGAR, TOT, INADIMPLENTES, DIAS_ATRASO, FLUXO, IND, ABERTAS, HIST, PLANO, ALERTAS, MSG, CHAT_HZ, CONVERSAS, AUTO, AGENDADAS };
})();
