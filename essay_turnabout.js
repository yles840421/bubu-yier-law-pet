// 🎭 司律二試：逆轉法庭「主張 → 抗辯 → 再抗辯」攻防回合（52張卡牌智囊 × 法條展開）

let taCache = null;

export function createEssayTurnaboutController({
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
    if (!st.essayTurnabout || typeof st.essayTurnabout !== "object") st.essayTurnabout = { cleared: {} };
    if (!st.essayTurnabout.cleared) st.essayTurnabout.cleared = {};
    return st.essayTurnabout;
  }

  async function ensureLoaded() {
    if (taCache) return taCache;
    const res = await fetch("data/essay_turnabout.json?v=82");
    if (!res.ok) throw new Error("無法載入逆轉法庭關卡資料");
    taCache = await res.json();
    return taCache;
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
      maxHp: 3 + (counts["體力"] >= 2 ? 2 : counts["體力"] >= 1 ? 1 : 0),
      freeEliminate: counts["幸運"] >= 1 ? 1 : 0,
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
    containerEl.innerHTML = `<div class="cb-loading">🎭 載入逆轉法庭攻防劇本中…</div>`;
    try {
      const cases = await ensureLoaded();
      const ts = ensureState();
      const bonus = getTeamBonuses();
      const years = ["全部", ...Array.from(new Set(cases.map((c) => c.year).filter(Boolean)))];
      const filtered = selectedYear === "全部" ? cases : cases.filter((c) => c.year === selectedYear);
      const clearedCnt = cases.filter((c) => (ts.cleared[c.id]?.stars || 0) > 0).length;
      const cardsHtml = filtered
        .map((c) => {
          const stars = ts.cleared[c.id]?.stars || 0;
          return `
            <button type="button" class="deb-topic-card is-fullcase${stars >= 3 ? " is-perfect" : stars > 0 ? " is-cleared" : ""}" data-ta-id="${esc(c.id)}">
              <div class="deb-topic-top">
                <span class="deb-case-badge">🎭 ${esc(c.caseGroup)}</span>
                <span class="cb-stage-stars">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</span>
              </div>
              <div class="deb-topic-title">${esc(c.title)}</div>
              <div style="font-size:0.78rem;color:#475569;line-height:1.45;">你將扮演：<strong>${esc(c.playerRole)}</strong></div>
              <div class="deb-vs-row"><span class="deb-vs-p">⚔️ 共 ${c.rounds.length} 回合「主張 → 抗辯 → 再抗辯」交鋒</span></div>
            </button>`;
        })
        .join("");

      containerEl.innerHTML = `
        <div class="deb-hero-bar">
          <div class="cb-team-summary">
            <span><strong>🎭 逆轉法庭：主張 → 抗辯 → 再抗辯（沉浸式訴訟攻防）</strong></span>
            <span class="cb-star-progress">🏆 已勝訴：${clearedCnt} / ${cases.length} 庭 ・ 🃏 ❤️ 法庭信賴度 ${bonus.maxHp} 格 ・ 🍀 幸運識破 ${bonus.freeEliminate} 次</span>
          </div>
        </div>
        <div class="deb-sub-pills">
          ${years
            .map((y) => `<button type="button" class="deb-sub-pill${y === selectedYear ? " is-active" : ""}" data-ta-year="${esc(y)}">📅 ${esc(y)}</button>`)
            .join("")}
        </div>
        <div class="deb-topic-grid">${cardsHtml}</div>
      `;

      containerEl.querySelectorAll("[data-ta-year]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedYear = btn.dataset.taYear;
          renderLobby();
        });
      });
      containerEl.querySelectorAll("[data-ta-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const c = cases.find((x) => x.id === btn.dataset.taId);
          if (c) startCase(c);
        });
      });
    } catch (err) {
      containerEl.innerHTML = `<div class="cb-loading">⚠️ ${esc(err.message)}</div>`;
    }
  }

  function startCase(caseObj) {
    const bonus = getTeamBonuses();
    session = {
      caseObj,
      bonus,
      roundIdx: 0,
      hp: bonus.maxHp,
      maxHp: bonus.maxHp,
      elimLeft: bonus.freeEliminate,
      eliminatedIdx: -1,
      shuffledChoices: [],
      log: [], // battle transcript
      roundFeedback: null, // { ok, rebuttal }
      wrongCount: 0,
      result: null,
    };
    prepRound();
    currentView = "play";
    render();
  }

  function prepRound() {
    if (!session) return;
    const r = session.caseObj.rounds[session.roundIdx];
    session.shuffledChoices = [...(r?.choices || [])].sort(() => Math.random() - 0.5);
    session.eliminatedIdx = -1;
    session.roundFeedback = null;
  }

  function renderPlay() {
    if (!session) return;
    const s = session;
    const r = s.caseObj.rounds[s.roundIdx];
    const hearts = "❤️".repeat(Math.max(0, s.hp)) + "🖤".repeat(Math.max(0, s.maxHp - s.hp));

    const logHtml = s.log.length
      ? s.log
          .map(
            (l) => `
          <div class="ta-log-entry${l.ok ? " is-ok" : " is-err"}">
            <div class="ta-log-phase">Round ${l.roundNo}・${esc(l.phase)}</div>
            <div class="ta-log-txt">${esc(l.picked)}</div>
            <div class="ta-log-judge">${esc(l.rebuttal)}</div>
          </div>`
          )
          .join("")
      : `<div class="puz-empty-hint">⚖️ 庭審即將開始！點擊右側「異議」手牌展開攻防！</div>`;

    containerEl.innerHTML = `
      <div class="fc-split-grid">
        <div class="fc-fact-pane">
          <div class="fc-fact-header">📜 ${esc(s.caseObj.title)}</div>
          <div class="fc-fact-body" style="font-size:0.86rem;margin-bottom:10px;">${esc(s.caseObj.fullFact)}</div>
          <div class="puz-section-head">🎙️ 本庭攻防筆錄</div>
          <div class="ta-log-list">${logHtml}</div>
        </div>

        <div class="fc-work-pane">
          <div class="deb-phase-banner is-phase2">
            <span>🎭 Round ${r.roundNo} / ${s.caseObj.rounds.length}：${esc(r.phase)}</span>
            <button type="button" id="ta-exit-btn" class="cb-retreat-btn">退庭</button>
          </div>
          <div class="cb-status-strip">
            <span style="font-weight:900;font-size:0.88rem;">法庭信賴度：${hearts}</span>
            ${
              s.elimLeft > 0 && !s.roundFeedback && s.eliminatedIdx < 0
                ? `<button type="button" id="ta-elim-btn" class="cb-retreat-btn" style="background:#fffbeb;border-color:#f59e0b;color:#b45309;">🍀 幸運識破 1 個破綻（剩 ${s.elimLeft}）</button>`
                : ""
            }
          </div>

          <div class="ta-speech-bubble is-opp">
            <div class="ta-speaker">${esc(s.caseObj.opponentRole)}</div>
            <div class="ta-speech-text">${linkLaw(r.opponentSpeech)}</div>
          </div>
          <div class="statute-drawer" hidden></div>

          <p class="deb-p2-prompt"><strong>${esc(r.prompt)}</strong></p>

          ${
            s.roundFeedback
              ? `<div class="ta-judge-box ${s.roundFeedback.ok ? "is-ok" : "is-err"}">
                  <div class="ta-judge-title">${s.roundFeedback.ok ? "⚡ 異議成立！！" : "💥 抗辯遭法官駁回！（信賴度 -1）"}</div>
                  <div>${linkLaw(s.roundFeedback.rebuttal)}</div>
                  <button type="button" id="ta-next-btn" class="primary-btn" style="margin-top:8px;">
                    ${s.roundFeedback.ok ? (s.roundIdx + 1 < s.caseObj.rounds.length ? "➡️ 進入下一回合攻防" : "🏆 宣判勝訴結算") : "🔄 重新出牌反擊"}
                  </button>
                </div>`
              : `<div class="deb-conclusion-list">
                  ${s.shuffledChoices
                    .map((ch, idx) => {
                      const elim = idx === s.eliminatedIdx;
                      return `
                        <button type="button" class="deb-conclusion-btn${elim ? " radar-item is-eliminated" : ""}" data-ta-pick="${idx}" ${elim ? "disabled" : ""}>
                          <span class="cb-bucket-idx">⚡</span>
                          <span>${esc(ch.text)}</span>
                        </button>`;
                    })
                    .join("")}
                </div>`
          }
        </div>
      </div>
    `;

    containerEl.querySelector("#ta-exit-btn")?.addEventListener("click", () => {
      currentView = "lobby";
      render();
    });
    containerEl.querySelector("#ta-elim-btn")?.addEventListener("click", () => {
      const wrongIdx = s.shuffledChoices.findIndex((c) => !c.isCorrect);
      if (wrongIdx >= 0) {
        s.eliminatedIdx = wrongIdx;
        s.elimLeft -= 1;
        renderPlay();
      }
    });
    containerEl.querySelectorAll("[data-ta-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = s.shuffledChoices[Number(btn.dataset.taPick)];
        if (!ch) return;
        s.log.push({ roundNo: r.roundNo, phase: r.phase, picked: ch.text, ok: ch.isCorrect, rebuttal: ch.rebuttal });
        if (ch.isCorrect) {
          s.roundFeedback = { ok: true, rebuttal: ch.rebuttal };
        } else {
          s.wrongCount += 1;
          s.hp = Math.max(0, s.hp - 1);
          s.roundFeedback = { ok: false, rebuttal: ch.rebuttal };
        }
        renderPlay();
      });
    });
    containerEl.querySelector("#ta-next-btn")?.addEventListener("click", () => {
      if (s.roundFeedback?.ok) {
        if (s.roundIdx + 1 < s.caseObj.rounds.length) {
          s.roundIdx += 1;
          prepRound();
          renderPlay();
        } else {
          finishCase(true);
        }
      } else {
        if (s.hp <= 0) {
          finishCase(false);
        } else {
          s.roundFeedback = null;
          renderPlay();
        }
      }
    });
  }

  function finishCase(victory) {
    const s = session;
    const stars = !victory ? 0 : s.wrongCount === 0 ? 3 : s.wrongCount === 1 ? 2 : 1;
    let coins = 0;
    const propGains = [];

    if (victory) {
      const st = getState();
      const ts = ensureState();
      const prev = ts.cleared[s.caseObj.id] || { stars: 0 };
      ts.cleared[s.caseObj.id] = { stars: Math.max(prev.stars, stars) };
      coins = prev.stars === 0 ? 260 : 90;
      if (s.bonus.isU01Leader) coins = Math.round(coins * 1.3);
      st.coins = (st.coins || 0) + coins;

      const props = getQuizProps() || [];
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
    }

    s.result = { victory, stars, coins, propGains };
    currentView = "result";
    render();
  }

  function renderResult() {
    if (!session?.result) return;
    const s = session;
    const r = s.result;
    const lawHtml = typeof renderStatutePillsAndDrawer === "function" ? renderStatutePillsAndDrawer(s.caseObj.lawRefs || []) : "";
    containerEl.innerHTML = `
      <div class="cb-result-grid">
        <div class="cb-result-box">
          <div class="cb-result-title">${r.victory ? `🎭 逆轉勝訴！ ${"★".repeat(r.stars)}${"☆".repeat(3 - r.stars)}` : "💥 信賴度歸零，改日再開庭！"}</div>
          <div class="cb-result-stats">攻防失誤 ${s.wrongCount} 次 ・ 剩餘信賴度 ${s.hp}/${s.maxHp}</div>
          ${
            r.victory
              ? `<div class="cb-result-rewards">
                  <span>🪙 熊幣 +${r.coins}</span>
                  ${r.propGains.length ? `<span>🎁 日常答題道具：<strong>${r.propGains.map(esc).join("、")}</strong></span>` : ""}
                </div>`
              : ""
          }
          <div class="cb-result-actions">
            <button type="button" id="ta-retry-btn" class="secondary-btn">🔄 再戰本庭</button>
            <button type="button" id="ta-back-btn" class="primary-btn">🗺️ 返回逆轉法庭大廳</button>
          </div>
        </div>
        <div class="deb-summary-card">
          <h4>⚖️ 本案「主張 → 抗辯 → 再抗辯」結構總覽（點擊法條展開全文）</h4>
          ${lawHtml}
          <div class="deb-solution-steps"><ol>${(s.caseObj.architectureSummary || []).map((x) => `<li>${linkLaw(x)}</li>`).join("")}</ol></div>
        </div>
      </div>
    `;
    containerEl.querySelector("#ta-retry-btn")?.addEventListener("click", () => startCase(s.caseObj));
    containerEl.querySelector("#ta-back-btn")?.addEventListener("click", () => {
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
