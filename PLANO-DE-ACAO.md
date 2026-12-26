# Plano de ação — GymGames

Dezembro de 2026. O que foi pesquisado, o que entrou no jogo e o que fica para depois.

## Ponto de partida

O jogo já tem simulação completa, carreira, quiz, catálogo de vídeos e montador de série. Faltava motivo para **voltar todo dia**, uma forma de **memorizar** os 1.297 elementos FIG, retorno sensorial nas conquistas e proteção do progresso, que vive só no navegador.

Regra adotada: manter o projeto sem build e sem servidor, para continuar publicando direto no GitHub Pages.

## Ferramentas avaliadas

Versões e licenças conferidas no registro npm em 26/12/2026.

| Ferramenta | Versão | Licença | Decisão | Motivo |
|---|---|---|---|---|
| [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) | 6.0.1 | MIT | **Usada** | Repetição espaçada FSRS; tem arquivo pronto para navegador |
| [MiniSearch](https://github.com/lucaong/minisearch) | 7.3.0 | MIT | **Usada** | Busca com tolerância a erro de digitação em todos os aparelhos |
| [canvas-confetti](https://github.com/catdad/canvas-confetti) | 1.9.4 | ISC | **Usada** | 25 KB, respeita "reduzir movimento" |
| [ZzFX](https://github.com/KilledByAPixel/ZzFX) | 1.4.0 | MIT | **Usada** | Sons gerados por código, sem arquivos de áudio |
| [Fuse.js](https://github.com/krisk/Fuse) | 7.5.0 | Apache-2.0 | Descartada | Mesma função do MiniSearch |
| [Howler](https://github.com/goldfire/howler.js) | 2.2.4 | MIT | Descartada | Exige arquivos de áudio; última publicação em 2023 |
| [Workbox](https://github.com/GoogleChrome/workbox) | 7.4.1 | MIT | Descartada | Pede etapa de build; um `sw.js` curto resolve |
| [Driver.js](https://github.com/kamranahmedse/driver.js) | 1.14.0 | MIT | **Usada** | Tour guiado, carregado só quando abre |
| [Chart.js](https://github.com/chartjs/Chart.js) | 4.6.4 | MIT | Descartada | Um gráfico pequeno em HTML e CSS resolve sem mais uma biblioteca |
| [Trystero](https://github.com/dmotz/trystero) | 0.27.0 | MIT | Depois | Partida ao vivo sem servidor próprio, mas depende de relays públicos; o duelo por link cobre o essencial |
| [MediaPipe Tasks Vision](https://github.com/google-ai-edge/mediapipe) | 1.5.0 | Apache-2.0 | **Usada** | Detecção de pose; cerca de 20 MB baixados do CDN só ao ligar a câmera |

Não encontrei no GitHub um simulador aberto de ginástica artística com nota D para reaproveitar. O equivalente mais próximo é o app comercial Gym Art.

## Implementado

- [x] **Treino inteligente** (aba Treino): cartões com a figura do elemento; o app agenda a próxima revisão. 10 novos por dia, com opção de estudar mais.
- [x] **Erros do quiz viram treino**: o elemento errado entra na fila de revisão.
- [x] **Desafio do dia**: 5 perguntas definidas pela data, iguais para quem joga no mesmo idioma. Uma tentativa, sequência de dias e resultado compartilhável.
- [x] **Sons e confete**: acerto, erro, queda, cravada e medalhas da sua equipe. Botão de som no topo.
- [x] **Busca tolerante**: sem resultado exato, sugere elementos parecidos de qualquer aparelho ("bilez" encontra Biles).
- [x] **Backup**: baixar e restaurar todo o progresso, na tela Carreira.
- [x] **App instalável e offline**: figuras do Código sob demanda (14 MB). Vídeos continuam exigindo internet.
- [x] **Duelo por link**: 7 perguntas; o link leva as mesmas perguntas e a sua pontuação para o amigo superar. As perguntas aparecem no idioma de quem criou.
- [x] **Medalhas por competição**: gráfico das últimas 30 competições na Carreira, com tabela.
- [x] **Laboratório de posições (beta)**: a câmera mede ângulos em parada de mãos, espacate, esquadro e equilíbrio. O vídeo não sai do aparelho.
- [x] **Tour rápido** na primeira visita, com botão para rever.
- [x] **Inglês e espanhol completos** nas regras, no quiz e no montador.
- [x] **Tailwind compilado**: 9 KB no lugar de um script de 400 KB. Estilos comparados com o CDN em 18 telas, no celular e no computador, sem diferença.
- [x] **Correção**: trocar o idioma na Carreira não leva mais à tela inicial.

## Identidade visual

Direção: azul de tablado, branco de giz e placar escuro com a nota em amarelo.

- **Cores:** variáveis em `:root` no HTML (claro e escuro). `--accent` é o azul de ação; o amarelo fica para nota e quiz.
- **Componentes:** `extras/visual.css`, carregado depois dos estilos originais.
- **Letras:** Archivo larga nos títulos, Saira Condensed nos números e rótulos.
- **Acrobacia da tela inicial:** desenhada por código em `acroArt()`. Cada linha de `poses` é um quadro; mude os ângulos para criar outro elemento.
- **Card de compartilhar:** story 1080 × 1920 em `svgCardMarkup()`, com as fontes embutidas na imagem (sem internet, usa a fonte do aparelho).
- **Movimento:** só na abertura, na revelação da nota, na troca de posição do ranking e no pódio. Respeita "reduzir movimento".

## Próximas etapas

1. **Calibrar o laboratório de posições** com ginastas de verdade. As faixas de desconto seguem a ideia do Código, com margem para a imprecisão da câmera, e ainda não foram comparadas com a nota de um árbitro.
2. **Duelo ao vivo** com Trystero, se o duelo por link tiver uso.
3. **Descrições dos elementos em espanhol.** Hoje aparecem em inglês, como no Código original.

## Como está organizado

| Caminho | Conteúdo |
|---|---|
| `extras/i18n.js` | Traduções das regras, grupos e perguntas |
| `extras/camera.js` | Medição de ângulos e nota das posições |
| `extras/extras.js`, `extras/extras.css` | As demais novidades. O HTML chama este módulo pela função `fx(...)`; se ele falhar, o jogo continua |
| `vendor/` | Bibliotecas de terceiros sem alteração de código e o `tailwind.css` gerado, com as licenças em `LICENSES.txt` |
| `sw.js`, `manifest.webmanifest`, `icons/` | Modo offline e instalação |

Ao criar um arquivo de código novo, inclua-o na lista `SHELL` de `sw.js`. Se trocar uma figura em `codigo-img/`, mude `gymgames-img-v1` para `v2` em `sw.js` e em `extras/extras.js`.

### Atualizar o Tailwind

Se usar no HTML ou em `extras/` uma classe Tailwind que ainda não existia, gere o CSS de novo, na raiz do projeto:

```bash
echo '@tailwind base;@tailwind components;@tailwind utilities;' | npx tailwindcss@3.4.19 -i - -o vendor/tailwind.css --minify --content './fantasy_gymnastics_royale.html,./extras/*.js'
```

Ao mudar a ordem ou o texto de uma pergunta de regras no HTML, atualize a tradução correspondente em `extras/i18n.js`.
