/* GymGames · módulo de extras
   Treino com repetição espaçada (ts-fsrs), Desafio do Dia, sons (ZzFX), confete (canvas-confetti),
   busca tolerante a erros (MiniSearch), backup e modo offline.
   O jogo chama este módulo por ganchos (função fx no HTML); se ele não carregar, o jogo segue funcionando. */
(function () {
  "use strict";
  let G = null; // ponte com o jogo, recebida em install()

  const WORDS = {
    "pt-BR": {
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
  function dailyStart() {
    const day = dayKey(), D = daily(), saved = D.days[day];
    const userCfg = G.quizCfg(), qs = [];
    // Mesmas perguntas para todos: ignora os filtros pessoais do quiz e usa a data como semente.
    G.codex.qcfg = { apps: G.quizAllApps(), types: [...DAILY_TYPES], n: 5, level: "all", onlyNamed: false, q: "" };
    G.setQuizRng(seeded("gymgames-" + day));
    try { const pool = G.quizPool(), used = new Set(); DAILY_TYPES.forEach((ty) => { const q = G.quizMake(ty, pool, used); if (q) qs.push(q); }); }
    finally { G.setQuizRng(Math.random); G.codex.qcfg = userCfg; }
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
  async function dailyShare() {
    const Q = G.codex.quiz, day = Q?.daily || dayKey(), rec = daily().days[day]; if (!rec?.grid) return;
    const text = `GymGames ${day}\n${gridText(rec.grid)} ${rec.score} pt\n${new URL("./", location.href).href}`;
    if (navigator.share && matchMedia("(pointer:coarse)").matches) { try { await navigator.share({ text }); return; } catch (e) { if (e.name === "AbortError") return; } }
    try { await navigator.clipboard.writeText(text); G.showToast(w("copied")); } catch (_) { window.prompt(w("share"), text); }
  }

  /* ---------- cartões na tela inicial ---------- */
  function homeCards() {
    if (!G.CODE) return "";
    const s = dailyState(), n = dueKeys(0, () => true).length;
    const label = s.today?.done ? w("dailySee") : s.today ? w("dailyGo") : w("dailyPlay");
    return `<div class="ex-home"><button class="ex-card" data-act="dailyStart"><span class="ex-title">${G.icon("bolt")} ${w("dailyT")}</span><span class="sub">${s.today?.done ? gridText(s.today.grid) : w("dailyS")}${s.streak ? `<br>${w("streak", { n: s.streak })}` : ""}</span><span class="ex-go">${label}</span></button>
      ${window.FSRS ? `<button class="ex-card" data-act="openCodex" data-val="study"><span class="ex-title">${G.icon("star")} ${w("homeT")}</span><span class="sub">${n ? w("homeDue", { n }) : w("homeNew")}</span><span class="ex-go">${w("studyGo")}</span></button>` : ""}</div>`;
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
      dailyStart, dailyShare,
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
    paintSoundButton();
  }

  window.GymExtras = {
    install, studyBody, homeCards, dataPanel, suggest, celebrate, answered, quizDone, dailyResult,
    chrome: () => { if (G) paintSoundButton(); },
    tabLabel: () => window.FSRS ? w("tab") : "",
    queuedNote: (q) => q._queued ? `<span>${w("queued")}</span>` : "",
    routine: (r) => { if (r.teamId !== "player" && !r.team?.isPlayer) return; if (r.score.deductions.some((d) => d.code === "fall")) sound("fall"); else if (r.score.note === "cravada") sound("stick"); }
  };
})();
