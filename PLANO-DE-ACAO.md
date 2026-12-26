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
| [Driver.js](https://github.com/kamranahmedse/driver.js) | 1.14.0 | MIT | Depois | Tour guiado para novos jogadores |
| [Chart.js](https://github.com/chartjs/Chart.js) | 4.6.4 | MIT | Depois | Gráfico de evolução da carreira |
| [Trystero](https://github.com/dmotz/trystero) | 0.27.0 | MIT | Depois | Partidas entre amigos sem servidor próprio (WebRTC) |
| [MediaPipe Tasks Vision](https://github.com/google-ai-edge/mediapipe) | 1.5.0 | Apache-2.0 | Depois | Detecção de pose pela câmera; pacote pesado |

Não encontrei no GitHub um simulador aberto de ginástica artística com nota D para reaproveitar. O equivalente mais próximo é o app comercial Gym Art.

## Implementado

- [x] **Treino inteligente** (aba Treino): cartões com a figura do elemento; o app agenda a próxima revisão. 10 novos por dia, com opção de estudar mais.
- [x] **Erros do quiz viram treino**: o elemento errado entra na fila de revisão.
- [x] **Desafio do dia**: 5 perguntas definidas pela data, iguais para quem joga no mesmo idioma. Uma tentativa, sequência de dias e resultado compartilhável.
- [x] **Sons e confete**: acerto, erro, queda, cravada e medalhas da sua equipe. Botão de som no topo.
- [x] **Busca tolerante**: sem resultado exato, sugere elementos parecidos de qualquer aparelho ("bilez" encontra Biles).
- [x] **Backup**: baixar e restaurar todo o progresso, na tela Carreira.
- [x] **App instalável e offline**: figuras do Código sob demanda (14 MB). Vídeos continuam exigindo internet.
- [x] **Correção**: trocar o idioma na Carreira não leva mais à tela inicial.

## Próximas etapas

1. **Tailwind compilado.** Hoje o CSS vem de um CDN que o próprio Tailwind não recomenda para produção. Compilar deixa a abertura mais rápida, mas exige rodar um comando a cada mudança de layout.
2. **Traduções que faltam.** Parte do quiz ainda aparece em português nos modos inglês e espanhol.
3. **Tour inicial** com Driver.js.
4. **Gráfico de evolução** na Carreira.
5. **Duelo online** com Trystero: draft e quiz entre dois jogadores.
6. **Experimento com câmera** (MediaPipe): segurar a parada de mãos ou o espacate e receber uma nota de execução.

## Como está organizado

| Caminho | Conteúdo |
|---|---|
| `extras/extras.js`, `extras/extras.css` | Todas as novidades. O HTML chama este módulo pela função `fx(...)`; se ele falhar, o jogo continua |
| `vendor/` | Bibliotecas de terceiros sem alteração de código, com as licenças em `LICENSES.txt` |
| `sw.js`, `manifest.webmanifest`, `icons/` | Modo offline e instalação |

Ao criar um arquivo de código novo, inclua-o na lista `SHELL` de `sw.js`. Se trocar uma figura em `codigo-img/`, mude `gymgames-img-v1` para `v2` em `sw.js` e em `extras/extras.js`.
