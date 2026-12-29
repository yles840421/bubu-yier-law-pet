// ⚖️ 司律二試：實務 vs 學說大辯論（雙階段對決 × 52張卡牌智囊團 × 司法院一鍵查案號）

const DEBATE_ULTS = {
  g46: { name: "大法庭統一見解", desc: "立刻揭露本張論據卡正確陣營並直接得分，下題氣勢傷害 ×1.3", chargeNeed: 3 },
  g47: { name: "衡平法理護盾", desc: "立刻回復 30% 氣勢 HP，並獲得 1 次歸類失誤免扣血護盾", chargeNeed: 3 },
  g48: { name: "榜首雙說洞悉", desc: "接下來 2 張論據卡直接顯示法理提示，並延長本題時間 +4 秒", chargeNeed: 3 },
  g49: { name: "違憲審查結界", desc: "接下來 2 張論據卡答錯不扣血、不斷 Combo", chargeNeed: 3 },
  g50: { name: "雙熊默契辯護", desc: "立刻讓目前 Combo +3，且接下來 2 張論據卡氣勢傷害 +30%", chargeNeed: 3 },
  u01: { name: "聖劍法理透視（究極）", desc: "接下來 3 張論據卡全部顯示法理提示＋傷害 ×1.6，且通關熊幣 +30%", chargeNeed: 4 },
  u02: { name: "星穹時停辯論（究極）", desc: "10 秒內倒數暫停＋Combo 傷害 ×2.0＋答對回血，結算 25% 雙倍掉落道具", chargeNeed: 4 },
};

const TRAIT_ICON = { 專注: "🎯", 體力: "💪", 療癒: "🍵", 靈感: "💡", 幸運: "🍀" };
const FJUD_URL = "https://judgment.judicial.gov.tw/FJUD/default.aspx";

let debatesCache = null;
let fullCasesCache = null;
let debateTimer = null;
let timeStopUntil = 0;

export function createEssayDebateController({
  containerEl,
  getState,
  saveState,
  renderMain,
  showToast,
  getGachaCards,
  getCardEffectiveStats,
  getQuizProps,
  todayKey,
  renderStatutePillsAndDrawer,
  handleStatuteClick,
  linkifyStatutes,
}) {
  if (!containerEl) return { open: () => {}, stop: () => {} };

  // Bind click-to-expand statute text anywhere inside the Phase 2 modal
  containerEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".statute-pill, .statute-link");
    if (!btn || typeof handleStatuteClick !== "function") return;
    const scope = btn.closest(".deb-summary-card, .fc-work-pane, .cb-result-grid") || containerEl;
    handleStatuteClick(btn, scope);
  });

  function renderClickableLawHtml(text) {
    if (typeof linkifyStatutes === "function") return linkifyStatutes(text || "");
    return esc(text || "");
  }

  function renderLawPillsHtml(lawRefs = []) {
    if (typeof renderStatutePillsAndDrawer === "function") {
      return renderStatutePillsAndDrawer(lawRefs);
    }
    return (lawRefs || []).map((l) => `<span class="deb-law-chip">📜 ${esc(l)}</span>`).join("");
  }

  let currentView = "lobby"; // "lobby" | "team" | "phase1" | "phase2" | "result" | "fullcase"
  let lobbyMode = "full"; // Default to Full Exam Case mode for 109 showcase!
  let selectedSubject = "全部";
  let selectedYear = "全部";
  let session = null;
  let fullCaseSession = null;

  function ensureDebateState() {
    const st = getState();
    if (!st.essayDebate || typeof st.essayDebate !== "object") {
      st.essayDebate = {
        cleared: {},
        team: [null, null, null, null],
        dailyRewards: { date: "", count: 0 },
      };
    }
    if (!st.essayDebate.cleared) st.essayDebate.cleared = {};
    if (!Array.isArray(st.essayDebate.team) || st.essayDebate.team.length !== 4) {
      st.essayDebate.team = [null, null, null, null];
    }
    if (!st.essayDebate.dailyRewards) st.essayDebate.dailyRewards = { date: "", count: 0 };
    return st.essayDebate;
  }

  async function ensureDebatesLoaded() {
    if (debatesCache && fullCasesCache) return { debates: debatesCache, fullCases: fullCasesCache };
    const res = await fetch("data/essay_debates.json?v=77");
    if (!res.ok) throw new Error("無法載入二試大辯論題庫");
    const data = await res.json();
    debatesCache = Array.isArray(data) ? data : data.debates || [];
    fullCasesCache = Array.isArray(data?.fullCases) ? data.fullCases : [];
    return { debates: debatesCache, fullCases: fullCasesCache };
  }

  function autoFillTeamIfEmpty() {
    const db = ensureDebateState();
    if (db.team.some(Boolean)) return;
    const st = getState();
    const owned = st.gacha?.owned || {};
    const cards = (getGachaCards() || []).filter((c) => (owned[c.id] || 0) > 0);
    if (!cards.length) return;
    const rank = { UR: 5, SSR: 4, SR: 3, R: 2, N: 1 };
    cards.sort((a, b) => (rank[b.rarity] || 0) - (rank[a.rarity] || 0));
    db.team = [cards[0]?.id || null, cards[1]?.id || null, cards[2]?.id || null, cards[3]?.id || null];
  }

  function getTeamBonuses() {
    const db = ensureDebateState();
    const st = getState();
    const owned = st.gacha?.owned || {};
    const allCards = getGachaCards() || [];
    const traitCounts = { 專注: 0, 體力: 0, 療癒: 0, 靈感: 0, 幸運: 0 };
    let totalStar = 0;
    let leaderCard = null;

    db.team.forEach((cid, idx) => {
      if (!cid) return;
      const card = allCards.find((c) => c.id === cid);
      if (!card) return;
      const cnt = owned[cid] || 1;
      const eff = getCardEffectiveStats(cid, card.rarity, cnt);
      totalStar += eff.star || 1;
      (eff.tags || []).forEach((t) => {
        if (traitCounts[t] !== undefined) traitCounts[t] += 1;
      });
      if (idx === 0) leaderCard = { ...card, star: eff.star || 1, ult: DEBATE_ULTS[cid] || null };
    });

    return {
      leaderCard,
      traitCounts,
      totalStar,
      extraTimeSec: Math.min(8, traitCounts["專注"] * 2),
      maxHp: 100 + traitCounts["體力"] * 15 + Math.floor(totalStar * 1.5),
      baseScore: 15 + traitCounts["體力"] * 2 + Math.floor(totalStar * 0.5),
      healOnCombo3: traitCounts["療癒"] * 6,
      dmgReduce: Math.min(0.45, traitCounts["療癒"] * 0.12),
      luckHintChance: Math.min(0.65, traitCounts["幸運"] * 0.2),
      comboMultBonus: traitCounts["靈感"] * 0.1,
      ultChargeBonus: traitCounts["靈感"] >= 2 ? 1 : 0,
      isU01Leader: leaderCard?.id === "u01",
      isU02Leader: leaderCard?.id === "u02",
    };
  }

  function stopTimer() {
    if (debateTimer) {
      clearInterval(debateTimer);
      debateTimer = null;
    }
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function render() {
    stopTimer();
    if (currentView === "lobby") await renderLobby();
    else if (currentView === "team") renderTeamView();
    else if (currentView === "phase1") renderPhase1();
    else if (currentView === "phase2") renderPhase2();
    else if (currentView === "result") renderResult();
    else if (currentView === "fullcase") renderFullCaseView();
  }

  async function renderLobby() {
    containerEl.innerHTML = `<div class="cb-loading">⚖️ 載入司律二試國考題庫中…</div>`;
    try {
      const { debates, fullCases } = await ensureDebatesLoaded();
      autoFillTeamIfEmpty();
      const db = ensureDebateState();
      const bonus = getTeamBonuses();
      const subjects = ["全部", ...Array.from(new Set([...debates.map((d) => d.subject), ...fullCases.map((fc) => fc.subject)]))];
      const bySubDebates = selectedSubject === "全部" ? debates : debates.filter((d) => d.subject === selectedSubject);
      const bySubFull = selectedSubject === "全部" ? fullCases : fullCases.filter((fc) => fc.subject === selectedSubject);
      const years = ["全部", ...Array.from(new Set([...bySubDebates.map((d) => d.year).filter(Boolean), ...bySubFull.map((fc) => fc.year).filter(Boolean)]))];
      if (!years.includes(selectedYear)) selectedYear = "全部";
      const filtered = selectedYear === "全部" ? bySubDebates : bySubDebates.filter((d) => d.year === selectedYear);
      const filteredFull = selectedYear === "全部" ? bySubFull : bySubFull.filter((fc) => fc.year === selectedYear);
      const totalStars = Object.values(db.cleared).reduce((a, v) => a + (v?.stars || 0), 0);

      const leaderHtml = bonus.leaderCard
        ? `<span>👑 首席辯護：<strong>${esc(bonus.leaderCard.name || bonus.leaderCard.id)}</strong>${
            bonus.leaderCard.ult ? ` <em class="cb-ult-pill">⚡ ${esc(bonus.leaderCard.ult.name)}</em>` : ""
          }</span>`
        : `<span>尚未編組智囊卡組（可先點右側編組 4 張卡享加成）</span>`;

      const modeSwitchHtml = `
        <div class="deb-submode-bar">
          <button type="button" class="deb-submode-btn${lobbyMode === "split" ? " is-active" : ""}" data-lobby-mode="split">
            📌 小題拆解（實務 vs 學說大辯論）
          </button>
          <button type="button" class="deb-submode-btn${lobbyMode === "full" ? " is-active" : ""}" data-lobby-mode="full">
            📜 完整大題實戰（長題閱讀 × 三小題連環解題）
          </button>
        </div>
      `;

      const subPillsHtml = `<div class="deb-sub-pills">${subjects
        .map((sub) => `<button type="button" class="deb-sub-pill${sub === selectedSubject ? " is-active" : ""}" data-deb-sub="${esc(sub)}">${esc(sub)}</button>`)
        .join("")}</div>`;
      const yearPillsHtml =
        years.length > 1
          ? `<div class="deb-sub-pills">${years
              .map((yr) => `<button type="button" class="deb-sub-pill${yr === selectedYear ? " is-active" : ""}" data-deb-year="${esc(yr)}">📅 ${esc(yr)}</button>`)
              .join("")}</div>`
          : "";

      let contentHtml = "";
      if (lobbyMode === "full") {
        contentHtml = `
          ${subPillsHtml}
          ${yearPillsHtml}
          <div class="deb-topic-grid">
            ${filteredFull
              .map((fc) => {
                const rec = db.cleared[fc.id];
                const stars = rec?.stars || 0;
                return `
                  <button type="button" class="deb-topic-card is-fullcase${stars >= 3 ? " is-perfect" : stars > 0 ? " is-cleared" : ""}" data-fullcase-id="${esc(fc.id)}">
                    <div class="deb-topic-top">
                      <span class="deb-case-badge">📜 ${esc(fc.year)} ${esc(fc.subject)}・完整大題</span>
                      <span class="cb-stage-stars">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</span>
                    </div>
                    <div class="deb-topic-title">${esc(fc.title)}</div>
                    <div style="font-size:0.78rem;color:#475569;line-height:1.45;">${esc(fc.subtitle)}</div>
                    <div class="deb-vs-row"><span class="deb-vs-t">📖 左側完整原題閱讀 ＋ 右側 (一)→(二)→(三) 連環解題</span></div>
                  </button>
                `;
              })
              .join("")}
          </div>
        `;
      } else {
        const cardsHtml = filtered
          .map((d) => {
            const rec = db.cleared[d.id];
            const stars = rec?.stars || 0;
            return `
              <button type="button" class="deb-topic-card${stars >= 3 ? " is-perfect" : stars > 0 ? " is-cleared" : ""}" data-deb-id="${esc(d.id)}">
                <div class="deb-topic-top">
                  <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">
                    <span class="deb-subject-badge">${esc(d.subject)}</span>
                    ${d.caseGroup ? `<span class="deb-case-badge">📘 ${esc(d.caseGroup)}</span>` : ""}
                  </div>
                  <span class="cb-stage-stars">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</span>
                </div>
                <div class="deb-topic-title">${esc(d.topic)}</div>
                <div class="deb-vs-row">
                  <span class="deb-vs-p">🏛️ ${esc(d.practiceLabel)}</span>
                  <span class="deb-vs-sep">VS</span>
                  <span class="deb-vs-t">📚 ${esc(d.theoryLabel)}</span>
                </div>
              </button>
            `;
          })
          .join("");
        contentHtml = `${subPillsHtml}${yearPillsHtml}<div class="deb-topic-grid">${cardsHtml}</div>`;
      }

      containerEl.innerHTML = `
        <div class="deb-hero-bar">
          <div class="cb-team-summary">
            ${leaderHtml}
            <span class="cb-star-progress">⭐ 二試總星數：${totalStars} ・ 共 ${debates.length} 小題 / ${fullCases.length} 完整大題</span>
          </div>
          <button type="button" id="deb-open-team-btn" class="secondary-btn">🃏 編組智囊卡組（4張）</button>
        </div>
        ${modeSwitchHtml}
        ${contentHtml}
      `;

      containerEl.querySelector("#deb-open-team-btn")?.addEventListener("click", () => {
        currentView = "team";
        render();
      });
      containerEl.querySelectorAll("[data-lobby-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          lobbyMode = btn.dataset.lobbyMode;
          renderLobby();
        });
      });
      containerEl.querySelectorAll("[data-deb-sub]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedSubject = btn.dataset.debSub;
          selectedYear = "全部";
          renderLobby();
        });
      });
      containerEl.querySelectorAll("[data-deb-year]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedYear = btn.dataset.debYear;
          renderLobby();
        });
      });
      containerEl.querySelectorAll("[data-deb-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const d = debates.find((x) => x.id === btn.dataset.debId);
          if (d) startDebate(d);
        });
      });
      containerEl.querySelectorAll("[data-fullcase-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const fc = fullCases.find((x) => x.id === btn.dataset.fullcaseId);
          if (fc) startFullCase(fc, debates);
        });
      });
    } catch (err) {
      containerEl.innerHTML = `<div class="cb-loading">⚠️ ${esc(err.message)}</div>`;
    }
  }

  function renderTeamView() {
    const db = ensureDebateState();
    const st = getState();
    const owned = st.gacha?.owned || {};
    const allCards = (getGachaCards() || []).filter((c) => (owned[c.id] || 0) > 0);
    const bonus = getTeamBonuses();

    const slotsHtml = [0, 1, 2, 3]
      .map((idx) => {
        const cid = db.team[idx];
        const card = cid ? allCards.find((c) => c.id === cid) : null;
        const label = idx === 0 ? "👑 首席辯護（發動SSR/UR大招）" : `智囊位 ${idx}`;
        return `
          <button type="button" class="cb-team-slot${idx === 0 ? " is-leader" : ""}" data-deb-unequip="${idx}">
            <div class="cb-slot-label">${label}</div>
            ${
              card
                ? `<img src="${card.img || `assets/gacha/${card.id}.webp`}" alt="" />
                   <div class="cb-slot-name">${esc(card.rarity)} ${esc((card.name || card.id).slice(0, 8))}</div>`
                : `<div class="cb-slot-empty">＋ 點下方卡牌放入</div>`
            }
          </button>
        `;
      })
      .join("");

    const pickerHtml = allCards
      .map((c) => {
        const cnt = owned[c.id] || 1;
        const eff = getCardEffectiveStats(c.id, c.rarity, cnt);
        const picked = db.team.includes(c.id);
        const ult = DEBATE_ULTS[c.id];
        return `
          <button type="button" class="cb-pick-card rarity-${c.rarity.toLowerCase()}${picked ? " is-picked" : ""}" data-deb-pick="${c.id}">
            <img src="${c.img || `assets/gacha/${c.id}.webp`}" alt="" loading="lazy" />
            <div class="cb-pick-meta">
              <span>${c.rarity} ★${eff.star}</span>
              <span>${(eff.tags || []).map((t) => TRAIT_ICON[t] || "").join("")}</span>
            </div>
            ${ult ? `<div class="cb-pick-ult">⚡${esc(ult.name)}</div>` : ""}
            ${picked ? `<span class="cb-picked-badge">已上場</span>` : ""}
          </button>
        `;
      })
      .join("");

    containerEl.innerHTML = `
      <div class="cb-team-top-bar">
        <button type="button" id="deb-back-lobby-btn" class="secondary-btn">← 返回二試爭議大廳</button>
        <div class="cb-bonus-strip">
          <span>❤️氣勢 ${bonus.maxHp}</span>
          <span>⏱️+${bonus.extraTimeSec.toFixed(1)}s</span>
          <span>🍀提示率 ${Math.round(bonus.luckHintChance * 100)}%</span>
          <span>🍵減傷 ${Math.round(bonus.dmgReduce * 100)}%</span>
        </div>
      </div>
      <div class="cb-team-slots-row">${slotsHtml}</div>
      ${
        bonus.leaderCard?.ult
          ? `<div class="cb-leader-ult-banner">⚡ 首席大招【${esc(bonus.leaderCard.ult.name)}】：${esc(bonus.leaderCard.ult.desc)}</div>`
          : `<div class="cb-leader-ult-banner is-muted">💡 將 SSR 或 UR 卡放入「👑 首席辯護」即可於大辯論中發動專屬主動大招！</div>`
      }
      <div class="cb-picker-grid">${pickerHtml || `<div class="cb-loading">尚未擁有卡牌，快去扭蛋機抽卡吧！</div>`}</div>
    `;

    containerEl.querySelector("#deb-back-lobby-btn")?.addEventListener("click", () => {
      saveState();
      currentView = "lobby";
      render();
    });
    containerEl.querySelectorAll("[data-deb-unequip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        db.team[Number(btn.dataset.debUnequip)] = null;
        renderTeamView();
      });
    });
    containerEl.querySelectorAll("[data-deb-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.dataset.debPick;
        const exist = db.team.indexOf(cid);
        if (exist >= 0) db.team[exist] = null;
        else {
          const empty = db.team.indexOf(null);
          if (empty >= 0) db.team[empty] = cid;
          else db.team[3] = cid;
        }
        renderTeamView();
      });
    });
  }

  function startDebate(debateObj) {
    const bonus = getTeamBonuses();
    const args = [...(debateObj.arguments || [])].sort(() => Math.random() - 0.5);
    session = {
      debate: debateObj,
      bonus,
      args,
      idx: 0,
      hp: bonus.maxHp,
      maxHp: bonus.maxHp,
      score: 0,
      combo: 0,
      bestCombo: 0,
      correctCount: 0,
      wrongCount: 0,
      wrongArgs: [],
      timeLeft: 25 + bonus.extraTimeSec,
      maxTime: 25 + bonus.extraTimeSec,
      timeoutCount: 0,
      timedOutCurrent: false,
      ultCharge: 0,
      ultNeed: bonus.leaderCard?.ult?.chargeNeed || 99,
      shieldCharges: 0,
      barrierTurns: 0,
      nextDmgMult: 1,
      comboBoostTurns: 0,
      insightTurns: 0,
      autoHint: false,
      lastFeedback: "",
      chosenStance: null, // "practice" | "theory"
      stanceConsistent: false,
      stanceOptions: [],
    };
    timeStopUntil = 0;
    prepareArgHint();
    currentView = "phase1";
    render();
  }

  function prepareArgHint() {
    if (!session) return;
    session.autoHint = session.insightTurns > 0 || Math.random() < session.bonus.luckHintChance;
  }

  function renderPhase1() {
    if (!session) return;
    const s = session;
    const arg = s.args[s.idx];
    if (!arg) {
      currentView = "phase2";
      render();
      return;
    }
    const hpPct = Math.max(0, Math.round((s.hp / s.maxHp) * 100));
    const timePct = Math.max(0, Math.min(100, Math.round((s.timeLeft / s.maxTime) * 100)));
    const isTimeStopped = Date.now() < timeStopUntil;
    const ult = s.bonus.leaderCard?.ult;
    const ultReady = Boolean(ult && s.ultCharge >= s.ultNeed);

    const buffs = [];
    if (isTimeStopped) buffs.push("⏸️ 星穹時停中 (分數×2)");
    if (s.insightTurns > 0) buffs.push(`✨ 法理透視 (${s.insightTurns}張)`);
    if (s.barrierTurns > 0) buffs.push(`🛡️ 違憲審查結界 (${s.barrierTurns}張)`);
    if (s.shieldCharges > 0) buffs.push(`⚖️ 衡平護盾 ×${s.shieldCharges}`);
    if (s.comboBoostTurns > 0) buffs.push(`💍 默契辯護 (${s.comboBoostTurns}張)`);

    const dbTeam = ensureDebateState().team || [];
    const allCards = getGachaCards() || [];
    const sideTeamHtml = dbTeam
      .map((cid, idx) => {
        const card = cid ? allCards.find((c) => c.id === cid) : null;
        if (!card) return `<div class="cb-side-card-mini"><span>空位</span></div>`;
        return `<div class="cb-side-card-mini${idx === 0 ? " is-leader" : ""}">
          <img src="${card.img || `assets/gacha/${card.id}.webp`}" alt="" />
          <span>${idx === 0 ? "👑首席" : card.rarity}</span>
        </div>`;
      })
      .join("");

    containerEl.innerHTML = `
      <div class="cb-arena-grid">
        <div class="cb-arena-main">
          <div class="deb-phase-banner">
            <span>⚔️ 第一階段：論據歸類對決（第 ${s.idx + 1} / ${s.args.length} 張）</span>
            <button type="button" id="deb-retreat-btn" class="cb-retreat-btn">撤退</button>
          </div>

          <div class="deb-topic-mini">${esc(s.debate.subject)}・${esc(s.debate.topic)}</div>

          <div class="cb-hud-row">
            <div class="cb-hp-box is-player">
              <div class="cb-hp-label">🔥 我方辯論氣勢 <span>${s.hp}/${s.maxHp}</span></div>
              <div class="cb-hp-track"><div class="cb-hp-fill is-player" style="width:${hpPct}%"></div></div>
            </div>
            <div class="cb-hp-box">
              <div class="cb-hp-label">🏆 氣勢積分 <span>${s.score} 分 ・ Combo ×${s.combo}</span></div>
              <div class="cb-timer-bar" style="margin-top:4px;"><div class="cb-timer-fill" id="deb-timer-fill" style="width:${timePct}%"></div></div>
            </div>
          </div>

          <div class="cb-status-strip">
            <span class="cb-combo-pill">🔥 Combo ×${s.combo}</span>
            <span class="cb-timer-pill${isTimeStopped ? " is-stopped" : ""}" id="deb-timer-text">${isTimeStopped ? "⏸️ 時停中" : `⏱️ ${s.timeLeft.toFixed(1)}s`}</span>
          </div>

          ${buffs.length ? `<div class="cb-buff-row">${buffs.map((x) => `<span>${x}</span>`).join("")}</div>` : ""}

          <div class="deb-arg-card" draggable="true" id="deb-draggable-arg">
            <div class="deb-arg-badge">📜 請判斷此法理見解屬於哪一陣營？</div>
            <div class="deb-arg-text">「${esc(arg.text)}」</div>
            ${s.autoHint ? `<div class="cb-insight-hint">💡 法理關鍵提示：${esc(arg.hint)}</div>` : ""}
          </div>

          <div class="deb-sides-row">
            <button type="button" class="deb-side-btn is-practice" data-deb-side="practice">
              <div class="deb-side-avatar">🐻 🏛️ 實務派</div>
              <div class="deb-side-label">${esc(s.debate.practiceLabel)}</div>
            </button>
            <button type="button" class="deb-side-btn is-theory" data-deb-side="theory">
              <div class="deb-side-avatar">🐼 📚 學說派</div>
              <div class="deb-side-label">${esc(s.debate.theoryLabel)}</div>
            </button>
          </div>
        </div>

        <div class="cb-arena-side">
          <div class="cb-side-team-box">
            <div class="cb-side-team-title"><span>🃏 場邊智囊卡組</span><span>🍀提示 ${Math.round(s.bonus.luckHintChance * 100)}%</span></div>
            <div class="cb-side-cards-strip">${sideTeamHtml}</div>
            <div class="cb-side-bonus-pills">
              <span>⏱️+${s.bonus.extraTimeSec.toFixed(1)}s</span>
              <span>🍵減傷 ${Math.round(s.bonus.dmgReduce * 100)}%</span>
              ${s.bonus.isU01Leader ? `<span>🪙u01 +30%</span>` : ""}
              ${s.bonus.isU02Leader ? `<span>🎁u02 雙倍掉落</span>` : ""}
            </div>
          </div>
          ${
            ult
              ? `<button type="button" id="deb-ult-btn" class="cb-ult-btn${ultReady ? " is-ready" : ""}" ${ultReady ? "" : "disabled"}>
                  ⚡ ${esc(ult.name)}（能量 ${Math.min(s.ultCharge, s.ultNeed)} / ${s.ultNeed}）${ultReady ? " — 點擊發動！" : ""}
                </button>`
              : ""
          }
          <div class="cb-wrong-tip">${esc(s.lastFeedback || "💡 點擊實務派／學說派或拖曳論據卡歸類！")}</div>
        </div>
      </div>
    `;

    containerEl.querySelector("#deb-retreat-btn")?.addEventListener("click", () => {
      stopTimer();
      currentView = "lobby";
      render();
    });
    containerEl.querySelector("#deb-ult-btn")?.addEventListener("click", () => activateDebateUlt());

    const argEl = containerEl.querySelector("#deb-draggable-arg");
    argEl?.addEventListener("dragstart", (e) => e.dataTransfer?.setData("text/plain", "arg"));

    containerEl.querySelectorAll("[data-deb-side]").forEach((btn) => {
      btn.addEventListener("click", () => handleSidePick(btn.dataset.debSide));
      btn.addEventListener("dragover", (e) => {
        e.preventDefault();
        btn.classList.add("is-dragover");
      });
      btn.addEventListener("dragleave", () => btn.classList.remove("is-dragover"));
      btn.addEventListener("drop", (e) => {
        e.preventDefault();
        btn.classList.remove("is-dragover");
        handleSidePick(btn.dataset.debSide);
      });
    });

    startPhase1Timer();
  }

  function startPhase1Timer() {
    stopTimer();
    debateTimer = setInterval(() => {
      if (!session || currentView !== "phase1") return;
      if (Date.now() < timeStopUntil) return;
      session.timeLeft = Math.max(0, session.timeLeft - 0.1);
      const tEl = document.getElementById("deb-timer-text");
      const fEl = document.getElementById("deb-timer-fill");
      if (fEl) fEl.style.width = `${Math.max(0, Math.min(100, (session.timeLeft / session.maxTime) * 100))}%`;
      if (session.timeLeft <= 0) {
        if (!session.timedOutCurrent) {
          session.timedOutCurrent = true;
          session.timeoutCount += 1;
        }
        if (tEl) {
          tEl.textContent = "⏰ 已超時（本題扣評分，仍可作答）";
          tEl.classList.add("is-stopped");
        }
      } else if (tEl) {
        tEl.textContent = `⏱️ ${session.timeLeft.toFixed(1)}s`;
      }
    }, 100);
  }

  function activateDebateUlt() {
    if (!session) return;
    const cid = session.bonus.leaderCard?.id;
    const ult = DEBATE_ULTS[cid];
    if (!ult || session.ultCharge < session.ultNeed) return;
    session.ultCharge = 0;

    if (cid === "g46") {
      session.nextDmgMult = 1.3;
      const curArg = session.args[session.idx];
      showToast("👑 大法庭統一見解！自動揭露本張陣營並直接得分！", 2000);
      if (curArg) {
        handleSidePick(curArg.side);
        return;
      }
    } else if (cid === "g47") {
      const heal = Math.round(session.maxHp * 0.3);
      session.hp = Math.min(session.maxHp, session.hp + heal);
      session.shieldCharges += 1;
      showToast(`⚖️ 衡平法理護盾！回復 ${heal} 氣勢並獲得 1 次免傷護盾！`, 2000);
    } else if (cid === "g48") {
      session.insightTurns = Math.max(session.insightTurns, 2);
      session.autoHint = true;
      session.timeLeft += 4;
      showToast("🏆 榜首雙說洞悉！接下來 2 張顯示提示並延長 4 秒！", 2000);
    } else if (cid === "g49") {
      session.barrierTurns = 2;
      showToast("🌌 違憲審查結界！接下來 2 張答錯免扣血、不斷 Combo！", 2000);
    } else if (cid === "g50") {
      session.combo += 3;
      session.bestCombo = Math.max(session.bestCombo, session.combo);
      session.comboBoostTurns = 2;
      showToast("💍 雙熊默契辯護！Combo +3，接下來 2 張分數 +30%！", 2000);
    } else if (cid === "u01") {
      session.insightTurns = 3;
      session.autoHint = true;
      showToast("⚔️ 聖劍法理透視！接下來 3 張顯示提示＋分數 ×1.6！", 2200);
    } else if (cid === "u02") {
      timeStopUntil = Date.now() + 10000;
      showToast("🔮 星穹時停辯論！10 秒內倒數暫停＋Combo 分數翻倍！", 2200);
    }
    renderPhase1();
  }

  function handleSidePick(side) {
    if (!session) return;
    const s = session;
    const arg = s.args[s.idx];
    const isCorrect = side === arg.side;
    const isTimeStopped = Date.now() < timeStopUntil;

    if (isCorrect) {
      s.correctCount += 1;
      s.combo += 1;
      s.bestCombo = Math.max(s.bestCombo, s.combo);
      s.ultCharge += 1 + s.bonus.ultChargeBonus;

      let mult = 1 + Math.min(1.5, (s.combo - 1) * (0.15 + s.bonus.comboMultBonus));
      if (s.nextDmgMult > 1) {
        mult *= s.nextDmgMult;
        s.nextDmgMult = 1;
      }
      if (s.comboBoostTurns > 0) {
        mult *= 1.3;
        s.comboBoostTurns -= 1;
      }
      if (s.insightTurns > 0) {
        mult *= 1.6;
        s.insightTurns -= 1;
      }
      if (isTimeStopped) {
        mult *= 2.0;
        s.hp = Math.min(s.maxHp, s.hp + 8);
      }
      const pts = Math.round(s.bonus.baseScore * mult);
      s.score += pts;
      if (s.combo % 3 === 0 && s.bonus.healOnCombo3 > 0) {
        s.hp = Math.min(s.maxHp, s.hp + s.bonus.healOnCombo3);
      }
      s.lastFeedback = `✅ 歸類精準！+${pts} 氣勢分（${arg.hint}）`;
    } else {
      s.wrongCount += 1;
      s.wrongArgs.push(arg);
      const ansLabel = arg.side === "practice" ? "🏛️ 實務派" : "📚 學說派";
      if (s.barrierTurns > 0) {
        s.barrierTurns -= 1;
        s.lastFeedback = `🛡️ 結界發動！此論據屬於【${ansLabel}】（${arg.hint}）`;
      } else if (s.shieldCharges > 0) {
        s.shieldCharges -= 1;
        s.combo = 0;
        s.lastFeedback = `⚖️ 護盾抵銷傷害！此論據屬於【${ansLabel}】（${arg.hint}）`;
      } else {
        s.combo = 0;
        const dmg = Math.max(8, Math.round(22 * (1 - s.bonus.dmgReduce)));
        s.hp = Math.max(0, s.hp - dmg);
        s.lastFeedback = `❌ ${side === "timeout" ? "逾時！" : "歸類錯誤！"}應屬【${ansLabel}】（${arg.hint}）`;
      }
    }

    if (s.hp <= 0) {
      finishDebate(false);
      return;
    }

    s.idx += 1;
    if (s.idx >= s.args.length) {
      stopTimer();
      currentView = "phase2";
      render();
      return;
    }

    s.timeLeft = s.maxTime;
    s.timedOutCurrent = false;
    prepareArgHint();
    renderPhase1();
  }

  function renderPhase2() {
    if (!session) return;
    const s = session;
    const d = s.debate;

    if (!s.chosenStance) {
      containerEl.innerHTML = `
        <div class="deb-phase2-box">
          <div class="deb-phase-banner is-phase2">⚖️ 第二階段（決勝）：採納本文見解 × 邏輯一貫涵攝</div>
          <div class="deb-fact-panel">
            <div class="deb-fact-label">📋 司律二試案情設問</div>
            <div class="deb-fact-text">${esc(d.fact)}</div>
          </div>
          <p class="deb-p2-prompt">二試沒有唯一立場，重點是<strong>「採納後，涵攝與結論必須前後一貫」</strong>！請先選擇本題你要採納的本文見解：</p>
          <div class="deb-sides-row">
            <button type="button" class="deb-side-btn is-practice" data-choose-stance="practice">
              <div class="deb-side-avatar">🏛️ 採實務說</div>
              <div class="deb-side-label">${esc(d.practiceLabel)}</div>
            </button>
            <button type="button" class="deb-side-btn is-theory" data-choose-stance="theory">
              <div class="deb-side-avatar">📚 採學說見解</div>
              <div class="deb-side-label">${esc(d.theoryLabel)}</div>
            </button>
          </div>
        </div>
      `;
      containerEl.querySelectorAll("[data-choose-stance]").forEach((btn) => {
        btn.addEventListener("click", () => {
          s.chosenStance = btn.dataset.chooseStance;
          const pair = d.stances?.[s.chosenStance] || { correct: "", wrong: "" };
          s.stanceOptions = [
            { text: pair.correct, ok: true },
            { text: pair.wrong, ok: false },
          ].sort(() => Math.random() - 0.5);
          renderPhase2();
        });
      });
      return;
    }

    const stanceName = s.chosenStance === "practice" ? `🏛️ ${d.practiceLabel}` : `📚 ${d.theoryLabel}`;
    containerEl.innerHTML = `
      <div class="deb-phase2-box">
        <div class="deb-phase-banner is-phase2">⚖️ 你已採納【${esc(stanceName)}】— 請選出邏輯一貫的涵攝結論！</div>
        <div class="deb-fact-panel">
          <div class="deb-fact-text">${esc(d.fact)}</div>
        </div>
        <div class="deb-conclusion-list">
          ${s.stanceOptions
            .map(
              (opt, i) => `
            <button type="button" class="deb-conclusion-btn" data-conc-idx="${i}">
              <span class="cb-bucket-idx">${i === 0 ? "A" : "B"}</span>
              <span>${esc(opt.text)}</span>
            </button>`
            )
            .join("")}
        </div>
      </div>
    `;

    containerEl.querySelectorAll("[data-conc-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = s.stanceOptions[Number(btn.dataset.concIdx)];
        s.stanceConsistent = Boolean(picked?.ok);
        if (s.stanceConsistent) s.score += 50;
        finishDebate(true);
      });
    });
  }

  function finishDebate(victory) {
    stopTimer();
    const s = session;
    const st = getState();
    const db = ensureDebateState();
    const props = getQuizProps() || [];
    const basicProps = props.filter((p) => ["eliminate", "hint", "shield"].includes(p.id));
    const rareProps = props.filter((p) => !["eliminate", "hint", "shield"].includes(p.id));
    const pickRand = (arr) => (arr.length ? arr[Math.floor(Math.random() * arr.length)] : props[0]);

    let stars = 0;
    let coinGain = 0;
    const propGains = [];
    let u02Doubled = false;

    if (victory) {
      stars = s.stanceConsistent && s.wrongCount <= 1 ? 3 : s.stanceConsistent || s.wrongCount <= 2 ? 2 : 1;
      const prev = db.cleared[s.debate.id] || { stars: 0, bestScore: 0 };
      const isFirstClear = prev.stars === 0;
      const isFirstThreeStar = prev.stars < 3 && stars === 3;

      db.cleared[s.debate.id] = {
        stars: Math.max(prev.stars, stars),
        bestScore: Math.max(prev.bestScore || 0, s.score),
      };

      if (!st.props) st.props = {};
      if (isFirstClear) {
        coinGain += 220;
        for (let i = 0; i < 2; i++) {
          const p = pickRand(basicProps);
          if (p) {
            st.props[p.id] = (st.props[p.id] || 0) + 1;
            propGains.push(p.name || p.id);
          }
        }
      }
      if (isFirstThreeStar) {
        coinGain += 300;
        const p = pickRand(rareProps.length ? rareProps : basicProps);
        if (p) {
          st.props[p.id] = (st.props[p.id] || 0) + 1;
          propGains.push(p.name || p.id);
        }
      }
      if (!isFirstClear && !isFirstThreeStar) {
        const td = todayKey();
        if (db.dailyRewards.date !== td) db.dailyRewards = { date: td, count: 0 };
        if (db.dailyRewards.count < 3) {
          db.dailyRewards.count += 1;
          coinGain += 80;
          const p = pickRand(basicProps);
          if (p) {
            st.props[p.id] = (st.props[p.id] || 0) + 1;
            propGains.push(p.name || p.id);
          }
        }
      }

      if (s.bonus.isU01Leader && coinGain > 0) {
        coinGain = Math.round(coinGain * 1.3);
      }
      if (s.bonus.isU02Leader && propGains.length > 0 && Math.random() < 0.25) {
        u02Doubled = true;
        const extra = pickRand(basicProps);
        if (extra) {
          st.props[extra.id] = (st.props[extra.id] || 0) + 1;
          propGains.push(`${extra.name || extra.id}（星穹雙倍）`);
        }
      }

      st.coins = (st.coins || 0) + coinGain;
      saveState();
      renderMain();
    }

    s.result = { victory, stars, coinGain, propGains, u02Doubled };
    currentView = "result";
    render();
  }

  function renderResult() {
    if (!session?.result) return;
    const s = session;
    const d = s.debate;
    const sum = d.summary || {};
    const { victory, stars, coinGain, propGains } = s.result;
    const lawTags = renderLawPillsHtml(sum.lawRefs || []);

    const stepsHtml =
      Array.isArray(d.solutionSteps) && d.solutionSteps.length
        ? `<div class="deb-solution-steps">
            <h5>🗺️ 詳解完整推論脈絡（點擊法條可展開全文）</h5>
            <ol>${d.solutionSteps.map((st) => `<li>${renderClickableLawHtml(st)}</li>`).join("")}</ol>
          </div>`
        : "";

    containerEl.innerHTML = `
      <div class="cb-result-grid">
        <div class="cb-result-box">
          <div class="cb-result-title">${victory ? `🏆 大辯論勝訴！ ${"★".repeat(stars)}${"☆".repeat(3 - stars)}` : "💥 辯論氣勢耗盡，再接再厲！"}</div>
          <div class="cb-result-stats">
            論據歸類 ${s.correctCount}/${s.args.length} 正確 ・ 最高 Combo ×${s.bestCombo} ・ 本文涵攝：${
              s.stanceConsistent ? "✅ 邏輯一貫（+50分）" : "❌ 自相矛盾"
            }
          </div>
          ${
            victory
              ? `<div class="cb-result-rewards">
                  ${coinGain > 0 ? `<span>🪙 熊幣 +${coinGain}${s.bonus.isU01Leader ? "（u01 +30%）" : ""}</span>` : ""}
                  ${propGains.length ? `<span>🎁 日常答題道具：${propGains.map((n) => `<strong>${esc(n)}</strong>`).join("、")}</span>` : ""}
                </div>`
              : ""
          }
          <div class="cb-result-actions">
            <button type="button" id="deb-retry-btn" class="secondary-btn">🔄 再辯一場</button>
            <button type="button" id="deb-back-btn" class="primary-btn">🗺️ 返回二試爭議大廳</button>
          </div>
        </div>

        <div class="deb-summary-card">
          <h4>📖 考前速記對照表：${esc(d.topic)}</h4>
          <div class="deb-sum-row"><strong>🏛️ 實務見解：</strong>${esc(d.practiceLabel)}（${esc(sum.practiceRef || "實務通說")}）</div>
          <div class="deb-sum-row"><strong>📚 學說見解：</strong>${esc(d.theoryLabel)}（${esc(sum.theoryRef || "")}）</div>
          <div class="deb-sum-row is-takeaway"><strong>💡 考場一句話：</strong>${renderClickableLawHtml(sum.takeaway || "")}</div>
          ${lawTags}
          ${stepsHtml}
          <button type="button" id="deb-open-fjud-btn" class="secondary-btn deb-fjud-btn">
            🔍 複製案號並開啟司法院裁判書系統查閱原文
          </button>
        </div>
      </div>
    `;

    containerEl.querySelector("#deb-open-fjud-btn")?.addEventListener("click", async () => {
      const refText = sum.practiceRef || d.topic;
      try {
        await navigator.clipboard.writeText(refText);
        showToast(`📋 已複製「${refText}」！進入頁面直接貼上即可搜尋`, 3200);
      } catch {
        showToast(`🔍 即將開啟司法院系統，請搜尋：${refText}`, 3200);
      }
      window.open(sum.practiceRefUrl || FJUD_URL, "_blank", "noopener,noreferrer");
    });

    containerEl.querySelector("#deb-retry-btn")?.addEventListener("click", () => startDebate(d));
    containerEl.querySelector("#deb-back-btn")?.addEventListener("click", () => {
      currentView = "lobby";
      render();
    });
  }

  // ===== 📜 Full Exam Case Mode (v76: Blind-Test No-Spoiler + Multi-Route Logical Consistency Grading) =====
  function startFullCase(fullCase, allDebates) {
    const subs = (fullCase.subStageIds || [])
      .map((id) => allDebates.find((d) => d.id === id))
      .filter(Boolean);
    if (!subs.length) {
      showToast("⚠️ 找不到對應小題資料", 2000);
      return;
    }
    fullCaseSession = {
      fullCase,
      subs,
      subIdx: 0,
      step: "verdict", // "verdict" | "claims" | "issue_yn" | "issue_reason" | "review" | "done"
      issueIdx: 0,
      selectedClaims: new Set(),
      curAnswers: { verdictIdx: -1, route: "A", claims: [], issues: [] },
      subReports: [], // graded report per sub-question
      totalChecks: 0,
      correctChecks: 0,
      bonus: getTeamBonuses(),
    };
    currentView = "fullcase";
    render();
  }

  function gradeCurrentSubQuestion(curSub, ans) {
    const chain = curSub?.reasoningChain;
    const rows = [];
    const draftParts = [];
    let checks = 0;
    let ok = 0;
    if (!chain) return { rows, draftParts, checks, ok, route: "A", routeName: "" };

    // Step 1: Verdict & Route
    const vOpt = chain.verdict.options[ans.verdictIdx];
    const route = vOpt?.route || "WRONG";
    const evalRoute = route === "A" || route === "B" ? route : "A";
    checks += 1;
    const vOk = route === "A" || route === "B";
    if (vOk) ok += 1;
    rows.push({
      label: "Step 1｜結論立場",
      picked: vOpt?.text || "未作答",
      ok: vOk,
      partial: false,
      note: vOk ? `✅ 採納【${vOpt.routeName}】— ${vOpt.why}` : `❌ ${vOpt?.why || "結論方向有誤"}`,
    });
    draftParts.push({
      tag: "立場結論",
      text: `管見以為，本小題應認：「${vOpt?.text || "（未作答）"}」。`,
      status: vOk ? "ok" : "err",
      comment: vOk ? `能自圓其說（採${vOpt.routeName}）` : `結論有誤：${vOpt?.why || ""}`,
    });

    // Step 2: Claims — fractional scoring + per-option why breakdown!
    const cOpts = chain.claims.options || [];
    const pickedSet = new Set(ans.claims || []);
    const expectedIdxs = cOpts.map((o, i) => ((o.validFor || []).includes(evalRoute) ? i : -1)).filter((i) => i >= 0);
    let claimHit = 0;
    let claimWrongPick = 0;
    const claimDetails = cOpts.map((o, i) => {
      const shouldPick = expectedIdxs.includes(i);
      const didPick = pickedSet.has(i);
      if (shouldPick && didPick) {
        claimHit += 1;
        return { status: "ok", icon: "✅", label: `${o.text}（已命中）`, why: o.why || "" };
      }
      if (shouldPick && !didPick) {
        return { status: "miss", icon: "❌", label: `${o.text}（漏選）`, why: o.why || "" };
      }
      if (!shouldPick && didPick) {
        claimWrongPick += 1;
        return { status: "err", icon: "⚠️", label: `${o.text}（誤選）`, why: o.why || "" };
      }
      return { status: "skip", icon: "➖", label: `${o.text}（正確排除）`, why: o.why || "" };
    });
    const denom = Math.max(1, expectedIdxs.length);
    const claimScoreRatio = Math.max(0, (claimHit - claimWrongPick * 0.5) / denom);
    checks += 1;
    ok += Number(claimScoreRatio.toFixed(2));
    const cFullOk = claimHit === expectedIdxs.length && claimWrongPick === 0;
    const pickedNames = Array.from(pickedSet).map((i) => cOpts[i]?.text?.split("（")[0] || "").join("、") || "未勾選";
    rows.push({
      label: `Step 2｜請求權基礎（命中 ${claimHit}/${expectedIdxs.length}${claimWrongPick ? `・誤選 ${claimWrongPick}` : ""}）`,
      picked: pickedNames,
      ok: cFullOk,
      partial: !cFullOk && claimScoreRatio > 0,
      claimDetails,
      note: cFullOk ? "✅ 本路線必備請求權與核心條文全數命中！" : "請詳閱下方逐條說明，確認漏選或誤選之法條理由：",
    });
    draftParts.push({
      tag: "請求權基礎",
      text: `本小題核心請求權與條文為：${pickedNames}。`,
      status: cFullOk ? "ok" : claimScoreRatio > 0 ? "partial" : "err",
      comment: cFullOk
        ? "法條援引完整正確"
        : `命中 ${claimHit}/${expectedIdxs.length} 條${claimWrongPick ? `，誤選 ${claimWrongPick} 個混淆項` : ""}`,
    });

    // Step 3: Issues — independent validity (partial credit even if Step 1 was WRONG!) + route consistency
    (chain.issues || []).forEach((iss, idx) => {
      const uIss = ans.issues[idx] || {};
      const rOpt = iss.reasons?.[uIss.reasonIdx];
      const validRoutesForThisIssue = ["A", "B"].filter((rt) => {
        const expYn = iss.validYn?.[rt];
        return expYn && uIss.yn === expYn && rOpt && (rOpt.validFor || []).includes(rt);
      });

      const matchesChosenRoute = validRoutesForThisIssue.includes(evalRoute) && vOk;
      const isSelfConsistentValidView = validRoutesForThisIssue.length > 0;

      checks += 1;
      if (matchesChosenRoute) {
        ok += 1;
      } else if (isSelfConsistentValidView) {
        ok += 0.5; // Independent partial credit!
      }

      const expYnForEval = iss.validYn?.[evalRoute] || "yes";
      const bestReason = iss.reasons?.find((x) => (x.validFor || []).includes(evalRoute));
      let note = "";
      let draftStatus = "err";
      let draftComment = "";
      if (matchesChosenRoute) {
        note = `✅ 與您所選路線邏輯完全一貫！${rOpt?.why || ""}`;
        draftStatus = "ok";
        draftComment = `能自圓其說（與立場一貫）`;
      } else if (isSelfConsistentValidView) {
        const matchedLabel = validRoutesForThisIssue.includes("B") ? "學說／另一見解" : "實務見解";
        note = `⚠️ 本爭點您採【${matchedLabel}】之論證本身能自圓其說（給予半對／部分分數！），惟與您 Step 1 結論未完全一致。${rOpt?.why || ""}`;
        draftStatus = "partial";
        draftComment = `此段論述能自圓其說（符合${matchedLabel}，給部分分數），但與 Step 1 立場有落差`;
      } else {
        note = `❌ 此段推論有誤！依本路線應判斷「${expYnForEval === "yes" ? "是" : "否"}」，並採理由：「${bestReason?.text || ""}」`;
        draftStatus = "err";
        draftComment = `邏輯有誤：${rOpt?.why || "與法理要件不符"}`;
      }

      rows.push({
        label: `Step 3｜${iss.title}`,
        picked: `判斷：${uIss.yn === "yes" ? "是" : "否"} ／ 理由：${rOpt?.text || "未作答"}`,
        ok: matchesChosenRoute,
        partial: !matchesChosenRoute && isSelfConsistentValidView,
        note,
      });
      draftParts.push({
        tag: iss.title,
        text: `就「${iss.title}」，應採「${uIss.yn === "yes" ? "肯定" : "否定"}」見解，理由在於：${rOpt?.text || "（未作答）"}`,
        status: draftStatus,
        comment: draftComment,
      });
    });

    return { rows, draftParts, checks, ok: Number(ok.toFixed(1)), route, routeName: vOpt?.routeName || "" };
  }

  function renderStructuredSolutionHtml(curSub, route) {
    const ss = curSub?.reasoningChain?.structuredSolution;
    if (!ss) {
      return `<div class="deb-solution-steps"><ol>${(curSub?.solutionSteps || []).map((x) => `<li>${renderClickableLawHtml(x)}</li>`).join("")}</ol></div>`;
    }
    const premiseHtml = (ss.premise || []).length
      ? `<div class="deb-ss-block"><h5>📌 一、前提事實與無爭議要件</h5><ol>${ss.premise.map((x) => `<li>${renderClickableLawHtml(x)}</li>`).join("")}</ol></div>`
      : "";
    const viewsHtml = (ss.views || []).length
      ? `<div class="deb-ss-block"><h5>⚖️ 二、各派見解忠實併陳（實務 vs 學說）</h5>${ss.views
          .map((v) => `<div class="deb-ss-view"><strong>${esc(v.label)}：</strong>${renderClickableLawHtml(v.content)}</div>`)
          .join("")}</div>`
      : "";
    const myOp = ss.myOpinionByRoute?.[route] || ss.myOpinionByRoute?.A || "";
    const opHtml = myOp
      ? `<div class="deb-ss-block is-opinion"><h5>✍️ 三、參考「管見以為」示範結語</h5><div>${renderClickableLawHtml(myOp)}</div></div>`
      : "";
    return `${premiseHtml}${viewsHtml}${opHtml}`;
  }

  function renderFullCaseView() {
    if (!fullCaseSession) return;
    const fc = fullCaseSession;
    const curSub = fc.subs[fc.subIdx];
    const chain = curSub?.reasoningChain;
    const fullFactHtml = esc(fc.fullCase.fullFact).replace(/\n/g, "<br/>");
    const qPrompt = curSub?.questionPrompt || curSub?.caseGroup || `第 ${fc.subIdx + 1} 小題`;

    let rightHtml = "";
    if (fc.step === "done") {
      const ratio = fc.totalChecks > 0 ? fc.correctChecks / fc.totalChecks : 1;
      const simScore = Math.round(ratio * 75);
      const stars = ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1;
      rightHtml = `
        <div class="cb-result-box">
          <div class="cb-result-title">🏆 完整大題盲測總結算！ ${"★".repeat(stars)}${"☆".repeat(3 - stars)}</div>
          <div class="cb-result-stats">模擬配分：<strong>${simScore} / 75 分</strong>（全大題邏輯一貫命中 ${fc.correctChecks}/${fc.totalChecks}）</div>
          <div class="cb-result-rewards">
            <span>🪙 熊幣 +${fc.coinGain || 0}</span>
            ${fc.propGain ? `<span>🎁 日常答題道具：<strong>${esc(fc.propGain)}</strong></span>` : ""}
          </div>
          ${fc.subs
            .map(
              (sub, i) => `
            <div class="deb-summary-card" style="margin-top:6px;">
              <h4>${esc(sub.caseGroup || `第${i + 1}小題`)}：${esc(sub.topic)}</h4>
              <div class="deb-sum-row is-takeaway">💡 ${renderClickableLawHtml(sub.summary?.takeaway || "")}</div>
              ${renderLawPillsHtml(sub.summary?.lawRefs || [])}
              <div class="deb-solution-steps"><ol>${(sub.solutionSteps || []).map((x) => `<li>${renderClickableLawHtml(x)}</li>`).join("")}</ol></div>
            </div>`
            )
            .join("")}
          <div class="cb-result-actions">
            <button type="button" id="fc-back-btn" class="primary-btn">🗺️ 返回二試大廳</button>
          </div>
        </div>
      `;
    } else if (fc.step === "verdict" && chain?.verdict) {
      rightHtml = `
        <div class="deb-phase-banner is-phase2">
          <span>📜 第 ${fc.subIdx + 1} / ${fc.subs.length} 小題・Step 1：結論立場（盲測不破梗）</span>
          <button type="button" id="fc-exit-btn" class="cb-retreat-btn">離開</button>
        </div>
        <div class="deb-fact-panel"><div class="deb-fact-text">${esc(qPrompt)}</div></div>
        <p class="deb-p2-prompt"><strong>${esc(chain.verdict.question)}</strong><br/><span style="font-size:0.78rem;color:#64748b;">（提示：實務說與學說路線皆可選擇，只要後續推論邏輯一貫即可滿分！）</span></p>
        <div class="deb-conclusion-list">
          ${chain.verdict.options
            .map(
              (opt, i) => `
            <button type="button" class="deb-conclusion-btn" data-fc-verdict="${i}">
              <span class="cb-bucket-idx">${i + 1}</span>
              <span>${esc(opt.text)}</span>
            </button>`
            )
            .join("")}
        </div>
      `;
    } else if (fc.step === "claims" && chain?.claims) {
      rightHtml = `
        <div class="deb-phase-banner is-phase2">
          <span>📜 第 ${fc.subIdx + 1} / ${fc.subs.length} 小題・Step 2：挑選請求權基礎（複選）</span>
          <button type="button" id="fc-exit-btn" class="cb-retreat-btn">離開</button>
        </div>
        <div class="deb-fact-panel"><div class="deb-fact-text">${esc(qPrompt)}</div></div>
        <p class="deb-p2-prompt"><strong>${esc(chain.claims.question)}</strong></p>
        <div class="deb-conclusion-list">
          ${chain.claims.options
            .map((opt, i) => {
              const checked = fc.selectedClaims.has(i);
              return `
                <button type="button" class="deb-conclusion-btn${checked ? " is-selected" : ""}" data-fc-claim="${i}">
                  <span class="cb-bucket-idx">${checked ? "✓" : "○"}</span>
                  <span>${esc(opt.text)}</span>
                </button>`;
            })
            .join("")}
        </div>
        <button type="button" id="fc-submit-claims-btn" class="primary-btn" style="margin-top:6px;">➡️ 下一步：進入爭點涵攝</button>
      `;
    } else if (fc.step === "issue_yn" && chain?.issues?.[fc.issueIdx]) {
      const iss = chain.issues[fc.issueIdx];
      rightHtml = `
        <div class="deb-phase-banner is-phase2">
          <span>🔍 Step 3（爭點 ${fc.issueIdx + 1}/${chain.issues.length}）：判斷是／否</span>
          <button type="button" id="fc-exit-btn" class="cb-retreat-btn">離開</button>
        </div>
        <div class="deb-topic-title" style="font-size:1.02rem;">${esc(iss.title)}</div>
        <p class="deb-p2-prompt">${esc(iss.ynQuestion)}</p>
        <div class="deb-sides-row">
          <button type="button" class="deb-side-btn is-practice" data-fc-yn="yes"><div class="deb-side-avatar">⭕ 是（肯定）</div></button>
          <button type="button" class="deb-side-btn is-theory" data-fc-yn="no"><div class="deb-side-avatar">❌ 否（否定）</div></button>
        </div>
      `;
    } else if (fc.step === "issue_reason" && chain?.issues?.[fc.issueIdx]) {
      const iss = chain.issues[fc.issueIdx];
      rightHtml = `
        <div class="deb-phase-banner is-phase2">
          <span>🔍 Step 3（爭點 ${fc.issueIdx + 1}/${chain.issues.length}）：選擇與立場一致之理由</span>
          <button type="button" id="fc-exit-btn" class="cb-retreat-btn">離開</button>
        </div>
        <div class="deb-topic-title" style="font-size:1rem;">${esc(iss.title)}</div>
        <p class="deb-p2-prompt"><strong>${esc(iss.reasonQuestion)}</strong></p>
        <div class="deb-conclusion-list">
          ${iss.reasons
            .map(
              (r, i) => `
            <button type="button" class="deb-conclusion-btn" data-fc-reason="${i}">
              <span class="cb-bucket-idx">${String.fromCharCode(65 + i)}</span>
              <span>${esc(r.text)}</span>
            </button>`
            )
            .join("")}
        </div>
      `;
    } else {
      const report = fc.subReports[fc.subIdx] || { rows: [], draftParts: [], checks: 0, ok: 0, route: "A", routeName: "" };
      const sum = curSub.summary || {};
      const draftHtml = (report.draftParts || [])
        .map(
          (p) => `
          <div class="deb-draft-seg is-${p.status}">
            <div class="deb-draft-text">${renderClickableLawHtml(p.text)}</div>
            <div class="deb-draft-comment">${p.status === "ok" ? "✅" : p.status === "partial" ? "⚠️" : "❌"} ${esc(p.comment)}</div>
          </div>`
        )
        .join("");

      rightHtml = `
        <div class="deb-phase-banner">
          <span>📋 第 ${fc.subIdx + 1} / ${fc.subs.length} 小題・盲測批改結果（得分 ${report.ok} / ${report.checks}）</span>
        </div>

        <div class="deb-draft-box">
          <h4>✍️ 依你作答拼湊的「管見以為」論述（逐句診斷）</h4>
          ${draftHtml}
        </div>

        <div class="deb-diag-list">
          ${report.rows
            .map(
              (r) => `
            <div class="deb-diag-item${r.ok ? " is-ok" : r.partial ? " is-partial" : " is-err"}">
              <div class="deb-diag-head">${esc(r.label)}</div>
              <div class="deb-diag-picked">你的選擇：${esc(r.picked)}</div>
              <div class="deb-diag-note">${renderClickableLawHtml(r.note)}</div>
              ${
                Array.isArray(r.claimDetails)
                  ? `<div class="deb-claim-details">${r.claimDetails
                      .map(
                        (cd) =>
                          `<div class="deb-claim-row is-${cd.status}"><span>${cd.icon} <strong>${renderClickableLawHtml(cd.label)}</strong></span><div class="deb-claim-why">${renderClickableLawHtml(cd.why)}</div></div>`
                      )
                      .join("")}</div>`
                  : ""
              }
            </div>`
            )
            .join("")}
        </div>

        <div class="deb-summary-card">
          <h4>🗺️ ${esc(curSub.caseGroup || "")} 完整詳解（多派見解併陳・點擊法條展開全文）</h4>
          <div class="deb-sum-row is-takeaway"><strong>💡 考場一句話：</strong>${renderClickableLawHtml(sum.takeaway || "")}</div>
          ${renderLawPillsHtml(sum.lawRefs || [])}
          ${renderStructuredSolutionHtml(curSub, report.route)}
          <button type="button" id="fc-next-btn" class="primary-btn" style="margin-top:8px;">
            ${fc.subIdx + 1 < fc.subs.length ? "➡️ 繼續下一小題" : "🏆 查看本大題總結算"}
          </button>
        </div>
      `;
    }

    containerEl.innerHTML = `
      <div class="fc-split-grid">
        <div class="fc-fact-pane">
          <div class="fc-fact-header">📜 ${esc(fc.fullCase.title)}（完整原題）</div>
          <div class="fc-fact-body">${fullFactHtml}</div>
        </div>
        <div class="fc-work-pane">${rightHtml}</div>
      </div>
    `;

    containerEl.querySelector("#fc-exit-btn")?.addEventListener("click", () => {
      currentView = "lobby";
      render();
    });
    containerEl.querySelector("#fc-back-btn")?.addEventListener("click", () => {
      currentView = "lobby";
      render();
    });

    // Blind-test: record choice and advance immediately without spoiling!
    containerEl.querySelectorAll("[data-fc-verdict]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.fcVerdict);
        const opt = chain.verdict.options[idx];
        fc.curAnswers.verdictIdx = idx;
        fc.curAnswers.route = opt?.route || "WRONG";
        fc.selectedClaims = new Set();
        fc.step = "claims";
        renderFullCaseView();
      });
    });

    containerEl.querySelectorAll("[data-fc-claim]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.fcClaim);
        if (fc.selectedClaims.has(i)) fc.selectedClaims.delete(i);
        else fc.selectedClaims.add(i);
        renderFullCaseView();
      });
    });

    containerEl.querySelector("#fc-submit-claims-btn")?.addEventListener("click", () => {
      fc.curAnswers.claims = Array.from(fc.selectedClaims);
      fc.curAnswers.issues = [];
      fc.issueIdx = 0;
      fc.step = chain.issues?.length ? "issue_yn" : "review";
      if (fc.step === "review") {
        const rep = gradeCurrentSubQuestion(curSub, fc.curAnswers);
        fc.subReports[fc.subIdx] = rep;
        fc.totalChecks += rep.checks;
        fc.correctChecks += rep.ok;
      }
      renderFullCaseView();
    });

    containerEl.querySelectorAll("[data-fc-yn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        fc.curAnswers.issues[fc.issueIdx] = { yn: btn.dataset.fcYn, reasonIdx: -1 };
        fc.step = "issue_reason";
        renderFullCaseView();
      });
    });

    containerEl.querySelectorAll("[data-fc-reason]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.fcReason);
        if (!fc.curAnswers.issues[fc.issueIdx]) fc.curAnswers.issues[fc.issueIdx] = {};
        fc.curAnswers.issues[fc.issueIdx].reasonIdx = idx;
        if (fc.issueIdx + 1 < chain.issues.length) {
          fc.issueIdx += 1;
          fc.step = "issue_yn";
        } else {
          const rep = gradeCurrentSubQuestion(curSub, fc.curAnswers);
          fc.subReports[fc.subIdx] = rep;
          fc.totalChecks += rep.checks;
          fc.correctChecks += rep.ok;
          fc.step = "review";
        }
        renderFullCaseView();
      });
    });

    containerEl.querySelector("#fc-next-btn")?.addEventListener("click", () => {
      if (fc.subIdx + 1 < fc.subs.length) {
        fc.subIdx += 1;
        fc.step = "verdict";
        fc.issueIdx = 0;
        fc.selectedClaims = new Set();
        fc.curAnswers = { verdictIdx: -1, route: "A", claims: [], issues: [] };
        renderFullCaseView();
      } else {
        const ratio = fc.totalChecks > 0 ? fc.correctChecks / fc.totalChecks : 1;
        const stars = ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1;
        const st = getState();
        const db = ensureDebateState();
        const prev = db.cleared[fc.fullCase.id] || { stars: 0 };
        db.cleared[fc.fullCase.id] = { stars: Math.max(prev.stars, stars) };
        let coins = prev.stars === 0 ? 350 : 120;
        if (fc.bonus.isU01Leader) coins = Math.round(coins * 1.3);
        st.coins = (st.coins || 0) + coins;
        const props = getQuizProps() || [];
        const p = props[Math.floor(Math.random() * props.length)];
        if (p) {
          if (!st.props) st.props = {};
          st.props[p.id] = (st.props[p.id] || 0) + 1;
          fc.propGain = p.name || p.id;
        }
        fc.coinGain = coins;
        saveState();
        renderMain();
        fc.step = "done";
        renderFullCaseView();
      }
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
