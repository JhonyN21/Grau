(function () {
  "use strict";

  const LETTERS = ["A", "B", "C", "D"];
  const FONT_MIN = 0.85;
  const FONT_MAX = 1.35;
  const FONT_STEP = 0.1;

  // ===========================================================================
  // ESTADO DA APLICAÇÃO
  // ===========================================================================
  const state = {
    theme: loadStorage("revisao_theme", "light"),
    fontScale: parseFloat(loadStorage("revisao_font_scale", "1")) || 1,
    currentView: "home", // "home" | "quiz" | "summary"
    currentLesson: null,
    activeFilterBlockId: null, // null = todos | blocoId | "__reinforce__"
    filteredIds: [],
    currentIndex: 0,
    // Estado por questão id:
    // {
    //   struck: Set<number>,
    //   wrongGuesses: Set<number>,
    //   answeredCorrectly: boolean,
    //   firstTryCorrect: boolean | null,
    //   revealed: boolean,
    //   stepsShown: number,
    //   hintVisible: boolean,
    //   flaggedReinforce: boolean,
    //   openStatus: null | "mastered" | "reinforce"
    // }
    questionStates: {},
    // Cronômetro
    timerVisible: false,
    timerPreset: 60,
    timerRemaining: 60,
    timerRunning: false,
    timerInterval: null
  };

  // ===========================================================================
  // ELEMENTOS DOM
  // ===========================================================================
  const els = {
    viewHome: document.getElementById("view-home"),
    viewQuiz: document.getElementById("view-quiz"),
    viewSummary: document.getElementById("view-summary"),

    homeProfessor: document.getElementById("home-professor"),
    homeTitle: document.getElementById("home-title"),
    lessonsCount: document.getElementById("lessons-count"),
    lessonsGrid: document.getElementById("lessons-grid"),
    btnHomeTheme: document.getElementById("btn-home-theme"),
    btnHomeFullscreen: document.getElementById("btn-home-fullscreen"),

    quizProfessor: document.getElementById("quiz-professor"),
    quizLessonTitle: document.getElementById("quiz-lesson-title"),
    quizBlockPill: document.getElementById("quiz-block-pill"),
    quizCounter: document.getElementById("quiz-counter"),
    quizProgressFill: document.getElementById("quiz-progress-fill"),
    btnBackHome: document.getElementById("btn-back-home"),
    btnOpenMap: document.getElementById("btn-open-map"),
    btnToggleTimer: document.getElementById("btn-toggle-timer"),
    timerBtnText: document.getElementById("timer-btn-text"),
    btnFontDec: document.getElementById("btn-font-dec"),
    btnFontInc: document.getElementById("btn-font-inc"),
    btnQuizTheme: document.getElementById("btn-quiz-theme"),
    btnQuizFullscreen: document.getElementById("btn-quiz-fullscreen"),
    btnOpenShortcuts: document.getElementById("btn-open-shortcuts"),

    timerBar: document.getElementById("timer-bar"),
    timerDisplay: document.getElementById("timer-display"),
    btnTimerStart: document.getElementById("btn-timer-start"),
    btnTimerReset: document.getElementById("btn-timer-reset"),
    btnTimerClose: document.getElementById("btn-timer-close"),

    filterBanner: document.getElementById("filter-banner"),
    filterBannerText: document.getElementById("filter-banner-text"),
    btnClearFilter: document.getElementById("btn-clear-filter"),

    qBlockLabel: document.getElementById("q-block-label"),
    qTypeLabel: document.getElementById("q-type-label"),
    qSlideRef: document.getElementById("q-slide-ref"),
    btnFlagReinforce: document.getElementById("btn-flag-reinforce"),
    qStatementWrap: document.getElementById("q-statement-wrap"),
    qStatement: document.getElementById("q-statement"),

    hintBox: document.getElementById("hint-box"),
    hintSlideRef: document.getElementById("hint-slide-ref"),
    hintText: document.getElementById("hint-text"),
    feedbackBanner: document.getElementById("feedback-banner"),
    optionsList: document.getElementById("options-list"),

    openDebateArea: document.getElementById("open-debate-area"),
    openStepsCounter: document.getElementById("open-steps-counter"),
    openTeacherEval: document.getElementById("open-teacher-eval"),
    btnOpenMastered: document.getElementById("btn-open-mastered"),
    btnOpenReinforce: document.getElementById("btn-open-reinforce"),

    explanationArea: document.getElementById("explanation-area"),
    explanationHeading: document.getElementById("explanation-heading"),
    explanationStepsProgress: document.getElementById("explanation-steps-progress"),
    btnShowAllSteps: document.getElementById("btn-show-all-steps"),
    explanationSteps: document.getElementById("explanation-steps"),

    btnPrev: document.getElementById("btn-prev"),
    btnHint: document.getElementById("btn-hint"),
    btnReveal: document.getElementById("btn-reveal"),
    btnResetQuestion: document.getElementById("btn-reset-question"),
    btnNext: document.getElementById("btn-next"),

    summaryProfessor: document.getElementById("summary-professor"),
    summaryTitle: document.getElementById("summary-title"),
    summaryKpis: document.getElementById("summary-kpis"),
    summaryBlocks: document.getElementById("summary-blocks"),
    summaryReinforceList: document.getElementById("summary-reinforce-list"),
    btnReviewReinforce: document.getElementById("btn-review-reinforce"),
    btnSummaryBackQuiz: document.getElementById("btn-summary-back-quiz"),
    btnSummaryHome: document.getElementById("btn-summary-home"),
    btnRestartLesson: document.getElementById("btn-restart-lesson"),
    btnSummaryToHome: document.getElementById("btn-summary-to-home"),

    modalMap: document.getElementById("modal-map"),
    mapBlockFilters: document.getElementById("map-block-filters"),
    mapGrid: document.getElementById("map-grid"),
    btnMapSummary: document.getElementById("btn-map-summary"),
    modalShortcuts: document.getElementById("modal-shortcuts")
  };

  // ===========================================================================
  // UTILITÁRIOS
  // ===========================================================================
  function loadStorage(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value !== null ? value : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, String(value));
    } catch {
      // Ignora em contextos restritos
    }
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function playSoftChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    } catch {
      // Silencioso caso bloqueado pelo navegador
    }
  }

  function createEmptyQuestionState() {
    return {
      struck: new Set(),
      wrongGuesses: new Set(),
      answeredCorrectly: false,
      firstTryCorrect: null,
      revealed: false,
      stepsShown: 0,
      hintVisible: false,
      flaggedReinforce: false,
      openStatus: null
    };
  }

  function getQuestionState(qId) {
    if (!state.questionStates[qId]) {
      state.questionStates[qId] = createEmptyQuestionState();
    }
    return state.questionStates[qId];
  }

  function getBlockById(lesson, blockId) {
    return lesson.blocos.find((b) => b.id === blockId) || { sigla: "", titulo: "" };
  }

  function getQuestionById(lesson, qId) {
    return lesson.questoes.find((q) => q.id === qId);
  }

  function getCurrentQuestion() {
    if (!state.currentLesson || state.filteredIds.length === 0) return null;
    const id = state.filteredIds[state.currentIndex];
    return getQuestionById(state.currentLesson, id);
  }

  function getQuestionStatusCategory(q, qs) {
    if (q.tipo === "aberta") {
      if (qs.openStatus === "mastered" && !qs.flaggedReinforce) return "ok";
      if (qs.openStatus === "reinforce" || qs.flaggedReinforce) return "warn";
      if (qs.stepsShown > 0) return "seen";
      return "pending";
    }
    if (qs.flaggedReinforce) return "warn";
    if (qs.firstTryCorrect === true) return "ok";
    if (qs.wrongGuesses.size > 0) return "warn";
    if (qs.revealed) return "seen";
    return "pending";
  }

  function needsReinforcement(q, qs) {
    if (qs.flaggedReinforce) return true;
    if (q.tipo === "aberta") return qs.openStatus === "reinforce";
    return qs.wrongGuesses.size > 0;
  }

  // ===========================================================================
  // TEMA, FONTE E TELA CHEIA
  // ===========================================================================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const isDark = state.theme === "dark";
    document.querySelectorAll(".theme-icon").forEach((el) => {
      el.textContent = isDark ? "☀" : "☾";
    });
    document.querySelectorAll(".theme-label").forEach((el) => {
      el.textContent = isDark ? "Claro" : "Escuro";
    });
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveStorage("revisao_theme", state.theme);
    applyTheme();
  }

  function applyFontScale() {
    state.fontScale = Math.max(FONT_MIN, Math.min(FONT_MAX, Number(state.fontScale.toFixed(2))));
    document.documentElement.style.setProperty("--font-scale", String(state.fontScale));
    saveStorage("revisao_font_scale", state.fontScale);
    els.btnFontDec.disabled = state.fontScale <= FONT_MIN;
    els.btnFontInc.disabled = state.fontScale >= FONT_MAX;
  }

  function changeFontScale(delta) {
    state.fontScale += delta;
    applyFontScale();
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  // ===========================================================================
  // NAVEGAÇÃO ENTRE TELAS
  // ===========================================================================
  function showView(viewName) {
    state.currentView = viewName;
    els.viewHome.classList.toggle("hidden", viewName !== "home");
    els.viewQuiz.classList.toggle("hidden", viewName !== "quiz");
    els.viewSummary.classList.toggle("hidden", viewName !== "summary");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ===========================================================================
  // TELA INICIAL (AULAS)
  // ===========================================================================
  function renderHome() {
    const cfg = window.APP_CONFIG || {};
    const prof = cfg.professor || "Prof. Jhony Nascimento";
    els.homeProfessor.textContent = prof;
    els.quizProfessor.textContent = prof;
    els.summaryProfessor.textContent = prof;
    if (cfg.tituloPlataforma) els.homeTitle.textContent = cfg.tituloPlataforma;

    const aulas = window.AULAS || [];
    els.lessonsCount.textContent = `${aulas.length} ${aulas.length === 1 ? "aula" : "aulas"}`;
    els.lessonsGrid.innerHTML = "";

    aulas.forEach((aula) => {
      const card = document.createElement("article");
      card.className = "lesson-card";

      const blockButtonsHtml = aula.blocos
        .map((bloco) => {
          const count = aula.questoes.filter((q) => q.blocoId === bloco.id).length;
          return `<button type="button" class="block-jump-chip" data-lesson-id="${escapeHtml(aula.id)}" data-block-id="${escapeHtml(bloco.id)}">${escapeHtml(bloco.sigla)}: ${escapeHtml(bloco.titulo)} (${count})</button>`;
        })
        .join("");

      card.innerHTML = `
        <div class="lesson-card-top">
          <div>
            <span class="lesson-discipline">${escapeHtml(aula.disciplina || "Revisão em Sala")}</span>
            <h4>${escapeHtml(aula.titulo)}</h4>
          </div>
          <span class="lesson-stats-chip">${aula.questoes.length} questões • ${aula.blocos.length} blocos</span>
        </div>
        <p class="lesson-desc">${escapeHtml(aula.descricao || "")}</p>
        <div class="lesson-blocks-preview">${blockButtonsHtml}</div>
        <div class="lesson-card-footer">
          <span class="lesson-origin">Material: ${escapeHtml(aula.materialOrigem || "Slides da aula")}</span>
          <button type="button" class="btn btn-primary" data-start-lesson="${escapeHtml(aula.id)}">
            Iniciar revisão completa →
          </button>
        </div>
      `;

      els.lessonsGrid.appendChild(card);
    });

    els.lessonsGrid.querySelectorAll("[data-start-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLesson(btn.getAttribute("data-start-lesson"), null);
      });
    });

    els.lessonsGrid.querySelectorAll("[data-block-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLesson(btn.getAttribute("data-lesson-id"), btn.getAttribute("data-block-id"));
      });
    });
  }

  function openLesson(lessonId, blockId = null) {
    const lesson = (window.AULAS || []).find((a) => a.id === lessonId);
    if (!lesson) return;

    const switchingLesson = !state.currentLesson || state.currentLesson.id !== lesson.id;
    state.currentLesson = lesson;
    if (switchingLesson) {
      state.questionStates = {};
    }

    applyFilter(blockId);
    els.quizLessonTitle.textContent = lesson.titulo;
    showView("quiz");
    renderCurrentQuestion();
  }

  function applyFilter(filterBlockId, jumpToQuestionId = null) {
    const lesson = state.currentLesson;
    if (!lesson) return;

    state.activeFilterBlockId = filterBlockId;

    if (!filterBlockId) {
      state.filteredIds = lesson.questoes.map((q) => q.id);
      els.filterBanner.classList.add("hidden");
    } else if (filterBlockId === "__reinforce__") {
      state.filteredIds = lesson.questoes
        .filter((q) => needsReinforcement(q, getQuestionState(q.id)))
        .map((q) => q.id);
      els.filterBannerText.textContent = `Modo Reforço: exibindo ${state.filteredIds.length} ponto(s) para revisar antes da prova`;
      els.filterBanner.classList.remove("hidden");
    } else {
      const bloco = getBlockById(lesson, filterBlockId);
      state.filteredIds = lesson.questoes.filter((q) => q.blocoId === filterBlockId).map((q) => q.id);
      els.filterBannerText.textContent = `Filtro ativo: ${bloco.sigla} — ${bloco.titulo} (${state.filteredIds.length} questões)`;
      els.filterBanner.classList.remove("hidden");
    }

    if (jumpToQuestionId) {
      const idx = state.filteredIds.indexOf(jumpToQuestionId);
      state.currentIndex = idx >= 0 ? idx : 0;
    } else {
      state.currentIndex = 0;
    }
  }

  // ===========================================================================
  // RENDERIZAÇÃO DA QUESTÃO ATUAL
  // ===========================================================================
  function renderCurrentQuestion() {
    const lesson = state.currentLesson;
    const q = getCurrentQuestion();
    if (!lesson || !q) return;

    const qs = getQuestionState(q.id);
    const bloco = getBlockById(lesson, q.blocoId);
    const total = state.filteredIds.length;
    const pos = state.currentIndex + 1;

    // Cabeçalho e progresso
    els.quizBlockPill.textContent = `${bloco.sigla} • ${bloco.titulo}`;
    els.quizCounter.textContent = `${pos} / ${total}`;
    els.quizProgressFill.style.width = `${(pos / total) * 100}%`;

    // Badges da questão
    els.qBlockLabel.textContent = `${bloco.sigla} • ${bloco.titulo}`;
    els.qTypeLabel.textContent = q.etiqueta || (q.tipo === "aberta" ? "Debate Aberto" : "Múltipla Escolha");
    els.qSlideRef.textContent = q.slideRef || "";
    els.qSlideRef.classList.toggle("hidden", !q.slideRef);

    // Flag reforçar
    els.btnFlagReinforce.classList.toggle("flagged", qs.flaggedReinforce);
    els.btnFlagReinforce.textContent = qs.flaggedReinforce ? "⚑ Marcada para reforçar" : "⚑ Reforçar na revisão";

    // Enunciado
    const isCase = q.tipo === "aberta" || (q.etiqueta && q.etiqueta.toLowerCase().includes("caso"));
    els.qStatementWrap.classList.toggle("is-case", isCase);
    els.qStatement.textContent = q.enunciado;

    // Dica
    const hasHint = Boolean(q.dica);
    els.btnHint.classList.toggle("hidden", !hasHint);
    els.hintBox.classList.toggle("hidden", !hasHint || !qs.hintVisible);
    if (hasHint) {
      els.hintText.textContent = q.dica;
      els.hintSlideRef.textContent = q.slideRef ? `Ref.: ${q.slideRef}` : "";
      els.btnHint.textContent = qs.hintVisible ? "💡 Ocultar Dica" : "💡 Dica do Slide";
    }

    // Renderizar corpo conforme tipo
    if (q.tipo === "objetiva") {
      els.openDebateArea.classList.add("hidden");
      els.optionsList.classList.remove("hidden");
      renderObjectiveOptions(q, qs);
      renderObjectiveFeedback(q, qs);
    } else {
      els.optionsList.classList.add("hidden");
      els.feedbackBanner.classList.add("hidden");
      els.openDebateArea.classList.remove("hidden");
      renderOpenDebateControls(q, qs);
    }

    // Explicação passo a passo
    renderExplanationSteps(q, qs);

    // Botões de navegação e ação principal
    els.btnPrev.disabled = state.currentIndex === 0;
    const isLast = state.currentIndex === total - 1;
    els.btnNext.textContent = isLast ? "Ver Resumo Final →" : "Próxima →";

    updateRevealButton(q, qs);
  }

  function renderObjectiveOptions(q, qs) {
    els.optionsList.innerHTML = "";
    const locked = qs.revealed || qs.answeredCorrectly;

    q.alternativas.forEach((altText, idx) => {
      const row = document.createElement("div");
      row.className = "option-row";

      const isWrong = qs.wrongGuesses.has(idx);
      const isCorrectShown = locked && idx === q.correta;
      const isStruck = qs.struck.has(idx) && !isCorrectShown;

      if (isStruck) row.classList.add("is-struck");
      if (isWrong) row.classList.add("is-wrong");
      if (isCorrectShown) row.classList.add("is-correct");

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `option-btn${locked ? " is-locked" : ""}`;
      btn.innerHTML = `
        <span class="option-letter">${LETTERS[idx]}</span>
        <span class="option-text">${escapeHtml(altText)}</span>
      `;

      btn.addEventListener("click", () => {
        if (locked) return;
        handleObjectiveGuess(q, idx);
      });

      // Clique direito risca/restaura a alternativa rapidamente no debate
      btn.addEventListener("contextmenu", (ev) => {
        ev.preventDefault();
        if (locked) return;
        toggleStrikeOption(q, idx);
      });

      const strikeBtn = document.createElement("button");
      strikeBtn.type = "button";
      strikeBtn.className = "option-strike-btn";
      strikeBtn.title = isStruck ? "Restaurar alternativa" : "Riscar alternativa descartada pela turma";
      strikeBtn.setAttribute("aria-label", strikeBtn.title);
      strikeBtn.textContent = isStruck ? "↺" : "✕";
      strikeBtn.disabled = locked;
      strikeBtn.addEventListener("click", () => {
        if (locked) return;
        toggleStrikeOption(q, idx);
      });

      row.appendChild(btn);
      row.appendChild(strikeBtn);
      els.optionsList.appendChild(row);
    });
  }

  function renderObjectiveFeedback(q, qs) {
    if (qs.answeredCorrectly) {
      els.feedbackBanner.className = "feedback-banner is-success";
      els.feedbackBanner.textContent =
        qs.firstTryCorrect
          ? `✓ Resposta correta (${LETTERS[q.correta]})! A turma acertou de primeira.`
          : `✓ Resposta correta (${LETTERS[q.correta]}) encontrada após debate!`;
      els.feedbackBanner.classList.remove("hidden");
    } else if (qs.revealed) {
      els.feedbackBanner.className = "feedback-banner is-info";
      els.feedbackBanner.textContent = `Gabarito revelado: alternativa ${LETTERS[q.correta]}.`;
      els.feedbackBanner.classList.remove("hidden");
    } else if (qs.wrongGuesses.size > 0) {
      const triedLetters = Array.from(qs.wrongGuesses).map((i) => LETTERS[i]).join(", ");
      els.feedbackBanner.className = "feedback-banner is-wrong";
      els.feedbackBanner.textContent = `✗ Alternativa ${triedLetters} incorreta — continuem debatendo as opções restantes ou clique em "Revelar Gabarito".`;
      els.feedbackBanner.classList.remove("hidden");
    } else {
      els.feedbackBanner.classList.add("hidden");
    }
  }

  function renderOpenDebateControls(q, qs) {
    const totalSteps = q.passosExplicacao.length;
    els.openStepsCounter.textContent = `${qs.stepsShown} de ${totalSteps} pontos revelados`;

    const showEval = qs.stepsShown > 0;
    els.openTeacherEval.classList.toggle("hidden", !showEval);
    els.btnOpenMastered.classList.toggle("active", qs.openStatus === "mastered");
    els.btnOpenReinforce.classList.toggle("active", qs.openStatus === "reinforce");
  }

  function renderExplanationSteps(q, qs) {
    const totalSteps = q.passosExplicacao.length;
    if (qs.stepsShown <= 0) {
      els.explanationArea.classList.add("hidden");
      return;
    }

    els.explanationArea.classList.remove("hidden");
    els.explanationHeading.textContent =
      q.tipo === "aberta" ? "Resposta comentada (passo a passo)" : "Explicação comentada";
    els.explanationStepsProgress.textContent = `${qs.stepsShown} de ${totalSteps}`;
    els.btnShowAllSteps.classList.toggle("hidden", qs.stepsShown >= totalSteps);

    els.explanationSteps.innerHTML = "";
    for (let i = 0; i < qs.stepsShown && i < totalSteps; i++) {
      const step = q.passosExplicacao[i];
      const card = document.createElement("div");
      card.className = `step-card${step.destaque === "alerta" ? " is-alert" : ""}`;
      card.innerHTML = `
        <h4>${step.destaque === "alerta" ? "⚠ " : ""}${escapeHtml(step.titulo)}</h4>
        <p>${escapeHtml(step.texto)}</p>
      `;
      els.explanationSteps.appendChild(card);
    }
  }

  function updateRevealButton(q, qs) {
    const totalSteps = q.passosExplicacao.length;

    if (q.tipo === "aberta") {
      if (qs.stepsShown === 0) {
        els.btnReveal.disabled = false;
        els.btnReveal.textContent = `Revelar 1º ponto (1/${totalSteps})`;
      } else if (qs.stepsShown < totalSteps) {
        els.btnReveal.disabled = false;
        els.btnReveal.textContent = `Próximo ponto (${qs.stepsShown + 1}/${totalSteps})`;
      } else {
        els.btnReveal.disabled = true;
        els.btnReveal.textContent = "Todos os pontos revelados";
      }
      return;
    }

    if (!qs.revealed && !qs.answeredCorrectly) {
      els.btnReveal.disabled = false;
      els.btnReveal.textContent = "Revelar Gabarito";
    } else if (qs.stepsShown < totalSteps) {
      els.btnReveal.disabled = false;
      els.btnReveal.textContent = `Próximo detalhe (${qs.stepsShown + 1}/${totalSteps})`;
    } else {
      els.btnReveal.disabled = true;
      els.btnReveal.textContent = "Explicação completa";
    }
  }

  // ===========================================================================
  // INTERAÇÕES NA QUESTÃO
  // ===========================================================================
  function toggleStrikeOption(q, idx) {
    const qs = getQuestionState(q.id);
    if (qs.struck.has(idx)) {
      qs.struck.delete(idx);
    } else {
      qs.struck.add(idx);
    }
    renderCurrentQuestion();
  }

  function handleObjectiveGuess(q, idx) {
    const qs = getQuestionState(q.id);
    if (qs.revealed || qs.answeredCorrectly) return;

    if (idx === q.correta) {
      qs.answeredCorrectly = true;
      qs.revealed = true;
      qs.firstTryCorrect = qs.wrongGuesses.size === 0;
      qs.struck.delete(idx);
      if (qs.stepsShown === 0 && q.passosExplicacao.length > 0) {
        qs.stepsShown = 1;
      }
    } else {
      qs.wrongGuesses.add(idx);
      qs.firstTryCorrect = false;
    }
    renderCurrentQuestion();
  }

  function handleRevealAction() {
    const q = getCurrentQuestion();
    if (!q) return;
    const qs = getQuestionState(q.id);
    const totalSteps = q.passosExplicacao.length;

    if (q.tipo === "aberta") {
      if (qs.stepsShown < totalSteps) {
        qs.stepsShown += 1;
        qs.revealed = true;
      }
    } else {
      if (!qs.revealed && !qs.answeredCorrectly) {
        qs.revealed = true;
        qs.stepsShown = totalSteps > 0 ? 1 : 0;
      } else if (qs.stepsShown < totalSteps) {
        qs.stepsShown += 1;
      }
    }

    renderCurrentQuestion();
  }

  function showAllSteps() {
    const q = getCurrentQuestion();
    if (!q) return;
    const qs = getQuestionState(q.id);
    qs.revealed = true;
    qs.stepsShown = q.passosExplicacao.length;
    renderCurrentQuestion();
  }

  function resetCurrentQuestion() {
    const q = getCurrentQuestion();
    if (!q) return;
    state.questionStates[q.id] = createEmptyQuestionState();
    renderCurrentQuestion();
  }

  function toggleHint() {
    const q = getCurrentQuestion();
    if (!q || !q.dica) return;
    const qs = getQuestionState(q.id);
    qs.hintVisible = !qs.hintVisible;
    renderCurrentQuestion();
  }

  function toggleReinforceFlag() {
    const q = getCurrentQuestion();
    if (!q) return;
    const qs = getQuestionState(q.id);
    qs.flaggedReinforce = !qs.flaggedReinforce;
    renderCurrentQuestion();
  }

  function setOpenEvaluation(status) {
    const q = getCurrentQuestion();
    if (!q || q.tipo !== "aberta") return;
    const qs = getQuestionState(q.id);
    qs.openStatus = status;
    qs.flaggedReinforce = status === "reinforce";
    renderCurrentQuestion();
  }

  function goPrev() {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderCurrentQuestion();
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function goNext() {
    if (state.currentIndex < state.filteredIds.length - 1) {
      state.currentIndex += 1;
      renderCurrentQuestion();
      window.scrollTo({ top: 0, behavior: "instant" });
    } else {
      openSummary();
    }
  }

  // ===========================================================================
  // CRONÔMETRO OPCIONAL
  // ===========================================================================
  function toggleTimerBar(forceVisible = null) {
    state.timerVisible = forceVisible !== null ? forceVisible : !state.timerVisible;
    els.timerBar.classList.toggle("hidden", !state.timerVisible);
    if (!state.timerVisible && state.timerRunning) {
      pauseTimer();
    }
    updateTimerUI();
  }

  function setTimerPreset(seconds) {
    pauseTimer();
    state.timerPreset = seconds;
    state.timerRemaining = seconds;
    els.timerBar.classList.remove("timer-finished");
    document.querySelectorAll(".timer-preset").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.seconds) === seconds);
    });
    updateTimerUI();
  }

  function startOrPauseTimer() {
    if (state.timerRunning) {
      pauseTimer();
      return;
    }
    if (state.timerRemaining <= 0) {
      state.timerRemaining = state.timerPreset;
    }
    els.timerBar.classList.remove("timer-finished");
    state.timerRunning = true;
    state.timerInterval = setInterval(() => {
      state.timerRemaining -= 1;
      if (state.timerRemaining <= 0) {
        state.timerRemaining = 0;
        pauseTimer();
        els.timerBar.classList.add("timer-finished");
        playSoftChime();
      }
      updateTimerUI();
    }, 1000);
    updateTimerUI();
  }

  function pauseTimer() {
    state.timerRunning = false;
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    updateTimerUI();
  }

  function resetTimer() {
    pauseTimer();
    state.timerRemaining = state.timerPreset;
    els.timerBar.classList.remove("timer-finished");
    updateTimerUI();
  }

  function updateTimerUI() {
    const formatted = formatTime(state.timerRemaining);
    els.timerDisplay.textContent = formatted;
    els.btnTimerStart.textContent = state.timerRunning ? "❚❚ Pausar" : "▶ Iniciar";
    els.timerBtnText.textContent = state.timerRunning ? formatted : "Cronômetro";
  }

  // ===========================================================================
  // MAPA DE QUESTÕES E FILTRO POR BLOCO
  // ===========================================================================
  function openMapModal() {
    if (!state.currentLesson) return;
    renderMapModal();
    els.modalMap.classList.remove("hidden");
  }

  function renderMapModal() {
    const lesson = state.currentLesson;
    if (!lesson) return;

    const currentQ = getCurrentQuestion();

    // Filtros de bloco
    const filtersHtml = [
      `<button type="button" class="filter-chip${!state.activeFilterBlockId ? " active" : ""}" data-map-filter="">Todos os blocos (${lesson.questoes.length})</button>`,
      ...lesson.blocos.map((b) => {
        const count = lesson.questoes.filter((q) => q.blocoId === b.id).length;
        const active = state.activeFilterBlockId === b.id ? " active" : "";
        return `<button type="button" class="filter-chip${active}" data-map-filter="${escapeHtml(b.id)}">${escapeHtml(b.sigla)}: ${escapeHtml(b.titulo)} (${count})</button>`;
      })
    ].join("");

    els.mapBlockFilters.innerHTML = filtersHtml;
    els.mapBlockFilters.querySelectorAll("[data-map-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const filterVal = btn.getAttribute("data-map-filter") || null;
        applyFilter(filterVal);
        renderCurrentQuestion();
        renderMapModal();
      });
    });

    // Grade de questões (respeitando o filtro ativo)
    els.mapGrid.innerHTML = "";
    state.filteredIds.forEach((qId, idx) => {
      const q = getQuestionById(lesson, qId);
      const qs = getQuestionState(qId);
      const bloco = getBlockById(lesson, q.blocoId);
      const statusCat = getQuestionStatusCategory(q, qs);

      const item = document.createElement("button");
      item.type = "button";
      item.className = `map-item${currentQ && currentQ.id === qId ? " is-current" : ""}`;
      item.innerHTML = `
        <div class="map-item-top">
          <span>#${idx + 1} • ${escapeHtml(bloco.sigla)}</span>
          <i class="dot dot-${statusCat}" title="${statusCat}"></i>
        </div>
        <div class="map-item-preview">${escapeHtml(q.enunciado)}</div>
      `;

      item.addEventListener("click", () => {
        state.currentIndex = idx;
        renderCurrentQuestion();
        closeModal("modal-map");
        window.scrollTo({ top: 0, behavior: "instant" });
      });

      els.mapGrid.appendChild(item);
    });
  }

  // ===========================================================================
  // RESUMO FINAL DA REVISÃO
  // ===========================================================================
  function openSummary() {
    const lesson = state.currentLesson;
    if (!lesson) return;
    pauseTimer();

    els.summaryTitle.textContent = `Resumo da Revisão — ${lesson.titulo}`;

    let totalReviewed = 0;
    let totalFirstTryOrMastered = 0;
    const reinforceItems = [];

    lesson.questoes.forEach((q) => {
      const qs = getQuestionState(q.id);
      const status = getQuestionStatusCategory(q, qs);
      if (status !== "pending") totalReviewed += 1;
      if (status === "ok") totalFirstTryOrMastered += 1;
      if (needsReinforcement(q, qs)) {
        reinforceItems.push({ q, qs });
      }
    });

    const total = lesson.questoes.length;
    const pct = totalReviewed > 0 ? Math.round((totalFirstTryOrMastered / totalReviewed) * 100) : 0;

    els.summaryKpis.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Questões revisadas</div>
        <div class="kpi-value">${totalReviewed} / ${total}</div>
        <div class="kpi-sub">Total trabalhado nesta aula</div>
      </div>
      <div class="kpi-card is-success">
        <div class="kpi-label">Acertos de 1ª / Dominadas</div>
        <div class="kpi-value">${totalFirstTryOrMastered}</div>
        <div class="kpi-sub">${pct}% das questões revisadas</div>
      </div>
      <div class="kpi-card is-warn">
        <div class="kpi-label">Pontos para reforçar</div>
        <div class="kpi-value">${reinforceItems.length}</div>
        <div class="kpi-sub">Erros iniciais ou marcados pelo professor</div>
      </div>
    `;

    // Desempenho por bloco
    els.summaryBlocks.innerHTML = lesson.blocos
      .map((bloco) => {
        const qsBloco = lesson.questoes.filter((q) => q.blocoId === bloco.id);
        const okCount = qsBloco.filter((q) => getQuestionStatusCategory(q, getQuestionState(q.id)) === "ok").length;
        const revCount = qsBloco.filter((q) => getQuestionStatusCategory(q, getQuestionState(q.id)) !== "pending").length;
        const barPct = qsBloco.length > 0 ? Math.round((okCount / qsBloco.length) * 100) : 0;
        return `
          <div class="summary-block-row">
            <div class="summary-block-head">
              <span>${escapeHtml(bloco.sigla)} — ${escapeHtml(bloco.titulo)}</span>
              <span>${okCount} dominadas • ${revCount}/${qsBloco.length} revisadas</span>
            </div>
            <div class="summary-bar">
              <div class="summary-bar-fill" style="width: ${barPct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    // Lista de pontos para reforçar
    els.btnReviewReinforce.classList.toggle("hidden", reinforceItems.length === 0);
    if (reinforceItems.length === 0) {
      els.summaryReinforceList.innerHTML = `
        <div class="reinforce-empty">
          Nenhum ponto pendente de reforço! A turma mandou muito bem nas questões revisadas.
        </div>
      `;
    } else {
      els.summaryReinforceList.innerHTML = "";
      reinforceItems.forEach(({ q }) => {
        const bloco = getBlockById(lesson, q.blocoId);
        const item = document.createElement("div");
        item.className = "reinforce-item";
        item.innerHTML = `
          <div class="reinforce-info">
            <div class="reinforce-meta">${escapeHtml(bloco.sigla)} • ${escapeHtml(bloco.titulo)} ${q.slideRef ? `• ${escapeHtml(q.slideRef)}` : ""}</div>
            <div class="reinforce-text">${escapeHtml(q.enunciado)}</div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" data-open-question="${escapeHtml(q.id)}">
            Abrir no telão
          </button>
        `;
        els.summaryReinforceList.appendChild(item);
      });

      els.summaryReinforceList.querySelectorAll("[data-open-question]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetId = btn.getAttribute("data-open-question");
          applyFilter(null, targetId);
          showView("quiz");
          renderCurrentQuestion();
        });
      });
    }

    showView("summary");
  }

  // ===========================================================================
  // MODAIS
  // ===========================================================================
  function closeModal(modalId) {
    document.getElementById(modalId)?.classList.add("hidden");
  }

  function closeAllModals() {
    closeModal("modal-map");
    closeModal("modal-shortcuts");
  }

  function isAnyModalOpen() {
    return !els.modalMap.classList.contains("hidden") || !els.modalShortcuts.classList.contains("hidden");
  }

  // ===========================================================================
  // EVENTOS E ATALHOS DE TECLADO
  // ===========================================================================
  function bindEvents() {
    els.btnHomeTheme.addEventListener("click", toggleTheme);
    els.btnQuizTheme.addEventListener("click", toggleTheme);
    els.btnHomeFullscreen.addEventListener("click", toggleFullscreen);
    els.btnQuizFullscreen.addEventListener("click", toggleFullscreen);

    els.btnBackHome.addEventListener("click", () => {
      pauseTimer();
      showView("home");
    });

    els.btnOpenMap.addEventListener("click", openMapModal);
    els.btnOpenShortcuts.addEventListener("click", () => {
      els.modalShortcuts.classList.remove("hidden");
    });

    els.btnFontDec.addEventListener("click", () => changeFontScale(-FONT_STEP));
    els.btnFontInc.addEventListener("click", () => changeFontScale(FONT_STEP));

    els.btnToggleTimer.addEventListener("click", () => toggleTimerBar());
    els.btnTimerStart.addEventListener("click", startOrPauseTimer);
    els.btnTimerReset.addEventListener("click", resetTimer);
    els.btnTimerClose.addEventListener("click", () => toggleTimerBar(false));

    document.querySelectorAll(".timer-preset").forEach((btn) => {
      btn.addEventListener("click", () => setTimerPreset(Number(btn.dataset.seconds)));
    });

    els.btnClearFilter.addEventListener("click", () => {
      const current = getCurrentQuestion();
      applyFilter(null, current ? current.id : null);
      renderCurrentQuestion();
    });

    els.btnFlagReinforce.addEventListener("click", toggleReinforceFlag);
    els.btnHint.addEventListener("click", toggleHint);
    els.btnReveal.addEventListener("click", handleRevealAction);
    els.btnShowAllSteps.addEventListener("click", showAllSteps);
    els.btnResetQuestion.addEventListener("click", resetCurrentQuestion);
    els.btnPrev.addEventListener("click", goPrev);
    els.btnNext.addEventListener("click", goNext);

    els.btnOpenMastered.addEventListener("click", () => setOpenEvaluation("mastered"));
    els.btnOpenReinforce.addEventListener("click", () => setOpenEvaluation("reinforce"));

    // Resumo
    els.btnSummaryBackQuiz.addEventListener("click", () => {
      showView("quiz");
      renderCurrentQuestion();
    });
    els.btnSummaryHome.addEventListener("click", () => showView("home"));
    els.btnSummaryToHome.addEventListener("click", () => showView("home"));
    els.btnRestartLesson.addEventListener("click", () => {
      state.questionStates = {};
      applyFilter(null);
      showView("quiz");
      renderCurrentQuestion();
    });
    els.btnReviewReinforce.addEventListener("click", () => {
      applyFilter("__reinforce__");
      if (state.filteredIds.length > 0) {
        showView("quiz");
        renderCurrentQuestion();
      }
    });

    els.btnMapSummary.addEventListener("click", () => {
      closeModal("modal-map");
      openSummary();
    });

    // Fechar modais
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
    });

    [els.modalMap, els.modalShortcuts].forEach((backdrop) => {
      backdrop.addEventListener("click", (ev) => {
        if (ev.target === backdrop) backdrop.classList.add("hidden");
      });
    });

    // Atalhos de teclado
    document.addEventListener("keydown", (ev) => {
      if (ev.target && ["INPUT", "TEXTAREA", "SELECT"].includes(ev.target.tagName)) return;

      if (ev.key === "Escape") {
        if (isAnyModalOpen()) {
          closeAllModals();
        }
        return;
      }

      if (ev.key === "?" || (ev.shiftKey && ev.key === "/")) {
        ev.preventDefault();
        if (els.modalShortcuts.classList.contains("hidden")) {
          closeAllModals();
          els.modalShortcuts.classList.remove("hidden");
        } else {
          closeModal("modal-shortcuts");
        }
        return;
      }

      if (ev.key === "f" || ev.key === "F") {
        if (!ev.ctrlKey && !ev.metaKey && !ev.altKey) {
          ev.preventDefault();
          toggleFullscreen();
          return;
        }
      }

      if (state.currentView !== "quiz" || isAnyModalOpen()) return;

      if (ev.key === "ArrowRight") {
        ev.preventDefault();
        goNext();
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        goPrev();
      } else if (ev.key === " " || ev.code === "Space") {
        ev.preventDefault();
        handleRevealAction();
      } else if (ev.key === "d" || ev.key === "D") {
        ev.preventDefault();
        toggleHint();
      } else if (ev.key === "m" || ev.key === "M") {
        ev.preventDefault();
        openMapModal();
      } else if (ev.key === "t" || ev.key === "T") {
        ev.preventDefault();
        toggleTimerBar();
      } else if (ev.key === "+" || ev.key === "=") {
        ev.preventDefault();
        changeFontScale(FONT_STEP);
      } else if (ev.key === "-") {
        ev.preventDefault();
        changeFontScale(-FONT_STEP);
      } else if (["1", "2", "3", "4"].includes(ev.key) || ["!", "@", "#", "$"].includes(ev.key)) {
        const q = getCurrentQuestion();
        if (!q || q.tipo !== "objetiva") return;
        const mapShift = { "!": 0, "@": 1, "#": 2, "$": 3 };
        const idx = ev.key in mapShift ? mapShift[ev.key] : Number(ev.key) - 1;
        const qs = getQuestionState(q.id);
        if (qs.revealed || qs.answeredCorrectly) return;
        ev.preventDefault();
        if (ev.shiftKey || ev.key in mapShift) {
          toggleStrikeOption(q, idx);
        } else {
          handleObjectiveGuess(q, idx);
        }
      }
    });
  }

  // ===========================================================================
  // INICIALIZAÇÃO
  // ===========================================================================
  function init() {
    applyTheme();
    applyFontScale();
    renderHome();
    bindEvents();
    updateTimerUI();
    showView("home");
  }

  init();
})();
