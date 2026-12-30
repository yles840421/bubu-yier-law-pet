// ✍️ 司律二試：10 分鐘限時開標＋採分點 Checklist（全科通用輸出實戰 × 52張卡牌智囊 × 超時不跳題）

let outlineCache = null;
let outlineTimer = null;

export function createEssayOutlineController({
  containerEl,
  getState,
  saveState,
  renderMain,
  showToast,
  getGachaCards,
  getCardEffectiveStats,
  getQuizProps,
  renderStatutePillsAndDrawer,
  handleStatuteClick,
  linkifyStatutes,
}) {
  if (!containerEl) return { open: () => {}, stop: () => {} };

  containerEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".statute-pill, .statute-link");
    if (!btn || typeof handleStatuteClick !== "function") return;
    const scope = btn.closest(".deb-summary-card, .fc-work-pane, .cb-result-grid") || containerEl;
    handleStatuteClick(btn, scope);
  });

  let currentView = "lobby"; // "lobby" | "write" | "rubric" | "result"
  let selectedYear = "全部";
  let session = null;

  function ensureOutlineState() {
    const st = getState();
    if (!st.essayOutline || typeof st.essayOutline !== "object") {
      st.essayOutline = { cleared: {}, drafts: {} };
    }
    if (!st.essayOutline.cleared) st.essayOutline.cleared = {};
    if (!st.essayOutline.drafts) st.essayOutline.drafts = {};
    return st.essayOutline;
  }

  async function ensureLoaded() {
    if (outlineCache) return outlineCache;
    const res = await fetch("data/essay_outline_drills.json?v=82");
    if (!res.ok) throw new Error("無法載入限時開標題庫");
    outlineCache = await res.json();
    return outlineCache;
  }

  function getTeamBonuses() {
    const st = getState();
    const team = st.essayDebate?.team || st.courtBattle?.team || [];
    const owned = st.gacha?.owned || {};
    const allCards = getGachaCards() || [];
    const counts = { 專注: 0, 體力: 0, 療癒: 0, 靈感: 0, 幸運: 0 };
    const leaderId = team[0] || null;

    team.forEach((cid) => {
      if (!cid) return;
      const card = allCards.find((c) => c.id === cid);
      if (!card) return;
      const eff = getCardEffectiveStats(cid, card.rarity, owned[cid] || 1);
      (eff.tags || []).forEach((t) => {
        if (counts[t] !== undefined) counts[t] += 1;
      });
    });

    return {
      extraTimeSec: Math.min(360, counts["專注"] * 120), // +2 min per 專注 card (max +6 min)
      hintCharges: Math.min(3, 1 + counts["靈感"]), // Base 1 hint + 1 per 靈感 card
      isU01Leader: leaderId === "u01",
      isU02Leader: leaderId === "u02",
    };
  }

  function stopTimer() {
    if (outlineTimer) {
      clearInterval(outlineTimer);
      outlineTimer = null;
    }
  }

  function fmtMinSec(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function linkLaw(s) {
    return typeof linkifyStatutes === "function" ? linkifyStatutes(s || "") : esc(s || "");
  }

  async function render() {
    stopTimer();
    if (currentView === "lobby") await renderLobby();
    else if (currentView === "write") renderWrite();
    else if (currentView === "rubric") renderRubric();
    else if (currentView === "result") renderResult();
  }

  async function renderLobby() {
    containerEl.innerHTML = `<div class="cb-loading">✍️ 載入限時開標與採分點題庫中…</div>`;
    try {
      const drills = await ensureLoaded();
      const os = ensureOutlineState();
      const bonus = getTeamBonuses();
      const years = ["全部", ...Array.from(new Set(drills.map((d) => d.year).filter(Boolean)))];
      const filtered = selectedYear === "全部" ? drills : drills.filter((d) => d.year === selectedYear);
      const clearedCnt = drills.filter((d) => (os.cleared[d.id]?.stars || 0) > 0).length;

      const cardsHtml = filtered
        .map((d) => {
          const rec = os.cleared[d.id];
          const stars = rec?.stars || 0;
          const bestScore = rec?.bestScore ?? null;
          const hasDraft = Boolean(os.drafts?.[d.id] && Object.values(os.drafts[d.id]).some((v) => String(v || "").trim()));
          return `
            <button type="button" class="deb-topic-card is-fullcase${stars >= 3 ? " is-perfect" : stars > 0 ? " is-cleared" : ""}" data-out-id="${esc(d.id)}">
              <div class="deb-topic-top">
                <span class="deb-case-badge">✍️ ${esc(d.year)} ${esc(d.subject)}・限時開標</span>
                <span class="cb-stage-stars">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</span>
              </div>
              <div class="deb-topic-title">${esc(d.title)}</div>
              <div style="font-size:0.78rem;color:#475569;line-height:1.45;">${esc(d.subtitle)}</div>
              <div class="deb-vs-row">
                <span class="deb-vs-t">⏱️ 限時 ${Math.round((d.timeLimitSec + bonus.extraTimeSec) / 60)} 分鐘（超時不強制交卷）</span>
                ${bestScore !== null ? `<span class="deb-vs-p">最高 ${bestScore}/${d.totalScore}分</span>` : ""}
                ${hasDraft ? `<span class="deb-case-badge">📝 有上次開標紀錄</span>` : ""}
              </div>
            </button>
          `;
        })
        .join("");

      containerEl.innerHTML = `
        <div class="deb-hero-bar">
          <div class="cb-team-summary">
            <span><strong>✍️ 10 分鐘限時開標＋採分點 Checklist（全科通用二試實戰）</strong></span>
            <span class="cb-star-progress">🏆 已練畢：${clearedCnt} / ${drills.length} 大題 ・ 🃏 ⏱️ +${Math.round(bonus.extraTimeSec / 60)} 分鐘 ・ 💡 必寫條文提示 ${bonus.hintCharges} 次</span>
          </div>
        </div>
        <div class="deb-sub-pills">
          ${years
            .map((y) => `<button type="button" class="deb-sub-pill${y === selectedYear ? " is-active" : ""}" data-out-year="${esc(y)}">📅 ${esc(y)}</button>`)
            .join("")}
        </div>
        <div class="deb-topic-grid">${cardsHtml}</div>
      `;

      containerEl.querySelectorAll("[data-out-year]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedYear = btn.dataset.outYear;
          renderLobby();
        });
      });
      containerEl.querySelectorAll("[data-out-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const drill = drills.find((x) => x.id === btn.dataset.outId);
          if (drill) startDrill(drill);
        });
      });
    } catch (err) {
      containerEl.innerHTML = `<div class="cb-loading">⚠️ ${esc(err.message)}</div>`;
    }
  }

  function startDrill(drill) {
    const bonus = getTeamBonuses();
    const os = ensureOutlineState();
    const saved = os.drafts?.[drill.id] || {};
    const answers = {};
    (drill.subPrompts || []).forEach((sp) => {
      answers[sp.key] = saved[sp.key] || "";
    });

    session = {
      drill,
      bonus,
      answers,
      revealedHints: new Set(),
      hintsLeft: bonus.hintCharges,
      rubricMarks: {}, // rubricId -> 0 | 0.5 | 1
      timeLeft: (drill.timeLimitSec || 600) + bonus.extraTimeSec,
      maxTime: (drill.timeLimitSec || 600) + bonus.extraTimeSec,
      timedOut: false,
      result: null,
    };
    currentView = "write";
    render();
  }

  function renderWrite() {
    if (!session) return;
    const s = session;
    const fullFactHtml = esc(s.drill.fullFact).replace(/\n/g, "<br/>");

    const inputsHtml = (s.drill.subPrompts || [])
      .map((sp) => {
        const val = s.answers[sp.key] || "";
        const hintOpen = s.revealedHints.has(sp.key);
        return `
          <div class="out-sub-box">
            <div class="out-sub-head">
              <span>${esc(sp.label)}</span>
              ${
                hintOpen
                  ? `<span class="cb-ult-pill">💡 提示已展開</span>`
                  : `<button type="button" class="puz-mini-btn" data-out-hint="${esc(sp.key)}" ${s.hintsLeft <= 0 ? "disabled" : ""}>💡 偷看關鍵字（剩 ${s.hintsLeft}）</button>`
              }
            </div>
            ${hintOpen ? `<div class="cb-insight-hint" style="margin:0 0 6px;">💡 ${linkLaw(sp.hint)}</div>` : ""}
            <textarea class="out-textarea" data-out-input="${esc(sp.key)}" rows="4" placeholder="免寫長文！寫下「結論開標 ＋ 核心法條 ＋ 一句關鍵涵攝」即可（平板／手機可用語音輸入）…">${esc(val)}</textarea>
            <div class="out-char-count" id="out-cnt-${esc(sp.key)}">已輸入 ${val.trim().length} 字</div>
          </div>
        `;
      })
      .join("");

    containerEl.innerHTML = `
      <div class="fc-split-grid">
        <div class="fc-fact-pane">
          <div class="fc-fact-header">📜 ${esc(s.drill.title)}（完整原題）</div>
          <div class="fc-fact-body">${fullFactHtml}</div>
        </div>
        <div class="fc-work-pane">
          <div class="deb-phase-banner is-phase2">
            <span>✍️ 限時開標實戰（只寫大標＋條號＋核心涵攝）</span>
            <button type="button" id="out-exit-btn" class="cb-retreat-btn">離開</button>
          </div>
          <div class="cb-status-strip">
            <span class="cb-timer-pill${s.timedOut ? " is-stopped" : ""}" id="out-timer-text">${
              s.timedOut ? "⏰ 已超時（本題扣 10% 評分，仍可從容寫完交卷）" : `⏱️ 剩餘 ${fmtMinSec(s.timeLeft)}`
            }</span>
            <button type="button" id="out-clear-btn" class="cb-retreat-btn">清空重寫</button>
          </div>
          <div class="cb-timer-bar"><div class="cb-timer-fill" id="out-timer-fill" style="width:${Math.max(0, Math.round((s.timeLeft / s.maxTime) * 100))}%"></div></div>
          ${inputsHtml}
          <button type="button" id="out-go-rubric-btn" class="primary-btn" style="margin-top:6px;">📋 寫完交卷，進入採分點 Checklist 自評</button>
        </div>
      </div>
    `;

    containerEl.querySelector("#out-exit-btn")?.addEventListener("click", () => {
      stopTimer();
      persistDraft();
      currentView = "lobby";
      render();
    });
    containerEl.querySelector("#out-clear-btn")?.addEventListener("click", () => {
      if (!confirm("確定要清空本題目前輸入的開標內容嗎？")) return;
      Object.keys(s.answers).forEach((k) => (s.answers[k] = ""));
      persistDraft();
      renderWrite();
    });
    containerEl.querySelectorAll("[data-out-input]").forEach((ta) => {
      ta.addEventListener("input", () => {
        const key = ta.dataset.outInput;
        s.answers[key] = ta.value;
        const cntEl = document.getElementById(`out-cnt-${key}`);
        if (cntEl) cntEl.textContent = `已輸入 ${ta.value.trim().length} 字`;
      });
    });
    containerEl.querySelectorAll("[data-out-hint]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.outHint;
        if (s.hintsLeft <= 0 || s.revealedHints.has(key)) return;
        s.hintsLeft -= 1;
        s.revealedHints.add(key);
        renderWrite();
      });
    });
    containerEl.querySelector("#out-go-rubric-btn")?.addEventListener("click", () => {
      const totalChars = Object.values(s.answers).reduce((acc, v) => acc + String(v || "").trim().length, 0);
      if (totalChars < 10) {
        showToast("⚠️ 請至少寫下幾句開標或法條再交卷自評喔！", 2200);
        return;
      }
      stopTimer();
      persistDraft();
      currentView = "rubric";
      render();
    });

    startOutlineTimer();
  }

  function persistDraft() {
    if (!session) return;
    const os = ensureOutlineState();
    os.drafts[session.drill.id] = { ...session.answers };
    saveState(false); // local save during editing to save cloud quota
  }

  function startOutlineTimer() {
    stopTimer();
    outlineTimer = setInterval(() => {
      if (!session || currentView !== "write") return;
      session.timeLeft = Math.max(0, session.timeLeft - 1);
      const tEl = document.getElementById("out-timer-text");
      const fEl = document.getElementById("out-timer-fill");
      if (fEl) fEl.style.width = `${Math.max(0, Math.round((session.timeLeft / session.maxTime) * 100))}%`;
      if (session.timeLeft <= 0) {
        session.timedOut = true;
        if (tEl) {
          tEl.textContent = "⏰ 已超時（本題扣 10% 評分，仍可從容寫完交卷）";
          tEl.classList.add("is-stopped");
        }
        stopTimer(); // Strictly NEVER auto-skip!
      } else if (tEl) {
        tEl.textContent = `⏱️ 剩餘 ${fmtMinSec(session.timeLeft)}`;
      }
    }, 1000);
  }

  function calcRubricRawScore() {
    if (!session) return 0;
    let sum = 0;
    (session.drill.rubric || []).forEach((r) => {
      const m = session.rubricMarks[r.id] || 0;
      sum += r.score * m;
    });
    return Math.round(sum * 10) / 10;
  }

  function renderRubric() {
    if (!session) return;
    const s = session;
    const rawScore = calcRubricRawScore();
    const myDraftHtml = (s.drill.subPrompts || [])
      .map(
        (sp) => `
        <div class="out-my-answer-card">
          <div class="out-my-answer-head">${esc(sp.label)}</div>
          <div class="out-my-answer-body">${esc(s.answers[sp.key] || "（未填寫）").replace(/\n/g, "<br/>")}</div>
        </div>`
      )
      .join("");

    const rubricHtml = (s.drill.rubric || [])
      .map((r) => {
        const mark = s.rubricMarks[r.id] || 0;
        return `
          <div class="out-rubric-card${mark === 1 ? " is-full" : mark === 0.5 ? " is-half" : ""}">
            <div class="out-rubric-top">
              <span class="deb-case-badge">${esc(r.sub)}・配分 ${r.score} 分</span>
              <div class="out-rubric-btns">
                <button type="button" class="out-mark-btn${mark === 0 ? " is-active" : ""}" data-rub-id="${esc(r.id)}" data-rub-val="0">未寫 (0)</button>
                <button type="button" class="out-mark-btn${mark === 0.5 ? " is-active is-half" : ""}" data-rub-id="${esc(r.id)}" data-rub-val="0.5">部分 (+${r.score / 2})</button>
                <button type="button" class="out-mark-btn${mark === 1 ? " is-active is-full" : ""}" data-rub-id="${esc(r.id)}" data-rub-val="1">完整 (+${r.score})</button>
              </div>
            </div>
            <div class="out-rubric-point">${linkLaw(r.point)}</div>
            <div class="out-rubric-detail">${linkLaw(r.detail)}</div>
          </div>
        `;
      })
      .join("");

    containerEl.innerHTML = `
      <div class="fc-split-grid">
        <div class="fc-fact-pane">
          <div class="fc-fact-header">📝 你剛剛交卷的開標內容（左右對照自評）</div>
          ${myDraftHtml}
        </div>
        <div class="fc-work-pane">
          <div class="deb-phase-banner is-phase2">
            <span>📋 採分點 Checklist 自評（目前預估：${rawScore} / ${s.drill.totalScore} 分）</span>
            <button type="button" id="out-back-write-btn" class="cb-retreat-btn">回上頁補寫</button>
          </div>
          <p class="deb-p2-prompt">請對照左側自己寫的開標，誠實勾選每一項「未寫 / 部分寫到 / 完整寫到」：</p>
          <div class="out-rubric-list">${rubricHtml}</div>
          <button type="button" id="out-finish-btn" class="primary-btn" style="margin-top:6px;">🏆 確認自評分數並展開完整參考擬答</button>
        </div>
      </div>
    `;

    containerEl.querySelector("#out-back-write-btn")?.addEventListener("click", () => {
      currentView = "write";
      render();
    });
    containerEl.querySelectorAll("[data-rub-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        s.rubricMarks[btn.dataset.rubId] = Number(btn.dataset.rubVal);
        renderRubric();
      });
    });
    containerEl.querySelector("#out-finish-btn")?.addEventListener("click", () => finishOutline());
  }

  function finishOutline() {
    const s = session;
    const rawScore = calcRubricRawScore();
    const finalScore = s.timedOut ? Math.round(rawScore * 0.9) : Math.round(rawScore);
    const ratio = finalScore / (s.drill.totalScore || 75);
    const stars = ratio >= 0.75 ? 3 : ratio >= 0.5 ? 2 : 1;

    const st = getState();
    const os = ensureOutlineState();
    const prev = os.cleared[s.drill.id] || { stars: 0, bestScore: 0 };
    os.cleared[s.drill.id] = {
      stars: Math.max(prev.stars, stars),
      bestScore: Math.max(prev.bestScore || 0, finalScore),
    };
    os.drafts[s.drill.id] = { ...s.answers };

    let coins = prev.stars === 0 ? 320 : 110;
    if (s.bonus.isU01Leader) coins = Math.round(coins * 1.3);
    st.coins = (st.coins || 0) + coins;

    const props = getQuizProps() || [];
    const propGains = [];
    const pickProp = () => props[Math.floor(Math.random() * props.length)];
    const p1 = pickProp();
    if (p1) {
      if (!st.props) st.props = {};
      st.props[p1.id] = (st.props[p1.id] || 0) + 1;
      propGains.push(p1.name || p1.id);
      if (s.bonus.isU02Leader && Math.random() < 0.25) {
        const p2 = pickProp();
        if (p2) {
          st.props[p2.id] = (st.props[p2.id] || 0) + 1;
          propGains.push(`${p2.name || p2.id}（星穹雙倍）`);
        }
      }
    }

    saveState();
    renderMain();
    s.result = { rawScore, finalScore, stars, coins, propGains };
    currentView = "result";
    render();
  }

  function renderResult() {
    if (!session?.result) return;
    const s = session;
    const r = s.result;
    const lawHtml =
      typeof renderStatutePillsAndDrawer === "function" ? renderStatutePillsAndDrawer(s.drill.lawRefs || []) : "";

    const sampleHtml = (s.drill.sampleOutline || [])
      .map((blk) => `<div class="out-sample-block">${linkLaw(blk)}</div>`)
      .join("");

    const missedItems = (s.drill.rubric || []).filter((x) => (s.rubricMarks[x.id] || 0) < 1);
    const missedHtml = missedItems.length
      ? missedItems
          .map(
            (m) => `
          <div class="deb-diag-item ${(s.rubricMarks[m.id] || 0) === 0.5 ? "is-partial" : "is-err"}">
            <div class="deb-diag-head">${(s.rubricMarks[m.id] || 0) === 0.5 ? "⚠️ 僅部分寫到" : "❌ 本次漏寫採分點"}（${esc(m.sub)}・${m.score}分）</div>
            <div class="deb-diag-picked">${linkLaw(m.point)}</div>
            <div class="deb-diag-note">${linkLaw(m.detail)}</div>
          </div>`
          )
          .join("")
      : `<div class="cb-review-perfect">🎉 全部採分點皆完整命中！這份考卷直接上榜水準！</div>`;

    containerEl.innerHTML = `
      <div class="cb-result-grid">
        <div class="cb-result-box">
          <div class="cb-result-title">✍️ 限時開標結算！ ${"★".repeat(r.stars)}${"☆".repeat(3 - r.stars)}</div>
          <div class="cb-result-stats">
            自評實戰得分：<strong>${r.finalScore} / ${s.drill.totalScore} 分</strong>${s.timedOut ? "（已超時 -10%）" : ""}
          </div>
          <div class="cb-result-rewards">
            <span>🪙 熊幣 +${r.coins}</span>
            ${r.propGains.length ? `<span>🎁 日常答題道具：<strong>${r.propGains.map(esc).join("、")}</strong></span>` : ""}
          </div>
          <h4 class="cb-review-heading">🎯 本次補強清單（漏寫／部分寫到之採分點）</h4>
          <div class="deb-diag-list">${missedHtml}</div>
          <div class="cb-result-actions">
            <button type="button" id="out-retry-btn" class="secondary-btn">🔄 再次練習</button>
            <button type="button" id="out-back-btn" class="primary-btn">🗺️ 返回限時開標大廳</button>
          </div>
        </div>

        <div class="deb-summary-card">
          <h4>📖 高分標準開標參考範本（點擊法條展開全文）</h4>
          ${lawHtml}
          ${sampleHtml}
        </div>
      </div>
    `;

    containerEl.querySelector("#out-retry-btn")?.addEventListener("click", () => startDrill(s.drill));
    containerEl.querySelector("#out-back-btn")?.addEventListener("click", () => {
      currentView = "lobby";
      render();
    });
  }

  return {
    open() {
      currentView = "lobby";
      render();
    },
    stop() {
      stopTimer();
    },
  };
}
