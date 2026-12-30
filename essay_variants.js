// 🔀 司律二試：變體題模擬器（「如果題目改一個字？」× 舉一反三涵攝力 × 盲測批改）

let varCache = null;

export function createEssayVariantsController({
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
    if (!st.essayVariants || typeof st.essayVariants !== "object") st.essayVariants = { cleared: {} };
    if (!st.essayVariants.cleared) st.essayVariants.cleared = {};
    return st.essayVariants;
  }

  async function ensureLoaded() {
    if (varCache) return varCache;
    const res = await fetch("data/essay_variants.json?v=82");
    if (!res.ok) throw new Error("無法載入變體題模擬器資料");
    varCache = await res.json();
    return varCache;
  }

  function getTeamBonuses() {
    const st = getState();
    const team = st.essayDebate?.team || st.courtBattle?.team || [];
    const leaderId = team[0] || null;
    return { isU01Leader: leaderId === "u01", isU02Leader: leaderId === "u02" };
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
    containerEl.innerHTML = `<div class="cb-loading">🔀 載入變體題推演關卡中…</div>`;
    try {
      const packs = await ensureLoaded();
      const vs = ensureState();
      const years = ["全部", ...Array.from(new Set(packs.map((p) => p.year).filter(Boolean)))];
      const filtered = selectedYear === "全部" ? packs : packs.filter((p) => p.year === selectedYear);
      const clearedCnt = packs.filter((p) => (vs.cleared[p.id]?.stars || 0) > 0).length;
      const cardsHtml = filtered
        .map((p) => {
          const stars = vs.cleared[p.id]?.stars || 0;
          return `
            <button type="button" class="deb-topic-card is-fullcase${stars >= 3 ? " is-perfect" : stars > 0 ? " is-cleared" : ""}" data-var-id="${esc(p.id)}">
              <div class="deb-topic-top">
                <span class="deb-case-badge">🔀 ${esc(p.year)} ${esc(p.subject)}・變體題模擬</span>
                <span class="cb-stage-stars">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</span>
              </div>
              <div class="deb-topic-title">${esc(p.title)}</div>
              <div style="font-size:0.78rem;color:#475569;line-height:1.45;">${esc(p.subtitle)}</div>
              <div class="deb-vs-row"><span class="deb-vs-t">⚡ 內含 ${p.variants.length} 個經典考場變體推演（一題變四題！）</span></div>
            </button>`;
        })
        .join("");

      containerEl.innerHTML = `
        <div class="deb-hero-bar">
          <div class="cb-team-summary">
            <span><strong>🔀 變體題模擬器：「如果題目改一個字？」</strong></span>
            <span class="cb-star-progress">🏆 已通關：${clearedCnt} / ${packs.length} 組 ・ 把經典真題微調 1 個條件，訓練考場涵攝遷移力（全程盲測）</span>
          </div>
        </div>
        <div class="deb-sub-pills">
          ${years
            .map((y) => `<button type="button" class="deb-sub-pill${y === selectedYear ? " is-active" : ""}" data-var-year="${esc(y)}">📅 ${esc(y)}</button>`)
            .join("")}
        </div>
        <div class="deb-topic-grid">${cardsHtml}</div>
      `;

      containerEl.querySelectorAll("[data-var-year]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedYear = btn.dataset.varYear;
          renderLobby();
        });
      });
      containerEl.querySelectorAll("[data-var-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const p = packs.find((x) => x.id === btn.dataset.varId);
          if (p) startPack(p);
        });
      });
    } catch (err) {
      containerEl.innerHTML = `<div class="cb-loading">⚠️ ${esc(err.message)}</div>`;
    }
  }

  function startPack(pack) {
    const shuffledOpts = pack.variants.map((v) => [...v.options].sort(() => Math.random() - 0.5));
    session = {
      pack,
      bonus: getTeamBonuses(),
      idx: 0,
      shuffledOpts,
      picks: [], // picked option objects
      result: null,
    };
    currentView = "play";
    render();
  }

  function renderPlay() {
    if (!session) return;
    const s = session;
    const v = s.pack.variants[s.idx];
    const opts = s.shuffledOpts[s.idx];

    containerEl.innerHTML = `
      <div class="fc-split-grid">
        <div class="fc-fact-pane">
          <div class="fc-fact-header">📜 ${esc(s.pack.title)}</div>
          <div class="fc-fact-body" style="font-size:0.88rem;margin-bottom:12px;">${esc(s.pack.baseFact)}</div>
          <div class="var-diff-card">
            <div class="var-diff-orig">🔹 ${esc(v.origClause)}</div>
            <div class="var-diff-arrow">⬇️ ⚡ 考場事實微調開關啟動！</div>
            <div class="var-diff-new">🔥 ${esc(v.changedClause)}</div>
          </div>
        </div>
        <div class="fc-work-pane">
          <div class="deb-phase-banner is-phase2">
            <span>🔀 第 ${s.idx + 1} / ${s.pack.variants.length} 變體：${esc(v.tweakTitle)}（盲測）</span>
            <button type="button" id="var-exit-btn" class="cb-retreat-btn">離開</button>
          </div>
          <p class="deb-p2-prompt"><strong>${esc(v.question)}</strong></p>
          <div class="deb-conclusion-list">
            ${opts
              .map(
                (o, i) => `
              <button type="button" class="deb-conclusion-btn" data-var-pick="${i}">
                <span class="cb-bucket-idx">${String.fromCharCode(65 + i)}</span>
                <span>${esc(o.text)}</span>
              </button>`
              )
              .join("")}
          </div>
        </div>
      </div>
    `;

    containerEl.querySelector("#var-exit-btn")?.addEventListener("click", () => {
      currentView = "lobby";
      render();
    });
    containerEl.querySelectorAll("[data-var-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        s.picks[s.idx] = opts[Number(btn.dataset.varPick)];
        if (s.idx + 1 < s.pack.variants.length) {
          s.idx += 1;
          renderPlay();
        } else {
          finishPack();
        }
      });
    });
  }

  function finishPack() {
    const s = session;
    const okCount = s.picks.filter((p) => p?.isCorrect).length;
    const total = s.pack.variants.length;
    const stars = okCount === total ? 3 : okCount >= Math.ceil(total * 0.5) ? 2 : 1;

    const st = getState();
    const vs = ensureState();
    const prev = vs.cleared[s.pack.id] || { stars: 0 };
    vs.cleared[s.pack.id] = { stars: Math.max(prev.stars, stars) };
    let coins = prev.stars === 0 ? 280 : 95;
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
    s.result = { okCount, total, stars, coins, propGains };
    currentView = "result";
    render();
  }

  function renderResult() {
    if (!session?.result) return;
    const s = session;
    const r = s.result;
    const lawHtml = typeof renderStatutePillsAndDrawer === "function" ? renderStatutePillsAndDrawer(s.pack.lawRefs || []) : "";
    const diagHtml = s.pack.variants
      .map((v, i) => {
        const picked = s.picks[i];
        const right = v.options.find((o) => o.isCorrect);
        return `
          <div class="deb-diag-item ${picked?.isCorrect ? "is-ok" : "is-err"}">
            <div class="deb-diag-head">${picked?.isCorrect ? "✅" : "❌"} ${esc(v.tweakTitle)}：${esc(v.changedClause)}</div>
            <div class="deb-diag-picked">你的推演：${esc(picked?.text || "")}</div>
            ${!picked?.isCorrect ? `<div class="deb-diag-picked" style="color:#047857;font-weight:800;">正確推演：${esc(right?.text || "")}</div>` : ""}
            <div class="deb-diag-note">🔀 原題 vs 變體對照：${linkLaw(v.compare)}</div>
          </div>`;
      })
      .join("");

    containerEl.innerHTML = `
      <div class="cb-result-grid">
        <div class="cb-result-box">
          <div class="cb-result-title">🔀 變體題推演結算！ ${"★".repeat(r.stars)}${"☆".repeat(3 - r.stars)}</div>
          <div class="cb-result-stats">舉一反三命中：<strong>${r.okCount} / ${r.total} 題</strong></div>
          <div class="cb-result-rewards">
            <span>🪙 熊幣 +${r.coins}</span>
            ${r.propGains.length ? `<span>🎁 日常答題道具：<strong>${r.propGains.map(esc).join("、")}</strong></span>` : ""}
          </div>
          <div class="deb-summary-card" style="margin-top:6px;">
            <h4>📜 本組核心法條速查（點擊展開全文）</h4>
            ${lawHtml}
          </div>
          <div class="cb-result-actions">
            <button type="button" id="var-retry-btn" class="secondary-btn">🔄 再測一次</button>
            <button type="button" id="var-back-btn" class="primary-btn">🗺️ 返回變體題大廳</button>
          </div>
        </div>
        <div class="deb-diag-list">${diagHtml}</div>
      </div>
    `;
    containerEl.querySelector("#var-retry-btn")?.addEventListener("click", () => startPack(s.pack));
    containerEl.querySelector("#var-back-btn")?.addEventListener("click", () => {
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
