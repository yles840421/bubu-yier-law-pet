// 🧩 司律二試：三段論法拼圖（申論骨架組裝 × 剔除邏輯陷阱卡 × 52張卡牌連動 × 超時不跳題）

let puzzleCache = null;
let puzzleTimer = null;

export function createEssayPuzzleController({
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

  let currentView = "lobby"; // "lobby" | "play" | "result"
  let selectedYear = "全部";
  let session = null;

  function ensurePuzzleState() {
    const st = getState();
    if (!st.essayPuzzle || typeof st.essayPuzzle !== "object") {
      st.essayPuzzle = { cleared: {} };
    }
    if (!st.essayPuzzle.cleared) st.essayPuzzle.cleared = {};
    return st.essayPuzzle;
  }

  async function ensureLoaded() {
    if (puzzleCache) return puzzleCache;
    const res = await fetch("data/essay_puzzles.json?v=82");
    if (!res.ok) throw new Error("無法載入三段論法拼圖題庫");
    puzzleCache = await res.json();
    return puzzleCache;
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
      extraTimeSec: Math.min(45, counts["專注"] * 15),
      autoLockFirst: counts["靈感"] >= 1,
      trapHintCount: counts["幸運"] >= 3 ? 2 : counts["幸運"] >= 1 ? 1 : 0,
      hasHealCheck: counts["療癒"] >= 1,
      isU01Leader: leaderId === "u01",
      isU02Leader: leaderId === "u02",
    };
  }

  function stopTimer() {
    if (puzzleTimer) {
      clearInterval(puzzleTimer);
      puzzleTimer = null;
    }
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
    else if (currentView === "play") renderPlay();
    else if (currentView === "result") renderResult();
  }

  async function renderLobby() {
    containerEl.innerHTML = `<div class="cb-loading">🧩 載入三段論法拼圖關卡中…</div>`;
    try {
      const stages = await ensureLoaded();
      const ps = ensurePuzzleState();
      const bonus = getTeamBonuses();
      const years = ["全部", ...Array.from(new Set(stages.map((s) => s.year).filter(Boolean)))];
      const filtered = selectedYear === "全部" ? stages : stages.filter((s) => s.year === selectedYear);
      const clearedCnt = stages.filter((s) => (ps.cleared[s.id]?.stars || 0) > 0).length;

      const cardsHtml = filtered
        .map((st) => {
          const rec = ps.cleared[st.id];
          const stars = rec?.stars || 0;
          const bestPct = rec?.bestPct ?? null;
          const trueCnt = (st.blocks || []).filter((b) => !b.isTrap).length;
          const trapCnt = (st.blocks || []).filter((b) => b.isTrap).length;
          return `
            <button type="button" class="deb-topic-card${stars >= 3 ? " is-perfect" : stars > 0 ? " is-cleared" : ""}" data-puz-id="${esc(st.id)}">
              <div class="deb-topic-top">
                <span class="deb-case-badge">🧩 ${esc(st.caseGroup)}</span>
                <span class="cb-stage-stars">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</span>
              </div>
              <div class="deb-topic-title">${esc(st.title)}</div>
              <div style="font-size:0.78rem;color:#475569;line-height:1.45;">${esc(st.questionPrompt)}</div>
              <div class="deb-vs-row">
                <span class="deb-vs-t">🧱 ${trueCnt} 層正確骨架 ＋ 💣 ${trapCnt} 張陷阱卡</span>
                ${bestPct !== null ? `<span class="deb-vs-p">最高 ${bestPct} 分</span>` : ""}
              </div>
            </button>
          `;
        })
        .join("");

      containerEl.innerHTML = `
        <div class="deb-hero-bar">
          <div class="cb-team-summary">
            <span><strong>🧩 三段論法拼圖：免打字 2 分鐘組裝高分擬答骨架</strong></span>
            <span class="cb-star-progress">🏆 已通關：${clearedCnt} / ${stages.length} 小題 ・ 🃏 ⏱️ +${bonus.extraTimeSec}s ・ ${
              bonus.autoLockFirst ? "💡 自動鎖定開標" : "💡 帶靈感卡鎖開標"
            } ・ 🍀 預警 ${bonus.trapHintCount} 張陷阱</span>
          </div>
        </div>
        <div class="deb-sub-pills">
          ${years
            .map((y) => `<button type="button" class="deb-sub-pill${y === selectedYear ? " is-active" : ""}" data-puz-year="${esc(y)}">📅 ${esc(y)}</button>`)
            .join("")}
        </div>
        <div class="deb-topic-grid">${cardsHtml}</div>
      `;

      containerEl.querySelectorAll("[data-puz-year]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedYear = btn.dataset.puzYear;
          renderLobby();
        });
      });
      containerEl.querySelectorAll("[data-puz-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const st = stages.find((x) => x.id === btn.dataset.puzId);
          if (st) startStage(st);
        });
      });
    } catch (err) {
      containerEl.innerHTML = `<div class="cb-loading">⚠️ ${esc(err.message)}</div>`;
    }
  }

  function startStage(stage) {
    const bonus = getTeamBonuses();
    const allBlocks = [...(stage.blocks || [])];
    const firstBlock = allBlocks.find((b) => !b.isTrap && b.order === 1);
    const trapIds = allBlocks.filter((b) => b.isTrap).map((b) => b.id);
    const hintedTraps = new Set(trapIds.slice(0, bonus.trapHintCount));

    const assembled = [];
    const lockedIds = new Set();
    let poolBlocks = [...allBlocks].sort(() => Math.random() - 0.5);

    if (bonus.autoLockFirst && firstBlock) {
      assembled.push(firstBlock.id);
      lockedIds.add(firstBlock.id);
      poolBlocks = poolBlocks.filter((b) => b.id !== firstBlock.id);
    }

    session = {
      stage,
      bonus,
      blockMap: Object.fromEntries(allBlocks.map((b) => [b.id, b])),
      pool: poolBlocks.map((b) => b.id),
      assembled, // ordered array of block IDs placed in skeleton
      trashed: [], // array of block IDs marked as traps
      lockedIds,
      hintedTraps,
      timeLeft: (stage.timeLimitSec || 120) + bonus.extraTimeSec,
      maxTime: (stage.timeLimitSec || 120) + bonus.extraTimeSec,
      timedOut: false,
      healUsed: false,
      healNote: "",
      result: null,
    };
    currentView = "play";
    render();
  }

  function renderPlay() {
    if (!session) return;
    const s = session;
    const trueTotal = Object.values(s.blockMap).filter((b) => !b.isTrap).length;
    const fullFactHtml = esc(s.stage.fullFact).replace(/\n/g, "<br/>");

    const assembledHtml = s.assembled.length
      ? s.assembled
          .map((bid, idx) => {
            const b = s.blockMap[bid];
            const isLocked = s.lockedIds.has(bid);
            return `
              <div class="puz-slot-item${isLocked ? " is-locked" : ""}">
                <div class="puz-slot-num">${idx + 1}</div>
                <div class="puz-slot-text">${esc(b.text)}${isLocked ? ` <em class="cb-ult-pill">💡 靈感鎖定</em>` : ""}</div>
                ${
                  isLocked
                    ? ""
                    : `<div class="puz-slot-actions">
                        <button type="button" class="puz-mini-btn" data-puz-up="${idx}" ${idx === 0 || (idx === 1 && s.lockedIds.has(s.assembled[0])) ? "disabled" : ""} title="上移">↑</button>
                        <button type="button" class="puz-mini-btn" data-puz-down="${idx}" ${idx === s.assembled.length - 1 ? "disabled" : ""} title="下移">↓</button>
                        <button type="button" class="puz-mini-btn is-rm" data-puz-rm="${idx}" title="移回積木池">✕</button>
                      </div>`
                }
              </div>
            `;
          })
          .join("")
      : `<div class="puz-empty-hint">👇 點擊右側論述積木，依「開標 → 大前提 → 涵攝 → 結論」順序填入骨架！</div>`;

    const trashedHtml = s.trashed.length
      ? s.trashed
          .map((bid) => {
            const b = s.blockMap[bid];
            return `
              <div class="puz-trash-chip">
                <span>💣 ${esc(b.text.slice(0, 32))}${b.text.length > 32 ? "…" : ""}</span>
                <button type="button" class="puz-mini-btn" data-puz-untrash="${esc(bid)}">復原</button>
              </div>
            `;
          })
          .join("")
      : `<div class="puz-empty-hint" style="padding:8px;">尚未丟入任何陷阱卡（點積木右下角 🗑️ 剔除錯誤論點）</div>`;

    const poolHtml = s.pool.length
      ? s.pool
          .map((bid) => {
            const b = s.blockMap[bid];
            const isHintTrap = s.hintedTraps.has(bid);
            return `
              <div class="puz-pool-card${isHintTrap ? " is-trap-warn" : ""}">
                <div class="puz-pool-text">${esc(b.text)}</div>
                ${isHintTrap ? `<div class="puz-warn-tag">🍀 幸運預警：這張很可能是邏輯陷阱卡！</div>` : ""}
                <div class="puz-pool-btns">
                  <button type="button" class="secondary-btn puz-add-btn" data-puz-add="${esc(bid)}">＋ 排入擬答骨架</button>
                  <button type="button" class="puz-trash-btn" data-puz-trash="${esc(bid)}">🗑️ 剔除為陷阱</button>
                </div>
              </div>
            `;
          })
          .join("")
      : `<div class="puz-empty-hint">✅ 所有積木皆已分配完畢！確認左側順序無誤即可按下「交卷批改」。</div>`;

    containerEl.innerHTML = `
      <div class="fc-split-grid">
        <div class="fc-fact-pane">
          <div class="fc-fact-header">📜 ${esc(s.stage.caseGroup)}（原題參考）</div>
          <div class="fc-fact-body" style="font-size:0.86rem;margin-bottom:12px;">${fullFactHtml}</div>
          <div class="puz-section-head">🧱 我的申論骨架（已排入 ${s.assembled.length} / 建議 ${trueTotal} 層）</div>
          <div class="puz-assembled-list">${assembledHtml}</div>
          <div class="puz-section-head" style="margin-top:10px;">🗑️ 邏輯陷阱剔除區（已剔除 ${s.trashed.length} 張）</div>
          <div class="puz-trash-list">${trashedHtml}</div>
        </div>

        <div class="fc-work-pane">
          <div class="deb-phase-banner is-phase2">
            <span>🧩 待分配論述積木池（剩餘 ${s.pool.length} 張）</span>
            <button type="button" id="puz-exit-btn" class="cb-retreat-btn">離開</button>
          </div>
          <div class="cb-status-strip">
            <span class="cb-timer-pill${s.timedOut ? " is-stopped" : ""}" id="puz-timer-text">${
              s.timedOut ? "⏰ 已超時（本題扣 10% 評分，仍可從容組裝）" : `⏱️ 剩餘 ${Math.ceil(s.timeLeft)}s`
            }</span>
            ${
              s.bonus.hasHealCheck && !s.healUsed
                ? `<button type="button" id="puz-heal-check-btn" class="cb-retreat-btn" style="background:#f0fdf4;border-color:#34d399;color:#047857;">🍵 療癒免費校對一次</button>`
                : ""
            }
          </div>
          <div class="cb-timer-bar"><div class="cb-timer-fill" id="puz-timer-fill" style="width:${Math.max(0, Math.round((s.timeLeft / s.maxTime) * 100))}%"></div></div>
          ${s.healNote ? `<div class="cb-wrong-tip">${esc(s.healNote)}</div>` : ""}
          <div class="puz-pool-list">${poolHtml}</div>
          <button type="button" id="puz-submit-btn" class="primary-btn" style="margin-top:6px;">🎯 完成拼圖並交卷批改</button>
        </div>
      </div>
    `;

    containerEl.querySelector("#puz-exit-btn")?.addEventListener("click", () => {
      stopTimer();
      currentView = "lobby";
      render();
    });
    containerEl.querySelectorAll("[data-puz-add]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bid = btn.dataset.puzAdd;
        s.pool = s.pool.filter((x) => x !== bid);
        s.assembled.push(bid);
        renderPlay();
      });
    });
    containerEl.querySelectorAll("[data-puz-trash]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bid = btn.dataset.puzTrash;
        s.pool = s.pool.filter((x) => x !== bid);
        s.trashed.push(bid);
        renderPlay();
      });
    });
    containerEl.querySelectorAll("[data-puz-untrash]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bid = btn.dataset.puzUntrash;
        s.trashed = s.trashed.filter((x) => x !== bid);
        s.pool.push(bid);
        renderPlay();
      });
    });
    containerEl.querySelectorAll("[data-puz-up]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.puzUp);
        if (i <= 0 || s.lockedIds.has(s.assembled[i - 1])) return;
        [s.assembled[i - 1], s.assembled[i]] = [s.assembled[i], s.assembled[i - 1]];
        renderPlay();
      });
    });
    containerEl.querySelectorAll("[data-puz-down]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.puzDown);
        if (i >= s.assembled.length - 1) return;
        [s.assembled[i + 1], s.assembled[i]] = [s.assembled[i], s.assembled[i + 1]];
        renderPlay();
      });
    });
    containerEl.querySelectorAll("[data-puz-rm]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.puzRm);
        const [removed] = s.assembled.splice(i, 1);
        if (removed) s.pool.push(removed);
        renderPlay();
      });
    });
    containerEl.querySelector("#puz-heal-check-btn")?.addEventListener("click", () => {
      s.healUsed = true;
      const trapsInAssembled = s.assembled.filter((id) => s.blockMap[id]?.isTrap).length;
      const exactPos = s.assembled.filter((id, idx) => !s.blockMap[id]?.isTrap && s.blockMap[id]?.order === idx + 1).length;
      s.healNote = `🍵 療癒校對結果：目前骨架中有 ${exactPos} 層順序完全正確，且混入了 ${trapsInAssembled} 張陷阱卡！（不扣分）`;
      renderPlay();
    });
    containerEl.querySelector("#puz-submit-btn")?.addEventListener("click", () => {
      if (s.assembled.length === 0) {
        showToast("⚠️ 請至少排入幾張論述積木再交卷喔！", 2000);
        return;
      }
      submitPuzzle();
    });

    startPuzzleTimer();
  }

  function startPuzzleTimer() {
    stopTimer();
    puzzleTimer = setInterval(() => {
      if (!session || currentView !== "play") return;
      session.timeLeft = Math.max(0, session.timeLeft - 0.5);
      const tEl = document.getElementById("puz-timer-text");
      const fEl = document.getElementById("puz-timer-fill");
      if (fEl) fEl.style.width = `${Math.max(0, Math.round((session.timeLeft / session.maxTime) * 100))}%`;
      if (session.timeLeft <= 0) {
        session.timedOut = true;
        if (tEl) {
          tEl.textContent = "⏰ 已超時（本題扣 10% 評分，仍可從容組裝）";
          tEl.classList.add("is-stopped");
        }
        stopTimer(); // Strictly NEVER auto-skip!
      } else if (tEl) {
        tEl.textContent = `⏱️ 剩餘 ${Math.ceil(session.timeLeft)}s`;
      }
    }, 500);
  }

  function submitPuzzle() {
    stopTimer();
    const s = session;
    const allBlocks = Object.values(s.blockMap);
    const trueBlocks = allBlocks.filter((b) => !b.isTrap).sort((a, b) => a.order - b.order);
    const trapBlocks = allBlocks.filter((b) => b.isTrap);

    const maxPoints = trueBlocks.length * 10 + trapBlocks.length * 10;
    let pts = 0;
    const diagRows = [];

    // Evaluate user's assembled skeleton
    s.assembled.forEach((bid, idx) => {
      const b = s.blockMap[bid];
      if (b.isTrap) {
        pts = Math.max(0, pts - 8);
        diagRows.push({
          cls: "is-err",
          head: `❌ 第 ${idx + 1} 層誤放了【邏輯陷阱卡】（-8分）`,
          text: b.text,
          why: b.why,
        });
      } else if (b.order === idx + 1) {
        pts += 10;
        diagRows.push({
          cls: "is-ok",
          head: `✅ 第 ${idx + 1} 層完全正確【${b.role}】（+10分）`,
          text: b.text,
          why: b.why,
        });
      } else {
        pts += 5;
        diagRows.push({
          cls: "is-partial",
          head: `⚠️ 第 ${idx + 1} 層選對積木但順序偏差（應排在第 ${b.order} 層・${b.role}，給半對 +5分）`,
          text: b.text,
          why: b.why,
        });
      }
    });

    // Check missed true blocks
    trueBlocks.forEach((b) => {
      if (!s.assembled.includes(b.id)) {
        diagRows.push({
          cls: "is-err",
          head: `❌ 遺漏必寫段落【${b.role}（應在第 ${b.order} 層）】`,
          text: b.text,
          why: b.why,
        });
      }
    });

    // Check traps correctly eliminated
    trapBlocks.forEach((b) => {
      if (s.trashed.includes(b.id)) {
        pts += 10;
        diagRows.push({
          cls: "is-ok",
          head: `✅ 成功識破並剔除陷阱卡！（+10分）`,
          text: b.text,
          why: b.why,
        });
      } else if (!s.assembled.includes(b.id)) {
        pts += 5;
        diagRows.push({
          cls: "is-partial",
          head: `⚠️ 未放入骨架（但也未丟進剔除區，給 +5分）`,
          text: b.text,
          why: b.why,
        });
      }
    });

    let pct = Math.min(100, Math.max(0, Math.round((pts / maxPoints) * 100)));
    if (s.timedOut) pct = Math.round(pct * 0.9);
    const stars = pct >= 85 ? 3 : pct >= 60 ? 2 : 1;

    const st = getState();
    const ps = ensurePuzzleState();
    const prev = ps.cleared[s.stage.id] || { stars: 0, bestPct: 0 };
    ps.cleared[s.stage.id] = {
      stars: Math.max(prev.stars, stars),
      bestPct: Math.max(prev.bestPct || 0, pct),
    };

    let coins = prev.stars === 0 ? 240 : 80;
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
    s.result = { pct, stars, coins, propGains, diagRows, trueBlocks };
    currentView = "result";
    render();
  }

  function renderResult() {
    if (!session?.result) return;
    const s = session;
    const r = s.result;
    const lawHtml =
      typeof renderStatutePillsAndDrawer === "function" ? renderStatutePillsAndDrawer(s.stage.lawRefs || []) : "";

    const diagHtml = r.diagRows
      .map(
        (d) => `
        <div class="deb-diag-item ${d.cls}">
          <div class="deb-diag-head">${esc(d.head)}</div>
          <div class="deb-diag-picked">${linkLaw(d.text)}</div>
          <div class="deb-diag-note">${linkLaw(d.why)}</div>
        </div>`
      )
      .join("");

    const modelHtml = r.trueBlocks
      .map((b) => `<li><strong>【${esc(b.role)}】</strong>${linkLaw(b.text)}</li>`)
      .join("");

    containerEl.innerHTML = `
      <div class="cb-result-grid">
        <div class="cb-result-box">
          <div class="cb-result-title">🧩 三段論法拼圖結算！ ${"★".repeat(r.stars)}${"☆".repeat(3 - r.stars)}</div>
          <div class="cb-result-stats">
            擬答骨架完整度：<strong>${r.pct} / 100 分</strong>${s.timedOut ? "（已超時 -10%）" : ""}
          </div>
          <div class="cb-result-rewards">
            <span>🪙 熊幣 +${r.coins}</span>
            ${r.propGains.length ? `<span>🎁 日常答題道具：<strong>${r.propGains.map(esc).join("、")}</strong></span>` : ""}
          </div>
          <div class="deb-summary-card" style="margin-top:6px;">
            <h4>📖 高分擬答標準骨架（依序背誦・點擊法條展開全文）</h4>
            ${lawHtml}
            <div class="deb-solution-steps"><ol>${modelHtml}</ol></div>
          </div>
          <div class="cb-result-actions">
            <button type="button" id="puz-retry-btn" class="secondary-btn">🔄 重拼一次</button>
            <button type="button" id="puz-back-btn" class="primary-btn">🗺️ 返回拼圖大廳</button>
          </div>
        </div>
        <div class="deb-diag-list">${diagHtml}</div>
      </div>
    `;

    containerEl.querySelector("#puz-retry-btn")?.addEventListener("click", () => startStage(s.stage));
    containerEl.querySelector("#puz-back-btn")?.addEventListener("click", () => {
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
