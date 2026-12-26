/* GymGames · módulo de extras
   Treino com repetição espaçada (ts-fsrs), Desafio do Dia, sons (ZzFX), confete (canvas-confetti),
   busca tolerante a erros (MiniSearch), duelo por link, gráfico da carreira, tour (Driver.js),
   laboratório de posições (camera.js), backup e modo offline.
   O jogo chama este módulo por ganchos (função fx no HTML); se ele não carregar, o jogo segue funcionando. */
(function () {
  "use strict";
  let G = null; // ponte com o jogo, recebida em install()

  const WORDS = {
    "pt-BR": {
      duelT: "Duelo por link", duelS: "Responda 7 perguntas e desafie um amigo.", duelGo: "Criar duelo", duelVs: "Duelo contra {n} · {p} pt para superar", duelNew: "Novo duelo: sua pontuação vai no link", duelYou: "Você",
      duelWin: "Você venceu!", duelLose: "{n} venceu", duelTie: "Empate!", duelReady: "Sua marca: {p} pt", duelSend: "Enviar desafio", duelReply: "Enviar meu resultado", duelText: "Fiz {p} pt no duelo do GymGames. Consegue superar?", duelBad: "Link de duelo inválido.", linkCopied: "Link copiado. Envie para seu amigo.",
      evoT: "Medalhas por competição", evoS: "Suas últimas {n} competições, da mais antiga à mais recente", evoTable: "Ver tabela", evoDate: "Data", evoRank: "Posição", gold: "Ouro", silver: "Prata", bronze: "Bronze", evoNone: "sem medalha",
      tourGo: "Ver tour rápido", tourNext: "Próximo", tourPrev: "Voltar", tourEnd: "Jogar", tour: [["Monte sua equipe", "Dê um nome, escolha a bandeira, a modalidade e a competição."], ["Comece a competir", "Escolha seus atletas no draft ou deixe o jogo montar a equipe para você."], ["Aprenda todo dia", "Desafio do dia, treino das figuras, duelo com amigos e teste de posições pela câmera."], ["Consulte o Código", "Regras, elementos, vídeos e o montador de séries ficam sempre aqui."]],
      camT: "Teste sua posição", camS: "A câmera mede seus ângulos e dá uma nota.", camGo: "Abrir câmera", camTitle: "Laboratório de posições", camIntro: "Escolha a posição, apoie o celular a 2 ou 3 metros e segure por 2 segundos. A nota parte de 10 e perde pontos por desvio de ângulo.", camPrivacy: "O vídeo é analisado no seu aparelho e não é gravado nem enviado. Na primeira vez são baixados cerca de 20 MB.", camSafe: "Experimental: não substitui um treinador. Faça só o que já domina, em espaço livre, com colchão e alguém por perto.",
      camStart: "Ligar câmera", camStop: "Desligar", camFlip: "Trocar câmera", camLoad: "Preparando…", camFind: "Mostre o corpo inteiro", camAdjust: "Ajuste a posição", camHold: "Segure!", camDone: "Valeu!", camBest: "Melhor: {s} · {t} s", camDenied: "Sem acesso à câmera. Libere a permissão no navegador.", camFail: "Não foi possível iniciar. Confira a internet e a câmera.",
      poses: { handstand: "Parada de mãos", split: "Espacate", lsit: "Esquadro (L)", scale: "Equilíbrio" }, poseTips: { handstand: "Filme de lado.", split: "Filme de frente para a abertura das pernas.", lsit: "Filme de lado, braços apoiados.", scale: "Filme de lado, perna livre pelo menos na horizontal." }, items: { shoulders: "Ombros", hips: "Quadril", knees: "Joelhos", vertical: "Vertical", opening: "Abertura" },
      tab: "Treino", studyGo: "Treinar", title: "Treino inteligente", intro: "Veja a figura, tente lembrar o elemento e diga se acertou. O app calcula quando mostrar cada um de novo.",
      thisApp: "Este aparelho", allApps: "Todos", due: "Para revisar", fresh: "Novos hoje", known: "Dominados", ask: "Que elemento é este? Qual o valor?",
      reveal: "Mostrar resposta", grades: ["Errei", "Difícil", "Bom", "Fácil"], keys: "Teclado: espaço mostra, 1 a 4 avaliam.",
      doneT: "Treino em dia", doneS: "Nada para revisar agora neste filtro.", next: "Próxima revisão: {w}", more: "Estudar mais 10 novos",
      min: "min", h: "h", d: "d", now: "agora", queued: "Elemento adicionado ao Treino para você revisar.",
      homeT: "Treino", homeDue: "{n} para revisar", homeNew: "Memorize os elementos FIG",
      dailyT: "Desafio do dia", dailyS: "5 perguntas, uma tentativa por dia.", dailyPlay: "Jogar", dailyGo: "Continuar", dailySee: "Ver resultado", streak: "{n} dia(s) seguidos",
      dailyDone: "{n} de 5 certas", bestStreak: "Recorde: {n}", back: "Voltar", share: "Compartilhar", copied: "Resultado copiado.", tomorrow: "Amanhã tem um novo desafio.",
      sound: "Som", didYouMean: "Você quis dizer", dataT: "Dados e modo offline", dataS: "Seu progresso fica só neste navegador. Faça backup para não perder ou para levar a outro aparelho.",
      exp: "Baixar backup", imp: "Restaurar backup", impAsk: "Restaurar substitui o progresso atual deste navegador. Continuar?", impBad: "Arquivo de backup inválido.",
      figs: "Baixar figuras (14 MB)", figsGo: "Baixando {a}/{b}", figsOk: "Figuras salvas para uso offline.", figsErr: "{n} figuras falharam. Tente de novo.", figsNo: "Offline indisponível neste navegador.", install: "Instalar app"
    },
    en: {
      duelT: "Duel by link", duelS: "Answer 7 questions and challenge a friend.", duelGo: "Create duel", duelVs: "Duel against {n} · {p} pt to beat", duelNew: "New duel: your score goes in the link", duelYou: "You",
      duelWin: "You won!", duelLose: "{n} won", duelTie: "It's a tie!", duelReady: "Your mark: {p} pt", duelSend: "Send challenge", duelReply: "Send my result", duelText: "I scored {p} pt in the GymGames duel. Can you beat it?", duelBad: "Invalid duel link.", linkCopied: "Link copied. Send it to your friend.",
      evoT: "Medals per competition", evoS: "Your last {n} competitions, oldest to newest", evoTable: "Show table", evoDate: "Date", evoRank: "Rank", gold: "Gold", silver: "Silver", bronze: "Bronze", evoNone: "no medal",
      tourGo: "Quick tour", tourNext: "Next", tourPrev: "Back", tourEnd: "Play", tour: [["Build your team", "Name it, then choose the flag, discipline and competition."], ["Start competing", "Pick your gymnasts in the draft or let the game build the team for you."], ["Learn every day", "Daily challenge, figure study, duels with friends and a camera position test."], ["Check the Code", "Rules, elements, videos and the routine builder are always here."]],
      camT: "Test your position", camS: "The camera measures your angles and scores you.", camGo: "Open camera", camTitle: "Position lab", camIntro: "Choose a position, prop your phone 2 to 3 metres away and hold for 2 seconds. The score starts at 10 and drops for angle deviations.", camPrivacy: "Video is analysed on your device and is never recorded or sent. The first use downloads about 20 MB.", camSafe: "Experimental: it does not replace a coach. Only do what you already master, in a clear space, with a mat and someone nearby.",
      camStart: "Start camera", camStop: "Stop", camFlip: "Switch camera", camLoad: "Getting ready…", camFind: "Show your whole body", camAdjust: "Adjust your position", camHold: "Hold!", camDone: "Counted!", camBest: "Best: {s} · {t} s", camDenied: "No camera access. Allow it in your browser.", camFail: "Could not start. Check your connection and camera.",
      poses: { handstand: "Handstand", split: "Split", lsit: "L-sit", scale: "Scale" }, poseTips: { handstand: "Film from the side.", split: "Film facing the leg opening.", lsit: "Film from the side, arms supporting.", scale: "Film from the side, free leg at least horizontal." }, items: { shoulders: "Shoulders", hips: "Hips", knees: "Knees", vertical: "Vertical", opening: "Opening" },
      tab: "Study", studyGo: "Start", title: "Smart study", intro: "Look at the figure, try to recall the element and rate yourself. The app works out when to show each one again.",
      thisApp: "This apparatus", allApps: "All", due: "To review", fresh: "New today", known: "Mastered", ask: "Which element is this? What is its value?",
      reveal: "Show answer", grades: ["Again", "Hard", "Good", "Easy"], keys: "Keyboard: space reveals, 1 to 4 rate.",
      doneT: "All caught up", doneS: "Nothing to review right now in this filter.", next: "Next review: {w}", more: "Study 10 more new",
      min: "min", h: "h", d: "d", now: "now", queued: "Element added to Study for review.",
      homeT: "Study", homeDue: "{n} to review", homeNew: "Memorize the FIG elements",
      dailyT: "Daily challenge", dailyS: "5 questions, one attempt a day.", dailyPlay: "Play", dailyGo: "Continue", dailySee: "See result", streak: "{n}-day streak",
      dailyDone: "{n} of 5 correct", bestStreak: "Best: {n}", back: "Back", share: "Share", copied: "Result copied.", tomorrow: "A new challenge arrives tomorrow.",
      sound: "Sound", didYouMean: "Did you mean", dataT: "Data and offline mode", dataS: "Your progress lives only in this browser. Back it up to keep it safe or move it to another device.",
      exp: "Download backup", imp: "Restore backup", impAsk: "Restoring replaces the current progress in this browser. Continue?", impBad: "Invalid backup file.",
      figs: "Download figures (14 MB)", figsGo: "Downloading {a}/{b}", figsOk: "Figures saved for offline use.", figsErr: "{n} figures failed. Try again.", figsNo: "Offline mode is unavailable in this browser.", install: "Install app"
    },
    es: {
      duelT: "Duelo por enlace", duelS: "Responde 7 preguntas y desafía a un amigo.", duelGo: "Crear duelo", duelVs: "Duelo contra {n} · {p} pt por superar", duelNew: "Nuevo duelo: tu puntuación va en el enlace", duelYou: "Tú",
      duelWin: "¡Ganaste!", duelLose: "Ganó {n}", duelTie: "¡Empate!", duelReady: "Tu marca: {p} pt", duelSend: "Enviar desafío", duelReply: "Enviar mi resultado", duelText: "Hice {p} pt en el duelo de GymGames. ¿Puedes superarlo?", duelBad: "Enlace de duelo no válido.", linkCopied: "Enlace copiado. Envíalo a tu amigo.",
      evoT: "Medallas por competición", evoS: "Tus últimas {n} competiciones, de la más antigua a la más reciente", evoTable: "Ver tabla", evoDate: "Fecha", evoRank: "Posición", gold: "Oro", silver: "Plata", bronze: "Bronce", evoNone: "sin medalla",
      tourGo: "Ver tour rápido", tourNext: "Siguiente", tourPrev: "Volver", tourEnd: "Jugar", tour: [["Forma tu equipo", "Ponle nombre y elige bandera, modalidad y competición."], ["Empieza a competir", "Elige a tus gimnastas en el draft o deja que el juego forme el equipo."], ["Aprende cada día", "Desafío del día, estudio de figuras, duelos con amigos y prueba de posiciones con la cámara."], ["Consulta el Código", "Reglas, elementos, vídeos y el creador de series están siempre aquí."]],
      camT: "Prueba tu posición", camS: "La cámara mide tus ángulos y te da una nota.", camGo: "Abrir cámara", camTitle: "Laboratorio de posiciones", camIntro: "Elige la posición, apoya el móvil a 2 o 3 metros y mantén 2 segundos. La nota parte de 10 y baja por desvíos de ángulo.", camPrivacy: "El vídeo se analiza en tu dispositivo y no se graba ni se envía. La primera vez se descargan unos 20 MB.", camSafe: "Experimental: no sustituye a un entrenador. Haz solo lo que ya dominas, en un espacio libre, con colchoneta y alguien cerca.",
      camStart: "Encender cámara", camStop: "Apagar", camFlip: "Cambiar cámara", camLoad: "Preparando…", camFind: "Muestra todo el cuerpo", camAdjust: "Ajusta la posición", camHold: "¡Mantén!", camDone: "¡Válido!", camBest: "Mejor: {s} · {t} s", camDenied: "Sin acceso a la cámara. Permítelo en el navegador.", camFail: "No se pudo iniciar. Revisa la conexión y la cámara.",
      poses: { handstand: "Parada de manos", split: "Spagat", lsit: "Escuadra (L)", scale: "Equilibrio" }, poseTips: { handstand: "Graba de lado.", split: "Graba de frente a la apertura de piernas.", lsit: "Graba de lado, con apoyo de brazos.", scale: "Graba de lado, pierna libre al menos horizontal." }, items: { shoulders: "Hombros", hips: "Cadera", knees: "Rodillas", vertical: "Vertical", opening: "Apertura" },
      tab: "Estudio", studyGo: "Empezar", title: "Estudio inteligente", intro: "Mira la figura, intenta recordar el elemento y evalúate. La app calcula cuándo mostrarte cada uno de nuevo.",
      thisApp: "Este aparato", allApps: "Todos", due: "Por repasar", fresh: "Nuevos hoy", known: "Dominados", ask: "¿Qué elemento es? ¿Cuál es su valor?",
      reveal: "Mostrar respuesta", grades: ["Fallé", "Difícil", "Bien", "Fácil"], keys: "Teclado: espacio muestra, 1 a 4 evalúan.",
      doneT: "Estudio al día", doneS: "Nada que repasar ahora en este filtro.", next: "Próximo repaso: {w}", more: "Estudiar 10 nuevos más",
      min: "min", h: "h", d: "d", now: "ahora", queued: "Elemento añadido a Estudio para repasar.",
      homeT: "Estudio", homeDue: "{n} por repasar", homeNew: "Memoriza los elementos FIG",
      dailyT: "Desafío del día", dailyS: "5 preguntas, un intento al día.", dailyPlay: "Jugar", dailyGo: "Continuar", dailySee: "Ver resultado", streak: "{n} día(s) seguidos",
      dailyDone: "{n} de 5 correctas", bestStreak: "Récord: {n}", back: "Volver", share: "Compartir", copied: "Resultado copiado.", tomorrow: "Mañana habrá un nuevo desafío.",
      sound: "Sonido", didYouMean: "Quizás quisiste decir", dataT: "Datos y modo sin conexión", dataS: "Tu progreso vive solo en este navegador. Haz una copia para no perderlo o llevarlo a otro dispositivo.",
      exp: "Descargar copia", imp: "Restaurar copia", impAsk: "Restaurar reemplaza el progreso actual de este navegador. ¿Continuar?", impBad: "Archivo de copia no válido.",
      figs: "Descargar figuras (14 MB)", figsGo: "Descargando {a}/{b}", figsOk: "Figuras guardadas para uso sin conexión.", figsErr: "Fallaron {n} figuras. Inténtalo de nuevo.", figsNo: "Modo sin conexión no disponible en este navegador.", install: "Instalar app"
    }
  };
  const w = (k, v = {}) => {
    const s = (WORDS[G.state.lang] || WORDS["pt-BR"])[k];
    return typeof s === "string" ? s.replace(/\{(\w+)\}/g, (_, x) => v[x] ?? "") : s;
  };
  const read = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) || fallback; } catch (_) { return fallback; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) { /* cota cheia */ } };
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const yesterdayKey = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d); };

  /* ================= SONS (ZzFX) ================= */
  const MUTE_KEY = "gym-royale-muted";
  let muted = false, zz = null, zzLoading = null;
  const SFX = {
    right: [[0, [.7, 0, 660, .01, .06, .18, 1, 1.4, 0, 0, 330, .06]]],
    wrong: [[0, [.6, 0, 190, .01, .09, .16, 2, .8, -3]]],
    stick: [[0, [.7, 0, 520, .01, .04, .14, 1, 1.2, 0, 0, 260, .05]]],
    fall: [[0, [.8, 0, 90, .01, .05, .22, 4, 1, -1]]],
    medal: [[0, [.7, 0, 523.25, .01, .1, .18, 1]], [130, [.7, 0, 659.25, .01, .1, .18, 1]], [260, [.7, 0, 783.99, .01, .1, .2, 1]], [400, [.8, 0, 1046.5, .01, .25, .4, 1]]]
  };
  // O módulo cria o AudioContext ao carregar; por isso só é importado após o primeiro gesto.
  function loadSound() {
    if (muted || zz || zzLoading) return;
    zzLoading = import("../vendor/zzfx.js").then((m) => { zz = m.ZZFX; zz.volume = .22; }).catch(() => { zzLoading = null; });
  }
  function sound(name) {
    if (muted || !zz || !SFX[name]) return;
    if (zz.audioContext.state !== "running") zz.audioContext.resume();
    SFX[name].forEach(([ms, p]) => setTimeout(() => zz.play(...p), ms));
  }
  function paintSoundButton() {
    const b = document.getElementById("soundButton"); if (!b) return;
    b.title = w("sound"); b.setAttribute("aria-label", w("sound")); b.setAttribute("aria-pressed", String(!muted));
    b.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9Z"/>${muted ? '<path d="m17 9 5 6M22 9l-5 6"/>' : '<path d="M17 9a4 4 0 0 1 0 6M19.5 6.5a8 8 0 0 1 0 11"/>'}</svg>`;
  }

  /* ================= CONFETE ================= */
  const celebrated = new WeakSet();
  function burst(rank = 1) {
    if (!window.confetti) return;
    const colors = [["#c99700", "#ffd95a", "#0e6d66"], ["#98a2ac", "#dfe5ea", "#0e6d66"], ["#b06a2c", "#e0a36d", "#0e6d66"]][rank - 1];
    const base = { disableForReducedMotion: true, colors, zIndex: 60, particleCount: rank === 1 ? 90 : 50, spread: 65, ticks: 180 };
    window.confetti({ ...base, origin: { x: .15, y: .7 }, angle: 60 });
    window.confetti({ ...base, origin: { x: .85, y: .7 }, angle: 120 });
  }
  // results é o objeto da fase: comemora uma única vez, mesmo que a tela seja redesenhada.
  function celebrate(results, rank) {
    if (!results || !(rank >= 1 && rank <= 3) || celebrated.has(results)) return;
    celebrated.add(results); burst(rank); sound("medal");
  }

  /* ================= TREINO (ts-fsrs) ================= */
  const STUDY_KEY = "gym-royale-study-v1", SESSION_NEW = 10, LEARN_AHEAD = 20 * 60000, MASTERED_DAYS = 21;
  let study = null, scheduler = null, elements = null;
  const cur = { key: null, open: false, all: false };

  function allElements() {
    if (elements) return elements;
    elements = new Map();
    ["WAG", "MAG"].forEach((g) => G.CODE_APPS[g].forEach((a) => G.codeRows(g, a).forEach((row) => elements.set(`${g}:${a}:${row[0]}`, { g, a, row }))));
    return elements;
  }
  function data() {
    if (!study) { study = read(STUDY_KEY, {}); if (!study.cards || typeof study.cards !== "object") study.cards = {}; }
    if (study.day !== dayKey()) { study.day = dayKey(); study.fresh = 0; study.limit = SESSION_NEW; }
    return study;
  }
  // Cartão compacto: [due, stability, difficulty, scheduled_days, learning_steps, reps, lapses, state, last_review]
  const pack = (c) => [+c.due, +c.stability.toFixed(4), +c.difficulty.toFixed(4), c.scheduled_days, c.learning_steps, c.reps, c.lapses, c.state, c.last_review ? +c.last_review : 0];
  const unpack = (p) => p ? { due: new Date(p[0]), stability: p[1], difficulty: p[2], elapsed_days: 0, scheduled_days: p[3], learning_steps: p[4], reps: p[5], lapses: p[6], state: p[7], ...(p[8] ? { last_review: new Date(p[8]) } : {}) } : window.FSRS.createEmptyCard(new Date());
  const fsrs = () => scheduler || (scheduler = window.FSRS.fsrs({ enable_fuzz: true, request_retention: .9 }));
  const inScope = (key) => cur.all || key.startsWith(`${G.codex.gender}:${G.codex.app}:`);
  const dueKeys = (ahead = 0, scope = inScope) => Object.keys(data().cards).filter((k) => allElements().has(k) && scope(k) && data().cards[k][0] <= Date.now() + ahead).sort((x, y) => data().cards[x][0] - data().cards[y][0]);

  function pickCard() {
    const S = data();
    const due = dueKeys(); if (due.length) return due[0];
    if (S.fresh < S.limit) {
      const unseen = [...allElements().keys()].filter((k) => inScope(k) && !S.cards[k]);
      if (unseen.length) return unseen[Math.floor(Math.random() * unseen.length)];
    }
    // Sem novos: adianta cartões em aprendizagem que venceriam nos próximos minutos.
    return dueKeys(LEARN_AHEAD).find((k) => S.cards[k][7] === 1 || S.cards[k][7] === 3) || null;
  }
  function span(ms) {
    const m = Math.max(1, Math.round(ms / 60000));
    return m < 60 ? `${m} ${w("min")}` : m < 1440 ? `${Math.round(m / 60)} ${w("h")}` : `${Math.round(m / 1440)} ${w("d")}`;
  }
  function studyBody() {
    if (!window.FSRS) return "";
    const head = G.codexGenderApps(), S = data(); // pode corrigir o aparelho ativo; chamar antes de filtrar
    if (cur.key && (!inScope(cur.key) || !allElements().has(cur.key))) cur.key = null;
    if (!cur.key) { cur.key = pickCard(); cur.open = false; }
    const keys = [...allElements().keys()].filter(inScope);
    const seen = keys.filter((k) => S.cards[k]);
    const known = seen.filter((k) => S.cards[k][7] === 2 && S.cards[k][1] >= MASTERED_DAYS).length;
    const stats = `<div class="st-stats">
        <div class="metric"><div class="metric-num">${dueKeys().length}</div><div class="metric-cap">${w("due")}</div></div>
        <div class="metric"><div class="metric-num">${S.fresh}/${S.limit}</div><div class="metric-cap">${w("fresh")}</div></div>
        <div class="metric"><div class="metric-num">${known}<small>/${keys.length}</small></div><div class="metric-cap">${w("known")}</div></div>
      </div>
      <div class="st-bar" aria-hidden="true"><i class="k" style="width:${(known / keys.length * 100).toFixed(1)}%"></i><i class="s" style="width:${((seen.length - known) / keys.length * 100).toFixed(1)}%"></i></div>`;
    return `<h2 class="display text-2xl">${w("title")}</h2><p class="sub mb-3">${w("intro")}</p>${head}
      <div class="segment st-scope"><button class="${cur.all ? "" : "active"}" data-act="studyScope" data-val="app">${w("thisApp")}</button><button class="${cur.all ? "active" : ""}" data-act="studyScope" data-val="all">${w("allApps")}</button></div>
      ${stats}${cur.key ? studyCard() : studyDone()}`;
  }
  function studyCard() {
    const { g, a, row } = allElements().get(cur.key), E = G.escapeHTML;
    const figs = (row[7] || []).map((r, i) => r ? G.codeFigure(g, row, i) : "").filter(Boolean).map((f) => `<div class="qimg-wrap">${f}</div>`).join("");
    const front = `<p class="kicker">${E(G.quizLabel({ g, a }))}</p><div class="st-figs">${figs}</div>`;
    if (!cur.open) return `<div class="st-card">${front}<p class="st-ask">${w("ask")}</p><button class="btn btn-primary w-full" data-act="studyReveal">${w("reveal")}</button><p class="codex-note">${w("keys")}</p></div>`;
    const now = new Date(), log = fsrs().repeat(unpack(data().cards[cur.key]), now);
    return `<div class="st-card">${front}
      <div class="st-answer">${G.valueBadge(a, row)}<div class="el-main"><div class="el-desc">${E(G.elementDescription(row)).split(" // ").join('<br>')}</div>
        <div class="el-meta"><span>${E(row[0])}</span><span>${E(G.codeGroupName(g, a, row[1]))}</span>${row[4] ? `<span class="el-name">${E(row[4])}</span>` : ""}</div>${G.elementVideoLinks(row, g, a)}</div></div>
      <div class="st-grades">${[1, 2, 3, 4].map((n) => `<button class="btn st-g${n}" data-act="studyGrade" data-val="${n}"><span>${w("grades")[n - 1]}</span><small>${span(log[n].card.due - now)}</small></button>`).join("")}</div></div>`;
  }
  function studyDone() {
    const S = data(), next = Object.keys(S.cards).filter(inScope).map((k) => S.cards[k][0]).sort((x, y) => x - y)[0];
    const hasNew = [...allElements().keys()].some((k) => inScope(k) && !S.cards[k]);
    return `<div class="quiz-intro"><h2 class="display text-2xl">${w("doneT")}</h2><p class="sub">${w("doneS")}${next ? ` ${w("next", { w: span(next - Date.now()) })}.` : ""}</p>${hasNew ? `<button class="btn btn-primary" data-act="studyMore">${w("more")}</button>` : ""}</div>`;
  }
  function redraw() { const y = window.scrollY; G.refreshCodexBody(); window.scrollTo(0, y); }
  function grade(n) {
    if (!cur.key || !cur.open || !(n >= 1 && n <= 4)) return;
    const S = data(), isNew = !S.cards[cur.key];
    S.cards[cur.key] = pack(fsrs().next(unpack(S.cards[cur.key]), new Date(), n).card);
    if (isNew) S.fresh++;
    write(STUDY_KEY, S);
    sound(n === 1 ? "wrong" : "right");
    cur.key = null; redraw();
  }
  // Erro no quiz: entra no Treino como cartão a revisar já; se já estava aprendido, conta como esquecimento.
  function queueMistake(el) {
    if (!window.FSRS || !el) return false;
    const key = `${el.g}:${el.a}:${el.row[0]}`, S = data();
    if (!allElements().has(key)) return false;
    const old = S.cards[key];
    if (!old) S.cards[key] = pack(window.FSRS.createEmptyCard(new Date()));
    else if (old[7] === 2) S.cards[key] = pack(fsrs().next(unpack(old), new Date(), 1).card);
    write(STUDY_KEY, S);
    return true;
  }

  /* ================= DESAFIO DO DIA ================= */
  const DAILY_KEY = "gym-royale-daily-v1", DAILY_TYPES = ["figure", "name", "compare", "eponym", "rule"];
  const daily = () => { const D = read(DAILY_KEY, {}); if (!D.days || typeof D.days !== "object") D.days = {}; return D; };
  function seeded(text) {
    let h = 2166136261; for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    return () => { h = (h + 0x6D2B79F5) | 0; let x = Math.imul(h ^ (h >>> 15), 1 | h); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  }
  // Ignora os filtros pessoais do quiz, para que a mesma semente gere as mesmas perguntas em qualquer navegador.
  function seededQuestions(seed, types, lang = G.state.lang) {
    const userCfg = G.quizCfg(), userLang = G.state.lang, qs = [];
    G.codex.qcfg = { apps: G.quizAllApps(), types: [...types], n: types.length, level: "all", onlyNamed: false, q: "" };
    G.setQuizRng(seeded(seed)); G.state.lang = lang;
    try { const pool = G.quizPool(), used = new Set(); types.forEach((ty) => { const q = G.quizMake(ty, pool, used); if (q) qs.push(q); }); }
    finally { G.setQuizRng(Math.random); G.codex.qcfg = userCfg; G.state.lang = userLang; }
    return qs;
  }
  function dailyStart() {
    const day = dayKey(), D = daily(), saved = D.days[day];
    const qs = seededQuestions("gymgames-" + day, DAILY_TYPES);
    const Q = { i: 0, score: 0, streak: 0, bestStreak: 0, picked: null, done: false, qs, daily: day };
    const picks = saved && saved.lang === G.state.lang ? saved.picks || [] : [];
    picks.forEach((p, i) => { if (!qs[i]) return; qs[i]._ok = p === qs[i].answer; qs[i]._pick = p; Q.i = i; Q.picked = p; scoreQuestion(Q, qs[i]._ok); });
    if (saved?.done) Q.done = true;
    else if (Q.picked != null && Q.i < qs.length - 1) { Q.i++; Q.picked = null; }
    G.codex.quiz = Q; G.openCodex("quiz");
  }
  function scoreQuestion(Q, ok) {
    if (ok) { Q.streak++; Q.bestStreak = Math.max(Q.bestStreak, Q.streak); Q.score += 100 + (Q.streak - 1) * 25; } else Q.streak = 0;
  }
  function answered(Q, q) {
    sound(q._ok ? "right" : "wrong");
    if (!q._ok) q._queued = queueMistake(q.el);
    if (!Q.daily) return;
    q._pick = Q.picked;
    const D = daily();
    D.days[Q.daily] = { lang: G.state.lang, picks: Q.qs.slice(0, Q.i + 1).map((x) => x._pick), done: false };
    write(DAILY_KEY, D);
  }
  function quizDone(Q) {
    if (Q.daily) {
      const D = daily(), day = Q.daily;
      if (!D.days[day]?.done) {
        // Compara com o dia do desafio, não com "agora": terminar depois da meia-noite não quebra a sequência.
        const prev = new Date(`${day}T12:00:00`); prev.setDate(prev.getDate() - 1);
        D.streak = D.last === dayKey(prev) ? (D.streak || 0) + 1 : 1;
        D.last = day; D.best = Math.max(D.best || 0, D.streak);
        D.days[day] = { ...D.days[day], done: true, grid: Q.qs.map((q) => q._ok ? 1 : 0), score: Q.score };
        Object.keys(D.days).sort().slice(0, -60).forEach((k) => delete D.days[k]);
        write(DAILY_KEY, D);
      }
    }
    if (Q.duel) saveDuel(Q);
    if (Q.record || (Q.daily && Q.qs.every((q) => q._ok))) { burst(1); sound("medal"); }
  }
  function dailyState() {
    const D = daily(), today = D.days[dayKey()];
    return { today, best: D.best || 0, streak: D.last === dayKey() || D.last === yesterdayKey() ? D.streak || 0 : 0 };
  }
  const gridText = (grid) => (grid || []).map((x) => x ? "🟩" : "🟥").join("");
  function dailyResult(Q) {
    const rec = daily().days[Q.daily] || {}, s = dailyState(), hits = (rec.grid || []).filter(Boolean).length;
    return `<div class="quiz-intro"><p class="kicker">${w("dailyT")} · ${Q.daily}</p><div class="quiz-score">${rec.score ?? Q.score}</div>
      <div class="st-grid" role="img" aria-label="${w("dailyDone", { n: hits })}">${gridText(rec.grid)}</div><h2 class="display text-2xl">${w("dailyDone", { n: hits })}</h2>
      <p class="sub">${w("streak", { n: s.streak })} · ${w("bestStreak", { n: s.best })}<br>${w("tomorrow")}</p>
      <div class="grid gap-2 w-full" style="max-width:340px"><button class="btn btn-primary" data-act="dailyShare">${G.icon("share")} ${w("share")}</button><button class="btn btn-secondary" data-act="quizConfig">${w("back")}</button></div></div>`;
  }
  async function share(text, copied) {
    if (navigator.share && matchMedia("(pointer:coarse)").matches) { try { await navigator.share({ text }); return; } catch (e) { if (e.name === "AbortError") return; } }
    try { await navigator.clipboard.writeText(text); G.showToast(copied); } catch (_) { window.prompt(w("share"), text); }
  }
  async function dailyShare() {
    const Q = G.codex.quiz, day = Q?.daily || dayKey(), rec = daily().days[day]; if (!rec?.grid) return;
    const text = `GymGames ${day}\n${gridText(rec.grid)} ${rec.score} pt\n${new URL("./", location.href).href}`;
    await share(text, w("copied"));
  }

  /* ================= DUELO POR LINK =================
     O link leva a semente das perguntas e a pontuação de quem enviou; não há servidor. */
  const DUEL_KEY = "gym-royale-duels-v1", DUEL_TYPES = ["figure", "name", "compare", "eponym", "rule", "group", "figure"];
  const duels = () => { const D = read(DUEL_KEY, {}); return D && typeof D === "object" && !Array.isArray(D) ? D : {}; };
  const encode = (o) => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  function decodeDuel(text) {
    try {
      const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(text.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0))));
      if (o.v !== 1 || !/^[a-z0-9]{6,12}$/.test(o.s) || !WORDS[o.l] || typeof o.n !== "string" || !Number.isInteger(o.p) || o.p < 0 || o.p > 9999) return null;
      if (!Array.isArray(o.g) || o.g.length !== DUEL_TYPES.length || o.g.some((x) => x !== 0 && x !== 1)) return null;
      return { seed: o.s, lang: o.l, rival: { n: o.n.trim().slice(0, 34) || "?", p: o.p, g: o.g } };
    } catch (_) { return null; }
  }
  function duelPlay({ seed, lang, rival = null }) {
    const mine = duels()[seed];
    const Q = { i: 0, score: 0, streak: 0, bestStreak: 0, picked: null, done: false, duel: { seed, lang, rival } };
    if (mine) { // já jogado: não há segunda tentativa, só a comparação
      if (rival) { const D = duels(); D[seed].rival = rival; write(DUEL_KEY, D); } else Q.duel.rival = mine.rival || null;
      Q.done = true; Q.qs = [];
    } else Q.qs = seededQuestions("duel-" + seed, DUEL_TYPES, lang);
    G.codex.quiz = Q; G.openCodex("quiz");
  }
  const duelNew = () => duelPlay({ seed: Array.from(crypto.getRandomValues(new Uint8Array(8)), (x) => (x % 36).toString(36)).join(""), lang: G.state.lang });
  function saveDuel(Q) {
    const D = duels(), { seed, lang, rival } = Q.duel;
    if (D[seed]) return;
    D[seed] = { ts: Date.now(), lang, rival, score: Q.score, grid: Q.qs.map((q) => q._ok ? 1 : 0) };
    Object.keys(D).sort((x, y) => D[y].ts - D[x].ts).slice(30).forEach((k) => delete D[k]);
    write(DUEL_KEY, D);
    if (rival && Q.score > rival.p) { burst(1); sound("medal"); }
  }
  function duelResult(Q) {
    const mine = duels()[Q.duel.seed] || { score: Q.score, grid: Q.qs.map((q) => q._ok ? 1 : 0) }, r = Q.duel.rival, E = G.escapeHTML;
    const head = !r ? w("duelReady", { p: mine.score }) : mine.score > r.p ? w("duelWin") : mine.score < r.p ? w("duelLose", { n: r.n }) : w("duelTie");
    const row = (name, score, grid) => `<div class="du-row"><b>${E(name)}</b><span>${gridText(grid)}</span><strong>${score}</strong></div>`;
    return `<div class="quiz-intro"><p class="kicker">${w("duelT")}</p><h2 class="display text-3xl">${E(head)}</h2><div class="du-rows">${row(w("duelYou"), mine.score, mine.grid)}${r ? row(r.n, r.p, r.g) : ""}</div>
      <div class="grid gap-2 w-full" style="max-width:340px"><button class="btn btn-primary" data-act="duelShare">${G.icon("share")} ${w(r ? "duelReply" : "duelSend")}</button><button class="btn btn-secondary" data-act="duelNew">${w("duelGo")}</button><button class="btn btn-secondary" data-act="quizConfig">${w("back")}</button></div></div>`;
  }
  async function duelShare() {
    const d = G.codex.quiz?.duel, mine = d && duels()[d.seed]; if (!mine) return;
    const url = new URL("fantasy_gymnastics_royale.html", location.href); url.hash = "duelo=" + encode({ v: 1, s: d.seed, l: d.lang, n: G.state.teamName, p: mine.score, g: mine.grid });
    await share(`${w("duelText", { p: mine.score })}\n${url.href}`, w("linkCopied"));
  }
  function openDuelLink() {
    const m = location.hash.match(/^#duelo=([\w-]+)/); if (!m) return false;
    history.replaceState(null, "", location.pathname + location.search);
    const d = decodeDuel(m[1]); if (!d) { G.showToast(w("duelBad")); return false; }
    duelPlay(d); return true;
  }
  const quizBanner = (Q) => Q.duel ? `<p class="du-banner">${G.icon("bolt")} ${Q.duel.rival ? G.escapeHTML(w("duelVs", { n: Q.duel.rival.n, p: Q.duel.rival.p })) : w("duelNew")}</p>` : "";

  /* ================= EVOLUÇÃO NA CARREIRA ================= */
  function evolution(log) {
    const runs = (log || []).slice().reverse(); if (runs.length < 2) return "";
    const E = G.escapeHTML, kinds = ["gold", "silver", "bronze"], total = (r) => kinds.reduce((n, k) => n + (Number(r[k]) || 0), 0), max = Math.max(1, ...runs.map(total));
    const date = (r) => new Date(r.ts).toLocaleDateString(G.state.lang, { day: "2-digit", month: "2-digit", year: "2-digit" });
    const tip = (r) => `${G.competitionName(r.competition)} · ${date(r)}${r.finish ? ` · #${Number(r.finish)}` : ""} — ${total(r) ? kinds.filter((k) => r[k]).map((k) => `${w(k)} ${Number(r[k])}`).join(", ") : w("evoNone")}`;
    return `<section class="panel p-4"><h2 class="section-title mb-1">${G.icon("medal")} ${w("evoT")}</h2><p class="hint">${w("evoS", { n: runs.length })}</p>
      <div class="ev-key">${kinds.map((k) => `<span><i class="ev-${k}"></i>${w(k)}</span>`).join("")}</div>
      <div class="ev-plot"><div class="ev-axis" aria-hidden="true"><span>${max}</span><span>0</span></div><div class="ev-cols">${runs.map((r) => `<div class="ev-col" tabindex="0" role="img" aria-label="${E(tip(r))}" data-tip="${E(tip(r))}">${total(r) ? ["bronze", "silver", "gold"].filter((k) => r[k]).map((k) => `<i class="ev-${k}" style="height:${Number(r[k]) / max * 100}%"></i>`).reverse().join("") : ""}</div>`).join("")}</div></div>
      <p class="ev-tip" aria-hidden="true">${E(tip(runs[runs.length - 1]))}</p>
      <details class="mt-2"><summary class="qlink">${w("evoTable")}</summary><div class="table-wrap mt-2"><table><thead><tr><th>${w("evoDate")}</th><th>${G.t("competition")}</th><th class="num">${w("evoRank")}</th>${kinds.map((k) => `<th class="num">${w(k)}</th>`).join("")}</tr></thead><tbody>${runs.slice().reverse().map((r) => `<tr><td>${date(r)}</td><td class="strong">${E(G.competitionName(r.competition))}</td><td class="score">${r.finish ? "#" + Number(r.finish) : "—"}</td>${kinds.map((k) => `<td class="score">${Number(r[k]) || 0}</td>`).join("")}</tr>`).join("")}</tbody></table></div></details></section>`;
  }

  /* ================= TOUR (Driver.js, carregado só quando usado) ================= */
  const TOUR_KEY = "gym-royale-tour-seen";
  let driverLoading = null;
  const loadDriver = () => driverLoading || (driverLoading = new Promise((ok, fail) => {
    const css = document.createElement("link"); css.rel = "stylesheet"; css.href = "vendor/driver.css"; document.head.prepend(css);
    const js = document.createElement("script"); js.src = "vendor/driver.iife.js"; js.onload = ok; js.onerror = () => { driverLoading = null; js.remove(); css.remove(); fail(new Error("driver")); }; document.head.append(js);
  }));
  async function tour() {
    try { await loadDriver(); } catch (_) { return; }
    if (G.state.view !== "setup") return;
    localStorage.setItem(TOUR_KEY, "1");
    const targets = ["#teamNameInput", '[data-act="startDraft"]', ".ex-home", "#codexButton"];
    window.driver.js.driver({
      showProgress: true, progressText: "{{current}}/{{total}}", nextBtnText: w("tourNext"), prevBtnText: w("tourPrev"), doneBtnText: w("tourEnd"), popoverClass: "gg-tour",
      animate: !matchMedia("(prefers-reduced-motion:reduce)").matches,
      steps: targets.map((element, i) => ({ element, popover: { title: w("tour")[i][0], description: w("tour")[i][1] } })).filter((x) => document.querySelector(x.element))
    }).drive();
  }

  /* ================= LABORATÓRIO DE POSIÇÕES (câmera) ================= */
  const POSE_KEY = "gym-royale-pose-v1";
  const cam = { pose: "handstand", facing: "user", stop: null, token: 0 };
  const poseBest = () => { const b = read(POSE_KEY, {})[cam.pose]; return b && Number.isFinite(b.score) ? w("camBest", { s: b.score.toFixed(1), t: (b.ms / 1000).toFixed(1) }) : ""; };
  function camOff() { cam.token++; cam.stop?.(); cam.stop = null; }
  function cameraView() {
    camOff(); G.state.view = "camera"; G.setPhase("setup", `${G.icon("star")} ${w("camTitle")}`);
    document.getElementById("app").innerHTML = `<section class="screen"><div class="panel p-4 md:p-6 cam">
      <div class="codex-top"><div><p class="kicker">Beta</p><h1 class="mt-1 display text-3xl md:text-4xl">${w("camTitle")}</h1></div><button class="btn btn-secondary" data-act="backToSetup">${G.icon("arrow")} ${w("back")}</button></div>
      <p class="sub mt-2">${w("camIntro")}</p>
      <div class="qchips mt-3">${Object.keys(w("poses")).map((k) => `<button class="qchip ${cam.pose === k ? "active" : ""}" aria-pressed="${cam.pose === k}" data-act="camPose" data-val="${k}">${w("poses")[k]}</button>`).join("")}</div>
      <p class="hint mt-2">${w("poseTips")[cam.pose]} <b id="camBest">${poseBest()}</b></p>
      <div class="cam-stage ${cam.facing === "user" ? "mirror" : ""}" id="camStage" hidden><video id="camVideo" playsinline muted></video><canvas id="camCanvas"></canvas><div class="cam-hud"><strong id="camScore">—</strong><span id="camStatus" role="status">${w("camLoad")}</span><i><b id="camBar"></b></i></div></div>
      <ul class="cam-items" id="camItems"></ul>
      <div class="flex flex-wrap gap-2 mt-3" id="camButtons"><button class="btn btn-primary" data-act="camStart">${G.icon("play")} ${w("camStart")}</button><button class="btn btn-secondary" data-act="camFlip">${G.icon("rotate")} ${w("camFlip")}</button></div>
      <p class="codex-note mt-3"><b>${w("camSafe")}</b><br>${w("camPrivacy")}</p></div></section>`;
  }
  async function camStart() {
    camOff(); const token = cam.token, pose = cam.pose, $ = (id) => document.getElementById(id);
    $("camStage").hidden = false; $("camStatus").textContent = w("camLoad");
    const first = document.querySelector('[data-act="camStart"]'); if (first) { first.dataset.act = "camStop"; first.className = "btn btn-danger"; first.textContent = w("camStop"); }
    let done = false, savedAt = 0;
    try {
      const mod = await import("./camera.js");
      const stop = await mod.start({
        video: $("camVideo"), canvas: $("camCanvas"), pose, facing: cam.facing,
        onFrame(res, hold) {
          if (token !== cam.token || !$("camStatus")) return;
          const held = hold.ms >= mod.HOLD_MS;
          $("camScore").textContent = res.ok ? (hold.score || res.score).toFixed(1) : "—";
          $("camStatus").textContent = !res.visible ? w("camFind") : !res.ok ? w("camAdjust") : `${w(held ? "camDone" : "camHold")} ${(hold.ms / 1000).toFixed(1)} s`;
          $("camBar").style.width = `${Math.min(100, hold.ms / mod.HOLD_MS * 100)}%`;
          $("camItems").innerHTML = res.items.map((i) => `<li class="${i.ded === null ? "bad" : i.ded ? "mid" : "ok"}"><span>${w("items")[i.key]}</span><b>${Math.round(i.dev)}°</b><small>${i.ded === null ? "✕" : i.ded ? `−${i.ded.toFixed(1)}` : "✓"}</small></li>`).join("");
          if (held && !done) sound("stick");
          done = held;
          if (held && performance.now() - savedAt > 500) {
            savedAt = performance.now();
            const all = read(POSE_KEY, {}), old = all[pose];
            if (!old || hold.score > old.score || (hold.score === old.score && hold.ms > old.ms)) { all[pose] = { score: hold.score, ms: Math.round(hold.ms) }; write(POSE_KEY, all); $("camBest").textContent = poseBest(); }
          }
        }
      });
      if (token !== cam.token) stop(); else cam.stop = stop;
    } catch (e) {
      if (token !== cam.token || G.state.view !== "camera") return;
      cameraView(); G.showToast(w(e.name === "NotAllowedError" ? "camDenied" : "camFail"));
    }
  }

  /* ---------- cartões na tela inicial ---------- */
  function homeCards() {
    if (!G.CODE) return "";
    const s = dailyState(), n = dueKeys(0, () => true).length;
    const label = s.today?.done ? w("dailySee") : s.today ? w("dailyGo") : w("dailyPlay");
    return `<div class="ex-home"><button class="ex-card" data-act="dailyStart"><span class="ex-title">${G.icon("bolt")} ${w("dailyT")}</span><span class="sub">${s.today?.done ? gridText(s.today.grid) : w("dailyS")}${s.streak ? `<br>${w("streak", { n: s.streak })}` : ""}</span><span class="ex-go">${label}</span></button>
      ${window.FSRS ? `<button class="ex-card" data-act="openCodex" data-val="study"><span class="ex-title">${G.icon("star")} ${w("homeT")}</span><span class="sub">${n ? w("homeDue", { n }) : w("homeNew")}</span><span class="ex-go">${w("studyGo")}</span></button>` : ""}
      <button class="ex-card" data-act="duelNew"><span class="ex-title">${G.icon("users")} ${w("duelT")}</span><span class="sub">${w("duelS")}</span><span class="ex-go">${w("duelGo")}</span></button>
      <button class="ex-card" data-act="openCamera"><span class="ex-title">${G.icon("live")} ${w("camT")}</span><span class="sub">${w("camS")}</span><span class="ex-go">${w("camGo")}</span></button></div>
      <button class="qlink ex-tour" data-act="tour">${w("tourGo")}</button>`;
  }

  /* ================= BUSCA TOLERANTE (MiniSearch) ================= */
  let index = null;
  function suggest(q) {
    if (!window.MiniSearch || q.trim().length < 3) return "";
    if (!index) {
      index = new window.MiniSearch({ fields: ["name", "pt", "en", "code"], processTerm: (x) => G.normalizeElementSearch(x) || null, searchOptions: { prefix: true, fuzzy: .25, combineWith: "AND", boost: { name: 3 } } });
      index.addAll([...allElements()].map(([id, { row }]) => ({ id, code: row[0], name: row[4] || "", pt: row[8] || "", en: row[3] || "" })));
    }
    const builder = G.codex.tab === "builder";
    const hits = index.search(q, { filter: (r) => !builder || !r.id.includes(":VT:") }).slice(0, 8);
    if (!hits.length) return "";
    return `<p class="field-label mt-3 mb-2">${w("didYouMean")}</p><ul class="el-list">${hits.map((h) => { const { g, a, row } = allElements().get(h.id); return `<li><button class="el-row ex-hit" data-act="searchJump" data-val="${G.escapeHTML(h.id)}">${G.valueBadge(a, row)}<span class="el-main"><span class="el-desc block">${G.escapeHTML(G.elementDescription(row))}</span><span class="el-meta"><span>${G.escapeHTML(G.quizLabel({ g, a }))}</span><span>${G.escapeHTML(row[0])}</span></span></span></button></li>`; }).join("")}</ul>`;
  }

  /* ================= BACKUP, OFFLINE E INSTALAÇÃO ================= */
  const PREFIX = "gym-royale-";
  let installEvent = null;
  function dataPanel() {
    return `<section class="panel p-4"><h2 class="section-title mb-1">${G.icon("lock")} ${w("dataT")}</h2><p class="hint mb-3">${w("dataS")}</p>
      <div class="flex flex-wrap gap-2"><button class="btn btn-secondary" data-act="backupExport">${w("exp")}</button><button class="btn btn-secondary" data-act="backupImport">${w("imp")}</button>
      <button class="btn btn-secondary" data-act="offlineFigures">${w("figs")}</button>${installEvent ? `<button class="btn btn-primary" data-act="installApp">${w("install")}</button>` : ""}</div>
      <input id="backupFile" type="file" accept="application/json,.json" hidden></section>`;
  }
  function backupExport() {
    const items = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(PREFIX)) items[k] = localStorage.getItem(k); }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: "GymGames", version: 1, items })], { type: "application/json" }));
    a.download = `gymgames-backup-${dayKey()}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  // Valida tudo antes de gravar: arquivo ruim não apaga o progresso existente.
  function parseBackup(text) {
    const b = JSON.parse(text);
    if (b?.app !== "GymGames" || b.version !== 1 || !b.items || typeof b.items !== "object") throw new Error("formato");
    const entries = Object.entries(b.items);
    if (!entries.length) throw new Error("vazio");
    entries.forEach(([k, v]) => {
      if (!k.startsWith(PREFIX) || typeof v !== "string") throw new Error("chave");
      if (/-v1$/.test(k)) { const o = JSON.parse(v); if (!o || typeof o !== "object" || Array.isArray(o)) throw new Error("dados"); }
      if (k === "gym-royale-custom-flag" && !/^data:image\/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=]+$/i.test(v)) throw new Error("bandeira");
    });
    return entries;
  }
  async function backupRestore(file) {
    let entries; try { entries = parseBackup(await file.text()); } catch (_) { G.showToast(w("impBad")); return; }
    if (!window.confirm(w("impAsk"))) return;
    const before = Object.keys(localStorage).filter((k) => k.startsWith(PREFIX)).map((k) => [k, localStorage.getItem(k)]);
    const replace = (list) => { Object.keys(localStorage).filter((k) => k.startsWith(PREFIX)).forEach((k) => localStorage.removeItem(k)); list.forEach(([k, v]) => localStorage.setItem(k, v)); };
    try { replace(entries); } catch (_) { replace(before); G.showToast(w("impBad")); return; }
    location.reload();
  }
  async function offlineFigures(btn) {
    if (!("caches" in window) || !navigator.serviceWorker?.controller) { G.showToast(w("figsNo")); return; }
    const urls = [...new Set([...allElements().values()].map(({ g, row }) => `codigo-img/${g.toLowerCase()}-${String(row[6]).padStart(3, "0")}.jpg`))];
    const cache = await caches.open("gymgames-img-v1");
    let done = 0, failed = 0; btn.disabled = true;
    const queue = [...urls];
    await Promise.all(Array.from({ length: 6 }, async () => {
      while (queue.length) { const u = queue.pop(); try { if (!(await cache.match(u))) await cache.add(u); } catch (_) { failed++; } btn.textContent = w("figsGo", { a: ++done, b: urls.length }); }
    }));
    btn.disabled = false; btn.textContent = w("figs");
    G.showToast(failed ? w("figsErr", { n: failed }) : w("figsOk"));
  }

  /* ================= INTEGRAÇÃO ================= */
  function install(core) {
    G = core;
    muted = localStorage.getItem(MUTE_KEY) === "1";
    Object.assign(G.ACTIONS, {
      studyScope: (el) => { cur.all = el.dataset.val === "all"; cur.key = null; redraw(); },
      studyReveal: () => { cur.open = true; redraw(); },
      studyGrade: (el) => grade(Number(el.dataset.val)),
      studyMore: () => { const S = data(); S.limit = S.fresh + SESSION_NEW; write(STUDY_KEY, S); redraw(); },
      dailyStart, dailyShare, duelNew, duelShare, tour, openCamera: cameraView, camStart, camStop: cameraView,
      camPose: (el) => { cam.pose = el.dataset.val; cameraView(); },
      camFlip: () => { cam.facing = cam.facing === "user" ? "environment" : "user"; const on = !!cam.stop; cameraView(); if (on) camStart(); },
      searchJump: (el) => { const [g, a, id] = el.dataset.val.split(":"); Object.assign(G.codex, { gender: g, app: a, q: id, letter: "", limit: 40 }); G.refreshCodexBody(); },
      toggleSound: () => { muted = !muted; localStorage.setItem(MUTE_KEY, muted ? "1" : "0"); paintSoundButton(); if (!muted) { loadSound(); zzLoading?.then(() => sound("right")); } },
      backupExport, backupImport: () => document.getElementById("backupFile")?.click(), offlineFigures,
      installApp: async () => { const e = installEvent; installEvent = null; if (e) { await e.prompt(); G.renderCurrentView(); } }
    });
    document.addEventListener("pointerdown", loadSound, { passive: true });
    document.addEventListener("change", (e) => { if (e.target?.id === "backupFile" && e.target.files[0]) { backupRestore(e.target.files[0]); e.target.value = ""; } });
    document.addEventListener("keydown", (e) => {
      if (G.state.view !== "codex" || G.codex.tab !== "study" || !cur.key || e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^(INPUT|SELECT|TEXTAREA|BUTTON|A)$/.test(e.target.tagName) && !/^[1-4]$/.test(e.key)) return;
      if (e.key === " " && !cur.open) { e.preventDefault(); cur.open = true; redraw(); }
      else if (cur.open && /^[1-4]$/.test(e.key)) grade(Number(e.key));
    });
    window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvent = e; if (G.state.view === "career") G.renderCurrentView(); });
    if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register("sw.js").catch(() => {});
    ["pointerover", "focusin"].forEach((type) => document.addEventListener(type, (e) => { const col = e.target.closest?.(".ev-col"); if (col) col.closest("section").querySelector(".ev-tip").textContent = col.dataset.tip; }));
    window.addEventListener("hashchange", openDuelLink);
    // Jogador novo = nenhum dado salvo ainda (install roda antes de o jogo gravar o tema).
    newcomer = !Object.keys(localStorage).some((k) => k.startsWith(PREFIX));
    paintSoundButton();
  }
  let newcomer = false;
  function ready() { if (!openDuelLink() && newcomer) setTimeout(tour, 600); }

  window.GymExtras = {
    install, ready, evolution, cameraView, duelResult, quizBanner, studyBody, homeCards, dataPanel, suggest, celebrate, answered, quizDone, dailyResult,
    chrome: () => { if (G) paintSoundButton(); },
    tabLabel: () => window.FSRS ? w("tab") : "",
    queuedNote: (q) => q._queued ? `<span>${w("queued")}</span>` : "",
    routine: (r) => { if (r.teamId !== "player" && !r.team?.isPlayer) return; if (r.score.deductions.some((d) => d.code === "fall")) sound("fall"); else if (r.score.note === "cravada") sound("stick"); }
  };
})();
