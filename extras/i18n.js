/* Traduções (inglês e espanhol) dos textos do Código que só existiam em português.
   ui: chaves de I18N · groups: grupos de elementos · rules: aba Regras · quiz: perguntas de regras pelo id (r = CODEX_QUIZ_RULES, x = QUIZ_EXTRA_RULES).
   As opções do quiz seguem a mesma ordem do português; [] mantém as opções originais (só números). */
window.GymI18nExtra = {
  en: {
    ui: {
      codexSource: "Summary of the FIG Codes of Points 2025–2028. Full text (in Portuguese) in the regras/ folder.", codexNoData: "Element table unavailable (codigo-data.js was not loaded).",
      codexDance: "dance", codexAdd: "Add to routine", codexRemove: "Remove from routine", codexFig: "see figure",
      builderD: "D-score", builderCR: "Composition requirements", builderEG: "Element groups", builderCV: "Connections and bonuses (CV)", builderDmt: "dismount",
      builderPicked: "Routine elements: {n}", builderEmpty: "Tap + in the list to build the routine.", builderClear: "Clear routine", builderNoDmt: "No dismount in the routine.",
      builderMix: "The 8 counting elements must include 3 dance and 3 acrobatic.", builderShort: "Short exercise: {n} penalty on the final score.",
      quizIntro: "Choose the apparatus and question types. Streaks are worth more.", quizTypes: "Question types", quizType_value: "Value", quizType_name: "Name from figure", quizType_figure: "Figure and symbol",
      quizType_eponym: "Named after", quizType_group: "Group", quizType_rule: "Rules", quizCount: "Number of questions", quizAll: "Select all", quizNone: "Clear", quizConfig: "Change filters",
      quizPickSomething: "Select at least one apparatus and one question type.", quizAskName: "which element is this?", quizAskFigure: "which figure and symbol match this element?", quizAskEponym: "which gymnast is this element named after?",
      quizAskGroup: "which group does it belong to?", quizAskValue: "what is its value?", quizAskRule: "Rule", quizWrongShort: "Not this time.", quizFigAlt: "Element figure and symbol from the Code of Points",
      quizQuestion: "Question {n} of {total}", quizStreak: "streak ×{n}", quizFinish: "See result", quizDone: "Challenge complete", quizRecord: "New record!", quizSummary: "{right} of {total} correct · best streak {streak}"
    },
    groups: {
      WAG: {
        VT: { 1: "Group 1 — Handspring, Yamashita and round-off, with/without turn (no salto)", 2: "Group 2 — Handspring forward + salto (with/without twist)", 3: "Group 3 — Tsukahara (¼–½ turn in 1st flight + salto backward)", 4: "Group 4 — Yurchenko (round-off + flic-flac; salto backward)", 5: "Group 5 — Round-off with ½ turn in 1st flight + salto forward/backward" },
        UB: { 1: "1.000 — Mounts", 2: "2.000 — Casts and clear hip circles", 3: "3.000 — Giant circles", 4: "4.000 — Stalders", 5: "5.000 — Pike/sole circles", 6: "6.000 — Dismounts" },
        BB: { 1: "1.000 — Mounts", 2: "2.000 — Leaps, jumps and hops — dance", 3: "3.000 — Turns — dance", 4: "4.000 — Holds and acrobatic elements without flight", 5: "5.000 — Acrobatic elements with flight", 6: "6.000 — Dismounts" },
        FX: { 1: "1.000 — Leaps, jumps and hops — dance", 2: "2.000 — Turns — dance", 3: "3.000 — Elements with hand support", 4: "4.000 — Saltos forward and sideward", 5: "5.000 — Saltos backward" }
      },
      MAG: {
        FX: { I: "EG I — Non-acrobatic elements", II: "EG II — Acrobatic elements forward", III: "EG III — Acrobatic elements backward", IV: "EG IV — Single saltos (fwd/bwd) with 1 or more twists" },
        PH: { I: "EG I — Single leg swings and scissors", II: "EG II — Circles and flairs (with/without spindles and handstands), Kehrs, Russians, flops and combined elements", III: "EG III — Travels, incl. Tong Fei, Wu Guonian, Roth and travelling spindles", IV: "EG IV — Dismounts" },
        SR: { I: "EG I — Kips and swings; swings through or to handstand (2 s)", II: "EG II — Strength and hold elements (2 s)", III: "EG III — Swing to strength hold (2 s)", IV: "EG IV — Dismounts" },
        VT: { I: "Group I — Single saltos with complex twists", II: "Group II — Handspring + salto with/without simple twists and all double saltos forward", III: "Group III — Sideways handspring and Tsukahara with/without simple twists and all double saltos backward", IV: "Group IV — Round-off entry and single saltos with complex twists", V: "Group V — Round-off entry with/without simple twists, single salto without twist and double saltos" },
        PB: { I: "EG I — Elements starting in upper arm position", II: "EG II — Elements in or through support on 2 bars", III: "EG III — Long swings in hang on 1 or 2 bars and underswings", IV: "EG IV — Dismounts" },
        HB: { I: "EG I — Long hang swings with and without turns", II: "EG II — Flight elements", III: "EG III — In-bar and Adler elements", IV: "EG IV — Dismounts" }
      }
    },
    rules: {
      common: [
        ["Final score", ["Final score = D-score (difficulty) + E-score (execution) − penalties.", "The E-score starts at 10.00 and loses the sum of deductions. With 5 or 7 judges, the average of the 3 middle scores counts.", "Difficulty values: A 0.1 · B 0.2 · C 0.3 · D 0.4 · E 0.5 · F 0.6 · G 0.7 · H 0.8 · I 0.9 · J 1.0.", "On vault, the D-score is the vault's value in the table. The vault final has 2 vaults from different groups and the average counts."]],
        ["Execution deductions", ["Small 0.10 · medium 0.30 · large 0.50 · fall 1.00.", "Fall, hands supporting on the mat or not landing feet first: 1.00.", "Without a fall, landing deductions add up to at most 0.80 (WAG) / 1.0 for steps and hops (MAG).", "A repeated element does not receive difficulty value again."]],
        ["Competition format in the game", ["Qualification: 5 gymnasts per team, the best 3 scores count on each apparatus.", "Team final: top 8 teams, 3 compete and 3 count on each apparatus.", "All-around: 24 finalists · apparatus finals: 8 finalists — at most 2 per country.", "Team tactic: Safe (−0.3 D, less risk), Balanced or Bold (+0.3 D, more risk)."]]
      ],
      WAG: [
        ["D-score — bars, beam and floor", ["DV: the 8 highest-value elements, including the dismount.", "CR: 4 composition requirements × 0.50 = up to 2.00.", "CV: direct connections are worth +0.10 or +0.20.", "Dismount bonus: +0.20 for a D or higher dismount without a fall. Beam: series bonus +0.10 (B+B+C).", "Beam and floor: among the 8 counting elements, at least 3 dance and 3 acrobatic."]],
        ["Composition requirements (CR)", ["Bars: flight from high to low bar · flight on the same bar · different grips · non-flight element with 360° turn.", "Beam: connection of 2 dance elements (one with 180° split) · turn or roll/flairs · acrobatic series with 2 flight elements (one salto) · acrobatic elements in different directions.", "Floor: dance passage with 2 leaps/hops (one with 180° split) · salto with twist (min. 360°) · double salto · salto backward and salto forward."]],
        ["Vault", ["1 vault in qualification, team final and all-around; 2 vaults from different groups for the vault final.", "+0.20 bonus when the 2 vaults have saltos in different directions, without a fall.", "Invalid vault (0.00): no hand support, with assistance, not landing feet first or a repeated vault."]],
        ["Time and area", ["Beam and floor: up to 1:30. Floor with music without lyrics, on a 12 × 12 m area.", "Floor: at most 4 acrobatic lines. Leaving the area costs a penalty on the final score.", "Short exercise: 5–6 elements −4.00 · 3–4 −6.00 · 1–2 −8.00."]]
      ],
      MAG: [
        ["D-score — 5 apparatus (except vault)", ["Difficulty of 8 elements: the best 7 + the dismount, with at most 4 from the same element group (EG).", "Group requirements: EG I is worth 0.5; EG II and III are worth 0.5 with a D or higher and 0.3 with an A, B or C.", "As a group, the dismount is worth its own difficulty value (F dismount = 0.6 + 0.6). Does not apply to floor.", "Stick bonus: +0.1 for a stuck dismount of C or higher and for vaults with salto (not on pommel horse)."]],
        ["Floor and horizontal bar — connections", ["Floor: D or higher + B/C = +0.1 · D or higher + D or higher = +0.2. Maximum duration 70 s.", "Floor requires a multiple salto among the 8 counting elements and a balance on one leg.", "Horizontal bar: D flight + D flight = +0.1 · D or higher flight + E or higher flight = +0.2 · C (group I/III) + D or higher flight = +0.1."]],
        ["Rings, pommel horse and parallel bars", ["Rings: static positions held for 2 s; at most 3 strength/hold elements in a row; requires a swing to handstand (2 s).", "Pommel horse: circle and travel elements must be followed by a listed element; a fall gives no partial difficulty.", "Parallel bars: one-bar elements go up one letter when connected to Healy-type elements."]],
        ["Vault and short exercise", ["1 vault in qualification, team and all-around; 2 vaults from different groups in the vault final (average).", "Invalid vault (0.00): no support or support with only one hand, with assistance, not landing feet first.", "Short exercise: 5 elements −3.0 · 4 −4.0 · 3 −5.0 · 2 −6.0 · 1 −7.0."]]
      ]
    },
    quiz: {
      r0: ["How many elements count for difficulty on bars, beam and floor (WAG)?", []], r1: ["In MAG, how many elements from the same group can count at most?", ["3", "4", "5", "No limit"]],
      r2: ["Which men's apparatus has no stick bonus?", ["Rings", "Horizontal bar", "Pommel horse", "Parallel bars"]], r3: ["What is the maximum duration of men's floor?", []], r4: ["What is the maximum duration of a beam routine?", []],
      r5: ["With 5 execution judges, how is the E-score calculated?", ["Average of all 5", "Average of the middle 3", "The lowest score", "The highest score"]], r6: ["In the vault final, the final score is...", ["the better of 2 vaults", "the average of 2 vaults from different groups", "the sum of 2 vaults", "a single vault"]],
      r7: ["How long must a static position be held on rings?", []], r8: ["How many acrobatic lines count at most on women's floor?", []],
      x0: ["In WAG, how many composition requirements are there per apparatus (except vault)?", []], x1: ["In WAG, how many dance elements at minimum must be among the 8 that count on beam and floor?", []], x2: ["In WAG, how many acrobatic elements at minimum must be among the 8 that count on beam and floor?", []],
      x3: ["What is the maximum duration of women's floor?", []], x4: ["Which women's apparatus is performed to music without lyrics?", ["Uneven bars", "Beam", "Floor", "Vault"]], x5: ["How many acrobatic lines are allowed at most on women's floor?", []], x6: ["In the WAG vault final, how many vaults are performed?", []],
      x7: ["In MAG, how are the 8 elements that count for difficulty made up?", ["Any 8", "Best 7 + dismount", "Best 6 + 2 dismounts", "The whole routine"]], x8: ["In MAG, how many elements from one group can count at most?", []],
      x9: ["In MAG, which apparatus requires static strength positions held for 2 seconds?", ["Floor", "Rings", "Horizontal bar", "Parallel bars"]], x10: ["In MAG, how many strength/hold positions can appear in a row on rings at most?", []],
      x11: ["In MAG, on which apparatus does a stick not earn the 0.1 bonus?", ["Pommel horse", "Rings", "Floor", "Horizontal bar"]], x12: ["What is the maximum time for men's floor?", []], x13: ["In the team final, how many gymnasts per team compete and count on each apparatus?", []],
      x14: ["How many all-around finalists are there in the GymGames simulation?", []], x15: ["In GymGames, how many gymnasts per country at most advance to each individual final?", []], x16: ["In the vault final, how is the final score calculated?", ["Highest score", "Lowest score", "Average of two vaults", "Sum of the two vaults"]]
    }
  },
  es: {
    ui: {
      tacticHint: "Vale para las próximas series de tu equipo.", tacticFx_safe: "−0,3 D · menos caídas", tacticFx_balanced: "Serie estándar", tacticFx_bold: "+0,3 D · más riesgo", tacticSet: "Táctica {name} definida.",
      stickBonus: "Bono por clavada", vaultN: "{n}.º salto", codexCommon: "General y formato", codexSource: "Resumen de los Códigos de Puntuación FIG 2025–2028. Texto completo (en portugués) en la carpeta regras/.",
      codexNoData: "Tabla de elementos no disponible (no se cargó codigo-data.js).", codexSearch: "Buscar elemento o gimnasta…", codexAll: "Todos", codexEmpty: "No se encontró ningún elemento.", codexMore: "Mostrar más ({n})", codexCount: "{n} elementos",
      codexDance: "danza", codexAdd: "Añadir a la serie", codexRemove: "Quitar de la serie", codexCard: "Reglas, tabla de elementos, desafío y creador de series.", codexFig: "ver figura",
      builderD: "Nota D", builderCR: "Requisitos de composición", builderEG: "Grupos de elementos", builderCV: "Enlaces y bonos (CV)", builderDmt: "salida", builderPicked: "Elementos de la serie: {n}", builderEmpty: "Toca + en la lista para crear la serie.",
      builderClear: "Vaciar serie", builderNoDmt: "La serie no tiene salida.", builderMix: "Entre los 8 que cuentan se exigen 3 de danza y 3 acrobáticos.", builderShort: "Ejercicio corto: penalización de {n} en la nota final.",
      quizTitle: "Desafío del Código", quizIntro: "Elige los aparatos y los tipos de pregunta. Las rachas de aciertos valen más.", quizTypes: "Tipos de pregunta", quizType_value: "Valor", quizType_name: "Nombre por la figura", quizType_figure: "Figura y símbolo",
      quizType_eponym: "Gimnasta que da nombre", quizType_group: "Grupo", quizType_rule: "Reglas", quizCount: "Número de preguntas", quizAll: "Marcar todos", quizNone: "Desmarcar", quizConfig: "Cambiar filtros",
      quizPickSomething: "Marca al menos un aparato y un tipo de pregunta.", quizAskName: "¿qué elemento es este?", quizAskFigure: "¿cuál es la figura y el símbolo de este elemento?", quizAskEponym: "¿qué gimnasta da nombre a este elemento?",
      quizAskGroup: "¿a qué grupo pertenece?", quizAskValue: "¿cuál es su valor?", quizAskRule: "Regla", quizWrongShort: "Esta vez no.", quizFigAlt: "Figura y símbolo del elemento en el Código de Puntuación", quizBest: "Récord", quizStart: "Empezar", quizAgain: "Jugar de nuevo",
      quizQuestion: "Pregunta {n} de {total}", quizStreak: "racha ×{n}", quizRight: "¡Correcto!", quizWrong: "Respuesta: {a}", quizNext: "Siguiente", quizFinish: "Ver resultado", quizDone: "Desafío completado", quizRecord: "¡Nuevo récord!", quizSummary: "{right} de {total} aciertos · mejor racha {streak}"
    },
    groups: {
      WAG: {
        VT: { 1: "Grupo 1 — Inversión, Yamashita y rondada, con/sin giro (sin mortal)", 2: "Grupo 2 — Inversión adelante + mortal (con/sin pirueta)", 3: "Grupo 3 — Tsukahara (¼–½ giro en el 1.er vuelo + mortal atrás)", 4: "Grupo 4 — Yurchenko (rondada + flic-flac; mortal atrás)", 5: "Grupo 5 — Rondada con ½ giro en el 1.er vuelo + mortal adelante/atrás" },
        UB: { 1: "1.000 — Entradas", 2: "2.000 — Impulsos (casts) y vueltas libres de cadera", 3: "3.000 — Molinos gigantes", 4: "4.000 — Stalders", 5: "5.000 — Vueltas carpadas (pike/sole circles)", 6: "6.000 — Salidas" },
        BB: { 1: "1.000 — Entradas", 2: "2.000 — Saltos gimnásticos (leaps, jumps, hops) — danza", 3: "3.000 — Giros gimnásticos — danza", 4: "4.000 — Posiciones estáticas y acrobáticos sin vuelo", 5: "5.000 — Acrobáticos con vuelo", 6: "6.000 — Salidas" },
        FX: { 1: "1.000 — Saltos gimnásticos (leaps, jumps, hops) — danza", 2: "2.000 — Giros gimnásticos — danza", 3: "3.000 — Elementos con apoyo de manos", 4: "4.000 — Mortales adelante y laterales", 5: "5.000 — Mortales atrás" }
      },
      MAG: {
        FX: { I: "EG I — Elementos no acrobáticos", II: "EG II — Acrobáticos adelante", III: "EG III — Acrobáticos atrás", IV: "EG IV — Mortales simples (adelante/atrás) con 1 o más piruetas" },
        PH: { I: "EG I — Balanceos de una pierna y tijeras", II: "EG II — Círculos y flairs (con/sin spindle y parada de manos), Kehr, rusos, flops y combinados", III: "EG III — Desplazamientos (travels), incl. Tong Fei, Wu Guonian, Roth y spindles con desplazamiento", IV: "EG IV — Salidas" },
        SR: { I: "EG I — Kips y balanceos; balanceos por/hasta la parada de manos (2 s)", II: "EG II — Elementos de fuerza y posiciones estáticas (2 s)", III: "EG III — Balanceo a posición de fuerza (2 s)", IV: "EG IV — Salidas" },
        VT: { I: "Grupo I — Mortales simples con piruetas complejas", II: "Grupo II — Inversión + mortal con/sin piruetas simples y todos los dobles adelante", III: "Grupo III — Inversión lateral y Tsukahara con/sin piruetas simples y todos los dobles atrás", IV: "Grupo IV — Entrada en rondada y mortales simples con piruetas complejas", V: "Grupo V — Entrada en rondada con/sin piruetas simples, mortal simple sin pirueta y dobles" },
        PB: { I: "EG I — Elementos iniciados en apoyo braquial (upper arm)", II: "EG II — Elementos en apoyo o pasando por el apoyo en las 2 barras", III: "EG III — Balanceos largos en suspensión en 1 o 2 barras y underswings", IV: "EG IV — Salidas" },
        HB: { I: "EG I — Balanceos largos en suspensión, con y sin giros", II: "EG II — Elementos de vuelo (sueltas)", III: "EG III — Elementos cerca de la barra (in-bar) y Adler", IV: "EG IV — Salidas" }
      }
    },
    rules: {
      common: [
        ["Nota final", ["Nota final = Nota D (dificultad) + Nota E (ejecución) − penalizaciones.", "La Nota E parte de 10,00 y pierde la suma de las deducciones. Con 5 o 7 jueces vale la media de las 3 notas centrales.", "Valores de dificultad: A 0,1 · B 0,2 · C 0,3 · D 0,4 · E 0,5 · F 0,6 · G 0,7 · H 0,8 · I 0,9 · J 1,0.", "En salto, la Nota D es el valor del salto en la tabla. En la final de salto son 2 saltos de grupos diferentes y vale la media."]],
        ["Deducciones de ejecución", ["Pequeña 0,10 · media 0,30 · grande 0,50 · caída 1,00.", "Caída, apoyo de manos en la colchoneta o no llegar primero con los pies: 1,00.", "Sin caída, las deducciones de aterrizaje suman como máximo 0,80 (GAF) / 1,0 en pasos y saltos (GAM).", "Un elemento repetido no vuelve a recibir valor de dificultad."]],
        ["Formato de la competición en el juego", ["Clasificación: 5 gimnastas por equipo, cuentan las 3 mejores notas por aparato.", "Final por equipos: los 8 mejores equipos, 3 compiten y 3 cuentan por aparato.", "Concurso completo: 24 finalistas · finales por aparatos: 8 finalistas — máximo 2 por país.", "Táctica del equipo: Segura (−0,3 D, menos riesgo), Equilibrada o Audaz (+0,3 D, más riesgo)."]]
      ],
      WAG: [
        ["Nota D — asimétricas, barra de equilibrio y suelo", ["DV: los 8 elementos de mayor valor, incluida la salida.", "CR: 4 requisitos de composición × 0,50 = hasta 2,00.", "CV: los enlaces directos valen +0,10 o +0,20.", "Bono de salida: +0,20 para salida D o superior, sin caída. Barra de equilibrio: bono de serie +0,10 (B+B+C).", "Barra de equilibrio y suelo: entre los 8 que cuentan, mínimo 3 de danza y 3 acrobáticos."]],
        ["Requisitos de composición (CR)", ["Asimétricas: vuelo de la banda alta a la baja · vuelo en la misma banda · agarres diferentes · elemento sin vuelo con giro de 360°.", "Barra de equilibrio: enlace de 2 elementos de danza (uno con apertura de 180°) · giro o rodamiento/flairs · serie acrobática con 2 vuelos (un mortal) · acrobáticos en direcciones diferentes.", "Suelo: pasaje de danza con 2 leaps/hops (uno con apertura de 180°) · mortal con pirueta (mín. 360°) · doble mortal · mortal atrás y mortal adelante."]],
        ["Salto", ["1 salto en clasificación, final por equipos y concurso completo; 2 saltos de grupos diferentes para la final de salto.", "Bono de +0,20 cuando los 2 saltos tienen mortales en direcciones diferentes, sin caída.", "Salto nulo (0,00): sin apoyo de manos, con ayuda, sin llegar primero con los pies o salto repetido."]],
        ["Tiempo y área", ["Barra de equilibrio y suelo: hasta 1:30. Suelo con música sin letra, en un área de 12 × 12 m.", "Suelo: máximo 4 líneas acrobáticas. Salir del área genera penalización en la nota final.", "Ejercicio corto: 5–6 elementos −4,00 · 3–4 −6,00 · 1–2 −8,00."]]
      ],
      MAG: [
        ["Nota D — 5 aparatos (sin el salto)", ["Dificultad de 8 elementos: los 7 mejores + la salida, con máximo 4 del mismo grupo de elementos (EG).", "Requisitos de grupo: EG I vale 0,5; EG II y III valen 0,5 con elemento D o superior y 0,3 con A, B o C.", "Como grupo, la salida vale su propio valor de dificultad (salida F = 0,6 + 0,6). No se aplica al suelo.", "Bono por clavada: +0,1 para salida mínima C clavada y saltos con mortal (no vale en caballo con arcos)."]],
        ["Suelo y barra fija — enlaces", ["Suelo: D o superior + B/C = +0,1 · D o superior + D o superior = +0,2. Duración máxima 70 s.", "El suelo exige un mortal múltiple entre los 8 que cuentan y un equilibrio sobre una pierna.", "Barra fija: vuelo D + vuelo D = +0,1 · vuelo D o superior + vuelo E o superior = +0,2 · C (grupo I/III) + vuelo D o superior = +0,1."]],
        ["Anillas, caballo con arcos y paralelas", ["Anillas: posiciones estáticas mantenidas 2 s; máximo 3 elementos de fuerza/estáticos seguidos; exige un balanceo a la parada de manos (2 s).", "Caballo con arcos: los círculos y desplazamientos necesitan un elemento listado a continuación; la caída no da dificultad parcial.", "Paralelas: los elementos a una banda suben una letra cuando se enlazan con elementos tipo Healy."]],
        ["Salto y ejercicio corto", ["1 salto en clasificación, equipos y concurso completo; 2 saltos de grupos diferentes en la final de salto (media).", "Salto nulo (0,00): sin apoyo o con apoyo de una sola mano, con ayuda, sin llegar primero con los pies.", "Ejercicio corto: 5 elementos −3,0 · 4 −4,0 · 3 −5,0 · 2 −6,0 · 1 −7,0."]]
      ]
    },
    quiz: {
      r0: ["¿Cuántos elementos cuentan para la dificultad en asimétricas, barra de equilibrio y suelo (GAF)?", []], r1: ["En GAM, ¿cuántos elementos del mismo grupo pueden contar como máximo?", ["3", "4", "5", "Sin límite"]],
      r2: ["¿En qué aparato masculino no hay bono por clavada?", ["Anillas", "Barra fija", "Caballo con arcos", "Paralelas"]], r3: ["¿Cuál es la duración máxima del suelo masculino?", []], r4: ["¿Cuál es la duración máxima de la serie de barra de equilibrio?", []],
      r5: ["Con 5 jueces de ejecución, ¿cómo se calcula la Nota E?", ["Media de las 5", "Media de las 3 centrales", "La nota más baja", "La nota más alta"]], r6: ["En la final de salto, la nota final es...", ["el mejor de 2 saltos", "la media de 2 saltos de grupos diferentes", "la suma de 2 saltos", "un único salto"]],
      r7: ["¿Cuánto tiempo debe mantenerse una posición estática en anillas?", []], r8: ["¿Cuántas líneas acrobáticas cuentan como máximo en el suelo femenino?", []],
      x0: ["En GAF, ¿cuántos requisitos de composición hay por aparato (excepto salto)?", []], x1: ["En GAF, ¿cuántos elementos de danza como mínimo deben estar entre los 8 que cuentan en barra de equilibrio y suelo?", []], x2: ["En GAF, ¿cuántos elementos acrobáticos como mínimo deben estar entre los 8 que cuentan en barra de equilibrio y suelo?", []],
      x3: ["¿Cuál es el tiempo máximo del ejercicio de suelo femenino?", []], x4: ["¿Qué aparato femenino utiliza música sin letra?", ["Barras asimétricas", "Barra de equilibrio", "Suelo", "Salto"]], x5: ["¿Cuántas líneas acrobáticas se permiten como máximo en el suelo femenino?", []], x6: ["En la final de salto de GAF, ¿cuántos saltos se presentan?", []],
      x7: ["En GAM, ¿cómo se forman los 8 elementos que cuentan en la dificultad?", ["8 cualesquiera", "7 mejores + salida", "6 mejores + 2 salidas", "Todos los de la serie"]], x8: ["En GAM, ¿cuántos elementos de un mismo grupo cuentan como máximo?", []],
      x9: ["En GAM, ¿qué aparato exige posiciones estáticas de fuerza mantenidas 2 segundos?", ["Suelo", "Anillas", "Barra fija", "Paralelas"]], x10: ["En GAM, ¿cuántas posiciones de fuerza/estáticas pueden aparecer seguidas en anillas como máximo?", []],
      x11: ["En GAM, ¿en qué aparato una clavada no da el bono de 0,1?", ["Caballo con arcos", "Anillas", "Suelo", "Barra fija"]], x12: ["¿Cuál es el tiempo máximo del suelo masculino?", []], x13: ["En la final por equipos, ¿cuántos gimnastas por equipo compiten y cuentan en cada aparato?", []],
      x14: ["¿Cuántos finalistas del concurso completo hay en la simulación de GymGames?", []], x15: ["En GymGames, ¿cuántos gimnastas de un país avanzan como máximo a cada final individual?", []], x16: ["En la final de salto, ¿cómo se calcula la nota final?", ["Nota más alta", "Nota más baja", "Media de dos saltos", "Suma de los dos saltos"]]
    }
  }
};
