const SAVE_KEY = "bubu_yier_law_pet_v1";

const DAILY_STATES = [
  {
    key: "sleep",
    badge: "😴 睡覺中",
    lines: (name) => [
      `${name}正在香甜地睡午覺…夢到你司律高分上榜！`,
      `呼嚕嚕…${name}蓋著小被子流口水中～`,
    ],
  },
  {
    key: "daydream",
    badge: "☁️ 發呆中",
    lines: (name) => [
      `${name}托腮望著窗外發呆，在想等等要吃什麼好料～`,
      `${name}放空充電中，摸摸他就會回神喔！`,
    ],
  },
  {
    key: "study",
    badge: "📖 看書中",
    lines: (name) => [
      `${name}戴上圓眼鏡，正認真幫你劃六法重點！`,
      `${name}努力啃法條中，一起加油衝司律吧！`,
    ],
  },
  {
    key: "phone",
    badge: "📱 滑手機中",
    lines: (name) => [
      `${name}趴在地毯上翹腳滑手機，好愜意喔～`,
      `${name}正在滑手機看可愛影片，答題就可以找他玩！`,
    ],
  },
];

const MEALS = {
  ramen: {
    key: "ramen",
    emoji: "🍜",
    name: "熱騰騰拉麵",
    hunger: 28,
    mood: 6,
    xp: 12,
    coins: 15,
    serveText: "熱騰騰拉麵上菜囉！",
    eatLine: (name) => `${name}吸溜吸溜吃著拉麵，眼睛都亮起來了！🍜`,
  },
  burger: {
    key: "burger",
    emoji: "🍔",
    name: "起司大漢堡",
    hunger: 25,
    mood: 10,
    xp: 12,
    coins: 15,
    serveText: "多汁起司漢堡上菜囉！",
    eatLine: (name) => `${name}雙手捧著大漢堡大口咬下，超級幸福！🍔`,
  },
  chicken: {
    key: "chicken",
    emoji: "🍗",
    name: "香脆炸雞腿",
    hunger: 25,
    mood: 12,
    xp: 12,
    coins: 15,
    serveText: "香脆黃金炸雞上菜囉！",
    eatLine: (name) => `${name}卡滋卡滋啃著炸雞腿，開心到轉圈圈！🍗`,
  },
};

const PET_META = {
  bubu: {
    name: "布布",
    images: {
      sleep: "assets/scenes/bubu_sleep.webp",
      daydream: "assets/scenes/bubu_daydream.webp",
      study: "assets/scenes/bubu_study.webp",
      phone: "assets/scenes/bubu_phone.webp",
      ramen: "assets/scenes/bubu_ramen.webp",
      burger: "assets/scenes/bubu_burger.webp",
      chicken: "assets/scenes/bubu_chicken.webp",
      play: "assets/bubu-play.png",
      gift: "assets/bubu-gift.png",
    },
  },
  yier: {
    name: "一二",
    images: {
      sleep: "assets/scenes/yier_sleep.webp",
      daydream: "assets/scenes/yier_daydream.webp",
      study: "assets/scenes/yier_study.webp",
      phone: "assets/scenes/yier_phone.webp",
      ramen: "assets/scenes/yier_ramen.webp",
      burger: "assets/scenes/yier_burger.webp",
      chicken: "assets/scenes/yier_chicken.webp",
      play: "assets/yier-play.png",
      gift: "assets/yier-gift.png",
    },
  },
};

const ACTION_CONFIG = {
  play: {
    label: "玩樂",
    badge: "🎠 玩樂中",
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
    badge: "🎒 出遊中",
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
let dailyTimer = null;
let currentDailyIdx = Math.floor(Math.random() * DAILY_STATES.length);
let isBusyAction = false;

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
  activityBadge: document.getElementById("activity-badge"),
  petImg: document.getElementById("pet-img"),
  serveTray: document.getElementById("serve-tray"),
  serveEmoji: document.getElementById("serve-emoji"),
  serveText: document.getElementById("serve-text"),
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
  // Meal modal
  mealModal: document.getElementById("meal-modal"),
  mealPetName: document.getElementById("meal-pet-name"),
  openMealMenu: document.getElementById("open-meal-menu"),
  closeMeal: document.getElementById("close-meal"),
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

function showDailyState(idx = currentDailyIdx) {
  isBusyAction = false;
  currentDailyIdx = idx % DAILY_STATES.length;
  const daily = DAILY_STATES[currentDailyIdx];
  const meta = PET_META[state.activePet];
  const lines = daily.lines(meta.name);
  const line = lines[Math.floor(Math.random() * lines.length)];

  el.activityBadge.textContent = daily.badge;
  el.petImg.src = meta.images[daily.key];
  el.speechBubble.textContent = line;
}

function startDailyLoop() {
  if (dailyTimer) clearInterval(dailyTimer);
  dailyTimer = setInterval(() => {
    if (!isBusyAction && el.quizModal.hidden && el.mealModal.hidden && el.shopModal.hidden) {
      showDailyState(currentDailyIdx + 1);
    }
  }, 18000);
}

function setPetActionPose(pose, badge, speech, durationMs = 5200) {
  isBusyAction = true;
  const meta = PET_META[state.activePet];
  el.activityBadge.textContent = badge;
  el.petImg.src = meta.images[pose];
  el.petImg.classList.remove("pop");
  void el.petImg.offsetWidth;
  el.petImg.classList.add("pop");
  if (speech) el.speechBubble.textContent = speech;

  if (poseTimer) clearTimeout(poseTimer);
  poseTimer = setTimeout(() => {
    showDailyState(currentDailyIdx);
  }, durationMs);
}

function playServeMealAnimation(meal) {
  isBusyAction = true;
  const name = PET_META[state.activePet].name;
  el.serveEmoji.textContent = meal.emoji;
  el.serveText.textContent = meal.serveText;
  el.serveTray.hidden = false;
  el.speechBubble.textContent = `哇！是${meal.name}！${name}開心地接過來了！`;

  setTimeout(() => {
    el.serveTray.hidden = true;
    setPetActionPose(meal.key, `${meal.emoji} 大口進食中`, meal.eatLine(name), 6000);
    spawnParticles(meal.emoji, 6);
    spawnParticles("✨", 4);
  }, 1150);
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
  if (poseTimer) clearTimeout(poseTimer);
  showDailyState(currentDailyIdx);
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

function openQuiz(actionKey, mealKey = null) {
  if (questions.length === 0) {
    el.speechBubble.textContent = "題庫載入中，請稍候再試！";
    return;
  }
  const q = pickQuestion();
  const petName = PET_META[state.activePet].name;

  const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }

  currentQuiz = { actionKey, mealKey, question: q, options: indexed, answered: false, won: false };

  el.quizSubject.textContent = q.subject;
  if (actionKey === "meal" && mealKey && MEALS[mealKey]) {
    const meal = MEALS[mealKey];
    el.quizGoal.textContent = `答對即端上 ${meal.emoji} ${meal.name} 給${petName}！`;
  } else {
    const cfg = ACTION_CONFIG[actionKey];
    el.quizGoal.textContent = `${cfg.goalPrefix}${petName}${cfg.goalSuffix}`;
  }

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
    const reward =
      currentQuiz.actionKey === "meal"
        ? MEALS[currentQuiz.mealKey]
        : ACTION_CONFIG[currentQuiz.actionKey];

    const pet = state.pets[state.activePet];
    pet.hunger = clamp(pet.hunger + reward.hunger);
    pet.mood = clamp(pet.mood + reward.mood);
    const leveledUp = addXp(pet, reward.xp);
    state.coins += reward.coins + bonusCoin;

    el.feedbackTitle.textContent = leveledUp
      ? `🎉 答對了！金幣 +${reward.coins + bonusCoin}，而且升級啦！`
      : `✅ 答對了！獲得金幣 +${reward.coins + bonusCoin}${bonusCoin ? "（連勝加成！）" : ""}`;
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
    if (finished.actionKey === "meal" && finished.mealKey && MEALS[finished.mealKey]) {
      playServeMealAnimation(MEALS[finished.mealKey]);
    } else {
      const cfg = ACTION_CONFIG[finished.actionKey];
      const name = PET_META[state.activePet].name;
      setPetActionPose(finished.actionKey, cfg.badge, cfg.winLine(name));
      spawnParticles(finished.actionKey === "play" ? "✨" : "💖", 6);
    }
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
  setPetActionPose(
    "gift",
    `${gift.emoji} 收到禮物`,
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

// Tapping the pet switches to the next daily activity + spawns hearts
el.petStage.addEventListener("click", () => {
  if (isBusyAction) {
    spawnParticles("💖", 3);
    return;
  }
  showDailyState(currentDailyIdx + 1);
  spawnParticles("💖", 3);
});

el.openMealMenu.addEventListener("click", () => {
  el.mealPetName.textContent = PET_META[state.activePet].name;
  el.mealModal.hidden = false;
});
el.closeMeal.addEventListener("click", () => (el.mealModal.hidden = true));

document.querySelectorAll(".meal-option").forEach((btn) => {
  btn.addEventListener("click", () => {
    const mealKey = btn.dataset.meal;
    el.mealModal.hidden = true;
    openQuiz("meal", mealKey);
  });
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
    showDailyState(currentDailyIdx);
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
  showDailyState(0);
  el.settingsModal.hidden = true;
});

[el.mealModal, el.quizModal, el.shopModal, el.settingsModal].forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      if (modal === el.quizModal) closeQuizModal();
      else modal.hidden = true;
    }
  });
});

async function init() {
  applyTimeDecay();
  render();
  showDailyState(currentDailyIdx);
  startDailyLoop();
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
