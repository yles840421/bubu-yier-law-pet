// ⚖️ 法庭攻防：即時分流對決（15 科司律關卡 × 52 張卡牌支援 × SSR/UR 主動大招）

const SSR_UR_ULTS = {
  g46: { name: "法槌震懾", desc: "立刻對關主造成 18 點直接傷害，並讓下一題傷害 ×1.3", chargeNeed: 4 },
  g47: { name: "天平治癒", desc: "立刻回復玩家 25% HP，並獲得 1 次答錯免扣血護盾", chargeNeed: 4 },
  g48: { name: "榜首直覺", desc: "立刻排除本題 1 個錯誤分流區，並延長本題時間 +4 秒", chargeNeed: 4 },
  g49: { name: "合憲結界", desc: "接下來 2 題內答錯不扣血、不斷 Combo", chargeNeed: 4 },
  g50: { name: "默契連擊", desc: "立刻讓目前 Combo +3，且接下來 2 題連擊傷害 +25%", chargeNeed: 4 },
  u01: { name: "聖劍法理透視（究極）", desc: "接下來 3 題直接高亮顯示法條要件提示＋傷害 ×1.6", chargeNeed: 5 },
  u02: { name: "星穹時停領域（究極）", desc: "10 秒內倒數完全暫停＋Combo 傷害 ×2.0＋答對額外回血", chargeNeed: 5 },
};

const TRAIT_ICON = { 專注: "🎯", 體力: "💪", 療癒: "🍵", 靈感: "💡", 幸運: "🍀" };

let stagesCache = null;
let battleTimer = null;
let timeStopUntil = 0;

export function initCourtBattle({
  getState,
  saveState,
  renderMain,
  showToast,
  getGachaCards,
  getCardEffectiveStats,
  getQuizProps,
  todayKey,
}) {
  const modal = document.getElementById("court-battle-modal");
  const openBtn = document.getElementById("open-court-battle-btn");
  const closeBtn = document.getElementById("close-court-battle-modal");
  const bodyEl = document.getElementById("court-battle-body");
  if (!modal || !bodyEl) return;

  let currentView = "map"; // "map" | "team" | "battle" | "result"
  let activeStage = null;
  let battle = null;

  function ensureCbState() {
    const st = getState();
    if (!st.courtBattle || typeof st.courtBattle !== "object") {
      st.courtBattle = {
        cleared: {},
        team: [null, null, null, null],
        dailyRewards: { date: "", count: 0 },
      };
    }
    if (!st.courtBattle.cleared) st.courtBattle.cleared = {};
    if (!Array.isArray(st.courtBattle.team) || st.courtBattle.team.length !== 4) {
      st.courtBattle.team = [null, null, null, null];
    }
    if (!st.courtBattle.dailyRewards) st.courtBattle.dailyRewards = { date: "", count: 0 };
    return st.courtBattle;
  }

  async function ensureStagesLoaded() {
    if (stagesCache) return stagesCache;
    const res = await fetch("data/court_battle_stages.json?v=69");
    if (!res.ok) throw new Error("無法載入法庭攻防關卡資料");
    const json = await res.json();
    stagesCache = json.stages || [];
    return stagesCache;
  }

  function autoFillTeamIfEmpty() {
    const cb = ensureCbState();
    if (cb.team.some(Boolean)) return;
    const st = getState();
    const owned = st.gacha?.owned || {};
    const cards = (getGachaCards() || []).filter((c) => (owned[c.id] || 0) > 0);
    if (!cards.length) return;
    const rank = { UR: 5, SSR: 4, SR: 3, R: 2, N: 1 };
    cards.sort((a, b) => (rank[b.rarity] || 0) - (rank[a.rarity] || 0));
    cb.team = [cards[0]?.id || null, cards[1]?.id || null, cards[2]?.id || null, cards[3]?.id || null];
  }

  function getTeamBonuses() {
    const cb = ensureCbState();
    const st = getState();
    const owned = st.gacha?.owned || {};
    const allCards = getGachaCards() || [];
    const traitCounts = { 專注: 0, 體力: 0, 療癒: 0, 靈感: 0, 幸運: 0 };
    let totalStar = 0;
    let leaderCard = null;

    cb.team.forEach((cid, idx) => {
      if (!cid) return;
      const card = allCards.find((c) => c.id === cid);
      if (!card) return;
      const cnt = owned[cid] || 1;
      const eff = getCardEffectiveStats(cid, card.rarity, cnt);
      totalStar += eff.star || 1;
      (eff.tags || []).forEach((t) => {
        if (traitCounts[t] !== undefined) traitCounts[t] += 1;
      });
      if (idx === 0) leaderCard = { ...card, star: eff.star || 1, ult: SSR_UR_ULTS[cid] || null };
    });

    return {
      leaderCard,
      traitCounts,
      extraTimeSec: Math.min(5, traitCounts["專注"] * 1.5),
      maxHp: 100 + traitCounts["體力"] * 15 + Math.floor(totalStar * 1.5),
      baseAtk: 14 + traitCounts["體力"] * 2 + Math.floor(totalStar * 0.5),
      healOnCombo3: traitCounts["療癒"] * 5,
      dmgReduce: Math.min(0.45, traitCounts["療癒"] * 0.12),
      luckHintChance: Math.min(0.6, traitCounts["幸運"] * 0.18),
      comboMultBonus: traitCounts["靈感"] * 0.08,
      ultChargeBonus: traitCounts["靈感"] >= 2 ? 1 : 0,
    };
  }

  function stopBattleLoop() {
    if (battleTimer) {
      clearInterval(battleTimer);
      battleTimer = null;
    }
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function render() {
    stopBattleLoop();
    if (currentView === "map") await renderMapView();
    else if (currentView === "team") renderTeamView();
    else if (currentView === "battle") renderBattleView();
    else if (currentView === "result") renderResultView();
  }

  async function renderMapView() {
    bodyEl.innerHTML = `<div class="cb-loading">⚖️ 載入 15 科司律法庭關卡中…</div>`;
    try {
      const stages = await ensureStagesLoaded();
      autoFillTeamIfEmpty();
      const cb = ensureCbState();
      const bonus = getTeamBonuses();
      const totalStars = Object.values(cb.cleared).reduce((acc, v) => acc + (v?.stars || 0), 0);
      const maxStars = stages.length * 3;
      const leaderHtml = bonus.leaderCard
        ? `<span>👑 隊長：<strong>${escapeHtml(bonus.leaderCard.name || bonus.leaderCard.id)}</strong>${
            bonus.leaderCard.ult ? ` <em class="cb-ult-pill">⚡ ${bonus.leaderCard.ult.name}</em>` : ""
          }</span>`
        : `<span>尚未編組隊伍（可直接應戰，或編隊享卡牌加成）</span>`;

      const stagesHtml = stages
        .map((s) => {
          const rec = cb.cleared[s.id];
          const stars = rec?.stars || 0;
          const starStr = "★".repeat(stars) + "☆".repeat(3 - stars);
          return `
            <button type="button" class="cb-stage-card${stars >= 3 ? " is-perfect" : stars > 0 ? " is-cleared" : ""}" data-cb-stage="${s.id}">
              <div class="cb-stage-top">
                <span class="cb-stage-num">第 ${s.order} 關</span>
                <span class="cb-stage-stars">${starStr}</span>
              </div>
              <div class="cb-stage-sub">${s.icon} ${escapeHtml(s.subject)}</div>
              <div class="cb-stage-title">${escapeHtml(s.title)}</div>
              <div class="cb-stage-buckets">${s.buckets.map((b) => `<span>${escapeHtml(b)}</span>`).join("")}</div>
            </button>
          `;
        })
        .join("");

      bodyEl.innerHTML = `
        <div class="cb-map-header">
          <div class="cb-team-summary">
            ${leaderHtml}
            <span class="cb-star-progress">⭐ 總星數：${totalStars} / ${maxStars}</span>
          </div>
          <button type="button" id="cb-open-team-btn" class="secondary-btn">🃏 編組支援卡組（4張）</button>
        </div>
        <div class="cb-stage-grid">${stagesHtml}</div>
      `;

      bodyEl.querySelector("#cb-open-team-btn")?.addEventListener("click", () => {
        currentView = "team";
        render();
      });
      bodyEl.querySelectorAll("[data-cb-stage]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const stg = stages.find((x) => x.id === btn.dataset.cbStage);
          if (stg) startBattle(stg);
        });
      });
    } catch (err) {
      bodyEl.innerHTML = `<div class="cb-loading">⚠️ ${escapeHtml(err.message)}</div>`;
    }
  }

  function renderTeamView() {
    const cb = ensureCbState();
    const st = getState();
    const owned = st.gacha?.owned || {};
    const allCards = (getGachaCards() || []).filter((c) => (owned[c.id] || 0) > 0);
    const bonus = getTeamBonuses();

    const slotsHtml = [0, 1, 2, 3]
      .map((idx) => {
        const cid = cb.team[idx];
        const card = cid ? allCards.find((c) => c.id === cid) : null;
        const label = idx === 0 ? "👑 隊長位（發動SSR/UR大招）" : `支援位 ${idx}`;
        return `
          <button type="button" class="cb-team-slot${idx === 0 ? " is-leader" : ""}" data-cb-unequip="${idx}">
            <div class="cb-slot-label">${label}</div>
            ${
              card
                ? `<img src="${card.img || `assets/gacha/${card.id}.webp`}" alt="" />
                   <div class="cb-slot-name">${escapeHtml(card.rarity)} ${escapeHtml((card.name || card.id).slice(0, 8))}</div>`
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
        const picked = cb.team.includes(c.id);
        const ult = SSR_UR_ULTS[c.id];
        return `
          <button type="button" class="cb-pick-card rarity-${c.rarity.toLowerCase()}${picked ? " is-picked" : ""}" data-cb-pick="${c.id}">
            <img src="${c.img || `assets/gacha/${c.id}.webp`}" alt="" loading="lazy" />
            <div class="cb-pick-meta">
              <span>${c.rarity} ★${eff.star}</span>
              <span>${(eff.tags || []).map((t) => TRAIT_ICON[t] || "").join("")}</span>
            </div>
            ${ult ? `<div class="cb-pick-ult">⚡${escapeHtml(ult.name)}</div>` : ""}
            ${picked ? `<span class="cb-picked-badge">已上場</span>` : ""}
          </button>
        `;
      })
      .join("");

    bodyEl.innerHTML = `
      <div class="cb-team-top-bar">
        <button type="button" id="cb-back-map-btn" class="secondary-btn">← 返回 15 科關卡</button>
        <div class="cb-bonus-strip">
          <span>❤️HP ${bonus.maxHp}</span>
          <span>⚔️攻 ${bonus.baseAtk}</span>
          <span>⏱️+${bonus.extraTimeSec.toFixed(1)}s</span>
          <span>🍵減傷 ${Math.round(bonus.dmgReduce * 100)}%</span>
        </div>
      </div>
      <div class="cb-team-slots-row">${slotsHtml}</div>
      ${
        bonus.leaderCard?.ult
          ? `<div class="cb-leader-ult-banner">⚡ 隊長大招【${escapeHtml(bonus.leaderCard.ult.name)}】：${escapeHtml(bonus.leaderCard.ult.desc)}</div>`
          : `<div class="cb-leader-ult-banner is-muted">💡 提示：將 SSR 或 UR 卡放入「👑 隊長位」即可在戰鬥中施放專屬主動大招！</div>`
      }
      <div class="cb-picker-grid">${pickerHtml || `<div class="cb-loading">尚未擁有卡牌，快去扭蛋機抽卡吧！</div>`}</div>
    `;

    bodyEl.querySelector("#cb-back-map-btn")?.addEventListener("click", () => {
      saveState();
      currentView = "map";
      render();
    });
    bodyEl.querySelectorAll("[data-cb-unequip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.cbUnequip);
        cb.team[idx] = null;
        renderTeamView();
      });
    });
    bodyEl.querySelectorAll("[data-cb-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.dataset.cbPick;
        const existIdx = cb.team.indexOf(cid);
        if (existIdx >= 0) {
          cb.team[existIdx] = null;
        } else {
          const emptyIdx = cb.team.indexOf(null);
          if (emptyIdx >= 0) cb.team[emptyIdx] = cid;
          else cb.team[3] = cid;
        }
        renderTeamView();
      });
    });
  }

  function startBattle(stage) {
    activeStage = stage;
    const bonus = getTeamBonuses();
    const deck = [...stage.cards].sort(() => Math.random() - 0.5);
    battle = {
      stage,
      bonus,
      bossHp: stage.bossHp || 100,
      bossMaxHp: stage.bossHp || 100,
      playerHp: bonus.maxHp,
      playerMaxHp: bonus.maxHp,
      combo: 0,
      bestCombo: 0,
      correctCount: 0,
      wrongCount: 0,
      mistakes: [],
      deck,
      cardIdx: 0,
      timeLeft: (stage.timePerCard || 10) + bonus.extraTimeSec,
      maxTime: (stage.timePerCard || 10) + bonus.extraTimeSec,
      ultCharge: 0,
      ultNeed: bonus.leaderCard?.ult?.chargeNeed || 99,
      shieldCharges: 0,
      barrierTurns: 0,
      nextDmgMult: 1,
      comboBoostTurns: 0,
      insightTurns: 0,
      eliminatedBucket: -1,
      lastTip: "",
      locked: false,
    };
    timeStopUntil = 0;
    prepareCardHints();
    currentView = "battle";
    render();
  }

  function prepareCardHints() {
    if (!battle) return;
    battle.eliminatedBucket = -1;
    const card = battle.deck[battle.cardIdx % battle.deck.length];
    if (Math.random() < battle.bonus.luckHintChance && battle.stage.buckets.length >= 3) {
      const wrongs = battle.stage.buckets.map((_, i) => i).filter((i) => i !== card.ans);
      battle.eliminatedBucket = wrongs[Math.floor(Math.random() * wrongs.length)];
    }
  }

  function renderBattleView() {
    if (!battle) return;
    const b = battle;
    const card = b.deck[b.cardIdx % b.deck.length];
    const bossPct = Math.max(0, Math.round((b.bossHp / b.bossMaxHp) * 100));
    const playerPct = Math.max(0, Math.round((b.playerHp / b.playerMaxHp) * 100));
    const timePct = Math.max(0, Math.min(100, Math.round((b.timeLeft / b.maxTime) * 100)));
    const isTimeStopped = Date.now() < timeStopUntil;
    const ult = b.bonus.leaderCard?.ult;
    const ultReady = Boolean(ult && b.ultCharge >= b.ultNeed);

    const buffs = [];
    if (isTimeStopped) buffs.push("⏸️ 星穹時停中 (傷害×2)");
    if (b.insightTurns > 0) buffs.push(`✨ 法理透視 (${b.insightTurns}題)`);
    if (b.barrierTurns > 0) buffs.push(`🛡️ 合憲結界 (${b.barrierTurns}題)`);
    if (b.shieldCharges > 0) buffs.push(`⚖️ 護盾 ×${b.shieldCharges}`);
    if (b.comboBoostTurns > 0) buffs.push(`💍 默契連擊 (${b.comboBoostTurns}題)`);

    const cbTeam = ensureCbState().team || [];
    const allCards = getGachaCards() || [];
    const sideTeamHtml = cbTeam
      .map((cid, idx) => {
        const card = cid ? allCards.find((c) => c.id === cid) : null;
        if (!card) return `<div class="cb-side-card-mini"><span>空位</span></div>`;
        return `<div class="cb-side-card-mini${idx === 0 ? " is-leader" : ""}">
          <img src="${card.img || `assets/gacha/${card.id}.webp`}" alt="" />
          <span>${idx === 0 ? "👑隊長" : card.rarity}</span>
        </div>`;
      })
      .join("");

    bodyEl.innerHTML = `
      <div class="cb-arena-grid">
        <div class="cb-arena-main">
          <div class="cb-hud-row">
            <div class="cb-hp-box is-boss">
              <div class="cb-hp-label">${b.stage.bossAvatar} ${escapeHtml(b.stage.bossName)} <span>${b.bossHp}/${b.bossMaxHp}</span></div>
              <div class="cb-hp-track"><div class="cb-hp-fill is-boss" style="width:${bossPct}%"></div></div>
            </div>
            <div class="cb-hp-box is-player">
              <div class="cb-hp-label">🧸 我方防線 <span>${b.playerHp}/${b.playerMaxHp}</span></div>
              <div class="cb-hp-track"><div class="cb-hp-fill is-player" style="width:${playerPct}%"></div></div>
            </div>
          </div>

          <div class="cb-status-strip">
            <span class="cb-combo-pill">🔥 Combo ×${b.combo}</span>
            <span class="cb-timer-pill${isTimeStopped ? " is-stopped" : ""}" id="cb-timer-text">${isTimeStopped ? "⏸️ 時停中" : `⏱️ ${b.timeLeft.toFixed(1)}s`}</span>
            <button type="button" id="cb-retreat-btn" class="cb-retreat-btn">撤退</button>
          </div>
          <div class="cb-timer-bar"><div class="cb-timer-fill" id="cb-timer-fill" style="width:${timePct}%"></div></div>

          ${buffs.length ? `<div class="cb-buff-row">${buffs.map((x) => `<span>${x}</span>`).join("")}</div>` : ""}

          <div class="cb-fact-card" draggable="true" id="cb-draggable-fact">
            <div class="cb-fact-tag">${b.stage.icon} ${escapeHtml(b.stage.subject)}・案件事實卡</div>
            <div class="cb-fact-text">${escapeHtml(card.fact)}</div>
            ${b.insightTurns > 0 ? `<div class="cb-insight-hint">💡 法理透視提示：${escapeHtml(card.law)} — ${escapeHtml(card.tip)}</div>` : ""}
          </div>

          <div class="cb-buckets-row">
            ${b.stage.buckets
              .map((label, idx) => {
                const elim = idx === b.eliminatedBucket;
                return `<button type="button" class="cb-bucket-btn${elim ? " is-eliminated" : ""}" data-cb-bucket="${idx}" ${elim ? "disabled" : ""}>
                  <span class="cb-bucket-idx">${idx + 1}</span>
                  <span class="cb-bucket-label">${escapeHtml(label)}</span>
                </button>`;
              })
              .join("")}
          </div>
        </div>

        <div class="cb-arena-side">
          <div class="cb-side-team-box">
            <div class="cb-side-team-title"><span>🃏 場邊智囊卡組</span><span>⚔️攻 ${b.bonus.baseAtk}</span></div>
            <div class="cb-side-cards-strip">${sideTeamHtml}</div>
            <div class="cb-side-bonus-pills">
              <span>⏱️+${b.bonus.extraTimeSec.toFixed(1)}s</span>
              <span>🍵減傷 ${Math.round(b.bonus.dmgReduce * 100)}%</span>
              <span>🍀刪錯 ${Math.round(b.bonus.luckHintChance * 100)}%</span>
            </div>
          </div>
          ${
            ult
              ? `<button type="button" id="cb-ult-btn" class="cb-ult-btn${ultReady ? " is-ready" : ""}" ${ultReady ? "" : "disabled"}>
                  ⚡ ${escapeHtml(ult.name)}（能量 ${Math.min(b.ultCharge, b.ultNeed)} / ${b.ultNeed}）${ultReady ? " — 點擊發動！" : ""}
                </button>`
              : ""
          }
          <div class="cb-wrong-tip">${escapeHtml(b.lastTip || "💡 點擊下方分流區或拖曳事實卡即可出招！")}</div>
        </div>
      </div>
    `;

    bodyEl.querySelector("#cb-retreat-btn")?.addEventListener("click", () => {
      stopBattleLoop();
      currentView = "map";
      render();
    });

    bodyEl.querySelector("#cb-ult-btn")?.addEventListener("click", () => activateUltimate());

    const factEl = bodyEl.querySelector("#cb-draggable-fact");
    factEl?.addEventListener("dragstart", (e) => {
      e.dataTransfer?.setData("text/plain", "fact");
    });

    bodyEl.querySelectorAll("[data-cb-bucket]").forEach((btn) => {
      btn.addEventListener("click", () => handleBucketPick(Number(btn.dataset.cbBucket)));
      btn.addEventListener("dragover", (e) => {
        e.preventDefault();
        btn.classList.add("is-dragover");
      });
      btn.addEventListener("dragleave", () => btn.classList.remove("is-dragover"));
      btn.addEventListener("drop", (e) => {
        e.preventDefault();
        btn.classList.remove("is-dragover");
        handleBucketPick(Number(btn.dataset.cbBucket));
      });
    });

    startBattleTick();
  }

  function startBattleTick() {
    stopBattleLoop();
    battleTimer = setInterval(() => {
      if (!battle || battle.locked) return;
      if (Date.now() < timeStopUntil) return;
      battle.timeLeft -= 0.1;
      const tEl = document.getElementById("cb-timer-text");
      const fEl = document.getElementById("cb-timer-fill");
      if (tEl) tEl.textContent = `⏱️ ${Math.max(0, battle.timeLeft).toFixed(1)}s`;
      if (fEl) fEl.style.width = `${Math.max(0, Math.min(100, (battle.timeLeft / battle.maxTime) * 100))}%`;
      if (battle.timeLeft <= 0) {
        handleBucketPick(-1); // Timeout = wrong
      }
    }, 100);
  }

  function activateUltimate() {
    if (!battle) return;
    const cid = battle.bonus.leaderCard?.id;
    const ult = SSR_UR_ULTS[cid];
    if (!ult || battle.ultCharge < battle.ultNeed) return;
    battle.ultCharge = 0;

    if (cid === "g46") {
      battle.bossHp = Math.max(0, battle.bossHp - 18);
      battle.nextDmgMult = 1.3;
      showToast("👑 法槌震懾！直接造成 18 傷害，下題傷害 ×1.3！", 2000);
    } else if (cid === "g47") {
      const heal = Math.round(battle.playerMaxHp * 0.25);
      battle.playerHp = Math.min(battle.playerMaxHp, battle.playerHp + heal);
      battle.shieldCharges += 1;
      showToast(`⚖️ 天平治癒！回復 ${heal} HP 並獲得 1 次免傷護盾！`, 2000);
    } else if (cid === "g48") {
      const card = battle.deck[battle.cardIdx % battle.deck.length];
      const wrongs = battle.stage.buckets.map((_, i) => i).filter((i) => i !== card.ans);
      battle.eliminatedBucket = wrongs[0] ?? -1;
      battle.timeLeft += 4;
      showToast("🏆 榜首直覺！已排除 1 個錯誤分流區並延長 4 秒！", 2000);
    } else if (cid === "g49") {
      battle.barrierTurns = 2;
      showToast("🌌 合憲結界！接下來 2 題答錯免扣血、不斷連擊！", 2000);
    } else if (cid === "g50") {
      battle.combo += 3;
      battle.bestCombo = Math.max(battle.bestCombo, battle.combo);
      battle.comboBoostTurns = 2;
      showToast("💍 默契連擊！Combo +3，接下來 2 題傷害 +25%！", 2000);
    } else if (cid === "u01") {
      battle.insightTurns = 3;
      showToast("⚔️ 聖劍法理透視！接下來 3 題顯示法條提示＋傷害 ×1.6！", 2200);
    } else if (cid === "u02") {
      timeStopUntil = Date.now() + 10000;
      showToast("🔮 星穹時停領域！10 秒內時間暫停＋Combo 傷害翻倍！", 2200);
    }

    if (battle.bossHp <= 0) {
      finishBattle(true);
    } else {
      renderBattleView();
    }
  }

  function handleBucketPick(bucketIdx) {
    if (!battle || battle.locked) return;
    const b = battle;
    const card = b.deck[b.cardIdx % b.deck.length];
    const isCorrect = bucketIdx === card.ans;
    const isTimeStopped = Date.now() < timeStopUntil;

    if (isCorrect) {
      b.correctCount += 1;
      b.combo += 1;
      b.bestCombo = Math.max(b.bestCombo, b.combo);
      b.ultCharge += 1 + b.bonus.ultChargeBonus;

      let mult = 1 + Math.min(1.5, (b.combo - 1) * (0.12 + b.bonus.comboMultBonus));
      if (b.nextDmgMult > 1) {
        mult *= b.nextDmgMult;
        b.nextDmgMult = 1;
      }
      if (b.comboBoostTurns > 0) {
        mult *= 1.25;
        b.comboBoostTurns -= 1;
      }
      if (b.insightTurns > 0) {
        mult *= 1.6;
        b.insightTurns -= 1;
      }
      if (isTimeStopped) {
        mult *= 2.0;
        b.playerHp = Math.min(b.playerMaxHp, b.playerHp + 6);
      }
      const dmg = Math.round(b.bonus.baseAtk * mult);
      b.bossHp = Math.max(0, b.bossHp - dmg);
      if (b.combo % 3 === 0 && b.bonus.healOnCombo3 > 0) {
        b.playerHp = Math.min(b.playerMaxHp, b.playerHp + b.bonus.healOnCombo3);
      }
      b.lastTip = `✅ 正確！對關主造成 ${dmg} 點傷害（${card.law}）`;
    } else {
      b.wrongCount += 1;
      b.mistakes.push({
        fact: card.fact,
        correctBucket: b.stage.buckets[card.ans],
        law: card.law,
        tip: card.tip,
      });
      if (b.barrierTurns > 0) {
        b.barrierTurns -= 1;
        b.lastTip = `🛡️ 合憲結界生效！正解為【${b.stage.buckets[card.ans]}】（${card.law}：${card.tip}）`;
      } else if (b.shieldCharges > 0) {
        b.shieldCharges -= 1;
        b.combo = 0;
        b.lastTip = `⚖️ 護盾擋下傷害！正解為【${b.stage.buckets[card.ans]}】（${card.law}：${card.tip}）`;
      } else {
        b.combo = 0;
        const rawDmg = 22;
        const dmg = Math.max(8, Math.round(rawDmg * (1 - b.bonus.dmgReduce)));
        b.playerHp = Math.max(0, b.playerHp - dmg);
        b.lastTip = `❌ ${bucketIdx === -1 ? "逾時！" : "分類錯誤！"}正解【${b.stage.buckets[card.ans]}】（${card.law}：${card.tip}）`;
      }
    }

    if (b.bossHp <= 0) {
      finishBattle(true);
      return;
    }
    if (b.playerHp <= 0) {
      finishBattle(false);
      return;
    }

    b.cardIdx += 1;
    b.timeLeft = b.maxTime;
    prepareCardHints();
    renderBattleView();
  }

  function finishBattle(victory) {
    stopBattleLoop();
    const b = battle;
    const st = getState();
    const cb = ensureCbState();
    const props = getQuizProps() || [];
    const basicProps = props.filter((p) => ["eliminate", "hint", "shield"].includes(p.id));
    const rareProps = props.filter((p) => !["eliminate", "hint", "shield"].includes(p.id));
    const pickRand = (arr) => (arr.length ? arr[Math.floor(Math.random() * arr.length)] : props[0]);

    let stars = 0;
    let coinGain = 0;
    const propGains = [];

    if (victory) {
      const hpRatio = b.playerHp / b.playerMaxHp;
      stars = hpRatio >= 0.75 && b.wrongCount <= 1 ? 3 : hpRatio >= 0.4 ? 2 : 1;
      const prev = cb.cleared[b.stage.id] || { stars: 0, bestCombo: 0 };
      const isFirstClear = prev.stars === 0;
      const isFirstThreeStar = prev.stars < 3 && stars === 3;

      cb.cleared[b.stage.id] = {
        stars: Math.max(prev.stars, stars),
        bestCombo: Math.max(prev.bestCombo || 0, b.bestCombo),
      };

      if (!st.props) st.props = {};
      if (isFirstClear) {
        coinGain += 150;
        for (let i = 0; i < 2; i++) {
          const p = pickRand(basicProps);
          if (p) {
            st.props[p.id] = (st.props[p.id] || 0) + 1;
            propGains.push(p.name || p.id);
          }
        }
      }
      if (isFirstThreeStar) {
        coinGain += 250;
        const p = pickRand(rareProps.length ? rareProps : basicProps);
        if (p) {
          st.props[p.id] = (st.props[p.id] || 0) + 1;
          propGains.push(p.name || p.id);
        }
      }
      if (!isFirstClear && !isFirstThreeStar) {
        const td = todayKey();
        if (cb.dailyRewards.date !== td) cb.dailyRewards = { date: td, count: 0 };
        if (cb.dailyRewards.count < 3) {
          cb.dailyRewards.count += 1;
          coinGain += 50;
          const p = pickRand(basicProps);
          if (p) {
            st.props[p.id] = (st.props[p.id] || 0) + 1;
            propGains.push(p.name || p.id);
          }
        }
      }
      st.coins = (st.coins || 0) + coinGain;
      saveState();
      renderMain();
    }

    b.result = { victory, stars, coinGain, propGains };
    currentView = "result";
    render();
  }

  function renderResultView() {
    if (!battle?.result) return;
    const { victory, stars, coinGain, propGains } = battle.result;
    const mistakesHtml = battle.mistakes.length
      ? battle.mistakes
          .map(
            (m) => `
          <div class="cb-review-item">
            <div class="cb-review-fact">📌 ${escapeHtml(m.fact)}</div>
            <div class="cb-review-ans">✅ 正解：<strong>${escapeHtml(m.correctBucket)}</strong>（${escapeHtml(m.law)}）</div>
            <div class="cb-review-tip">${escapeHtml(m.tip)}</div>
          </div>`
          )
          .join("")
      : `<div class="cb-review-perfect">🎉 本場零失誤！考場秒判反射超穩！</div>`;

    bodyEl.innerHTML = `
      <div class="cb-result-box">
        <div class="cb-result-title">${victory ? `🏆 勝訴通關！ ${"★".repeat(stars)}${"☆".repeat(3 - stars)}` : "💥 敗訴撤退，再接再厲！"}</div>
        <div class="cb-result-stats">答對 ${battle.correctCount} 題・失誤 ${battle.wrongCount} 題・最高 Combo ×${battle.bestCombo}</div>
        ${
          victory
            ? `<div class="cb-result-rewards">
                ${coinGain > 0 ? `<span>🪙 熊幣 +${coinGain}</span>` : ""}
                ${propGains.length ? `<span>🎁 日常答題道具：${propGains.map((n) => `<strong>${escapeHtml(n)}</strong>`).join("、")}</span>` : ""}
                ${coinGain === 0 && !propGains.length ? `<span>（今日重複刷關獎勵 3 次已領滿）</span>` : ""}
              </div>`
            : ""
        }
        <h4 class="cb-review-heading">📖 本場易混淆要件檢討</h4>
        <div class="cb-review-list">${mistakesHtml}</div>
        <div class="cb-result-actions">
          <button type="button" id="cb-retry-btn" class="secondary-btn">🔄 再戰本關</button>
          <button type="button" id="cb-result-map-btn" class="primary-btn">🗺️ 返回 15 科關卡</button>
        </div>
      </div>
    `;

    bodyEl.querySelector("#cb-retry-btn")?.addEventListener("click", () => startBattle(battle.stage));
    bodyEl.querySelector("#cb-result-map-btn")?.addEventListener("click", () => {
      currentView = "map";
      render();
    });
  }

  openBtn?.addEventListener("click", () => {
    modal.hidden = false;
    currentView = "map";
    render();
  });
  closeBtn?.addEventListener("click", () => {
    stopBattleLoop();
    modal.hidden = true;
  });
}
