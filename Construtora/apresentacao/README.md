# Apresentação comercial: gestão financeira e operacional para construtoras | TSA

Proposta interativa de uma plataforma para construtoras que administram várias obras ao mesmo tempo.
Desenvolvida pela TSA, Tavares Sistemas e Automação. Funciona 100% local, sem backend e sem internet.

**Esta é uma demonstração conceitual, não o sistema.** Não há banco de dados, autenticação, API nem persistência: as telas são HTML animado com dados fictícios.

## Como abrir

**Opção 1 (mais simples):** dê dois cliques em `index.html`. Abre em Chrome, Edge ou Firefox.

**Opção 2 (servidor local):**

```bash
cd ~/Documents/TSA/Construtora/apresentacao
python3 -m http.server 8080
# abrir http://localhost:8080
```

Para o dia da apresentação: use Chrome ou Edge, em monitor ou TV 16:9, e clique em **Iniciar apresentação**. O clique libera a tela cheia e o áudio, conforme as regras dos navegadores.

## Modos

- **Automático:** toca os filmes e segue as cenas em sequência, conforme a duração de cada uma. O botão de relógio (ou `A`) desliga o avanço para quem prefere conduzir a fala.
- **Manual:** roda cada etapa e aguarda o apresentador. A cena só muda depois da última etapa. Índice em `G`.

Regras de navegação:

- Filmes não são pulados por acidente: o primeiro `→` só mostra um aviso, e o segundo, em até 2,5 s, confirma.
- `→` durante uma animação conclui a etapa em curso, em vez de saltar para a seguinte.
- Cada filme toca uma vez por sessão. Para rever, use `←` na primeira etapa da cena.

## Indicador de etapas

No canto inferior direito, com a etapa atual em vermelho (`03 / 05`). Na última etapa aparece **Próxima cena**. Em telas que respondem ao clique, aparece **Tela interativa**.

Para criar uma etapa em uma cena: `tl.addLabel('nome', tempo)` na linha do tempo, ou `Kit.step(...)`. Navegação e indicador usam a mesma lista (`stepTimes` em `engine.js`).

Link direto para uma cena: `index.html#6`.

## Atalhos

| Tecla | Ação |
| --- | --- |
| `→` `PgDn` | Concluir a etapa em curso ou avançar (funciona com passador de slides) |
| `←` `PgUp` | Voltar etapa |
| `Shift` + `→` `←` | Próxima cena ou cena anterior |
| `Espaço` | Pausar ou retomar |
| `F` | Tela cheia |
| `G` | Índice |
| `L` | Alternar automático e manual |
| `A` | Avanço automático |
| `M` | Ligar ou desligar o áudio |
| `Home` `End` | Primeira ou última cena |
| `?` | Lista de atalhos |

No toque: deslize para os lados. A barra de progresso no rodapé também é clicável.

## Telas interativas

Depois da animação, alguns pontos respondem de verdade, bom para quando o cliente pedir para ver algo:

- **Cena 05:** clique em qualquer obra para trocar o painel de detalhes.
- **Cena 06:** navegue pelas abas do financeiro.
- **Cena 07:** alterne as obras na régua de orçamento.
- **Cena 09:** Aprovar ou Reprovar no celular; os indicadores acompanham.
- **Cena 10:** filtre o estoque por obra.
- **Cena 11:** filtros de período e obra recalculam todo o relatório.
- **Gráficos:** passe o mouse para ver os valores.

## A narrativa

Uma única compra (aço CA-50, R$ 48.600, Obra Residencial A) atravessa a apresentação: nasce na cena 08, é aprovada na 09, entra no estoque na 10 e fecha o raciocínio na 12.

Foi acrescentada uma cena às 12 previstas: **Materiais e estoque**, módulo que não tinha lugar próprio. Equipe e aprovações veio antes dela para a compra seguir a ordem real.

## Estrutura

```
index.html               ponto de entrada
assets/css/              base (paleta), app (telas), scenes (cenas), hud (controles)
assets/js/engine.js      navegação, filmes, áudio, atalhos
assets/js/kit.js         componentes, gráficos e utilitários de animação
assets/js/data.js        massa de dados ilustrativa (única fonte de verdade)
assets/js/scenes/        uma cena por arquivo (s01 a s13)
assets/js/vendor/        GSAP
assets/video/            abertura, transição e encerramento (WebM, MP4 e pôster)
assets/audio/            trilha de fundo e partituras dos filmes
assets/img/ e fonts/     logos TSA, maquete, Archivo, IBM Plex Mono, Font Awesome
producao/video/          fontes editáveis dos filmes (HyperFrames + Three.js)
producao/audio/          gerador da trilha e das partituras
```

## Como alterar

- **Identidade visual:** o bloco `:root` em `assets/css/base.css` centraliza as cores. A cor dos filmes está em `producao/video/shared/mundo.js`, e os filmes precisam ser renderizados de novo.
- **Marca do cliente:** troque o quadro "Sua marca" em `Kit.app` (`kit.js`) e acrescente o logo à tela inicial.
- **Dados, nomes e valores:** `assets/js/data.js`. Totais, saldos e situações são calculados: altere a origem, nunca a tela.
- **Textos de uma cena:** arquivo da cena em `assets/js/scenes/`.
- **Vídeos:** edite `producao/video/<nome>/index.html` e rode `producao/video/render-all.sh` (ou `render-all.sh transicao`). Usa HyperFrames via `npx` e ffmpeg, localmente.
- **Áudio:** `python3 producao/audio/gerar_trilha.py` e depois `producao/audio/finalizar.sh`. As partituras seguem os tempos dos filmes: mudou um, ajuste o outro.

## Comportamentos de segurança

- **Vídeo indisponível:** a apresentação segue direto para a cena.
- **Áudio indisponível:** o restante funciona normalmente.
- **`prefers-reduced-motion`:** sem filmes nem avanço automático; cada etapa aparece pronta e avança com a seta.

## Sobre o conteúdo

- Todos os dados são fictícios e identificados como ilustrativos: obras, pessoas, fornecedores, clientes, valores e indicadores.
- A apresentação não afirma nome, logotipo, número de obras, faturamento, equipe ou resultados da construtora.
- Os desafios da cena 02 são apresentados como comuns ao setor, não como diagnóstico da empresa.
- A identidade visual é provisória.

## Créditos técnicos

- Vídeos: motion design original em Three.js e GSAP, renderizado com HyperFrames.
- Áudio: composição original sintetizada em Python (numpy e scipy), sem samples nem música de terceiros.
- Bibliotecas: GSAP (licença padrão GreenSock), Three.js (MIT), Archivo e IBM Plex Mono (SIL OFL), Font Awesome Free (fontes SIL OFL).
- Logo TSA: versões preta e branca recortadas na margem transparente e reduzidas, sem mudar cor nem proporção.
