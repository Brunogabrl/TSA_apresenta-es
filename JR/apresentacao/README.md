# Apresentação comercial JR Ramos | TSA

Proposta interativa de gestão integrada de requisições, compras e estoque.
Desenvolvida pela TSA, Tavares Sistemas e Automação. Funciona 100% local, sem backend e sem internet.

## Como abrir

**Opção 1 (mais simples):** dê dois cliques em `index.html`. Abre em Chrome, Edge ou Firefox.

**Opção 2 (servidor local):**

```bash
cd ~/Documents/TSA/Jr_ramos/apresentacao
python3 -m http.server 8080
# abrir http://localhost:8080
```

Para o dia da apresentação: use Chrome ou Edge, em monitor ou TV 16:9, e clique em **Iniciar apresentação**. O clique libera a tela cheia e a trilha, conforme as regras dos navegadores.

## Modos

- **Apresentação narrativa:** toca a abertura e segue as cenas em sequência, com avanço automático. O botão de relógio (ou `A`) desliga o avanço automático para quem prefere conduzir a fala.
- **Navegação livre (manual):** toca a mesma abertura, roda cada etapa e aguarda o apresentador. A cena só muda quando as etapas terminam. O índice fica em `G`.

A abertura com a chegada do caminhão é a primeira etapa da cena 01 nos dois modos e toca uma vez por sessão. Pausar, retomar ou voltar à cena não a repete. Para rever, use `←` na primeira etapa da cena 01.

## Indicador de etapas

No canto inferior direito, ao lado da linha de progresso. Mostra as etapas da cena atual (`● ● ● ○ ○  03 / 05`), e não as páginas. O ponto verde é a etapa atual. Na última etapa aparece **Próxima cena**: o avanço seguinte muda de página.

Para criar uma etapa em uma cena: `tl.addLabel('nome', tempo)` na linha do tempo. Navegação e indicador usam essa mesma lista (`stepTimes` em `engine.js`).

Link direto para uma cena: `index.html#6`.

## Atalhos

| Tecla | Ação |
| --- | --- |
| `→` `PgDn` | Avançar etapa (funciona com passador de slides) |
| `←` `PgUp` | Voltar etapa |
| `Shift` + `→` `←` | Próxima cena ou cena anterior |
| `Espaço` | Pausar ou retomar (a trilha abaixa enquanto pausado) |
| `F` | Tela cheia |
| `G` | Índice |
| `L` | Alternar narrativa e navegação livre |
| `A` | Avanço automático |
| `M` | Ligar ou desligar a trilha |
| `Home` `End` | Primeira ou última cena |
| `?` | Lista de atalhos |

No toque: deslize para os lados. A barra de progresso no rodapé também é clicável.

## Telas interativas

As animações mostram o fluxo. Ao final delas, alguns pontos respondem de verdade, bom para quando o cliente pedir para ver algo:

- **Cena 06:** filtros de unidade, departamento, prioridade e responsável; clique em qualquer cartão para abrir os detalhes.
- **Cena 08:** botões Aprovar, Reprovar e Devolver para ajustes.
- **Cena 11:** passe o mouse sobre os gráficos para ver os valores.

## Estrutura

```
index.html               ponto de entrada
assets/css/              base, cenas, telas do sistema (app) e controles (hud)
assets/js/engine.js      navegação, filmes, áudio, atalhos
assets/js/kit.js         componentes e utilitários de animação
assets/js/data.js        massa de dados ilustrativa (única fonte de verdade)
assets/js/iso.js         ilustração isométrica gerada por código
assets/js/scenes/        uma cena por arquivo (s01 a s12)
assets/js/vendor/        GSAP 3.15 (linhas do tempo pausáveis e reversíveis)
assets/video/            abertura, transição e encerramento (WebM, MP4 e pôster)
assets/audio/            trilha original
assets/img/ e fonts/     logos, Inter e ícones Font Awesome (locais)
producao/                fontes editáveis dos vídeos e da trilha
```

## Como alterar

- **Dados, nomes e valores:** `assets/js/data.js`. Códigos como `REQ-2026-0148` atravessam várias cenas: altere pelo arquivo, não em cada tela.
- **Textos de uma cena:** arquivo da cena em `assets/js/scenes/`.
- **Vídeos:** edite `producao/video/<nome>/index.html` e rode `producao/video/render-all.sh` (usa HyperFrames via `npx` e ffmpeg).
- **Trilha:** `python3 producao/audio/gerar_trilha.py` gera o WAV; depois normalize e converta para `assets/audio/trilha.mp3` com ffmpeg (`loudnorm=I=-20:TP=-2:LRA=9`).

## Comportamentos de segurança

- **Vídeo indisponível:** se o filme não carregar, a apresentação segue direto para o título da cena. Os vídeos de fundo mostram um pôster.
- **Trilha indisponível:** o botão de áudio é desativado e o restante funciona normalmente.
- **`prefers-reduced-motion`:** sem filmes nem avanço automático; cada etapa aparece pronta e avança com a seta.

## Sobre o conteúdo

- Todos os dados das telas são fictícios e identificados como ilustrativos: pessoas, fornecedores, CNPJs zerados, valores e indicadores.
- Unidades, departamentos e alçadas aparecem como exemplos, não como informação da JR Ramos. A apresentação não afirma quantidades de funcionários, unidades, compras ou materiais da empresa.
- Os desafios da cena 03 são apresentados como comuns ao setor, não como diagnóstico da empresa.
- A ilustração isométrica é conceitual e não retrata instalações reais.

## Créditos técnicos

- Vídeos: motion design original em SVG e GSAP, renderizado com HyperFrames.
- Trilha: composição original sintetizada em Python (numpy e scipy), sem samples nem música de terceiros.
- Bibliotecas: GSAP (licença padrão GreenSock), Inter (SIL OFL), Font Awesome Free (fontes SIL OFL).
- Logo TSA: `tsa_logo_preta.png` e `tsa_logo_branca.png` (originais) geram `tsa-logo-preta.png` e `tsa-logo-branca.png`, recortadas na margem transparente e reduzidas, sem mudar cor nem proporção. Foi removido apenas um ponto solto do canto do arquivo-fonte.
