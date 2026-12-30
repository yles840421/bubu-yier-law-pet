// 🩺 司律二試：紅筆閱卷官（擬答找碴抓錯 × 52張卡牌智囊 × 盲測批改）

let rpCache = null;

export function createEssayRedpenController({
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

  function ensureState() {
    const st = getState();
    if (!st.essayRedpen || typeof st.essayRedpen !== "object") st.essayRedpen = { cleared: {} };
    if (!st.essayRedpen.cleared) st.essayRedpen.cleared = {};
    return st.essayRedpen;
  }

  async function ensureLoaded() {
    if (rpCache) return rpCache;
    const res = await fetch("data/essay_redpen.json?v=82");
    if (!res.ok) throw new Error("無法載入紅筆閱卷官題庫");
    rpCache = await res.json();
    return rpCache;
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
      bugHints: counts["幸運"] >= 1 ? 1 : 0,
      isU01Leader: leaderId === "u01",
      isU02Leader: leaderId === "u02",
    };
  }

  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function linkLaw(s) {
    return typeof linkifyStatutes === "function" ? linkifyStatutes(s || "") : esc(s || "");
  }

  async function render() {
    if (currentView === "lobby") await renderLobby();
    else if (currentView === "play") renderPlay();
    else if (currentView === "result") renderResult();
  }

  async function renderLobby() {
    containerEl.innerHTML = `<div class="cb-loading">🩺 載入布布考卷待批改清單中…</div>`;
    try {
      const papers = await ensureLoaded();
      const rs = ensureState();
      const bonus = getTeamBonuses();
      const years = ["全部", ...Array.from(new Set(papers.map((p) => p.year).filter(Boolean)))];
      const filtered = selectedYear === "全部" ? papers : papers.filter((p) => p.year === selectedYear);
      const clearedCnt = papers.filter((p) => (rs.cleared[p.id]?.stars || 0) > 0).length;
      const cardsHtml = filtered
        .map((p) => {
          const rec = rs.cleared[p.id];
          const stars = rec?.stars || 0;
          const bugCnt = (p.sentences || []).filter((s) => s.hasBug).length;
          return `
            <button type="button" class="deb-topic-card is-fullcase${stars >= 3 ? " is-perfect" : stars > 0 ? " is-cleared" : ""}" data-rp-id="${esc(p.id)}">
              <div class="deb-topic-top">
                <span class="deb-case-badge">🩺 ${esc(p.year)} ${esc(p.subject)}・紅筆閱卷官</span>
                <span class="cb-stage-stars">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</span>
              </div>
              <div class="deb-topic-title">${esc(p.title)}</div>
              <div style="font-size:0.78rem;color:#475569;line-height:1.45;">${esc(p.subtitle)}</div>
              <div class="deb-vs-row">
                <span class="deb-vs-p">🖍️ 暗藏 ${bugCnt} 處致命地雷</span>
                ${rec?.bestPct !== undefined ? `<span class="deb-vs-t">最高 ${rec.bestPct} 分</span>` : ""}
              </div>
            </button>`;
        })
        .join("");

      containerEl.innerHTML = `
        <div class="deb-hero-bar">
          <div class="cb-team-summary">
            <span><strong>🩺 紅筆閱卷官：化身閱卷老師揪出布布考卷裡的致命錯誤！</strong></span>
            <span class="cb-star-progress">🏆 已批改：${clearedCnt} / ${papers.length} 卷 ・ 🃏 🍀 開場紅框提示 ${bonus.bugHints} 處疑似錯句</span>
          </div>
        </div>
        <div class="deb-sub-pills">
          ${years
            .map((y) => `<button type="button" class="deb-sub-pill${y === selectedYear ? " is-active" : ""}" data-rp-year="${esc(y)}">📅 ${esc(y)}</button>`)
            .join("")}
        </div>
        <div class="deb-topic-grid">${cardsHtml}</div>
      `;

      containerEl.querySelectorAll("[data-rp-year]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedYear = btn.dataset.rpYear;
          renderLobby();
        });
      });
      containerEl.querySelectorAll("[data-rp-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const p = papers.find((x) => x.id === btn.dataset.rpId);
          if (p) startPaper(p);
        });
      });
    } catch (err) {
      containerEl.innerHTML = `<div class="cb-loading">⚠️ ${esc(err.message)}</div>`;
    }
  }

  function startPaper(paper) {
    const bonus = getTeamBonuses();
    const bugs = paper.sentences.filter((s) => s.hasBug);
    const hintedIds = new Set(bugs.slice(0, bonus.bugHints).map((s) => s.id));
    // Shuffle fix options per buggy sentence
    const shuffledFixes = {};
    paper.sentences.forEach((s) => {
      if (s.hasBug && Array.isArray(s.fixes)) {
        shuffledFixes[s.id] = [...s.fixes].sort(() => Math.random() - 0.5);
      }
    });

    session = {
      paper,
      bonus,
      hintedIds,
      shuffledFixes,
      marks: {}, // sentenceId -> { flagged: true, fixIdx: number }
      activeSid: null,
      result: null,
    };
    currentView = "play";
    render();
  }

  function renderPlay() {
    if (!session) return;
    const s = session;
    const bugTotal = s.paper.sentences.filter((x) => x.hasBug).length;
    const flaggedCount = Object.values(s.marks).filter((m) => m?.flagged).length;

    const sentsHtml = s.paper.sentences
      .map((sent, idx) => {
        const m = s.marks[sent.id];
        const isFlagged = Boolean(m?.flagged);
        const isHint = s.hintedIds.has(sent.id);
        const isActive = s.activeSid === sent.id;
        return `
          <button type="button" class="rp-sent-btn${isFlagged ? " is-flagged" : ""}${isActive ? " is-active" : ""}${isHint ? " is-gold-hint" : ""}" data-rp-sent="${esc(sent.id)}">
            <span class="rp-sent-num">${idx + 1}</span>
            <span class="rp-sent-txt">
              ${esc(sent.text)}
              ${isHint ? ` <em class="cb-ult-pill">🍀 疑似地雷</em>` : ""}
              ${isFlagged ? `<div class="rp-flag-badge">🖍️ 已紅筆標記錯誤${m.fixIdx >= 0 ? "（已選改法）" : ""}</div>` : ""}
            </span>
          </button>`;
      })
      .join("");

    let editorHtml = `<div class="puz-empty-hint" style="padding:20px;">👈 點擊左側考卷中「你覺得寫錯的句子」，即可用紅筆劃線並選擇正確改法！</div>`;
    if (s.activeSid) {
      const sent = s.paper.sentences.find((x) => x.id === s.activeSid);
      const m = s.marks[s.activeSid] || { flagged: false, fixIdx: -1 };
      const fixOpts = s.shuffledFixes[s.activeSid] || [
        { text: "此句法條適用錯誤，應改依無因管理請求。", isCorrect: false },
        { text: "此句法律效果推論相反，應為無理由。", isCorrect: false },
      ];
      editorHtml = `
        <div class="deb-fact-panel">
          <div class="deb-fact-label">🖍️ 正在審閱第 ${s.paper.sentences.indexOf(sent) + 1} 句</div>
          <div class="deb-fact-text" style="font-size:0.88rem;">${esc(sent.text)}</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" id="rp-mark-ok-btn" class="secondary-btn" style="flex:1;${!m.flagged ? "border-color:#10b981;background:#f0fdf4;color:#047857;" : ""}">✅ 這句沒問題（不標記）</button>
          <button type="button" id="rp-mark-bug-btn" class="puz-trash-btn" style="flex:1;${m.flagged ? "background:#dc2626;color:#fff;border-color:#dc2626;" : ""}">🖍️ 這句有錯！（紅筆揪錯）</button>
        </div>
        ${
          m.flagged
            ? `<p class="deb-p2-prompt"><strong>請選擇這句的正確改法：</strong></p>
               <div class="deb-conclusion-list">
                 ${fixOpts
                   .map(
                     (fx, i) => `
                   <button type="button" class="deb-conclusion-btn${m.fixIdx === i ? " is-selected" : ""}" data-rp-fix="${i}">
                     <span class="cb-bucket-idx">${m.fixIdx === i ? "✓" : String.fromCharCode(65 + i)}</span>
                     <span>${esc(fx.text)}</span>
                   </button>`
                   )
                   .join("")}
               </div>`
            : ""
        }
      `;
    }

    containerEl.innerHTML = `
      <div class="fc-split-grid">
        <div class="fc-fact-pane">
          <div class="fc-fact-header">📄 布布的擬答考卷（共暗藏 ${bugTotal} 處錯誤・已標記 ${flaggedCount} 處）</div>
          <div style="font-size:0.8rem;color:#64748b;margin-bottom:8px;line-height:1.5;"><strong>案情摘要：</strong>${esc(s.paper.fullFact)}</div>
          <div class="rp-sent-list">${sentsHtml}</div>
        </div>
        <div class="fc-work-pane">
          <div class="deb-phase-banner is-phase2">
            <span>🩺 閱卷紅筆操作台（盲測交卷後批改）</span>
            <button type="button" id="rp-exit-btn" class="cb-retreat-btn">離開</button>
          </div>
          ${editorHtml}
          <button type="button" id="rp-submit-btn" class="primary-btn" style="margin-top:8px;">🖍️ 完成紅筆批改並交卷</button>
        </div>
      </div>
    `;

    containerEl.querySelector("#rp-exit-btn")?.addEventListener("click", () => {
      currentView = "lobby";
      render();
    });
    containerEl.querySelectorAll("[data-rp-sent]").forEach((btn) => {
      btn.addEventListener("click", () => {
        s.activeSid = btn.dataset.rpSent;
        renderPlay();
      });
    });
    containerEl.querySelector("#rp-mark-ok-btn")?.addEventListener("click", () => {
      s.marks[s.activeSid] = { flagged: false, fixIdx: -1 };
      renderPlay();
    });
    containerEl.querySelector("#rp-mark-bug-btn")?.addEventListener("click", () => {
      const cur = s.marks[s.activeSid];
      s.marks[s.activeSid] = { flagged: true, fixIdx: cur?.fixIdx ?? -1 };
      renderPlay();
    });
    containerEl.querySelectorAll("[data-rp-fix]").forEach((btn) => {
      btn.addEventListener("click", () => {
        s.marks[s.activeSid] = { flagged: true, fixIdx: Number(btn.dataset.rpFix) };
        renderPlay();
      });
    });
    containerEl.querySelector("#rp-submit-btn")?.addEventListener("click", () => submitRedpen());
  }

  function submitRedpen() {
    const s = session;
    const maxPts = s.paper.sentences.length * 10;
    let pts = 0;
    const diagRows = [];

    s.paper.sentences.forEach((sent, idx) => {
      const m = s.marks[sent.id] || { flagged: false, fixIdx: -1 };
      if (sent.hasBug) {
        const fixes = s.shuffledFixes[sent.id] || [];
        const pickedFix = fixes[m.fixIdx];
        if (m.flagged && pickedFix?.isCorrect) {
          pts += 10;
          diagRows.push({ cls: "is-ok", head: `✅ 第 ${idx + 1} 句：精準抓出地雷並改對！（+10分）`, text: sent.text, why: `正解改法：${pickedFix.text}｜${sent.why}` });
        } else if (m.flagged) {
          pts += 5;
          const rightFix = fixes.find((f) => f.isCorrect);
          diagRows.push({ cls: "is-partial", head: `⚠️ 第 ${idx + 1} 句：有抓出錯句，但改法選錯（半對 +5分）`, text: sent.text, why: `應改為：${rightFix?.text || ""}｜${sent.why}` });
        } else {
          const rightFix = fixes.find((f) => f.isCorrect);
          diagRows.push({ cls: "is-err", head: `❌ 第 ${idx + 1} 句：漏抓致命地雷！`, text: sent.text, why: `應改為：${rightFix?.text || ""}｜${sent.why}` });
        }
      } else {
        if (!m.flagged) {
          pts += 10;
          diagRows.push({ cls: "is-ok", head: `✅ 第 ${idx + 1} 句：正確保留無誤論述（+10分）`, text: sent.text, why: sent.why });
        } else {
          diagRows.push({ cls: "is-err", head: `⚠️ 第 ${idx + 1} 句：誤殺了原本正確的句子！`, text: sent.text, why: sent.why });
        }
      }
    });

    const pct = Math.round((pts / maxPts) * 100);
    const stars = pct >= 85 ? 3 : pct >= 60 ? 2 : 1;
    const st = getState();
    const rs = ensureState();
    const prev = rs.cleared[s.paper.id] || { stars: 0, bestPct: 0 };
    rs.cleared[s.paper.id] = { stars: Math.max(prev.stars, stars), bestPct: Math.max(prev.bestPct || 0, pct) };

    let coins = prev.stars === 0 ? 260 : 90;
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
    s.result = { pct, stars, coins, propGains, diagRows };
    currentView = "result";
    render();
  }

  function renderResult() {
    if (!session?.result) return;
    const s = session;
    const r = s.result;
    const lawHtml = typeof renderStatutePillsAndDrawer === "function" ? renderStatutePillsAndDrawer(s.paper.lawRefs || []) : "";
    containerEl.innerHTML = `
      <div class="cb-result-grid">
        <div class="cb-result-box">
          <div class="cb-result-title">🩺 紅筆閱卷結算！ ${"★".repeat(r.stars)}${"☆".repeat(3 - r.stars)}</div>
          <div class="cb-result-stats">閱卷精準度：<strong>${r.pct} / 100 分</strong></div>
          <div class="cb-result-rewards">
            <span>🪙 熊幣 +${r.coins}</span>
            ${r.propGains.length ? `<span>🎁 日常答題道具：<strong>${r.propGains.map(esc).join("、")}</strong></span>` : ""}
          </div>
          <div class="deb-summary-card" style="margin-top:6px;">
            <h4>📜 本卷核心法條速查（點擊展開全文）</h4>
            ${lawHtml}
          </div>
          <div class="cb-result-actions">
            <button type="button" id="rp-retry-btn" class="secondary-btn">🔄 再批一次</button>
            <button type="button" id="rp-back-btn" class="primary-btn">🗺️ 返回紅筆閱卷大廳</button>
          </div>
        </div>
        <div class="deb-diag-list">
          ${r.diagRows
            .map(
              (d) => `
            <div class="deb-diag-item ${d.cls}">
              <div class="deb-diag-head">${esc(d.head)}</div>
              <div class="deb-diag-picked">${linkLaw(d.text)}</div>
              <div class="deb-diag-note">${linkLaw(d.why)}</div>
            </div>`
            )
            .join("")}
        </div>
      </div>
    `;
    containerEl.querySelector("#rp-retry-btn")?.addEventListener("click", () => startPaper(s.paper));
    containerEl.querySelector("#rp-back-btn")?.addEventListener("click", () => {
      currentView = "lobby";
      render();
    });
  }

  return {
    open() {
      currentView = "lobby";
      render();
    },
    stop() {},
  };
}
