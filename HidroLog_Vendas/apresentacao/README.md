# Vendas no HidroLog | Apresentação comercial TSA

Apresentação interativa do módulo **Vendas** do HidroLog: pedidos das lojas, fechamento contra a colheita,
cargas e separação, entrega com recusa e canhoto, faturamento, contas a receber e o painel do dono, tudo dentro do
mesmo sistema que já cuida das estufas. Preparada para a Nature Hidroponia.

Desenvolvido pela **TSA, Tavares Sistemas e Automação**.

**Esta é uma demonstração, não o sistema.** As telas são HTML animado com **dados fictícios**: lojas, redes,
pessoas, quantidades, preços e datas foram inventados para a apresentação. Não usa dado real de cliente nenhum,
porque esta pasta é publicada no site das apresentações (repositório público; a senha da página central só
esconde a lista, não protege os arquivos). Pelo mesmo motivo não há preço nem proposta comercial aqui.

## Como abrir

Pela página central das apresentações (com a senha) ou com dois cliques em `index.html` (Chrome ou Edge, sem
internet). No dia: monitor ou TV 16:9, e clique em **Iniciar apresentação**.

## Modos e navegação

- **Iniciar apresentação (automático):** segue as cenas sozinho, com trilha em volume baixo. `A` desliga o avanço.
- **Navegação manual:** cada etapa roda e espera o apresentador.
- O indicador no canto inferior direito mostra as etapas e avisa **Tela interativa** quando a tela já responde ao
  clique. Link direto para uma cena: `index.html#7`.

| Tecla | Ação |
| --- | --- |
| `→` `PgDn` | Concluir a etapa ou avançar |
| `←` `PgUp` | Voltar etapa |
| `Shift` + `→` `←` | Próxima cena ou cena anterior |
| `Espaço` | Pausar ou retomar |
| `F` | Tela cheia |
| `G` | Índice de cenas |
| `L` | Alternar automático e manual |
| `M` | Ligar ou desligar o áudio |

## O fio condutor

O pedido da loja **Sol Nascente Itapuã** para terça, 01/12/2026: lançado no portal na segunda às 17:42
(242 pés, 15 caixas), cortado em 2 pés de trio no fechamento (240), entregue com 24 pés de crespa recusados por
avaria (216), faturado em R$ 477,40 e pago em 22/12. As cenas 03, 05 a 10 e 13 contam esse mesmo pedido, e os
números saem todos de `assets/js/data.js`.

## Cenas

| # | Cena | Interação |
| --- | --- | --- |
| 01 | Abertura (filme) | |
| 02 | O desafio (capítulo 1) | |
| 03 | A proposta | |
| 04 | Pedidos (capítulo 2) | botões de mais e menos na crespa |
| 05 | O cliente pede | |
| 06 | Fechamento | regra de corte: proporcional, prioridade, manual |
| 07 | Cargas e separação (capítulo 3) | clicar numa loja muda a carga; itens da separação |
| 08 | Entrega | |
| 09 | Faturamento e NF-e (capítulo 4) | selecionar entregas soma o total |
| 10 | A receber | filtros Todos, Vencidos, A vencer |
| 11 | Produção e venda juntas (capítulo 5) | clicar numa semana do gráfico |
| 12 | Gestão | 4 ou 8 semanas |
| 13 | A jornada completa | |
| 14 | Encerramento (filme) | |

## Filmes

A abertura (15 s) e o encerramento (10 s) são filmes de uma maquete 3D da fazenda: estufas com as bancadas
crescendo, a colheita virando caixa no galpão, quatro caminhões saindo com as cargas por cor para as lojas e, no
encerramento, as entregas virando cobrança e o dinheiro voltando para a fazenda. Cada filme toca uma vez, como
primeira etapa da cena, com a partitura própria; o último quadro é o fundo da cena (`assets/video/*-poster.jpg`),
então a cena continua de onde o filme parou. Sem o arquivo de vídeo, a cena abre direto.

Produção, em `producao/`:

```bash
cd producao/audio && python3 gerar_trilha.py && ./finalizar.sh   # trilha, abertura e encerramento (numpy, scipy, ffmpeg)
cd producao/video && ./render-all.sh                              # HyperFrames: mp4, webm e pôster em assets/video
```

A maquete fica em `producao/video/shared/fazenda.js` (Three.js) e cada filme em `producao/video/<filme>/index.html`.
Se a câmera do fim mudar, os marcadores da cena 01 (posições em `a-contexto.js`) precisam ser recalculados.

## Cuidados de conteúdo

- WhatsApp só pela API oficial da Meta, com mensagens de modelo aprovadas.
- A regra de corte, as modalidades além da venda e a regra fiscal (documento, natureza, CFOP) são decisões da
  fazenda e do contador: a apresentação mostra que o sistema segue a regra, não inventa a regra.
- A sugestão de pedido é mediana das últimas 6 semanas, sem inteligência artificial, e não vira pedido sozinha.
- Sem logotipo da Nature.

## Estrutura

```
index.html                 tela inicial, palco, controles
assets/css/                base (identidade do HidroLog), app (telas do sistema), scenes, hud
assets/js/data.js          a massa de dados fictícia
assets/js/kit.js           casca do HidroLog e utilitários de animação
assets/js/engine.js        motor das apresentações TSA (o mesmo das outras pastas)
assets/js/scenes/          a-contexto (01 a 03), b-pedido (04 a 06), c-expedicao (07 e 08),
                           d-dinheiro (09 e 10), e-sistema (11 a 14)
assets/audio/              trilha de fundo e partituras dos filmes, originais (producao/audio)
assets/video/              filmes de abertura e encerramento, mp4 + webm + pôster (producao/video)
testes/                    capturas e teste de cenas (Playwright)
```

## Testes

```bash
# PROVA_CHROME aponta para um Chromium, se o do Playwright não estiver instalado
for n in $(seq 1 14); do python3 testes/teste-cenas.py . $n; done   # esperado: msgs=0 em todas
python3 testes/teste-cenas.py . --fluxo
./testes/capturas.sh . /tmp/capturas gate 1 2 3 4 5 6 7 8 9 10 11 12 13 14
```
