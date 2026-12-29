// 🧠 司律二試：考前防遺忘閃卡（自動萃取 108～115 年全題庫字號・法條・算式 × Anki 間隔重複）

let fcDeckCache = null;

export function createEssayFlashcardsController({
  containerEl,
  getState,
  saveState,
  renderMain,
  showToast,
  renderStatutePillsAndDrawer,
  handleStatuteClick,
  linkifyStatutes,
}) {
  if (!containerEl) return { open: () => {}, stop: () => {} };

  containerEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".statute-pill, .statute-link");
    if (!btn || typeof handleStatuteClick !== "function") return;
    const scope = btn.closest(".fc-card-back, .deb-summary-card") || containerEl;
    handleStatuteClick(btn, scope);
  });

  let filterMode = "due"; // "due" | "all" | "mastered"
  let selectedYear = "全部";
  let queue = [];
  let idx = 0;
  let flipped = false;
  let sessionCount = 0;

  function ensureState() {
    const st = getState();
    if (!st.essayFlashcards || typeof st.essayFlashcards !== "object") {
      st.essayFlashcards = { progress: {}, totalReviewed: 0 };
    }
    if (!st.essayFlashcards.progress) st.essayFlashcards.progress = {};
    return st.essayFlashcards;
  }

  async function ensureDeckLoaded() {
    if (fcDeckCache) return fcDeckCache;
    const res = await fetch("data/essay_debates.json?v=81");
    if (!res.ok) throw new Error("無法載入二試閃卡題庫");
    const data = await res.json();
    const list = Array.isArray(data) ? data : data.debates || [];
    fcDeckCache = list.map((d) => ({
      id: `fc-${d.id}`,
      year: d.year || "",
      subject: d.subject || "民法",
      caseGroup: d.caseGroup || d.topic,
      topic: d.topic || "",
      questionPrompt: d.questionPrompt || d.fact || "",
      practiceLabel: d.practiceLabel || "",
      theoryLabel: d.theoryLabel || "",
      practiceRef: d.summary?.practiceRef || "",
      takeaway: d.summary?.takeaway || "",
      lawRefs: d.summary?.lawRefs || [],
    }));
    return fcDeckCache;
  }

  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function linkLaw(s) {
    return typeof linkifyStatutes === "function" ? linkifyStatutes(s || "") : esc(s || "");
  }

  async function buildQueueAndRender() {
    containerEl.innerHTML = `<div class="cb-loading">🧠 正在從歷屆真題詳解萃取考前閃卡…</div>`;
    try {
      const deck = await ensureDeckLoaded();
      const fs = ensureState();
      const now = Date.now();

      const byYear = selectedYear === "全部" ? deck : deck.filter((c) => c.year === selectedYear);
      const dueCards = byYear.filter((c) => {
        const p = fs.progress[c.id];
        return !p || (p.nextDue || 0) <= now;
      });
      const masteredCards = byYear.filter((c) => (fs.progress[c.id]?.box || 0) >= 3);

      if (filterMode === "due") queue = [...dueCards];
      else if (filterMode === "mastered") queue = [...masteredCards];
      else queue = [...byYear];

      idx = 0;
      flipped = false;
      renderCardView(deck, dueCards.length, masteredCards.length);
    } catch (err) {
      containerEl.innerHTML = `<div class="cb-loading">⚠️ ${esc(err.message)}</div>`;
    }
  }

  function renderCardView(allDeck, dueCount, masteredCount) {
    const fs = ensureState();
    const years = ["全部", ...Array.from(new Set(allDeck.map((c) => c.year).filter(Boolean)))];
    const card = queue[idx];

    const headerHtml = `
      <div class="deb-hero-bar">
        <div class="cb-team-summary">
          <span><strong>🧠 考前防遺忘閃卡（自動萃取 108～115 年全題庫字號・法條・算式）</strong></span>
          <span class="cb-star-progress">⏰ 今日待複習：${dueCount} 張 ・ 🌟 已熟記：${masteredCount} / ${allDeck.length} 張 ・ 累計複習：${fs.totalReviewed || 0} 次（每刷 5 張送 🪙+30）</span>
        </div>
      </div>
      <div class="deb-sub-pills">
        <button type="button" class="deb-sub-pill${filterMode === "due" ? " is-active" : ""}" data-fc-filter="due">⏰ 今日到期複習 (${dueCount})</button>
        <button type="button" class="deb-sub-pill${filterMode === "all" ? " is-active" : ""}" data-fc-filter="all">📚 全部閃卡 (${allDeck.length})</button>
        <button type="button" class="deb-sub-pill${filterMode === "mastered" ? " is-active" : ""}" data-fc-filter="mastered">🌟 已熟記 (${masteredCount})</button>
      </div>
      <div class="deb-sub-pills">
        ${years
          .map((y) => `<button type="button" class="deb-sub-pill${y === selectedYear ? " is-active" : ""}" data-fc-year="${esc(y)}">📅 ${esc(y)}</button>`)
          .join("")}
      </div>
    `;

    let bodyHtml = "";
    if (!card) {
      bodyHtml = `
        <div class="cb-review-perfect" style="padding:30px 16px;">
          🎉 太神啦！目前篩選區間內沒有待複習的閃卡囉！<br/>
          <span style="font-size:0.84rem;color:#475569;font-weight:700;">（可切換「📚 全部閃卡」自由重溫，或等系統依間隔排程提醒你複習！）</span>
        </div>
      `;
    } else {
      const prog = fs.progress[card.id] || { box: 0 };
      const lawHtml = typeof renderStatutePillsAndDrawer === "function" ? renderStatutePillsAndDrawer(card.lawRefs || []) : "";
      bodyHtml = `
        <div class="fc-card-stage">
          <div class="fc-card-progress">第 ${idx + 1} / ${queue.length} 張 ・ 熟練箱 Lv.${prog.box || 0}</div>
          <div class="fc-flashcard${flipped ? " is-flipped" : ""}">
            <div class="fc-card-front">
              <div class="deb-topic-top" style="margin-bottom:8px;">
                <span class="deb-subject-badge">${esc(card.subject)}</span>
                <span class="deb-case-badge">📘 ${esc(card.caseGroup)}</span>
              </div>
              <div class="fc-front-topic">${esc(card.topic)}</div>
              <div class="fc-front-q">${esc(card.questionPrompt)}</div>
              <div class="fc-front-prompt">💭 先在腦中回想：核心法條、實務字號、兩說對照與結論！</div>
              ${!flipped ? `<button type="button" id="fc-flip-btn" class="primary-btn" style="margin-top:14px;width:100%;">🔄 翻開背面核對解答</button>` : ""}
            </div>

            ${
              flipped
                ? `<div class="fc-card-back">
                    <div class="deb-sum-row is-takeaway"><strong>💡 考場一句話：</strong>${linkLaw(card.takeaway)}</div>
                    <div class="deb-sum-row"><strong>🏛️ 實務見解：</strong>${esc(card.practiceLabel)}（${esc(card.practiceRef || "實務通說")}）</div>
                    <div class="deb-sum-row"><strong>📚 學說／另一見解：</strong>${esc(card.theoryLabel)}</div>
                    ${lawHtml}
                    <div class="fc-rate-row">
                      <button type="button" class="fc-rate-btn is-hard" data-fc-rate="1">😵 忘了<br/><span>明天複習</span></button>
                      <button type="button" class="fc-rate-btn is-mid" data-fc-rate="3">🤔 有點模糊<br/><span>3 天後複習</span></button>
                      <button type="button" class="fc-rate-btn is-easy" data-fc-rate="7">😎 秒懂熟記<br/><span>${prog.box >= 2 ? "14" : "7"} 天後複習</span></button>
                    </div>
                  </div>`
                : ""
            }
          </div>
        </div>
      `;
    }

    containerEl.innerHTML = `${headerHtml}${bodyHtml}`;

    containerEl.querySelectorAll("[data-fc-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        filterMode = btn.dataset.fcFilter;
        buildQueueAndRender();
      });
    });
    containerEl.querySelectorAll("[data-fc-year]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedYear = btn.dataset.fcYear;
        buildQueueAndRender();
      });
    });
    containerEl.querySelector("#fc-flip-btn")?.addEventListener("click", () => {
      flipped = true;
      renderCardView(allDeck, dueCount, masteredCount);
    });
    containerEl.querySelectorAll("[data-fc-rate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const days = Number(btn.dataset.fcRate);
        const curBox = fs.progress[card.id]?.box || 0;
        const nextBox = days === 1 ? 1 : days === 3 ? Math.max(2, curBox) : Math.min(5, curBox + 1);
        const actualDays = days === 7 && curBox >= 2 ? 14 : days;
        fs.progress[card.id] = {
          box: nextBox,
          nextDue: Date.now() + actualDays * 86400000,
          lastAt: Date.now(),
        };
        fs.totalReviewed = (fs.totalReviewed || 0) + 1;
        sessionCount += 1;

        if (sessionCount % 5 === 0) {
          const st = getState();
          const u01 = (st.essayDebate?.team?.[0] || st.courtBattle?.team?.[0]) === "u01";
          const bonusCoins = u01 ? 39 : 30;
          st.coins = (st.coins || 0) + bonusCoins;
          showToast(`🧠 已連續複習 5 張考前閃卡！獲得 🪙 熊幣 +${bonusCoins}！`, 2400);
          renderMain();
        }
        saveState();

        if (idx + 1 < queue.length) {
          idx += 1;
          flipped = false;
          renderCardView(allDeck, Math.max(0, dueCount - 1), masteredCount);
        } else {
          buildQueueAndRender();
        }
      });
    });
  }

  return {
    open() {
      buildQueueAndRender();
    },
    stop() {},
  };
}
