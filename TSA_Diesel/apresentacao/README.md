# TSA - DIESEL | Apresentação comercial

**TSA - DIESEL: gestão integrada para oficinas diesel pesadas.** Proposta interativa da plataforma de gestão
para oficinas de linha diesel pesada com operação completa: clientes e frotas, ordens de serviço, estoque com
relacionamento entre peças, compras, financeiro, emissão fiscal, WhatsApp, manutenção preventiva e indicadores.

Produto desenvolvido pela **TSA — Tavares Sistemas e Automação**.

**Esta é uma demonstração conceitual, não o sistema.** Não há banco de dados, backend, envio real de
WhatsApp nem transmissão fiscal. As telas são HTML animado com dados fictícios. Funciona sem internet.

## Como abrir

**Opção 1 (mais simples):** dê dois cliques em `index.html`. Abre em Chrome, Edge ou Firefox.

**Opção 2 (servidor local):**

```bash
cd ~/Documents/TSA/Oficina_Diesel/apresentacao
python3 -m http.server 8080
# abrir http://localhost:8080
```

No dia da apresentação: Chrome ou Edge, monitor ou TV 16:9, e clique em **Iniciar apresentação**. O clique
libera a tela cheia e o áudio, conforme as regras dos navegadores.

## Nome e assinatura

| Uso | Forma |
| --- | --- |
| Assinatura visual e nome de exibição do produto | **TSA DIESEL** |
| Referências comerciais e documentos | **TSA - DIESEL** |
| Empresa desenvolvedora | **TSA — Tavares Sistemas e Automação** (nas telas: "Desenvolvido por Tavares Sistemas e Automação") |

- A assinatura do produto é o monograma institucional da TSA, um fio vertical e o nome **TSA DIESEL** em
  Inter 900, com "DIESEL" no azul claro (fundo escuro) ou no azul vivo (fundo claro). O componente é
  `Kit.marca()` em `assets/js/kit.js` (estilos `.marca` em `assets/css/app.css`; variante `claro` para fundo
  claro); nos filmes, `.mk` em `producao/video/shared/filme.css`.
- O monograma (`assets/img/tsa-monograma-branco.png` e `-azul.png`) foi recortado do logotipo oficial em alta
  resolução, sem mudar cor, forma nem proporção. O logotipo completo da TSA continua intacto e aparece como
  assinatura da empresa: tela inicial, cena 01, rodapé do encerramento e cabeçalho de todas as cenas.
- Onde o produto aparece: tela inicial, cena 01, centro da cena 03, rodapé da barra lateral do software, cena
  16, título da aba do navegador e os dois filmes.
- "Sua oficina" dentro das telas é o espaço da marca do cliente (a oficina que usa o sistema), e não o produto.

## Modos

- **Automático:** toca os filmes e segue as cenas em sequência. O botão de relógio (ou `A`) desliga o avanço
  automático para quem prefere conduzir a fala.
- **Manual:** roda cada etapa e espera o apresentador. A cena só muda depois da última etapa.

Regras de navegação (as mesmas da apresentação da Métrika):

- Filmes não são pulados por acidente: o primeiro `→` mostra um aviso, o segundo, em até 2,5 s, confirma.
- `→` durante uma animação conclui a etapa em curso, em vez de saltar para a seguinte.
- Cada filme toca uma vez por sessão. Para rever, use `←` na primeira etapa da cena.
- Link direto para uma cena: `index.html#6` (abre em modo manual, sem áudio).

## Atalhos

| Tecla | Ação |
| --- | --- |
| `→` `PgDn` | Concluir a etapa em curso ou avançar (funciona com passador de slides) |
| `←` `PgUp` | Voltar etapa |
| `Shift` + `→` `←` | Próxima cena ou cena anterior |
| `Espaço` | Pausar ou retomar |
| `F` | Tela cheia |
| `G` | Índice de cenas |
| `L` | Alternar automático e manual |
| `A` | Avanço automático |
| `M` | Ligar ou desligar o áudio |
| `Home` `End` | Primeira ou última cena |
| `?` | Lista de atalhos |

No toque: deslize para os lados. A barra de progresso no rodapé também é clicável. O indicador no canto
inferior direito mostra as etapas da cena; **Tela interativa** aparece quando a tela já responde ao clique.

## As 16 cenas

O fio condutor é um único atendimento: o **Volvo FH 540, placa RTB4E21, da Transportadora Horizonte
Logística**, que entra em 16/11/2026 com 450.318 km e vira a **OS 00251** (total de R$ 4.850,00).

| Cena | Título | O que mostra | Interativo depois da animação |
| --- | --- | --- | --- |
| 01 | Abertura | Filme 3D, assinatura TSA DIESEL e o posicionamento "Gestão integrada para oficinas diesel pesadas" | |
| 02 | O desafio da operação | Oito frentes comuns a toda oficina pesada, sem diagnosticar o cliente | |
| 03 | A visão integrada | Base única no centro; a cadeia do atendimento acende cada área | |
| 04 | Clientes e frotas | Transportadora, frota de 7 veículos e ficha do FH 540 com histórico | Trocar de cliente, abas, abrir a ficha de qualquer veículo, fechar a ficha |
| 05 | A chegada do caminhão | Abertura da OS em janela: cliente, veículo, km conferida, reclamação, fotos | Filtrar as OS por situação |
| 06 | Diagnóstico e orçamento | Diagnóstico, serviços e peças (o bico puxa as vedações vinculadas), envio e aprovação no celular | Abas da OS, Aprovar e Reprovar no celular |
| 07 | Estoque e componentes | Ficha da válvula relé, grafo de relacionamentos técnicos e comerciais, reserva da OS | Filtros por categoria e mínimo, clicar em peça ou nó do grafo, abas |
| 08 | Compras e fornecedores | Reposição, cotação priorizando prazo, pedido, entrada da nota e efeitos | Escolher outro fornecedor recalcula o pedido |
| 09 | Execução e equipe | Quadro da oficina com 8 situações, horas por mecânico, conferência | Filtrar por mecânico, abrir qualquer OS do quadro |
| 10 | Faturamento e emissão fiscal | NFS-e dos serviços e NF-e das peças em simulação, condição de pagamento | Prévia NFS-e ou NF-e, simular à vista, 2 ou 3 boletos |
| 11 | Financeiro | Contas a receber e a pagar, fluxo de caixa, inadimplência e parcelamentos | Abas, filtro dos títulos, botão Cobrar |
| 12 | WhatsApp e comunicação | Conversa da OS 00251 inteira, gatilhos automáticos, programadas, envio manual | Trocar de conversa, ligar ou desligar envios, mandar modelos |
| 13 | Histórico e preventiva | Régua de quilometragem, plano preventivo, novo alerta, alertas da carteira | Clicar em um alerta mostra a mensagem daquele veículo |
| 14 | Gestão e indicadores | Faturamento, margem, produtividade, OS por situação, pendências | Mês, trimestre e semestre recalculam indicadores |
| 15 | Do pátio à próxima revisão | A jornada inteira da OS 00251 em dez estações | |
| 16 | Encerramento | Filme, TSA DIESEL em destaque, "Desenvolvido por Tavares Sistemas e Automação" e o logotipo da TSA | |

Capítulos (cartela azul entre as cenas): O contexto (02), A operação conectada (04), Relacionamento e
continuidade (12), A visão gerencial (14).

## Estrutura

```
index.html                 ponto de entrada (tela inicial, índice, ajuda, controles)
assets/css/base.css        tokens da marca (único lugar com cor em hexadecimal), palco 16:9, cartelas
assets/css/hud.css         controles, tela inicial, índice, indicador de etapas
assets/css/app.css         casca do software e componentes: tabelas, selos, gráficos, janelas, WhatsApp
assets/css/scenes.css      composição de cada cena, uma seção por cena
assets/js/data.js          massa de dados ilustrativa: a única fonte de verdade
assets/js/kit.js           componentes (casca, gráficos, desenho do caminhão, celular) e utilitários de animação
assets/js/engine.js        motor: etapas, modos, filmes, áudio, atalhos (adaptado da Métrika)
assets/js/scenes/          uma cena por arquivo, s01-abertura.js a s16-encerramento.js
assets/js/vendor/          GSAP
assets/fonts/              Inter, Font Awesome (sólidos e marcas)
assets/img/                logos TSA (azul e branca) e monogramas do TSA DIESEL, sem mudar cor nem proporção; favicon
assets/video/              abertura e encerramento (WebM, MP4 e pôster)
assets/audio/              trilha de fundo e partituras dos filmes
producao/video/            fontes editáveis dos filmes (HyperFrames + Three.js)
producao/audio/            gerador da trilha e das partituras
```

## Como alterar

- **Dados, nomes e valores:** `assets/js/data.js`. Totais da OS, reposição, alertas preventivos, agenda de
  mensagens e indicadores são calculados a partir da origem: altere a origem, nunca a tela. Exemplo: mudar o
  preço de uma peça em `PECAS` muda o orçamento da cena 06, o faturamento da cena 10 e a margem.
- **Textos de uma cena:** o arquivo da cena em `assets/js/scenes/`. O título fica em `head(...)` e as etapas
  em `beats([...])`, no `mount()`.
- **Etapas e tempos:** no `anim()` da cena. Cada `step(tl, el, i, tempo)` abre uma etapa; navegação e
  indicador usam a mesma lista.
- **Cores e marca:** o bloco `:root` de `assets/css/base.css`. A casca do software tem o quadro "Sua oficina"
  (`Kit.app` em `kit.js`) para receber a marca do cliente quando houver autorização.
- **Imagens:** os logos estão em `assets/img/`. Para trocar, mantenha o nome do arquivo e a proporção. O
  desenho técnico do caminhão é vetorial (`Kit.truck` em `kit.js`) e o mesmo perfil gera o caminhão 3D dos
  filmes (`producao/video/shared/caminhao.js`). Para usar uma foto real (com licença), coloque-a em
  `assets/img/` e use como fundo da cena desejada no `scenes.css`, com o véu azul do kit por cima.
- **Vídeos:** edite `producao/video/abertura/index.html` ou `encerramento/index.html` (o caminhão 3D está em
  `producao/video/shared/caminhao.js`) e rode `producao/video/render-all.sh` (ou `render-all.sh abertura`).
  Usa HyperFrames via `npx` e ffmpeg, localmente. Sem internet para baixar o Chrome do HyperFrames, o script
  usa `/usr/bin/google-chrome`. Para revisar quadros antes: `cd producao/video/abertura && npx hyperframes
  snapshot --at 2,5,9,13`.
- **Áudio:** `python3 producao/audio/gerar_trilha.py` e depois `producao/audio/finalizar.sh`. As partituras
  seguem os tempos dos filmes: mudou um, ajuste o outro. Para usar uma trilha licenciada, substitua
  `assets/audio/trilha.mp3` mantendo o nome.

## Comportamentos de segurança

- **Vídeo indisponível:** a apresentação segue direto para a cena.
- **Áudio indisponível:** o restante funciona normalmente.
- **`prefers-reduced-motion`:** sem filmes nem avanço automático; cada etapa aparece pronta.
- **Telas interativas:** respondem só depois da animação; voltar uma etapa reconstrói a cena, sem misturar
  o estado do clique com a animação. Nada é gravado.

## Sobre o conteúdo

- Todos os dados são fictícios e identificados como ilustrativos: empresas, pessoas, placas, CNPJs (com
  dígito verificador válido, mas inventados), telefones mascarados, peças, fabricantes, fornecedores e valores.
- Marcas e modelos de caminhão (Volvo FH 540, Scania R450, Mercedes-Benz Actros 2651, Volkswagen Constellation
  24.280) aparecem só como veículos atendidos, sem logotipos.
- A apresentação não afirma nada sobre a oficina do cliente. Os desafios da cena 02 são comuns ao setor.
- WhatsApp e emissão fiscal são conceituais: as telas dizem "simulação" e "a contratar na implantação".
- As mensagens de WhatsApp de atualização, orçamento, cobrança e preventiva usam os textos do briefing.

## Créditos técnicos

- Motor de navegação e padrão de cenas: adaptados da apresentação da Métrika (TSA), sem alterar o original.
- Filmes: motion design original em Three.js e GSAP, renderizado com HyperFrames.
- Áudio: composição original sintetizada em Python (numpy e scipy), sem samples nem música de terceiros.
- Bibliotecas: GSAP (licença padrão GreenSock), Three.js (MIT), Inter (SIL OFL), Font Awesome Free (fontes SIL OFL).
- Logotipo e monograma TSA: arquivos oficiais do kit de identidade, recortados na margem transparente, sem mudar cor nem proporção.
