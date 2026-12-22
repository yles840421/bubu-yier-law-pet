const SAVE_KEY = "bubu_yier_law_pet_v1";

const PET_META = {
  bubu: {
    name: "布布",
    images: {
      idle: "assets/bubu-idle.png",
      eat: "assets/bubu-eat.png",
      play: "assets/bubu-play.png",
      gift: "assets/bubu-gift.png",
    },
    idleLines: [
      "布布準備好陪你背法條了！",
      "答對題目就請布布喝冰涼汽水吧～",
      "今天司律考科要刷哪一科呢？",
      "摸摸布布，法條都會記起來喔！",
    ],
  },
  yier: {
    name: "一二",
    images: {
      idle: "assets/yier-idle.png",
      eat: "assets/yier-eat.png",
      play: "assets/yier-play.png",
      gift: "assets/yier-gift.png",
    },
    idleLines: [
      "一二戴好漁夫帽，準備跟你一起衝司律！",
      "答對法條題，一二就去盪鞦韆給你看～",
      "背法條累了嗎？來跟一二玩一下吧！",
      "一二最喜歡認真唸書的你了！",
    ],
  },
};

const ACTION_CONFIG = {
  eat: {
    label: "餵食",
    goalPrefix: "答對即可餵",
    goalSuffix: "喝冰涼汽水！",
    hunger: 25,
    mood: 5,
    xp: 12,
    coins: 15,
    winLine: (name) => `${name}咕嚕咕嚕喝完汽水，超滿足！`,
  },
  play: {
    label: "玩樂",
    goalPrefix: "答對即可陪",
    goalSuffix: "盪鞦韆！",
    hunger: -3,
    mood: 25,
    xp: 15,
    coins: 15,
    winLine: (name) => `${name}在鞦韆上笑得好開心！`,
  },
  gift: {
    label: "出遊",
    goalPrefix: "答對即可帶",
    goalSuffix: "出門散步！",
    hunger: -6,
    mood: 20,
    xp: 22,
    coins: 25,
    winLine: (name) => `${name}背上小書包出遊，滿載而歸！`,
  },
};

const GIFTS = [
  { id: "cola", emoji: "🥤", name: "冰涼汽水", price: 30, xp: 25, mood: 15 },
  { id: "hat", emoji: "🧢", name: "出遊小帽", price: 50, xp: 40, mood: 20 },
  { id: "flag", emoji: "🚩", name: "領隊小紅旗", price: 65, xp: 55, mood: 20 },
  { id: "pillow", emoji: "🛏️", name: "法典抱枕", price: 80, xp: 70, mood: 25 },
  { id: "picnic", emoji: "🧺", name: "海邊野餐籃", price: 100, xp: 90, mood: 30 },
  { id: "book", emoji: "📕", name: "精裝六法", price: 120, xp: 110, mood: 30 },
  { id: "robe", emoji: "⚖️", name: "小律師袍", price: 180, xp: 160, mood: 40 },
  { id: "crown", emoji: "👑", name: "金榜題名冠", price: 250, xp: 240, mood: 50 },
];

const LEVEL_TITLES = [
  "實習小熊",
  "法學入門熊",
  "法條小達人",
  "司律預備熊",
  "上榜幸運熊",
  "王牌律師熊",
  "傳說大法官熊",
];

function defaultState() {
  return {
    activePet: "bubu",
    coins: 30,
    streak: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    subjectFilter: "ALL",
    lastUpdated: Date.now(),
    pets: {
      bubu: { hunger: 75, mood: 80, xp: 0, level: 1, gifts: [] },
      yier: { hunger: 75, mood: 80, xp: 0, level: 1, gifts: [] },
    },
  };
}

let state = loadState();
let questions = [];
let currentQuiz = null;
let poseTimer = null;

// DOM refs
const el = {
  switchBubu: document.getElementById("switch-bubu"),
  switchYier: document.getElementById("switch-yier"),
  coinCount: document.getElementById("coin-count"),
  petName: document.getElementById("pet-name"),
  petTitle: document.getElementById("pet-title"),
  streakBadge: document.getElementById("streak-badge"),
  streakCount: document.getElementById("streak-count"),
  speechBubble: document.getElementById("speech-bubble"),
  petStage: document.getElementById("pet-stage"),
  petImg: document.getElementById("pet-img"),
  fxLayer: document.getElementById("fx-layer"),
  giftsStrip: document.getElementById("gifts-strip"),
  barHunger: document.getElementById("bar-hunger"),
  valHunger: document.getElementById("val-hunger"),
  barMood: document.getElementById("bar-mood"),
  valMood: document.getElementById("val-mood"),
  barXp: document.getElementById("bar-xp"),
  valXp: document.getElementById("val-xp"),
  currentSubjectLabel: document.getElementById("current-subject-label"),
  quickSubjectBtn: document.getElementById("quick-subject-btn"),
  // Quiz modal
  quizModal: document.getElementById("quiz-modal"),
  quizSubject: document.getElementById("quiz-subject"),
  quizGoal: document.getElementById("quiz-goal"),
  quizQuestion: document.getElementById("quiz-question"),
  quizOptions: document.getElementById("quiz-options"),
  quizFeedback: document.getElementById("quiz-feedback"),
  feedbackTitle: document.getElementById("feedback-title"),
  feedbackNote: document.getElementById("feedback-note"),
  quizContinue: document.getElementById("quiz-continue"),
  closeQuiz: document.getElementById("close-quiz"),
  // Shop modal
  shopModal: document.getElementById("shop-modal"),
  shopPetName: document.getElementById("shop-pet-name"),
  shopCoins: document.getElementById("shop-coins"),
  shopGrid: document.getElementById("shop-grid"),
  openShop: document.getElementById("open-shop"),
  closeShop: document.getElementById("close-shop"),
  // Settings modal
  settingsModal: document.getElementById("settings-modal"),
  openSettings: document.getElementById("open-settings"),
  closeSettings: document.getElementById("close-settings"),
  subjectChips: document.getElementById("subject-chips"),
  statTotalQ: document.getElementById("stat-total-q"),
  statCorrect: document.getElementById("stat-correct"),
  statRate: document.getElementById("stat-rate"),
  exportSave: document.getElementById("export-save"),
  importSave: document.getElementById("import-save"),
  saveCodeInput: document.getElementById("save-code-input"),
  backupMsg: document.getElementById("backup-msg"),
  resetSave: document.getElementById("reset-save"),
};

function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return { ...defaultState(), ...parsed };
  } catch {
    return defaultState();
  }
}

function saveState() {
  state.lastUpdated = Date.now();
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}

function applyTimeDecay() {
  const now = Date.now();
  const hoursPassed = Math.floor((now - (state.lastUpdated || now)) / (1000 * 60 * 60));
  if (hoursPassed <= 0) return;
  const decay = Math.min(40, hoursPassed * 2);
  for (const key of ["bubu", "yier"]) {
    state.pets[key].hunger = Math.max(15, state.pets[key].hunger - decay);
    state.pets[key].mood = Math.max(15, state.pets[key].mood - decay);
  }
  saveState();
}

function clamp(v, min = 0, max = 100) {
  return Math.max(min, Math.min(max, v));
}

function xpNeeded(level) {
  return level * 100;
}

function addXp(pet, amount) {
  pet.xp += amount;
  let leveledUp = false;
  while (pet.xp >= xpNeeded(pet.level)) {
    pet.xp -= xpNeeded(pet.level);
    pet.level += 1;
    leveledUp = true;
  }
  return leveledUp;
}

function getLevelTitle(level) {
  return LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)];
}

function spawnParticles(emoji = "💖", count = 5) {
  for (let i = 0; i < count; i++) {
    const span = document.createElement("span");
    span.className = "float-particle";
    span.textContent = emoji;
    span.style.left = `${20 + Math.random() * 60}%`;
    span.style.top = `${35 + Math.random() * 35}%`;
    span.style.animationDelay = `${i * 0.08}s`;
    el.fxLayer.appendChild(span);
    setTimeout(() => span.remove(), 1100);
  }
}

function setPetPose(pose, speech, durationMs = 3600) {
  const meta = PET_META[state.activePet];
  el.petImg.src = meta.images[pose] || meta.images.idle;
  el.petImg.classList.remove("pop");
  void el.petImg.offsetWidth;
  el.petImg.classList.add("pop");

  if (speech) {
    el.speechBubble.textContent = speech;
  }

  if (poseTimer) clearTimeout(poseTimer);
  if (pose !== "idle") {
    poseTimer = setTimeout(() => {
      el.petImg.src = PET_META[state.activePet].images.idle;
    }, durationMs);
  }
}

function render() {
  const petKey = state.activePet;
  const pet = state.pets[petKey];
  const meta = PET_META[petKey];

  el.switchBubu.classList.toggle("active", petKey === "bubu");
  el.switchYier.classList.toggle("active", petKey === "yier");
  el.switchBubu.setAttribute("aria-selected", String(petKey === "bubu"));
  el.switchYier.setAttribute("aria-selected", String(petKey === "yier"));

  el.coinCount.textContent = state.coins;
  el.petName.textContent = meta.name;
  el.petTitle.textContent = `Lv.${pet.level} ${getLevelTitle(pet.level)}`;

  if (state.streak >= 2) {
    el.streakBadge.hidden = false;
    el.streakCount.textContent = state.streak;
  } else {
    el.streakBadge.hidden = true;
  }

  el.barHunger.style.width = `${pet.hunger}%`;
  el.valHunger.textContent = pet.hunger;
  el.barMood.style.width = `${pet.mood}%`;
  el.valMood.textContent = pet.mood;

  const need = xpNeeded(pet.level);
  el.barXp.style.width = `${Math.min(100, Math.round((pet.xp / need) * 100))}%`;
  el.valXp.textContent = `${pet.xp}/${need}`;

  // Gifts strip
  el.giftsStrip.innerHTML = "";
  if (!pet.gifts || pet.gifts.length === 0) {
    const empty = document.createElement("span");
    empty.className = "gifts-empty";
    empty.textContent = `尚未送禮物給${meta.name}，答題賺金幣去禮物店逛逛吧！`;
    el.giftsStrip.appendChild(empty);
  } else {
    for (const gId of pet.gifts) {
      const g = GIFTS.find((item) => item.id === gId);
      if (!g) continue;
      const pill = document.createElement("span");
      pill.className = "gift-pill";
      pill.textContent = `${g.emoji} ${g.name}`;
      el.giftsStrip.appendChild(pill);
    }
  }

  el.currentSubjectLabel.textContent =
    state.subjectFilter === "ALL" ? "全部司律考科" : state.subjectFilter;
}

function switchPet(petKey) {
  if (state.activePet === petKey) return;
  state.activePet = petKey;
  saveState();
  const lines = PET_META[petKey].idleLines;
  const line = lines[Math.floor(Math.random() * lines.length)];
  setPetPose("idle", line);
  render();
}

function pickQuestion() {
  const pool =
    state.subjectFilter === "ALL"
      ? questions
      : questions.filter((q) => q.subject === state.subjectFilter);
  const source = pool.length > 0 ? pool : questions;
  return source[Math.floor(Math.random() * source.length)];
}

function openQuiz(actionKey) {
  if (questions.length === 0) {
    el.speechBubble.textContent = "題庫載入中，請稍候再試！";
    return;
  }
  const q = pickQuestion();
  const cfg = ACTION_CONFIG[actionKey];
  const petName = PET_META[state.activePet].name;

  // Shuffle options while tracking correct index
  const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }

  currentQuiz = { actionKey, question: q, options: indexed, answered: false, won: false };

  el.quizSubject.textContent = q.subject;
  el.quizGoal.textContent = `${cfg.goalPrefix}${petName}${cfg.goalSuffix}`;
  el.quizQuestion.textContent = q.question;
  el.quizFeedback.hidden = true;
  el.quizOptions.innerHTML = "";

  const letters = ["A", "B", "C", "D"];
  indexed.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerHTML = `<span class="option-letter">${letters[idx]}</span><span>${opt.text}</span>`;
    btn.addEventListener("click", () => handleAnswer(idx));
    el.quizOptions.appendChild(btn);
  });

  el.quizModal.hidden = false;
}

function handleAnswer(selectedIdx) {
  if (!currentQuiz || currentQuiz.answered) return;
  currentQuiz.answered = true;

  const buttons = Array.from(el.quizOptions.querySelectorAll(".option-btn"));
  const chosen = currentQuiz.options[selectedIdx];
  state.totalAnswered += 1;

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (currentQuiz.options[idx].isCorrect) {
      btn.classList.add("correct");
    } else if (idx === selectedIdx) {
      btn.classList.add("wrong");
    }
  });

  if (chosen.isCorrect) {
    currentQuiz.won = true;
    state.totalCorrect += 1;
    state.streak += 1;
    const bonusCoin = state.streak >= 3 ? 5 : 0;
    const cfg = ACTION_CONFIG[currentQuiz.actionKey];
    const pet = state.pets[state.activePet];
    pet.hunger = clamp(pet.hunger + cfg.hunger);
    pet.mood = clamp(pet.mood + cfg.mood);
    const leveledUp = addXp(pet, cfg.xp);
    state.coins += cfg.coins + bonusCoin;

    el.feedbackTitle.textContent = leveledUp
      ? `🎉 答對了！金幣 +${cfg.coins + bonusCoin}，而且升級啦！`
      : `✅ 答對了！獲得金幣 +${cfg.coins + bonusCoin}${bonusCoin ? "（連勝加成！）" : ""}`;
    el.feedbackTitle.style.color = "#1D6E42";
  } else {
    currentQuiz.won = false;
    state.streak = 0;
    state.coins += 3;
    el.feedbackTitle.textContent = "💡 差一點點！學起來送你鼓勵金幣 +3";
    el.feedbackTitle.style.color = "#A62639";
  }

  el.feedbackNote.textContent = currentQuiz.question.note || "繼續加油，下一題一定會對！";
  el.quizFeedback.hidden = false;
  saveState();
  render();
}

function closeQuizModal() {
  const finished = currentQuiz;
  el.quizModal.hidden = true;
  currentQuiz = null;

  if (finished && finished.answered && finished.won) {
    const cfg = ACTION_CONFIG[finished.actionKey];
    const name = PET_META[state.activePet].name;
    setPetPose(finished.actionKey, cfg.winLine(name));
    spawnParticles(finished.actionKey === "eat" ? "🥤" : finished.actionKey === "play" ? "✨" : "💖", 6);
  }
}

function openShopModal() {
  const petKey = state.activePet;
  const pet = state.pets[petKey];
  const name = PET_META[petKey].name;
  el.shopPetName.textContent = name;
  el.shopCoins.textContent = state.coins;
  el.shopGrid.innerHTML = "";

  for (const gift of GIFTS) {
    const owned = pet.gifts.includes(gift.id);
    const card = document.createElement("div");
    card.className = "shop-item";
    card.innerHTML = `
      <div class="shop-emoji">${gift.emoji}</div>
      <div class="shop-name">${gift.name}</div>
      <div class="shop-bonus">親密+${gift.xp} 心情+${gift.mood}</div>
      <button class="buy-btn" ${owned || state.coins < gift.price ? "disabled" : ""}>
        ${owned ? "已送給" + name : "🪙 " + gift.price}
      </button>
    `;
    const btn = card.querySelector(".buy-btn");
    btn.addEventListener("click", () => buyGift(gift));
    el.shopGrid.appendChild(card);
  }

  el.shopModal.hidden = false;
}

function buyGift(gift) {
  const pet = state.pets[state.activePet];
  if (state.coins < gift.price || pet.gifts.includes(gift.id)) return;
  state.coins -= gift.price;
  pet.gifts.push(gift.id);
  pet.mood = clamp(pet.mood + gift.mood);
  const leveledUp = addXp(pet, gift.xp);
  saveState();
  render();
  el.shopModal.hidden = true;

  const name = PET_META[state.activePet].name;
  setPetPose(
    "gift",
    leveledUp
      ? `${name}收到「${gift.name}」開心到升級了！🎉`
      : `${name}超喜歡你送的「${gift.name}」！💖`
  );
  spawnParticles(gift.emoji, 6);
}

function openSettingsModal() {
  const subjects = ["ALL", ...new Set(questions.map((q) => q.subject))];
  el.subjectChips.innerHTML = "";
  for (const sub of subjects) {
    const btn = document.createElement("button");
    btn.className = `chip ${state.subjectFilter === sub ? "active" : ""}`;
    btn.textContent = sub === "ALL" ? "全部考科" : sub;
    btn.addEventListener("click", () => {
      state.subjectFilter = sub;
      saveState();
      render();
      openSettingsModal();
    });
    el.subjectChips.appendChild(btn);
  }

  el.statTotalQ.textContent = questions.length;
  el.statCorrect.textContent = state.totalCorrect;
  const rate =
    state.totalAnswered > 0 ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;
  el.statRate.textContent = `${rate}%`;
  el.backupMsg.textContent = "";
  el.settingsModal.hidden = false;
}

// Event listeners
el.switchBubu.addEventListener("click", () => switchPet("bubu"));
el.switchYier.addEventListener("click", () => switchPet("yier"));

el.petStage.addEventListener("click", () => {
  const lines = PET_META[state.activePet].idleLines;
  const line = lines[Math.floor(Math.random() * lines.length)];
  setPetPose("idle", line);
  spawnParticles("💖", 3);
});

document.querySelectorAll(".action-btn[data-action]").forEach((btn) => {
  btn.addEventListener("click", () => openQuiz(btn.dataset.action));
});

el.openShop.addEventListener("click", openShopModal);
el.closeShop.addEventListener("click", () => (el.shopModal.hidden = true));
el.closeQuiz.addEventListener("click", closeQuizModal);
el.quizContinue.addEventListener("click", closeQuizModal);
el.openSettings.addEventListener("click", openSettingsModal);
el.quickSubjectBtn.addEventListener("click", openSettingsModal);
el.closeSettings.addEventListener("click", () => (el.settingsModal.hidden = true));

el.exportSave.addEventListener("click", async () => {
  const code = btoa(unescape(encodeURIComponent(JSON.stringify(state))));
  el.saveCodeInput.value = code;
  try {
    await navigator.clipboard.writeText(code);
    el.backupMsg.textContent = "已複製存檔碼！可貼到備忘錄保存。";
  } catch {
    el.backupMsg.textContent = "已產生存檔碼，請手動全選複製。";
  }
});

el.importSave.addEventListener("click", () => {
  const code = el.saveCodeInput.value.trim();
  if (!code) return;
  try {
    const decoded = JSON.parse(decodeURIComponent(escape(atob(code))));
    if (!decoded.pets || !decoded.pets.bubu || !decoded.pets.yier) {
      throw new Error("invalid");
    }
    state = { ...defaultState(), ...decoded };
    saveState();
    render();
    setPetPose("idle", "存檔還原成功！歡迎回來～");
    el.backupMsg.textContent = "匯入成功！";
  } catch {
    el.backupMsg.textContent = "存檔碼格式不正確，請確認是否完整複製。";
  }
});

el.resetSave.addEventListener("click", () => {
  if (!confirm("確定要重置布布與一二的所有進度嗎？")) return;
  state = defaultState();
  saveState();
  render();
  setPetPose("idle", "重新開始！我們一起加油吧！");
  el.settingsModal.hidden = true;
});

// Close modals on backdrop tap
[el.quizModal, el.shopModal, el.settingsModal].forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      if (modal === el.quizModal) closeQuizModal();
      else modal.hidden = true;
    }
  });
});

// Init
async function init() {
  applyTimeDecay();
  render();
  try {
    const res = await fetch("data/questions.json");
    questions = await res.json();
  } catch (err) {
    console.error("Failed to load questions:", err);
    el.speechBubble.textContent = "無法載入題庫，請確認以網站模式開啟。";
  }

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}

init();
