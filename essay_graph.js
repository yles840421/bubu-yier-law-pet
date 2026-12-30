// 🕸️ 司律二試：案情關係圖譜（互動 SVG 人物連線 × 時間軸視覺化拆解）

let graphCache = null;

export function createEssayGraphController({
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
    if (!st.essayGraph || typeof st.essayGraph !== "object") st.essayGraph = { cleared: {} };
    if (!st.essayGraph.cleared) st.essayGraph.cleared = {};
    return st.essayGraph;
  }

  async function ensureLoaded() {
    if (graphCache) return graphCache;
    const res = await fetch("data/essay_graph.json?v=82");
    if (!res.ok) throw new Error("無法載入案情關係圖譜資料");
    graphCache = await res.json();
    return graphCache;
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
    containerEl.innerHTML = `<div class="cb-loading">🕸️ 載入案情關係圖譜中…</div>`;
    try {
      const graphs = await ensureLoaded();
      const gs = ensureState();
      const years = ["全部", ...Array.from(new Set(graphs.map((g) => g.year).filter(Boolean)))];
      const filtered = selectedYear === "全部" ? graphs : graphs.filter((g) => g.year === selectedYear);
      const clearedCnt = graphs.filter((g) => (gs.cleared[g.id]?.stars || 0) > 0).length;
      const cardsHtml = filtered
        .map((g) => {
          const stars = gs.cleared[g.id]?.stars || 0;
          return `
            <button type="button" class="deb-topic-card is-fullcase${stars >= 3 ? " is-perfect" : stars > 0 ? " is-cleared" : ""}" data-gr-id="${esc(g.id)}">
              <div class="deb-topic-top">
                <span class="deb-case-badge">🕸️ ${esc(g.year)} ${esc(g.subject)}・關係圖譜</span>
                <span class="cb-stage-stars">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</span>
              </div>
              <div class="deb-topic-title">${esc(g.title)}</div>
              <div style="font-size:0.78rem;color:#475569;line-height:1.45;">${esc(g.subtitle)}</div>
              <div class="deb-vs-row"><span class="deb-vs-t">🗺️ ${g.nodes.length} 個角色節點 × ${g.edges.length} 條法律關係連線</span></div>
            </button>`;
        })
        .join("");

      containerEl.innerHTML = `
        <div class="deb-hero-bar">
          <div class="cb-team-summary">
            <span><strong>🕸️ 案情關係圖譜：300 字長題一秒視覺化拆解！</strong></span>
            <span class="cb-star-progress">🏆 已解鎖：${clearedCnt} / ${graphs.length} 圖 ・ 依時間軸點亮人物法律關係線，收藏高清關係圖！</span>
          </div>
        </div>
        <div class="deb-sub-pills">
          ${years
            .map((y) => `<button type="button" class="deb-sub-pill${y === selectedYear ? " is-active" : ""}" data-gr-year="${esc(y)}">📅 ${esc(y)}</button>`)
            .join("")}
        </div>
        <div class="deb-topic-grid">${cardsHtml}</div>
      `;

      containerEl.querySelectorAll("[data-gr-year]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedYear = btn.dataset.grYear;
          renderLobby();
        });
      });
      containerEl.querySelectorAll("[data-gr-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const g = graphs.find((x) => x.id === btn.dataset.grId);
          if (g) startGraph(g);
        });
      });
    } catch (err) {
      containerEl.innerHTML = `<div class="cb-loading">⚠️ ${esc(err.message)}</div>`;
    }
  }

  function startGraph(graphObj) {
    const shuffledOpts = graphObj.edges.map((e) => [...e.options].sort(() => Math.random() - 0.5));
    session = {
      graph: graphObj,
      bonus: getTeamBonuses(),
      activeEdgeIdx: 0,
      shuffledOpts,
      picks: {}, // edgeId -> option object
      result: null,
    };
    currentView = "play";
    render();
  }

  function renderSvgGraph(graph, activeEdgeIdx, picks, showAnswer = false) {
    const nodeMap = Object.fromEntries(graph.nodes.map((n) => [n.id, n]));
    const W = 520;
    const H = 300;
    const visualWidth = (txt, cjkPx, asciiPx) =>
      Array.from(String(txt || "")).reduce((acc, ch) => acc + (/[\u0000-\u00ff]/.test(ch) ? asciiPx : cjkPx), 0);

    const linesSvg = graph.edges
      .map((e, idx) => {
        const a = nodeMap[e.from];
        const b = nodeMap[e.to];
        if (!a || !b) return "";
        const x1 = (a.x / 100) * W;
        const y1 = (a.y / 100) * H;
        const x2 = (b.x / 100) * W;
        const y2 = (b.y / 100) * H;
        let mx = (x1 + x2) / 2;
        const my = Math.max(18, Math.min(H - 18, (y1 + y2) / 2 - 12));
        const picked = picks[e.id];
        const isCurrent = !showAnswer && idx === activeEdgeIdx;
        let stroke = "#cbd5e1";
        let tagText = `連線 ${e.stepNo}（待解）`;
        let tagBg = "#f1f5f9";
        let tagColor = "#64748b";
        if (showAnswer) {
          stroke = picked?.isCorrect ? "#10b981" : "#ef4444";
          tagText = e.shortTag;
          tagBg = picked?.isCorrect ? "#d1fae5" : "#fee2e2";
          tagColor = picked?.isCorrect ? "#065f46" : "#991b1b";
        } else if (isCurrent) {
          stroke = "#f59e0b";
          tagText = `▶ 連線 ${e.stepNo}（作答中）`;
          tagBg = "#fef3c7";
          tagColor = "#92400e";
        } else if (picked) {
          stroke = "#7c3aed";
          tagText = `✓ 連線 ${e.stepNo}（已設定）`;
          tagBg = "#ede9fe";
          tagColor = "#5b21b6";
        }
        const fontSize = tagText.length > 14 ? 9.5 : 10.5;
        const pillW = Math.min(210, Math.max(114, Math.ceil(visualWidth(tagText, fontSize * 1.04, fontSize * 0.62) + 18)));
        mx = Math.max(pillW / 2 + 6, Math.min(W - pillW / 2 - 6, mx));
        return `
          <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${isCurrent ? 4 : 3}" stroke-dasharray="${picked || showAnswer ? "" : "6 4"}" marker-end="url(#gr-arrow)" />
          <g class="gr-edge-tag" data-gr-jump="${idx}" style="cursor:pointer;">
            <rect x="${mx - pillW / 2}" y="${my - 12}" width="${pillW}" height="22" rx="11" fill="${tagBg}" stroke="${stroke}" stroke-width="1.5" />
            <text x="${mx}" y="${my + 3}" text-anchor="middle" font-size="${fontSize}" font-weight="800" fill="${tagColor}">${esc(tagText)}</text>
          </g>
        `;
      })
      .join("");

    const nodesSvg = graph.nodes
      .map((n) => {
        const fontSize = String(n.label || "").length > 10 ? 10 : 11.5;
        const boxW = Math.min(186, Math.max(112, Math.ceil(visualWidth(n.label, fontSize * 1.06, fontSize * 0.64) + 22)));
        const cx = Math.max(boxW / 2 + 6, Math.min(W - boxW / 2 - 6, (n.x / 100) * W));
        const cy = Math.max(22, Math.min(H - 22, (n.y / 100) * H));
        return `
          <g>
            <rect x="${cx - boxW / 2}" y="${cy - 18}" width="${boxW}" height="36" rx="18" fill="${n.color}" stroke="#fff" stroke-width="2.5" />
            <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="${fontSize}" font-weight="900" fill="#fff">${esc(n.label)}</text>
          </g>
        `;
      })
      .join("");

    return `
      <svg viewBox="0 0 ${W} ${H}" class="gr-svg-board" role="img" aria-label="法律關係圖譜">
        <defs>
          <marker id="gr-arrow" viewBox="0 0 10 10" refX="24" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
          </marker>
        </defs>
        ${linesSvg}
        ${nodesSvg}
      </svg>
    `;
  }

  function renderPlay() {
    if (!session) return;
    const s = session;
    const edge = s.graph.edges[s.activeEdgeIdx];
    const opts = s.shuffledOpts[s.activeEdgeIdx];
    const answeredCount = Object.keys(s.picks).length;
    const allAnswered = answeredCount === s.graph.edges.length;

    containerEl.innerHTML = `
      <div class="fc-split-grid">
        <div class="fc-fact-pane">
          <div class="fc-fact-header">🕸️ ${esc(s.graph.title)}（點擊圖上連線可切換）</div>
          ${renderSvgGraph(s.graph, s.activeEdgeIdx, s.picks, false)}
          <div style="font-size:0.82rem;color:#475569;line-height:1.55;margin-top:8px;"><strong>案情摘要：</strong>${esc(s.graph.fullFact)}</div>
        </div>
        <div class="fc-work-pane">
          <div class="deb-phase-banner is-phase2">
            <span>🔗 連線 ${edge.stepNo} / ${s.graph.edges.length}（盲測・已設定 ${answeredCount}/${s.graph.edges.length}）</span>
            <button type="button" id="gr-exit-btn" class="cb-retreat-btn">離開</button>
          </div>
          <p class="deb-p2-prompt"><strong>${esc(edge.question)}</strong></p>
          <div class="deb-conclusion-list">
            ${opts
              .map((o, i) => {
                const isSel = s.picks[edge.id] === o;
                return `
                  <button type="button" class="deb-conclusion-btn${isSel ? " is-selected" : ""}" data-gr-opt="${i}">
                    <span class="cb-bucket-idx">${isSel ? "✓" : String.fromCharCode(65 + i)}</span>
                    <span>${esc(o.text)}</span>
                  </button>`;
              })
              .join("")}
          </div>
          ${
            allAnswered
              ? `<button type="button" id="gr-submit-btn" class="primary-btn" style="margin-top:8px;">🎯 全部連線完成！點亮最終法律關係圖</button>`
              : ""
          }
        </div>
      </div>
    `;

    containerEl.querySelector("#gr-exit-btn")?.addEventListener("click", () => {
      currentView = "lobby";
      render();
    });
    containerEl.querySelectorAll("[data-gr-jump]").forEach((el) => {
      el.addEventListener("click", () => {
        s.activeEdgeIdx = Number(el.dataset.grJump);
        renderPlay();
      });
    });
    containerEl.querySelectorAll("[data-gr-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        s.picks[edge.id] = opts[Number(btn.dataset.grOpt)];
        if (s.activeEdgeIdx + 1 < s.graph.edges.length && Object.keys(s.picks).length < s.graph.edges.length) {
          s.activeEdgeIdx += 1;
        }
        renderPlay();
      });
    });
    containerEl.querySelector("#gr-submit-btn")?.addEventListener("click", () => finishGraph());
  }

  function finishGraph() {
    const s = session;
    const total = s.graph.edges.length;
    const okCount = s.graph.edges.filter((e) => s.picks[e.id]?.isCorrect).length;
    const stars = okCount === total ? 3 : okCount >= Math.ceil(total * 0.5) ? 2 : 1;

    const st = getState();
    const gs = ensureState();
    const prev = gs.cleared[s.graph.id] || { stars: 0 };
    gs.cleared[s.graph.id] = { stars: Math.max(prev.stars, stars) };
    let coins = prev.stars === 0 ? 250 : 85;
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
    const lawHtml = typeof renderStatutePillsAndDrawer === "function" ? renderStatutePillsAndDrawer(s.graph.lawRefs || []) : "";
    const diagHtml = s.graph.edges
      .map((e) => {
        const p = s.picks[e.id];
        const right = e.options.find((o) => o.isCorrect);
        return `
          <div class="deb-diag-item ${p?.isCorrect ? "is-ok" : "is-err"}">
            <div class="deb-diag-head">${p?.isCorrect ? "✅" : "❌"} ${esc(e.shortTag)}</div>
            <div class="deb-diag-picked">你的連線：${esc(p?.text || "")}</div>
            ${!p?.isCorrect ? `<div class="deb-diag-picked" style="color:#047857;font-weight:800;">正確關係：${esc(right?.text || "")}</div>` : ""}
            <div class="deb-diag-note">${linkLaw(e.why)}</div>
          </div>`;
      })
      .join("");

    containerEl.innerHTML = `
      <div class="cb-result-grid">
        <div class="cb-result-box">
          <div class="cb-result-title">🕸️ 案情關係圖解鎖！ ${"★".repeat(r.stars)}${"☆".repeat(3 - r.stars)}</div>
          <div class="cb-result-stats">法律關係連線命中：<strong>${r.okCount} / ${r.total} 條</strong></div>
          <div class="cb-result-rewards">
            <span>🪙 熊幣 +${r.coins}</span>
            ${r.propGains.length ? `<span>🎁 日常答題道具：<strong>${r.propGains.map(esc).join("、")}</strong></span>` : ""}
          </div>
          ${renderSvgGraph(s.graph, -1, s.picks, true)}
          <div class="deb-summary-card" style="margin-top:6px;">
            <h4>📜 本圖核心法條（點擊展開全文）</h4>
            ${lawHtml}
          </div>
          <div class="cb-result-actions">
            <button type="button" id="gr-retry-btn" class="secondary-btn">🔄 重新連線</button>
            <button type="button" id="gr-back-btn" class="primary-btn">🗺️ 返回關係圖譜大廳</button>
          </div>
        </div>
        <div class="deb-diag-list">${diagHtml}</div>
      </div>
    `;
    containerEl.querySelector("#gr-retry-btn")?.addEventListener("click", () => startGraph(s.graph));
    containerEl.querySelector("#gr-back-btn")?.addEventListener("click", () => {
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
