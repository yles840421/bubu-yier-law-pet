// 🔍 司律二試：爭點雷達（審題抓爭點 × 52張卡牌智囊團 × 超時不跳題）

let radarCache = null;
let radarTimer = null;

export function createEssayRadarController({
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

  function ensureRadarState() {
    const st = getState();
    if (!st.essayRadar || typeof st.essayRadar !== "object") {
      st.essayRadar = { cleared: {} };
    }
    if (!st.essayRadar.cleared) st.essayRadar.cleared = {};
    return st.essayRadar;
  }

  async function ensureLoaded() {
    if (radarCache) return radarCache;
    const res = await fetch("data/essay_issue_radar.json?v=82");
    if (!res.ok) throw new Error("無法載入爭點雷達題庫");
    radarCache = await res.json();
    return radarCache;
  }

  function getTeamBonuses() {
    const st = getState();
    const team = st.essayDebate?.team || st.courtBattle?.team || [];
    const owned = st.gacha?.owned || {};
    const allCards = getGachaCards() || [];
    const counts = { 專注: 0, 體力: 0, 療癒: 0, 靈感: 0, 幸運: 0 };
    let leaderId = team[0] || null;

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
      extraTimeSec: Math.min(30, counts["專注"] * 10),
      highlightCount: counts["幸運"] >= 3 ? 2 : counts["幸運"] >= 1 ? 1 : 0,
      eliminateCount: counts["靈感"] >= 3 ? 2 : counts["靈感"] >= 1 ? 1 : 0,
      isU01Leader: leaderId === "u01",
      isU02Leader: leaderId === "u02",
    };
  }

  function stopTimer() {
    if (radarTimer) {
      clearInterval(radarTimer);
      radarTimer = null;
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
    containerEl.innerHTML = `<div class="cb-loading">🔍 載入爭點雷達關卡中…</div>`;
    try {
      const stages = await ensureLoaded();
      const rs = ensureRadarState();
      const bonus = getTeamBonuses();
      const years = ["全部", ...Array.from(new Set(stages.map((s) => s.year).filter(Boolean)))];
      const filtered = selectedYear === "全部" ? stages : stages.filter((s) => s.year === selectedYear);
      const clearedCnt = stages.filter((s) => (rs.cleared[s.id]?.stars || 0) > 0).length;

      const cardsHtml = filtered
        .map((st) => {
          const rec = rs.cleared[st.id];
          const stars = rec?.stars || 0;
          const bestScore = rec?.bestScore ?? null;
          return `
            <button type="button" class="deb-topic-card is-fullcase${stars >= 3 ? " is-perfect" : stars > 0 ? " is-cleared" : ""}" data-radar-id="${esc(st.id)}">
              <div class="deb-topic-top">
                <span class="deb-case-badge">🔍 ${esc(st.year)} ${esc(st.subject)}・爭點雷達</span>
                <span class="cb-stage-stars">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</span>
              </div>
              <div class="deb-topic-title">${esc(st.title)}</div>
              <div style="font-size:0.78rem;color:#475569;line-height:1.45;">${esc(st.subtitle)}</div>
              <div class="deb-vs-row">
                <span class="deb-vs-t">🎯 限時 ${st.timeLimitSec + bonus.extraTimeSec}s（超時不跳題，僅扣 10% 評分）</span>
                ${bestScore !== null ? `<span class="deb-vs-p">最高 ${bestScore}/75分</span>` : ""}
              </div>
            </button>
          `;
        })
        .join("");

      containerEl.innerHTML = `
        <div class="deb-hero-bar">
          <div class="cb-team-summary">
            <span><strong>🔍 爭點雷達：考場前 5 分鐘審題開標訓練</strong></span>
            <span class="cb-star-progress">🏆 已通關：${clearedCnt} / ${stages.length} 大題 ・ 🃏 ⏱️ +${bonus.extraTimeSec}s ・ 🍀 金框提示 ${bonus.highlightCount} 個 ・ 💡 刪去 ${bonus.eliminateCount} 個干擾</span>
          </div>
        </div>
        <div class="deb-sub-pills">
          ${years
            .map((y) => `<button type="button" class="deb-sub-pill${y === selectedYear ? " is-active" : ""}" data-rad-year="${esc(y)}">📅 ${esc(y)}</button>`)
            .join("")}
        </div>
        <div class="deb-topic-grid">${cardsHtml}</div>
      `;

      containerEl.querySelectorAll("[data-rad-year]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedYear = btn.dataset.radYear;
          renderLobby();
        });
      });
      containerEl.querySelectorAll("[data-radar-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const st = stages.find((x) => x.id === btn.dataset.radarId);
          if (st) startStage(st);
        });
      });
    } catch (err) {
      containerEl.innerHTML = `<div class="cb-loading">⚠️ ${esc(err.message)}</div>`;
    }
  }

  function startStage(stage) {
    const bonus = getTeamBonuses();
    const shuffled = [...stage.issues].sort(() => Math.random() - 0.5);
    const trueIds = shuffled.filter((x) => x.isTrue).map((x) => x.id);
    const falseIds = shuffled.filter((x) => !x.isTrue).map((x) => x.id);

    const highlighted = new Set(trueIds.slice(0, bonus.highlightCount));
    const eliminated = new Set(falseIds.slice(0, bonus.eliminateCount));

    session = {
      stage,
      bonus,
      items: shuffled,
      selected: new Set(highlighted), // auto-check highlighted true issues? No, let user see gold hint & click!
      highlighted,
      eliminated,
      timeLeft: (stage.timeLimitSec || 90) + bonus.extraTimeSec,
      maxTime: (stage.timeLimitSec || 90) + bonus.extraTimeSec,
      timedOut: false,
      result: null,
    };
    session.selected.clear();
    currentView = "play";
    render();
  }

  function renderPlay() {
    if (!session) return;
    const s = session;
    const fullFactHtml = esc(s.stage.fullFact).replace(/\n/g, "<br/>");
    const trueTotal = s.items.filter((x) => x.isTrue).length;

    const listHtml = s.items
      .map((it) => {
        const isElim = s.eliminated.has(it.id);
        const isHint = s.highlighted.has(it.id);
        const isSel = s.selected.has(it.id);
        return `
          <button type="button" class="deb-conclusion-btn radar-item${isSel ? " is-selected" : ""}${isHint ? " is-gold-hint" : ""}${isElim ? " is-eliminated" : ""}" data-rad-pick="${esc(it.id)}" ${isElim ? "disabled" : ""}>
            <span class="cb-bucket-idx">${isElim ? "✕" : isSel ? "✓" : "○"}</span>
            <span>${esc(it.text)}${isHint ? ` <em class="cb-ult-pill">🍀 幸運提示</em>` : ""}${isElim ? ` <em style="color:#94a3b8;font-size:0.74rem;">（💡 靈感已排除干擾項）</em>` : ""}</span>
          </button>
        `;
      })
      .join("");

    containerEl.innerHTML = `
      <div class="fc-split-grid">
        <div class="fc-fact-pane">
          <div class="fc-fact-header">📜 ${esc(s.stage.title)}（完整原題）</div>
          <div class="fc-fact-body">${fullFactHtml}</div>
        </div>
        <div class="fc-work-pane">
          <div class="deb-phase-banner is-phase2">
            <span>🔍 找出全部 ${trueTotal} 個必考真爭點（已選 ${s.selected.size} 個）</span>
            <button type="button" id="rad-exit-btn" class="cb-retreat-btn">離開</button>
          </div>
          <div class="cb-status-strip">
            <span class="cb-timer-pill${s.timedOut ? " is-stopped" : ""}" id="rad-timer-text">${
              s.timedOut ? "⏰ 已超時（本題扣 10% 評分，仍可從容作答）" : `⏱️ 剩餘 ${s.timeLeft.toFixed(0)}s`
            }</span>
          </div>
          <div class="cb-timer-bar"><div class="cb-timer-fill" id="rad-timer-fill" style="width:${Math.max(0, Math.round((s.timeLeft / s.maxTime) * 100))}%"></div></div>
          <div class="deb-conclusion-list">${listHtml}</div>
          <button type="button" id="rad-submit-btn" class="primary-btn" style="margin-top:6px;">🎯 鎖定爭點並交卷批改</button>
        </div>
      </div>
    `;

    containerEl.querySelector("#rad-exit-btn")?.addEventListener("click", () => {
      stopTimer();
      currentView = "lobby";
      render();
    });
    containerEl.querySelectorAll("[data-rad-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.radPick;
        if (s.selected.has(id)) s.selected.delete(id);
        else s.selected.add(id);
        renderPlay();
      });
    });
    containerEl.querySelector("#rad-submit-btn")?.addEventListener("click", () => submitRadar());

    startRadarTimer();
  }

  function startRadarTimer() {
    stopTimer();
    radarTimer = setInterval(() => {
      if (!session || currentView !== "play") return;
      session.timeLeft = Math.max(0, session.timeLeft - 0.5);
      const tEl = document.getElementById("rad-timer-text");
      const fEl = document.getElementById("rad-timer-fill");
      if (fEl) fEl.style.width = `${Math.max(0, Math.round((session.timeLeft / session.maxTime) * 100))}%`;
      if (session.timeLeft <= 0) {
        session.timedOut = true;
        if (tEl) {
          tEl.textContent = "⏰ 已超時（本題扣 10% 評分，仍可從容作答）";
          tEl.classList.add("is-stopped");
        }
        stopTimer(); // Never auto-skip!
      } else if (tEl) {
        tEl.textContent = `⏱️ 剩餘 ${Math.ceil(session.timeLeft)}s`;
      }
    }, 500);
  }

  function submitRadar() {
    stopTimer();
    const s = session;
    let rawScore = 0;
    let hitCount = 0;
    let wrongPickCount = 0;
    const trueItems = s.items.filter((x) => x.isTrue);

    s.items.forEach((it) => {
      const picked = s.selected.has(it.id);
      if (it.isTrue && picked) {
        rawScore += it.weight;
        hitCount += 1;
      } else if (!it.isTrue && picked) {
        rawScore = Math.max(0, rawScore - 6);
        wrongPickCount += 1;
      }
    });

    const finalScore = s.timedOut ? Math.round(rawScore * 0.9) : rawScore;
    const stars = finalScore >= 65 ? 3 : finalScore >= 45 ? 2 : 1;

    const st = getState();
    const rs = ensureRadarState();
    const prev = rs.cleared[s.stage.id] || { stars: 0, bestScore: 0 };
    rs.cleared[s.stage.id] = {
      stars: Math.max(prev.stars, stars),
      bestScore: Math.max(prev.bestScore || 0, finalScore),
    };

    let coins = prev.stars === 0 ? 280 : 90;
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
    s.result = { finalScore, stars, hitCount, trueTotal: trueItems.length, wrongPickCount, coins, propGains };
    currentView = "result";
    render();
  }

  function renderResult() {
    if (!session?.result) return;
    const s = session;
    const r = s.result;
    const lawHtml =
      typeof renderStatutePillsAndDrawer === "function" ? renderStatutePillsAndDrawer(s.stage.lawRefs || []) : "";

    const diagHtml = s.items
      .map((it) => {
        const picked = s.selected.has(it.id);
        let cls = "is-skip";
        let badge = "➖ 正確排除干擾項";
        if (it.isTrue && picked) {
          cls = "is-ok";
          badge = `✅ 命中真爭點（+${it.weight}分・${it.sub}）`;
        } else if (it.isTrue && !picked) {
          cls = "is-err";
          badge = `❌ 漏抓必考爭點（失 ${it.weight}分・${it.sub}）`;
        } else if (!it.isTrue && picked) {
          cls = "is-err";
          badge = "⚠️ 誤抓干擾項（-6分）";
        }
        return `
          <div class="deb-diag-item ${cls}">
            <div class="deb-diag-head">${badge}</div>
            <div class="deb-diag-picked">${linkLaw(it.text)}</div>
            <div class="deb-diag-note">${linkLaw(it.why)}</div>
          </div>
        `;
      })
      .join("");

    containerEl.innerHTML = `
      <div class="cb-result-grid">
        <div class="cb-result-box">
          <div class="cb-result-title">🔍 爭點雷達結算！ ${"★".repeat(r.stars)}${"☆".repeat(3 - r.stars)}</div>
          <div class="cb-result-stats">
            模擬審題得分：<strong>${r.finalScore} / 75 分</strong>${s.timedOut ? "（已超時 -10%）" : ""}<br/>
            命中真爭點 ${r.hitCount}/${r.trueTotal} ・ 誤抓干擾項 ${r.wrongPickCount} 個
          </div>
          <div class="cb-result-rewards">
            <span>🪙 熊幣 +${r.coins}</span>
            ${r.propGains.length ? `<span>🎁 日常答題道具：<strong>${r.propGains.map(esc).join("、")}</strong></span>` : ""}
          </div>
          <div class="deb-summary-card" style="margin-top:6px;">
            <h4>🗺️ 標準開標大綱（點擊法條展開全文）</h4>
            ${lawHtml}
            <div class="deb-solution-steps"><ol>${(s.stage.outline || []).map((x) => `<li>${linkLaw(x)}</li>`).join("")}</ol></div>
          </div>
          <div class="cb-result-actions">
            <button type="button" id="rad-retry-btn" class="secondary-btn">🔄 再測一次</button>
            <button type="button" id="rad-back-btn" class="primary-btn">🗺️ 返回爭點雷達大廳</button>
          </div>
        </div>
        <div class="deb-diag-list">${diagHtml}</div>
      </div>
    `;

    containerEl.querySelector("#rad-retry-btn")?.addEventListener("click", () => startStage(s.stage));
    containerEl.querySelector("#rad-back-btn")?.addEventListener("click", () => {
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
