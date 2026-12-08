/**
 * StudyForge Application Controller
 *
 * Stateless, privacy-first single-page client.
 * - Zero accounts, zero cookies, zero localStorage/sessionStorage usage.
 * - Routes requests to `STUDYFORGE_CONFIG.proxyUrl` when configured.
 * - Falls back cleanly to clearly-marked Demo Mode (`stub.js`) when
 *   `proxyUrl` is empty.
 */
(function initStudyForge() {
  const config = window.STUDYFORGE_CONFIG || {
    proxyUrl: "",
    requestTimeoutMs: 30000,
    maxInputLength: 6000
  };

  const proxyUrl = typeof config.proxyUrl === "string" ? config.proxyUrl.trim() : "";
  const isLiveMode = proxyUrl.length > 0;
  const maxInputLength = Number(config.maxInputLength) || 6000;
  const requestTimeoutMs = Number(config.requestTimeoutMs) || 30000;

  // DOM References
  const modeStatusBtn = document.getElementById("mode-status-btn");
  const modeStatusLabel = document.getElementById("mode-status-label");
  const modeDrawer = document.getElementById("mode-drawer");
  const modeDrawerBody = document.getElementById("mode-drawer-body");

  const studyForm = document.getElementById("study-form");
  const assignmentInput = document.getElementById("assignment-input");
  const charCounter = document.getElementById("char-counter");
  const samplesContainer = document.getElementById("samples-container");
  const generateBtn = document.getElementById("generate-btn");
  const generateBtnLabel = document.getElementById("generate-btn-label");
  const clearBtn = document.getElementById("clear-btn");
  const formError = document.getElementById("form-error");

  const loadingState = document.getElementById("loading-state");
  const loadingLabel = document.getElementById("loading-label");

  const resultsSection = document.getElementById("results-section");
  const demoResultBanner = document.getElementById("demo-result-banner");
  const resultsSourceKicker = document.getElementById("results-source-kicker");
  const resultsTitle = document.getElementById("results-title");
  const copyGuideBtn = document.getElementById("copy-guide-btn");
  const resetBtn = document.getElementById("reset-btn");

  const breakdownSummary = document.getElementById("breakdown-summary");
  const breakdownSteps = document.getElementById("breakdown-steps");
  const breakdownTipBox = document.getElementById("breakdown-tip-box");
  const breakdownTipText = document.getElementById("breakdown-tip-text");

  const conceptsList = document.getElementById("concepts-list");

  const questionsList = document.getElementById("questions-list");
  const revealProgress = document.getElementById("reveal-progress");
  const toggleAllBtn = document.getElementById("toggle-all-btn");

  // Ephemeral in-memory state (cleared on refresh or reset)
  let currentGuide = null;
  let revealedIndices = new Set();
  let isBusy = false;

  // --------------------------------------------------------------------------
  // Initialization
  // --------------------------------------------------------------------------

  function initModeIndicator() {
    const modeKey = isLiveMode ? "live" : "demo";
    modeStatusBtn.dataset.mode = modeKey;
    modeDrawer.dataset.mode = modeKey;
    modeStatusLabel.textContent = isLiveMode ? "Live Proxy" : "Demo Mode";

    modeDrawerBody.replaceChildren();
    const p1 = document.createElement("p");
    const p2 = document.createElement("p");

    if (isLiveMode) {
      const strong = document.createElement("strong");
      strong.textContent = "Live AI Proxy Connected: ";
      p1.append(strong, document.createTextNode("StudyForge is sending prompts to your configured proxy endpoint "));
      const code = document.createElement("code");
      code.textContent = proxyUrl;
      p1.append(code, document.createTextNode("."));

      p2.textContent =
        "Your OpenRouter API key remains server-side inside the Cloudflare Worker and is never exposed in browser code.";
    } else {
      const strong = document.createElement("strong");
      strong.textContent = "Demo Mode (Local Stub): ";
      p1.append(
        strong,
        document.createTextNode(
          "No API key or proxy URL is configured yet, so StudyForge returns well-formed sample study guides locally in your browser."
        )
      );

      p2.append(
        document.createTextNode("To enable live AI responses via OpenRouter, deploy the Cloudflare Worker in "),
        createCodeEl("worker/index.js"),
        document.createTextNode(" and set "),
        createCodeEl("proxyUrl"),
        document.createTextNode(" inside "),
        createCodeEl("config.js"),
        document.createTextNode(".")
      );
    }

    modeDrawerBody.append(p1, p2);

    modeStatusBtn.addEventListener("click", () => {
      const willOpen = modeDrawer.hidden;
      modeDrawer.hidden = !willOpen;
      modeStatusBtn.setAttribute("aria-expanded", String(willOpen));
    });
  }

  function createCodeEl(text) {
    const code = document.createElement("code");
    code.textContent = text;
    return code;
  }

  function renderSampleChips() {
    const samples = Array.isArray(window.STUDYFORGE_SAMPLES) ? window.STUDYFORGE_SAMPLES : [];
    if (samples.length === 0) {
      samplesContainer.hidden = true;
      return;
    }

    for (const sample of samples) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "sample-chip";
      chip.id = `sample-chip-${sample.id}`;
      chip.textContent = sample.label;
      chip.addEventListener("click", () => {
        if (isBusy) return;
        assignmentInput.value = sample.prompt;
        updateInputControls();
        clearError();
        runBreakdown(sample.prompt);
      });
      samplesContainer.appendChild(chip);
    }
  }

  // --------------------------------------------------------------------------
  // Input Handling
  // --------------------------------------------------------------------------

  function updateInputControls() {
    const len = assignmentInput.value.length;
    charCounter.textContent = `${len} / ${maxInputLength}`;
    charCounter.dataset.warn = len > maxInputLength * 0.9 ? "true" : "false";
    clearBtn.disabled = len === 0 || isBusy;
  }

  function showError(message) {
    formError.textContent = message;
    formError.hidden = false;
  }

  function clearError() {
    formError.textContent = "";
    formError.hidden = true;
  }

  function setLoading(loading) {
    isBusy = loading;
    generateBtn.disabled = loading;
    assignmentInput.disabled = loading;
    clearBtn.disabled = loading || assignmentInput.value.length === 0;
    generateBtnLabel.textContent = loading ? "Analyzing…" : "Break it down";
    loadingLabel.textContent = isLiveMode
      ? "Contacting StudyForge AI proxy…"
      : "Generating Demo Mode study guide…";
    loadingState.hidden = !loading;
  }

  // --------------------------------------------------------------------------
  // Data Fetching & Schema Validation
  // --------------------------------------------------------------------------

  async function requestFromProxy(prompt) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), requestTimeoutMs);

    try {
      const response = await fetch(proxyUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({ prompt }),
        signal: controller.signal
      });

      let payload = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      if (!response.ok) {
        const serverMsg = payload && typeof payload.error === "string" ? payload.error : "";
        throw new Error(
          serverMsg || `The study proxy returned status ${response.status}. Please try again.`
        );
      }

      return validateGuidePayload(payload);
    } catch (err) {
      if (err && err.name === "AbortError") {
        throw new Error("The request timed out before the proxy responded. Please try again.");
      }
      throw err instanceof Error
        ? err
        : new Error("Could not reach the StudyForge proxy. Check your connection and proxyUrl.");
    } finally {
      window.clearTimeout(timer);
    }
  }

  function validateGuidePayload(data) {
    if (!data || typeof data !== "object") {
      throw new Error("Received an empty or invalid response from the study service.");
    }

    const title =
      typeof data.title === "string" && data.title.trim()
        ? data.title.trim()
        : "Your Study Breakdown";

    const rawBreakdown = data.breakdown || {};
    const summary = typeof rawBreakdown.summary === "string" ? rawBreakdown.summary.trim() : "";
    const steps = Array.isArray(rawBreakdown.steps)
      ? rawBreakdown.steps.map((s) => String(s).trim()).filter(Boolean)
      : [];
    const tip = typeof rawBreakdown.tip === "string" ? rawBreakdown.tip.trim() : "";

    if (!summary) {
      throw new Error("The response was missing a plain-language breakdown.");
    }

    const concepts = Array.isArray(data.concepts)
      ? data.concepts
          .filter((c) => c && typeof c === "object" && c.name && c.explanation)
          .map((c) => ({
            name: String(c.name).trim(),
            explanation: String(c.explanation).trim(),
            whyItMatters: typeof c.whyItMatters === "string" ? c.whyItMatters.trim() : ""
          }))
      : [];

    const questions = Array.isArray(data.questions)
      ? data.questions
          .filter((q) => q && typeof q === "object" && q.question && q.answer)
          .slice(0, 5)
          .map((q) => ({
            question: String(q.question).trim(),
            answer: String(q.answer).trim(),
            explanation: typeof q.explanation === "string" ? q.explanation.trim() : ""
          }))
      : [];

    if (concepts.length === 0 || questions.length === 0) {
      throw new Error("The response was missing key concepts or practice questions.");
    }

    return {
      title,
      breakdown: { summary, steps, tip },
      concepts,
      questions
    };
  }

  // --------------------------------------------------------------------------
  // Rendering
  // --------------------------------------------------------------------------

  function renderGuide(guide, fromDemo) {
    currentGuide = guide;
    revealedIndices = new Set();

    demoResultBanner.hidden = !fromDemo;
    resultsSourceKicker.textContent = fromDemo ? "Demo Study Guide" : "AI Study Guide";
    resultsTitle.textContent = guide.title;

    // (a) Plain-language breakdown
    breakdownSummary.textContent = guide.breakdown.summary;
    breakdownSteps.replaceChildren();
    guide.breakdown.steps.forEach((stepText, idx) => {
      const li = document.createElement("li");
      const badge = document.createElement("span");
      badge.className = "step-num";
      badge.setAttribute("aria-hidden", "true");
      badge.textContent = String(idx + 1);

      const span = document.createElement("span");
      span.textContent = stepText;

      li.append(badge, span);
      breakdownSteps.appendChild(li);
    });

    if (guide.breakdown.tip) {
      breakdownTipText.textContent = guide.breakdown.tip;
      breakdownTipBox.hidden = false;
    } else {
      breakdownTipBox.hidden = true;
    }

    // (b) Key concepts
    conceptsList.replaceChildren();
    guide.concepts.forEach((concept) => {
      const li = document.createElement("li");
      li.className = "concept-item";

      const nameEl = document.createElement("h4");
      nameEl.className = "concept-name";
      nameEl.textContent = concept.name;

      const explanationEl = document.createElement("p");
      explanationEl.className = "concept-explanation";
      explanationEl.textContent = concept.explanation;

      li.append(nameEl, explanationEl);

      if (concept.whyItMatters) {
        const whyEl = document.createElement("p");
        whyEl.className = "concept-why";
        const strong = document.createElement("strong");
        strong.textContent = "Why it matters: ";
        whyEl.append(strong, document.createTextNode(concept.whyItMatters));
        li.appendChild(whyEl);
      }

      conceptsList.appendChild(li);
    });

    // (c) Practice questions (answers strictly hidden until tap)
    questionsList.replaceChildren();
    guide.questions.forEach((item, idx) => {
      const li = document.createElement("li");
      li.className = "question-card";
      li.dataset.revealed = "false";

      const numLabel = document.createElement("span");
      numLabel.className = "question-number";
      numLabel.textContent = `Question ${idx + 1} of ${guide.questions.length}`;

      const promptEl = document.createElement("p");
      promptEl.className = "question-prompt";
      promptEl.textContent = item.question;

      const answerPanelId = `practice-answer-${idx + 1}`;
      const revealBtn = document.createElement("button");
      revealBtn.type = "button";
      revealBtn.className = "reveal-btn";
      revealBtn.id = `reveal-btn-${idx + 1}`;
      revealBtn.setAttribute("aria-expanded", "false");
      revealBtn.setAttribute("aria-controls", answerPanelId);

      const btnLabel = document.createElement("span");
      btnLabel.className = "reveal-btn-text";
      btnLabel.textContent = "Tap to reveal answer";

      revealBtn.append(btnLabel, createChevronSvg());

      const answerPanel = document.createElement("div");
      answerPanel.className = "answer-panel";
      answerPanel.id = answerPanelId;
      answerPanel.hidden = true;

      const answerText = document.createElement("p");
      answerText.className = "answer-text";
      answerText.textContent = item.answer;
      answerPanel.appendChild(answerText);

      if (item.explanation) {
        const expText = document.createElement("p");
        expText.className = "answer-explanation";
        expText.textContent = item.explanation;
        answerPanel.appendChild(expText);
      }

      revealBtn.addEventListener("click", () => {
        const isOpen = revealBtn.getAttribute("aria-expanded") === "true";
        setQuestionRevealed(idx, !isOpen, li, revealBtn, btnLabel, answerPanel);
        updateRevealProgress();
      });

      li.append(numLabel, promptEl, revealBtn, answerPanel);
      questionsList.appendChild(li);
    });

    updateRevealProgress();
    resultsSection.hidden = false;

    // Bring results gently into view on mobile viewports
    resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function setQuestionRevealed(index, reveal, cardEl, btnEl, btnLabelEl, panelEl) {
    cardEl.dataset.revealed = String(reveal);
    btnEl.setAttribute("aria-expanded", String(reveal));
    btnLabelEl.textContent = reveal ? "Hide answer" : "Tap to reveal answer";
    panelEl.hidden = !reveal;

    if (reveal) {
      revealedIndices.add(index);
    } else {
      revealedIndices.delete(index);
    }
  }

  function updateRevealProgress() {
    const total = currentGuide ? currentGuide.questions.length : 0;
    const count = revealedIndices.size;
    revealProgress.textContent = `${count} / ${total} revealed`;
    toggleAllBtn.textContent = count === total && total > 0 ? "Hide all" : "Reveal all";
  }

  function createChevronSvg() {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("reveal-chevron");

    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", "M6 9l6 6 6-6");
    svg.appendChild(path);
    return svg;
  }

  // --------------------------------------------------------------------------
  // Actions
  // --------------------------------------------------------------------------

  async function runBreakdown(rawPrompt) {
    const prompt = rawPrompt.trim();
    clearError();

    if (!prompt) {
      showError("Paste a homework assignment or study topic first, or tap one of the examples above.");
      assignmentInput.focus();
      return;
    }

    if (prompt.length > maxInputLength) {
      showError(`Please shorten your prompt to ${maxInputLength} characters or fewer.`);
      assignmentInput.focus();
      return;
    }

    setLoading(true);
    try {
      const guide = isLiveMode
        ? await requestFromProxy(prompt)
        : validateGuidePayload(await window.STUDYFORGE_STUB.generate(prompt));

      renderGuide(guide, !isLiveMode);
    } catch (err) {
      showError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function formatGuideAsText(guide) {
    const lines = [
      `# ${guide.title}`,
      "",
      "## What It's Really Asking",
      guide.breakdown.summary,
      "",
      "Steps:",
      ...guide.breakdown.steps.map((s, i) => `${i + 1}. ${s}`),
      ...(guide.breakdown.tip ? ["", `Tip: ${guide.breakdown.tip}`] : []),
      "",
      "## Key Concepts",
      ...guide.concepts.map((c) =>
        `- ${c.name}: ${c.explanation}${c.whyItMatters ? ` (Why it matters: ${c.whyItMatters})` : ""}`
      ),
      "",
      "## Practice Questions",
      ...guide.questions.flatMap((q, i) => [
        `${i + 1}. ${q.question}`,
        `   Answer: ${q.answer}`,
        ...(q.explanation ? [`   Why: ${q.explanation}`] : [])
      ])
    ];
    return lines.join("\n");
  }

  // Event Wiring
  studyForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (isBusy) return;
    runBreakdown(assignmentInput.value);
  });

  assignmentInput.addEventListener("input", () => {
    updateInputControls();
    if (!formError.hidden && assignmentInput.value.trim().length > 0) {
      clearError();
    }
  });

  assignmentInput.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter" && !isBusy) {
      event.preventDefault();
      runBreakdown(assignmentInput.value);
    }
  });

  clearBtn.addEventListener("click", () => {
    assignmentInput.value = "";
    clearError();
    updateInputControls();
    assignmentInput.focus();
  });

  toggleAllBtn.addEventListener("click", () => {
    if (!currentGuide) return;
    const total = currentGuide.questions.length;
    const shouldReveal = revealedIndices.size < total;
    const cards = questionsList.querySelectorAll(".question-card");

    cards.forEach((card, idx) => {
      const btn = card.querySelector(".reveal-btn");
      const label = card.querySelector(".reveal-btn-text");
      const panel = card.querySelector(".answer-panel");
      if (btn && label && panel) {
        setQuestionRevealed(idx, shouldReveal, card, btn, label, panel);
      }
    });

    updateRevealProgress();
  });

  copyGuideBtn.addEventListener("click", async () => {
    if (!currentGuide) return;
    const text = formatGuideAsText(currentGuide);
    try {
      await navigator.clipboard.writeText(text);
      copyGuideBtn.textContent = "Copied!";
      window.setTimeout(() => {
        copyGuideBtn.textContent = "Copy guide";
      }, 1800);
    } catch {
      showError("Clipboard access was unavailable in this browser.");
    }
  });

  resetBtn.addEventListener("click", () => {
    currentGuide = null;
    revealedIndices = new Set();
    resultsSection.hidden = true;
    assignmentInput.value = "";
    clearError();
    updateInputControls();
    window.scrollTo({ top: 0, behavior: "smooth" });
    assignmentInput.focus();
  });

  // Boot
  assignmentInput.maxLength = maxInputLength;
  initModeIndicator();
  renderSampleChips();
  updateInputControls();
})();
