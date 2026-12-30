import { PixelTheater, SCENARIOS } from "./pixel_theater.js?v=12";
import { ACHIEVEMENTS, ACH_CATEGORIES } from "./achievements.js?v=47";
import {
  GACHA_COST,
  GACHA_TEN_COST,
  GACHA_PITY_LIMIT,
  MAX_CARD_RANK,
  getCardRank,
  getRankInfo,
  RARITY_META,
  QUIZ_PROPS,
  READY_GACHA_ART,
  GACHA_CARDS,
  GACHA_SET_MILESTONES,
} from "./gacha_data.js?v=20";
import {
  initFirebaseSync,
  initGoogleIdentityButtons,
  signInGoogle,
  signOutGoogle,
  scheduleCloudSave,
  forceCloudSave,
  pullCloudState,
  getCurrentCloudUser,
  isCloudSessionDisplaced,
  reclaimCloudSession,
} from "./firebase_sync.js?v=68";
import { initCourtBattle } from "./court_battle.js?v=71";
import { createEssayDebateController } from "./essay_debate.js?v=77";
import { createEssayRadarController } from "./essay_radar.js?v=82";
import { createEssayPuzzleController } from "./essay_puzzle.js?v=82";
import { createEssayOutlineController } from "./essay_outline.js?v=82";
import { createEssayTurnaboutController } from "./essay_turnabout.js?v=82";
import { createEssayRedpenController } from "./essay_redpen.js?v=82";
import { createEssayVariantsController } from "./essay_variants.js?v=82";
import { createEssayGraphController } from "./essay_graph.js?v=82";
import { createEssayFlashcardsController } from "./essay_flashcards.js?v=81";
import {
  CHEER_STICKERS,
  GUESTBOOK_STAMPS,
  CONTRACT_MILESTONES,
  makePairId,
  syncUserProfile,
  updateMyNickname,
  sendFriendRequestByCode,
  respondFriendRequest,
  loadFriendshipsAndProfiles,
  subscribeChatMessages,
  sendChatMessage,
  sendDailyCheer,
  loadTodayCheers,
  claimCheerReward,
  createPkChallenge,
  submitOpponentPkResult,
  claimPkReward,
  loadMyPkChallenges,
  buildLeaderboard,
  loadGuestbook,
  postGuestbookNote,
  sendMealGift,
  loadTodayMealGifts,
  claimMealGift,
  loadStudyContracts,
  createStudyContract,
  isContractStreakBroken,
  submitContractDaily,
  postContractDailyNote,
  sendStudyNudge,
  submitHellMakeup,
  claimContractMilestone,
  loadPairQuestionStats,
  loadCoopChallenges,
  createCoopChallenge,
  submitCoopPartnerResult,
  claimCoopReward,
  updateCoopProgress,
  subscribeCoopChallenge,
  getFriendAffinityInfo,
  addFriendAffinity,
  postChallengeNote,
  subscribeFriendshipsRealtime,
  subscribeTodayCheersRealtime,
  startStudySession,
  pingStudySession,
  endStudySession,
  sendStudyCheer,
  subscribeStudyRoom,
  gmLoadOverview,
  gmResetTodayContracts,
  gmSaveExpeditionCardsOverride,
  loadExpeditionCardsOverride,
} from "./friends_social.js?v=65";
import {
  EXPEDITION_ROUTES,
  TAG_EMOJI,
  STARDUST_OVERFLOW,
  ensureExpeditionCardsLoaded,
  applyExpeditionCardsOverride,
  getCardExpeditionMeta,
  getCardStarLevel,
  getCardEffectiveStats,
  getDailyBountyTag,
  getDailyResetCountdownText,
  computeTeamSummary,
  estimateExpeditionRewards,
} from "./expedition.js?v=65";

const SAVE_KEY = "bubu_yier_law_pet_v1";

const IDLE_MODE_META = {
  sleep: {
    key: "sleep",
    badge: "😴 睡覺中",
    lines: (name) => [
      `${name}正在香甜地睡午覺…夢到你司律高分上榜！`,
      `呼嚕嚕…${name}蓋著小被子流口水中～`,
    ],
  },
  daydream: {
    key: "daydream",
    badge: "☁️ 發呆中",
    lines: (name) => [
      `${name}托腮望著窗外發呆，在想等等要吃什麼好料～`,
      `${name}放空充電中，摸摸他就會回神喔！`,
    ],
  },
  study: {
    key: "study",
    badge: "📖 看書中",
    lines: (name) => [
      `${name}戴上圓眼鏡，正認真幫你劃六法重點！`,
      `${name}努力啃法條中，一起加油衝司律吧！`,
    ],
  },
  phone: {
    key: "phone",
    badge: "📱 滑手機中",
    lines: (name) => [
      `${name}趴在地毯上翹腳滑手機，好愜意喔～`,
      `${name}正在滑手機看可愛影片，答題就可以找他玩！`,
    ],
  },
  cheer: {
    key: "cheer",
    badge: "⚖️ 陪讀打氣",
    lines: (name) => [
      `${name}幫你把重點法條都畫上螢光筆了！給你一個大大的讚！`,
      `${name}在你旁邊乖乖陪讀：這題你一定會，衝呀！`,
    ],
  },
  clingy: {
    key: "clingy",
    badge: "💖 超甜黏人中",
    lines: (name) => [
      `${name}抱著愛心靠過來貼貼：最喜歡跟你一起唸書了！`,
      `${name}眼睛閃亮亮地看著你，尾巴都快搖成螺旋槳啦～`,
    ],
  },
  hungry: {
    key: "hungry",
    badge: "🍽️ 肚子餓了",
    lines: (name) => [
      `${name}摸著咕嚕叫的肚子，偷偷瞄著空飯碗…`,
      `${name}好想吃熱騰騰拉麵…快答一題法條餵他吃飯吧！`,
    ],
  },
  starving: {
    key: "starving",
    badge: "🥀 餓扁癱軟中",
    lines: (name) => [
      `${name}已經餓到像麻糬一樣扁在地上了…救命呀～`,
      `${name}頭昏眼花舉起空碗：再不吃飯就要融化了…`,
    ],
  },
  grumpy: {
    key: "grumpy",
    badge: "😤 鬧脾氣中",
    lines: (name) => [
      `${name}鼓起臉頰坐在地上踢腳：哼，好久沒陪我玩了！`,
      `${name}把六法全書蓋在頭上生悶氣…答題陪他玩樂或出遊吧！`,
    ],
  },
  sulking: {
    key: "sulking",
    badge: "💢 背對生悶氣",
    lines: (name) => [
      `${name}轉身背對你不理人了，頭上冒出氣噗噗小烏雲…`,
      `${name}雙手抱胸躲在角落不看鏡頭：快去答題哄哄他！`,
    ],
  },
};

const DAILY_STATES = [
  IDLE_MODE_META.sleep,
  IDLE_MODE_META.daydream,
  IDLE_MODE_META.study,
  IDLE_MODE_META.phone,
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

const DATE_SPOTS = {
  park: {
    key: "park",
    emoji: "🎡",
    name: "遊樂園盪鞦韆",
    badge: "🎡 遊樂園約會中",
    bubuImg: "assets/bubu-play.png",
    yierImg: "assets/yier-play.png",
    coupleXp: 35,
    coins: 35,
    hunger: 0,
    mood: 12,
    memory: "🎡 鞦韆雙人照",
    speech: "布布：「一二你看我盪好高！」一二：「哈哈等等我，一起飛高高～💕」",
  },
  food: {
    key: "food",
    emoji: "🍜",
    name: "美食大餐約會",
    badge: "🍜 美食約會中",
    bubuImg: "assets/scenes/bubu_ramen.webp",
    yierImg: "assets/scenes/yier_ramen.webp",
    coupleXp: 35,
    coins: 30,
    hunger: 15,
    mood: 10,
    memory: "🍜 雙人拉麵約會",
    speech: "布布：「這碗拉麵分你一半！」一二：「跟布布一起吃什麼都變超美味！😋」",
  },
  library: {
    key: "library",
    emoji: "📚",
    name: "圖書館共讀",
    badge: "📚 圖書館共讀中",
    bubuImg: "assets/scenes/bubu_study.webp",
    yierImg: "assets/scenes/yier_study.webp",
    coupleXp: 30,
    coins: 45,
    hunger: -4,
    mood: 8,
    memory: "📚 司律共讀筆記",
    speech: "布布：「一二這條刑法我考你喔～」一二：「哼哼我早就背熟了，我們一起上榜！📖」",
  },
  beach: {
    key: "beach",
    emoji: "🏖️",
    name: "海邊看夕陽",
    badge: "🏖️ 海邊散步中",
    bubuImg: "assets/bubu-gift.png",
    yierImg: "assets/yier-gift.png",
    coupleXp: 40,
    coins: 35,
    hunger: -4,
    mood: 15,
    memory: "🏖️ 海邊夕陽牽手",
    speech: "布布：「海風吹起來好舒服喔～」一二：「牽緊緊，以後還要一起去好多地方！🌅」",
  },
};

const COUPLE_TITLES = [
  "司律好戰友",
  "默契小夥伴",
  "曖昧升溫中",
  "甜蜜小情侶",
  "靈魂伴侶熊",
  "金榜神仙眷侶",
];

const LUCKY_FORTUNES = [
  { grade: "👑 金榜特吉（頭獎）", coins: 5288, weight: 5, jackpot: true, quote: "傳說級歐皇降臨！雙熊敲響黃金法槌，司律必上榜！" },
  { grade: "🌟 狀元大吉", coins: 888, weight: 8, quote: "手感發燙！爭點一眼看穿，今天刷題勢如破竹！" },
  { grade: "✨ 法學上吉", coins: 500, weight: 15, quote: "實務見解與法條通通記牢，適合來場 PK 或協力！" },
  { grade: "🍀 順心吉", coins: 320, weight: 27, quote: "穩紮穩打就是最強實力，記得抽張紀念卡犒賞自己！" },
  { grade: "🌸 小確幸吉", coins: 200, weight: 25, quote: "剛好夠轉一顆扭蛋！輕鬆刷題累積上榜實力！" },
  { grade: "🧸 雙熊加油籤", coins: 100, weight: 20, quote: "雙熊抱抱你！慢慢來也沒關係，每天進步一點點！" },
];

function pickWeightedFortune() {
  const total = LUCKY_FORTUNES.reduce((sum, f) => sum + (f.weight || 1), 0);
  let r = Math.random() * total;
  for (const f of LUCKY_FORTUNES) {
    r -= f.weight || 1;
    if (r <= 0) return f;
  }
  return LUCKY_FORTUNES[LUCKY_FORTUNES.length - 1];
}

const PET_META = {
  bubu: {
    name: "布布",
    // 10 idle/mood + 3 meal video slots per pet (set path when MP4 is ready, null falls back to images[])
    videos: {
      study: "assets/videos/bubu_study.mp4",
      sleep: "assets/videos/bubu_sleep.mp4",
      daydream: "assets/videos/bubu_daydream.mp4",
      phone: "assets/videos/bubu_phone.mp4",
      hungry: "assets/videos/bubu_hungry.mp4",
      starving: "assets/videos/bubu_starving.mp4",
      grumpy: "assets/videos/bubu_grumpy.mp4",
      sulking: "assets/videos/bubu_sulking.mp4",
      cheer: "assets/videos/bubu_cheer.mp4",
      clingy: "assets/videos/bubu_clingy.mp4",
      ramen: "assets/videos/bubu_ramen.mp4",
      burger: "assets/videos/bubu_burger.mp4",
      chicken: "assets/videos/bubu_chicken.mp4",
    },
    images: {
      sleep: "assets/scenes/bubu_sleep.webp",
      daydream: "assets/scenes/bubu_daydream.webp",
      study: "assets/scenes/bubu_study.webp",
      phone: "assets/scenes/bubu_phone.webp",
      hungry: "assets/scenes/bubu_daydream.webp",
      starving: "assets/scenes/bubu_sleep.webp",
      grumpy: "assets/scenes/bubu_daydream.webp",
      sulking: "assets/scenes/bubu_sleep.webp",
      cheer: "assets/scenes/bubu_study.webp",
      clingy: "assets/scenes/bubu_phone.webp",
      ramen: "assets/scenes/bubu_ramen.webp",
      burger: "assets/scenes/bubu_burger.webp",
      chicken: "assets/scenes/bubu_chicken.webp",
      play: "assets/bubu-play.png",
      gift: "assets/bubu-gift.png",
    },
  },
  yier: {
    name: "一二",
    // 10 idle/mood + 3 meal video slots per pet (set path when MP4 is ready, null falls back to images[])
    videos: {
      study: "assets/videos/yier_study.mp4",
      sleep: "assets/videos/yier_sleep.mp4",
      daydream: null, // 預留: assets/videos/yier_daydream.mp4
      phone: null, // 預留: assets/videos/yier_phone.mp4
      hungry: null, // 預留: assets/videos/yier_hungry.mp4
      starving: null, // 預留: assets/videos/yier_starving.mp4
      grumpy: null, // 預留: assets/videos/yier_grumpy.mp4
      sulking: null, // 預留: assets/videos/yier_sulking.mp4
      cheer: null, // 預留 (好感40+): assets/videos/yier_cheer.mp4
      clingy: null, // 預留 (好感80+): assets/videos/yier_clingy.mp4
      ramen: null, // 預留: assets/videos/yier_ramen.mp4
      burger: null, // 預留: assets/videos/yier_burger.mp4
      chicken: null, // 預留: assets/videos/yier_chicken.mp4
    },
    images: {
      sleep: "assets/scenes/yier_sleep.webp",
      daydream: "assets/scenes/yier_daydream.webp",
      study: "assets/scenes/yier_study.webp",
      phone: "assets/scenes/yier_phone.webp",
      hungry: "assets/scenes/yier_daydream.webp",
      starving: "assets/scenes/yier_sleep.webp",
      grumpy: "assets/scenes/yier_daydream.webp",
      sulking: "assets/scenes/yier_sleep.webp",
      cheer: "assets/scenes/yier_study.webp",
      clingy: "assets/scenes/yier_phone.webp",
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
  const now = Date.now();
  return {
    activePet: "bubu",
    coins: 30,
    streak: 0,
    bestStreak: 0,
    feedCount: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    subjectFilter: "ALL",
    questionBankMode: "past",
    lastUpdated: now,
    lastDecayAt: now,
    lastLuckyDate: "",
    blitzBest: 0,
    mistakes: [],
    solvedIds: [],
    claimedAchievements: [],
    props: {},
    gacha: {
      owned: {},
      points: 0,
      totalPulls: 0,
      pity: 0,
      claimedMilestones: [],
    },
    stats: {
      subjectCorrect: {},
      meals: { ramen: 0, burger: 0, chicken: 0 },
      playCount: 0,
      outingCount: 0,
      petTaps: 0,
      mistakesFixed: 0,
      luckyDraws: 0,
    },
    couple: { level: 1, xp: 0, dates: 0, memories: [] },
    pets: {
      bubu: { hunger: 75, mood: 80, affection: 75, xp: 0, level: 1, gifts: [] },
      yier: { hunger: 75, mood: 80, affection: 75, xp: 0, level: 1, gifts: [] },
    },
  };
}

const TOGETHER_SCENES = [
  {
    id: "sofa_tv",
    emoji: "🛋️",
    title: "窩沙發看電視",
    badge: "🛋️ 窩沙發看電視吃爆米花",
    img: "assets/together/sofa_tv.webp",
    requiredDates: 0,
    dialogues: [
      "布布：「這部律政劇的反轉太神了！」一二：「爆米花先分我一口，蓋毯子貼貼看最幸福～🍿」",
      "一二：「主角主張的那條是不是民法184？」布布：「沒錯！連看劇都在複習司律哈哈📺」",
      "布布：「冷氣有點冷，小被被分你一半！」一二：「暖呼呼的～再靠過來一點點嘛💕」",
      "一二：「這顆焦糖爆米花超大顆，留給你！」布布：「哇謝謝一二，你對我最好了😋」",
      "布布：「看完這集去刷 5 題刑法好嗎？」一二：「成交！先讓我把片尾彩蛋看完✨」",
      "一二：「布布你腮紅上黏到爆米花啦哈哈！」布布：「唔？幫我拿掉啦～（臉紅）」",
      "布布：「考完司律那天，我們要連追十集！」一二：「還要配大桶焦糖爆米花跟冰可樂🥤」",
      "一二：「靠在你肩膀看電視，疲勞都消滅時效完成了～」布布：「那我就多給你靠一會兒💕」",
    ],
  },
  {
    id: "cook_wait",
    emoji: "🍳",
    title: "下廚與期待等吃",
    badge: "🍳 布布大廚煮菜 × 一二敲碗等吃",
    img: "assets/together/cook_wait.webp",
    requiredDates: 1,
    dialogues: [
      "一二（敲碗）：「哇好香！今天煮什麼好料？」布布：「特製元氣濃湯，馬上出鍋囉！🍲」",
      "布布：「我踩在小板凳上攪拌超穩的！」一二：「眼睛都亮了，叉子湯匙已就定位✨」",
      "一二：「依餐桌期待權，請求 3 分鐘內上菜！」布布：「哈哈遵命，馬上履行債務！」",
      "布布：「加了愛心秘方，喝完法條過目不忘！」一二：「那我要喝兩大碗😋」",
      "一二：「聞到香味，肚子叫到鄰居都聽到啦～」布布：「再忍十秒，試喝一口剛剛好！」",
      "布布：「乖乖坐著等，別偷吃桌上吐司喔！」一二：「才沒有呢～（偷偷吞口水）」",
      "一二：「今天你下廚，等一下洗碗交給我吧！」布布：「分工合作最棒了，先吃飽衝司律💕」",
      "布布：「叮叮叮～主廚特餐完成！」一二：「耶！！開動囉，布布料理世界第一好吃👏」",
    ],
  },
  {
    id: "study_cozy",
    emoji: "📖",
    title: "書房陪讀下午茶",
    badge: "📖 書房陪讀 × 愛心午茶點心",
    img: "assets/together/study_cozy.webp",
    requiredDates: 2,
    dialogues: [
      "一二：「唸書辛苦啦！熱奶茶跟餅乾送達～」布布：「哇太貼心了，瞬間滿血復活！☕」",
      "布布：「戴圓眼鏡翻紅皮六法，專業度加倍！」一二：「吃片餅乾補腦，刑法交給你🍪」",
      "一二：「考你喔，毀損罪是刑法第幾條？」布布：「第 354 條！答對多吃一片餅乾嗎？」",
      "布布：「有你端下午茶陪讀，法條都變甜了～」一二：「那高分上榜要帶我去吃大餐喔💕」",
      "一二：「檯燈暖暖的，你畫重點樣子好可愛！」布布：「嘿嘿被你誇到都不好意思了📖」",
      "布布：「這題行政法爭點我卡住了…」一二：「喝口熱茶深呼吸，我們一起看一定懂！」",
      "一二：「剛烤的餅乾沒違法添加，符合比例原則！」布布：「哈哈這口香脆滿分！」",
      "布布：「休息十分鐘，換我抽考民法債編喔！」一二：「沒問題，一二隨時接招✨」",
    ],
  },
  {
    id: "boba_cake",
    emoji: "🧋",
    title: "珍奶草莓蛋糕",
    badge: "🧋 珍奶草莓蛋糕甜蜜午茶",
    img: "assets/together/boba_cake.webp",
    requiredDates: 3,
    dialogues: [
      "一二：「吸溜～黑糖珍珠超 Q 彈！」布布：「草莓蛋糕上的大草莓留給你吃🍓」",
      "布布：「這塊草莓蛋糕我們依民法共有分一半！」一二：「好喔，但鮮奶油我要多一點點😋」",
      "一二：「刷完一回合民訴，就要用全糖珍奶續命！」布布：「喝完這杯，記憶力直接加滿🧋」",
      "布布：「粉紅吸管配薄荷綠吸管，我們是情侶款！」一二：「嘻嘻，乾杯～祝我們司律高分💕」",
      "一二：「猜猜我一口能吸起幾顆珍珠？」布布：「不要貪心嗆到啦，慢慢喝哈哈😆」",
      "布布：「下午茶吃太開心，罪惡感先聲請暫緩執行！」一二：「准許！今日免責吃甜點✨」",
    ],
  },
  {
    id: "hotpot_photo",
    emoji: "🍲",
    title: "火鍋相機先吃",
    badge: "🍲 鴛鴦火鍋 × 認真幫肉盤拍照",
    img: "assets/together/hotpot_photo.webp",
    requiredDates: 4,
    dialogues: [
      "布布（認真）：「別動別動！這朵玫瑰肉盤超美！」一二：「布布你眉頭都皺起來了哈哈📸」",
      "一二：「依美食程序法，下鍋前必須先拍十張！」布布：「收到！光線角度已完美構圖🔥」",
      "布布：「白鍋涮蔬菜，紅鍋涮這盤雪花牛！」一二：「咕嚕咕嚕滾了，拍完我要馬上開吃🍲」",
      "一二：「布布拍得好看嗎？我手舉得有點痠了～」布布：「超可愛！肉跟一二都滿分💯」",
      "布布：「誰先搶走最後一塊鴨血就構成不當得利！」一二：「那我現在就先夾到你碗裡💕」",
      "一二：「考完司律一定要來吃十盤玫瑰花肉！」布布：「沒問題，今天先用相機存證😆」",
    ],
  },
  {
    id: "beach_hand",
    emoji: "🏖️",
    title: "海邊牽手踏浪",
    badge: "🏖️ 陽光沙灘牽手散步",
    img: "assets/together/beach_hand.webp",
    requiredDates: 6,
    dialogues: [
      "布布：「海風吹起來超舒服，沙子軟綿綿的！」一二：「牽緊緊！看我們堆的小沙堡好可愛🏰」",
      "一二：「這顆紫色貝殼跟海星超漂亮！」布布：「送給最可愛的一二當幸運護身符🐚」",
      "布布：「海浪打過來冰冰涼涼的！」一二：「哈哈差點淋濕腳丫，快往旁邊跳🌊」",
      "一二：「在沙灘上蓋城堡算不算定著物？」布布：「哈哈放假就別管民法66條啦，專心玩☀️」",
      "布布：「看那邊有小帆船耶！揮手打招呼～」一二：「希望我們的分數也一帆風順⛵」",
      "一二：「只要牽著布布的手，去哪裡都是海島度假！」布布：「走！等等去陽傘下吃冰💕」",
    ],
  },
  {
    id: "rollercoaster",
    emoji: "🎢",
    title: "雲霄飛車尖叫",
    badge: "🎢 雲霄飛車超嗨 × 布布嚇哭",
    img: "assets/together/rollercoaster.webp",
    requiredDates: 8,
    dialogues: [
      "一二：「耶呼！！舉起雙手超刺激的啦！！」布布：「嗚哇哇要衝下去了！快讓我下車！！😱」",
      "布布：「這高度絕對違反憲法比例原則啦！！」一二：「哈哈布布眼睛睜開，風景超美🎢」",
      "一二：「前面還有 360 度大迴圈喔衝啊！」布布：「冷汗直流…安全桿千萬別鬆開啊💦」",
      "布布：「早知道剛剛就只去搭旋轉木馬…」一二：「別怕！下來我請你吃大支冰淇淋壓驚🍦」",
      "一二：「把背不起來的法條通通尖叫甩出去！」布布：「啊——民法184——刑法354——！！」",
      "布布：「這算緊急避難嗎我要躲進你懷裡！」一二：「哈哈好啦，下站我們去搭溫柔摩天輪💕」",
    ],
  },
  {
    id: "ferris_sunset",
    emoji: "🎡",
    title: "摩天輪夕陽",
    badge: "🎡 摩天輪車廂浪漫看夕陽",
    img: "assets/together/ferris_sunset.webp",
    requiredDates: 10,
    dialogues: [
      "布布：「呼…摩天輪溫柔多了，夕陽好美喔！」一二：「橘粉色的天空，跟你一起看最浪漫🌅」",
      "一二：「伸出小手碰碰～我們升到最高點囉！」布布：「聽說在最高點許願司律必上榜✨」",
      "布布：「下面遊樂園的燈火一顆一顆亮起來了！」一二：「好像一整片星星掉在地上🎡」",
      "一二：「剛搭雲霄飛車嚇壞的布布終於回神啦？」布布：「嘿嘿，現在只覺得心裡暖呼呼的💕」",
      "布布：「這個小車廂像我們的秘密基地一樣！」一二：「如果時間可以聲請假處分停在這刻就好了」",
      "一二：「小花吊飾跟著輕輕搖晃好療癒～」布布：「以後每個季節都要跟你再來搭一次🌸」",
    ],
  },
  {
    id: "snow_canal",
    emoji: "❄️",
    title: "雪國運河漫步",
    badge: "❄️ 雪國小鎮運河牽手散步",
    img: "assets/together/snow_canal.webp",
    requiredDates: 12,
    dialogues: [
      "一二：「下雪了耶！踩在雪地上嘎吱嘎吱響～」布布：「牽緊我的手，走慢點才不會滑倒喔❄️」",
      "布布：「黃昏的復古路燈照在運河上好夢幻！」一二：「好像走進童話繪本的小樽運河一樣✨」",
      "一二：「布布你頭上落了一片小雪花！」布布：「你的小圓耳朵也白白的，超可愛啦☃️」",
      "布布：「手冰冰的嗎？放進我的暖暖熊掌裡！」一二：「哇立刻變暖了，你是最棒的暖暖包💕」",
      "一二：「走完這條運河，我們去喝熱呼呼玉米濃湯！」布布：「好！還要配烤熱騰騰起司蛋糕🧀」",
      "布布：「這趟雪國旅行是司律上榜的慶功之旅！」一二：「約定好了喔，打勾勾絕不撤回要約🤙」",
    ],
  },
  {
    id: "songkran_water",
    emoji: "💦",
    title: "泰國潑水節",
    badge: "💦 泰國潑水節水槍大戰",
    img: "assets/together/songkran_water.webp",
    requiredDates: 15,
    dialogues: [
      "布布：「看我的雙管水槍連發！咻咻咻～」一二：「哼！我左手水盆右手粉紅水槍反擊💦」",
      "一二：「哈哈布布射偏了！接我這招水花攻擊！」布布：「這叫正當防衛！我要全開火力啦🔫」",
      "布布：「哇天上出現一道超大彩虹耶！」一二：「潑水節代表滿滿祝福，祝你司律金榜題名🌈」",
      "一二：「臉頰都濕答答的，但好涼快超好玩！」布布：「金色佛寺前開水槍戰太熱血啦☀️」",
      "布布：「銀水盆看起來威力超強，我先閃！」一二：「別跑！收下我滿滿的幸運水花吧😆」",
      "一二：「玩完水戰去喝泰式奶茶配芒果糯米飯！」布布：「贊成！全票通過無異議🧋」",
    ],
  },
];

const COMING_SOON_TOGETHER = [];

const FALLBACK_QUESTIONS = [
  { id: "fb_1", subject: "刑法", question: "刑法普通毀損罪規定於第幾條，法定最高有期徒刑為何？", options: ["第 354 條；2 年以下有期徒刑", "第 352 條；3 年以下有期徒刑", "第 320 條；5 年以下有期徒刑", "第 356 條；2 年以下有期徒刑"], answer: 0, note: "刑法第 354 條規定，毀棄、損壞前二條以外之他人之物或致令不堪用，足以生損害於公眾或他人者，處二年以下有期徒刑、拘役或一萬五千元以下罰金。" },
  { id: "fb_2", subject: "民法", question: "依民法第 184 條第 1 項前段，一般侵權行為之主觀要件為何？", options: ["故意或過失", "限於故意", "限於重大過失", "無過失責任"], answer: 0, note: "民法第 184 條第 1 項前段：因故意或過失，不法侵害他人之權利者，負損害賠償責任。" },
  { id: "fb_3", subject: "民法", question: "依現行民法第 12 條規定，滿幾歲為成年？", options: ["18 歲", "20 歲", "16 歲", "19 歲"], answer: 0, note: "現行民法第 12 條已修正為「滿十八歲為成年」。" },
  { id: "fb_4", subject: "憲法", question: "憲法第 23 條所揭示限制人民基本權之重要原則為何？", options: ["法律保留原則與比例原則", "罪刑法定原則", "不告不理原則", "契約自由原則"], answer: 0, note: "憲法第 23 條規定基本權除為防止妨礙他人自由、避免緊急危難、維持社會秩序或增進公共利益所必要者外，不得以法律限制之。" },
  { id: "fb_5", subject: "行政法", question: "依行政程序法第 92 條，行政處分針對之事件性質為何？", options: ["公法上具體事件", "公法上抽象法規", "私法上具體契約", "純粹事實行為"], answer: 0, note: "行政程序法第 92 條第 1 項：行政機關就公法上具體事件所為之決定或其他公權力措施而對外直接發生法律效果之單方行政行為。" },
  { id: "fb_6", subject: "刑事訴訟法", question: "依刑事訴訟法第 154 條第 1 項，被告未經審判證明有罪確定前，應如何推定？", options: ["推定其為無罪", "推定其有罪", "視檢察官起訴書而定", "交由法院裁量"], answer: 0, note: "刑事訴訟法第 154 條第 1 項明定無罪推定原則。" },
  { id: "fb_7", subject: "民事訴訟法", question: "民事訴訟法第 277 條關於舉證責任分配之原則為何？", options: ["主張有利於己之事實者負舉證責任", "一律由原告負全部舉證責任", "一律由被告負舉證責任", "由法院職權調查免除舉證"], answer: 0, note: "民事訴訟法第 277 條本文：當事人主張有利於己之事實者，就其事實有舉證之責任。" },
  { id: "fb_8", subject: "商法", question: "依公司法第 23 條第 1 項，公司負責人應忠實執行業務並盡何種注意義務？", options: ["善良管理人之注意義務", "與處理自己事務為同一注意", "重大過失注意義務", "無須負任何注意義務"], answer: 0, note: "公司法第 23 條第 1 項規定公司負責人應負忠實義務及善良管理人之注意義務。" },
];

let state = loadState();
let questions = [];
let questionsPromise = null;
let usingFallbackQuestions = false;
let dialogues = { bubu: [], yier: [], couple: [] };
let currentQuiz = null;
let quizRequestToken = 0;
let toastTimer = null;
let poseTimer = null;
let dailyTimer = null;
let decayTimer = null;
let blitzInterval = null;
let currentDailyIdx = Math.floor(Math.random() * DAILY_STATES.length);
let isBusyAction = false;
let activeTab = "pet";
let theaterMode = "date";
let activeScenario = null;
let dateSessionActive = false;
let theater = null;
let activeTogetherId = TOGETHER_SCENES[0].id;
let togetherLineIdx = 0;
let hasNewTogetherUnlock = false;
let activeAchCat = "all";
let gachaCardDialogues = {};
let activeGachaFilter = "all";
let lastGachaPullCount = 1;
let gachaSpinTimer = null;

// DOM refs
const el = {
  petSwitcher: document.getElementById("pet-switcher"),
  pageTitlePill: document.getElementById("page-title-pill"),
  switchBubu: document.getElementById("switch-bubu"),
  switchYier: document.getElementById("switch-yier"),
  dotBubu: document.getElementById("dot-bubu"),
  dotYier: document.getElementById("dot-yier"),
  coinCount: document.getElementById("coin-count"),
  petName: document.getElementById("pet-name"),
  petTitle: document.getElementById("pet-title"),
  streakBadge: document.getElementById("streak-badge"),
  streakCount: document.getElementById("streak-count"),
  careAlert: document.getElementById("care-alert"),
  speechBubble: document.getElementById("speech-bubble"),
  petStage: document.getElementById("pet-stage"),
  activityBadge: document.getElementById("activity-badge"),
  petImg: document.getElementById("pet-img"),
  petVideo: document.getElementById("pet-video"),
  serveTray: document.getElementById("serve-tray"),
  serveEmoji: document.getElementById("serve-emoji"),
  serveText: document.getElementById("serve-text"),
  fxLayer: document.getElementById("fx-layer"),
  giftsStrip: document.getElementById("gifts-strip"),
  barHunger: document.getElementById("bar-hunger"),
  valHunger: document.getElementById("val-hunger"),
  barMood: document.getElementById("bar-mood"),
  valMood: document.getElementById("val-mood"),
  barAffection: document.getElementById("bar-affection"),
  valAffection: document.getElementById("val-affection"),
  barXp: document.getElementById("bar-xp"),
  valXp: document.getElementById("val-xp"),
  currentSubjectLabel: document.getElementById("current-subject-label"),
  quickSubjectBtn: document.getElementById("quick-subject-btn"),
  // Tabs
  tabPet: document.getElementById("tab-pet"),
  tabDate: document.getElementById("tab-date"),
  tabTogether: document.getElementById("tab-together"),
  tabHub: document.getElementById("tab-hub"),
  togetherDot: document.getElementById("together-dot"),
  hubDot: document.getElementById("hub-dot"),
  // Date / Pixel Theater tab
  coupleTitle: document.getElementById("couple-title"),
  dateCountBadge: document.getElementById("date-count-badge"),
  barCouple: document.getElementById("bar-couple"),
  valCouple: document.getElementById("val-couple"),
  coupleSceneLabel: document.getElementById("couple-scene-label"),
  pixelCanvas: document.getElementById("pixel-theater-canvas"),
  dateLockOverlay: document.getElementById("date-lock-overlay"),
  lockEmoji: document.getElementById("lock-emoji"),
  lockTitle: document.getElementById("lock-title"),
  lockSub: document.getElementById("lock-sub"),
  modeDateBtn: document.getElementById("mode-date-btn"),
  modeHomeBtn: document.getElementById("mode-home-btn"),
  unlockSceneBtn: document.getElementById("unlock-scene-btn"),
  albumModeLabel: document.getElementById("album-mode-label"),
  coupleSpeech: document.getElementById("couple-speech"),
  dateFxLayer: document.getElementById("date-fx-layer"),
  dateMemories: document.getElementById("date-memories"),
  // Together HD Living Space tab
  togetherLevelBadge: document.getElementById("together-level-badge"),
  gotoDateBtn: document.getElementById("goto-date-btn"),
  togetherDatesCount: document.getElementById("together-dates-count"),
  togetherUnlockedCount: document.getElementById("together-unlocked-count"),
  togetherHdFrame: document.getElementById("together-hd-frame"),
  togetherSceneBadge: document.getElementById("together-scene-badge"),
  togetherHdImg: document.getElementById("together-hd-img"),
  togetherFxLayer: document.getElementById("together-fx-layer"),
  togetherDialogue: document.getElementById("together-dialogue"),
  togetherGallery: document.getElementById("together-gallery"),
  // Hub tab
  gachaCountBadge: document.getElementById("gacha-count-badge"),
  gachaPityLeft: document.getElementById("gacha-pity-left"),
  gachaPoints: document.getElementById("gacha-points"),
  gachaMilestoneDot: document.getElementById("gacha-milestone-dot"),
  openGachaAlbum: document.getElementById("open-gacha-album"),
  gachaPull1: document.getElementById("gacha-pull-1"),
  gachaPull10: document.getElementById("gacha-pull-10"),
  propTotalOwned: document.getElementById("prop-total-owned"),
  openPropShop: document.getElementById("open-prop-shop"),
  luckyStatus: document.getElementById("lucky-status"),
  drawLuckyBtn: document.getElementById("draw-lucky-btn"),
  luckyResult: document.getElementById("lucky-result"),
  blitzBest: document.getElementById("blitz-best"),
  startBlitzBtn: document.getElementById("start-blitz-btn"),
  mistakeCount: document.getElementById("mistake-count"),
  practiceMistakeBtn: document.getElementById("practice-mistake-btn"),
  achProgress: document.getElementById("ach-progress"),
  achClaimAll: document.getElementById("ach-claim-all"),
  achFilters: document.getElementById("ach-filters"),
  achGrid: document.getElementById("ach-grid"),
  // Meal modal
  mealModal: document.getElementById("meal-modal"),
  mealPetName: document.getElementById("meal-pet-name"),
  openMealMenu: document.getElementById("open-meal-menu"),
  closeMeal: document.getElementById("close-meal"),
  // Quiz modal
  quizModal: document.getElementById("quiz-modal"),
  quizSubject: document.getElementById("quiz-subject"),
  quizGoal: document.getElementById("quiz-goal"),
  blitzTimer: document.getElementById("blitz-timer"),
  quizQuestion: document.getElementById("quiz-question"),
  quizHintBox: document.getElementById("quiz-hint-box"),
  quizActiveBuffs: document.getElementById("quiz-active-buffs"),
  quizPropSection: document.getElementById("quiz-prop-section"),
  quizCoinCount: document.getElementById("quiz-coin-count"),
  quizPropStrip: document.getElementById("quiz-prop-strip"),
  quizOptions: document.getElementById("quiz-options"),
  quizFeedback: document.getElementById("quiz-feedback"),
  feedbackTitle: document.getElementById("feedback-title"),
  feedbackNote: document.getElementById("feedback-note"),
  feedbackStatutes: document.getElementById("feedback-statutes"),
  bankToggleBtn: document.getElementById("bank-toggle-btn"),
  quickGachaBtn: document.getElementById("quick-gacha-btn"),
  settingsBankChips: document.getElementById("settings-bank-chips"),
  quizNextMistake: document.getElementById("quiz-next-mistake"),
  quizContinue: document.getElementById("quiz-continue"),
  closeQuiz: document.getElementById("close-quiz"),
  // Shop modal
  shopModal: document.getElementById("shop-modal"),
  shopPetName: document.getElementById("shop-pet-name"),
  shopCoins: document.getElementById("shop-coins"),
  shopGrid: document.getElementById("shop-grid"),
  openShop: document.getElementById("open-shop"),
  closeShop: document.getElementById("close-shop"),
  // Prop Shop modal
  propShopModal: document.getElementById("prop-shop-modal"),
  propShopCoins: document.getElementById("prop-shop-coins"),
  propShopGrid: document.getElementById("prop-shop-grid"),
  closePropShop: document.getElementById("close-prop-shop"),
  // Gacha modals
  gachaTest1: document.getElementById("gacha-test-1"),
  gachaTest10: document.getElementById("gacha-test-10"),
  gachaResultModal: document.getElementById("gacha-result-modal"),
  gachaResultTitle: document.getElementById("gacha-result-title"),
  closeGachaResult: document.getElementById("close-gacha-result"),
  gachaCapsuleStage: document.getElementById("gacha-capsule-stage"),
  gachaVideoBox: document.getElementById("gacha-video-box"),
  gachaVideoBadge: document.getElementById("gacha-video-badge"),
  gachaIntroVideo: document.getElementById("gacha-intro-video"),
  gachaSkipVideo: document.getElementById("gacha-skip-video"),
  gachaRevealBody: document.getElementById("gacha-reveal-body"),
  gachaSkipSpinBar: document.getElementById("gacha-skip-spin-bar"),
  gachaSkipSpinBtn: document.getElementById("gacha-skip-spin-btn"),
  gachaRevealGrid: document.getElementById("gacha-reveal-grid"),
  gachaRankupPreview: document.getElementById("gacha-rankup-preview"),
  gachaRevealSummary: document.getElementById("gacha-reveal-summary"),
  gachaAgainBtn: document.getElementById("gacha-again-btn"),
  gachaGotoAlbumBtn: document.getElementById("gacha-goto-album-btn"),
  gachaAlbumModal: document.getElementById("gacha-album-modal"),
  albumOwnedCount: document.getElementById("album-owned-count"),
  albumPoints: document.getElementById("album-points"),
  closeGachaAlbum: document.getElementById("close-gacha-album"),
  gachaMilestones: document.getElementById("gacha-milestones"),
  gachaFilters: document.getElementById("gacha-filters"),
  gachaAlbumGrid: document.getElementById("gacha-album-grid"),
  gachaDetailModal: document.getElementById("gacha-detail-modal"),
  detailCardHead: document.getElementById("detail-card-head"),
  closeGachaDetail: document.getElementById("close-gacha-detail"),
  gachaDetailBody: document.getElementById("gacha-detail-body"),
  // Settings modal
  settingsModal: document.getElementById("settings-modal"),
  openSettings: document.getElementById("open-settings"),
  closeSettings: document.getElementById("close-settings"),
  subjectChips: document.getElementById("subject-chips"),
  statTotalQ: document.getElementById("stat-total-q"),
  statCycleSolved: document.getElementById("stat-cycle-solved"),
  statCorrect: document.getElementById("stat-correct"),
  statRate: document.getElementById("stat-rate"),
  cloudSignedOut: document.getElementById("cloud-signed-out"),
  cloudSignedIn: document.getElementById("cloud-signed-in"),
  googleSigninBtn: document.getElementById("google-signin-btn"),
  cloudUserAvatar: document.getElementById("cloud-user-avatar"),
  cloudUserName: document.getElementById("cloud-user-name"),
  cloudUserEmail: document.getElementById("cloud-user-email"),
  cloudSyncStatus: document.getElementById("cloud-sync-status"),
  cloudSyncNow: document.getElementById("cloud-sync-now"),
  googleSignoutBtn: document.getElementById("google-signout-btn"),
  exportSave: document.getElementById("export-save"),
  importSave: document.getElementById("import-save"),
  saveCodeInput: document.getElementById("save-code-input"),
  backupMsg: document.getElementById("backup-msg"),
  resetSave: document.getElementById("reset-save"),
  appToast: document.getElementById("app-toast"),
};

function normalizeState(parsed) {
  const def = defaultState();
  if (!parsed || typeof parsed !== "object") return def;
  const activePet = parsed.activePet === "yier" ? "yier" : "bubu";
  return {
    ...def,
    ...parsed,
    activePet,
    lastDecayAt: parsed.lastDecayAt || parsed.lastUpdated || Date.now(),
    props: parsed.props && typeof parsed.props === "object" ? { ...parsed.props } : {},
    gacha: {
      ...def.gacha,
      ...(parsed.gacha || {}),
      owned: parsed.gacha?.owned && typeof parsed.gacha.owned === "object" ? { ...parsed.gacha.owned } : {},
      points: Number(parsed.gacha?.points || 0),
      totalPulls: Number(parsed.gacha?.totalPulls || 0),
      pity: Number(parsed.gacha?.pity || 0),
      claimedMilestones: Array.isArray(parsed.gacha?.claimedMilestones) ? [...parsed.gacha.claimedMilestones] : [],
    },
    stats: {
      ...def.stats,
      ...(parsed.stats || {}),
      subjectCorrect: { ...(parsed.stats?.subjectCorrect || {}) },
      meals: { ...def.stats.meals, ...(parsed.stats?.meals || {}) },
    },
    couple: {
      ...def.couple,
      ...(parsed.couple || {}),
      memories: Array.isArray(parsed.couple?.memories) ? parsed.couple.memories : [],
    },
    pets: {
      bubu: {
        ...def.pets.bubu,
        ...(parsed.pets?.bubu || {}),
        gifts: Array.isArray(parsed.pets?.bubu?.gifts) ? parsed.pets.bubu.gifts : [],
      },
      yier: {
        ...def.pets.yier,
        ...(parsed.pets?.yier || {}),
        gifts: Array.isArray(parsed.pets?.yier?.gifts) ? parsed.pets.yier.gifts : [],
      },
    },
    mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
    solvedIds: Array.isArray(parsed.solvedIds) ? parsed.solvedIds : [],
    claimedAchievements: Array.isArray(parsed.claimedAchievements) ? parsed.claimedAchievements : [],
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultState();
    return normalizeState(JSON.parse(raw));
  } catch {
    return defaultState();
  }
}

let suppressCloudPush = false;

function saveState(syncCloud = true) {
  if (typeof isCloudSessionDisplaced === "function" && isCloudSessionDisplaced()) return;
  state.lastUpdated = Date.now();
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors (e.g. Safari private mode / quota) so gameplay never stalls
  }
  if (syncCloud && !suppressCloudPush && getCurrentCloudUser()) {
    scheduleCloudSave(state);
  }
}

function showToast(message, durationMs = 2400) {
  if (!el.appToast) return;
  el.appToast.textContent = message;
  el.appToast.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    if (el.appToast) el.appToast.hidden = true;
  }, durationMs);
}

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function yesterdayKey() {
  const d = new Date(Date.now() - 24 * 60 * 60 * 1000);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// Smooth time-based decay for hunger, mood, affection, and couple sweetness
function applyTimeDecay() {
  const now = Date.now();
  const last = state.lastDecayAt || state.lastUpdated || now;
  const elapsedMs = now - last;
  if (elapsedMs < 60 * 1000) return false;

  const hours = elapsedMs / (1000 * 60 * 60);
  for (const key of ["bubu", "yier"]) {
    const p = state.pets[key];
    p.hunger = clamp(p.hunger - hours * 6, 0, 100);
    const moodRate = p.hunger < 35 ? 8 : 4.5;
    p.mood = clamp(p.mood - hours * moodRate, 0, 100);
    const affRate = (p.hunger < 35 || p.mood < 35) ? 6.5 : 3;
    p.affection = clamp((p.affection ?? 75) - hours * affRate, 0, 100);
  }

  if (hours >= 3 && state.couple.xp > 0) {
    state.couple.xp = Math.max(0, Math.round(state.couple.xp - (hours - 2) * 2));
  }

  state.lastDecayAt = now;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
  return true;
}

function clamp(v, min = 0, max = 100) {
  return Math.max(min, Math.min(max, v));
}

function xpNeeded(level) {
  return level * 100;
}

function addXp(target, amount) {
  target.xp += amount;
  let leveledUp = false;
  while (target.xp >= xpNeeded(target.level)) {
    target.xp -= xpNeeded(target.level);
    target.level += 1;
    leveledUp = true;
  }
  return leveledUp;
}

function getLevelTitle(level) {
  return LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)];
}

function getCoupleTitle(level) {
  return COUPLE_TITLES[Math.min(level - 1, COUPLE_TITLES.length - 1)];
}

function spawnParticles(emoji = "💖", count = 5, layer = el.fxLayer) {
  if (!layer) return;
  for (let i = 0; i < count; i++) {
    const span = document.createElement("span");
    span.className = "float-particle";
    span.textContent = emoji;
    span.style.left = `${18 + Math.random() * 64}%`;
    span.style.top = `${30 + Math.random() * 40}%`;
    span.style.animationDelay = `${i * 0.08}s`;
    layer.appendChild(span);
    setTimeout(() => span.remove(), 1100);
  }
}

// Render dialogue with strictly 1 line per speaker, auto-shrinking font size so lines never clip or wrap awkwardly!
function fitDialogueLines(container) {
  if (!container) return;
  const maxW = container.clientWidth ? Math.max(180, container.clientWidth - 24) : 310;
  const lines = container.querySelectorAll(".dialogue-line");
  lines.forEach((lineEl) => {
    lineEl.classList.remove("wrap-fallback");
    let size = 13.5;
    lineEl.style.fontSize = `${size}px`;
    if (container.clientWidth > 0) {
      while (lineEl.scrollWidth > maxW && size > 8.5) {
        size -= 0.5;
        lineEl.style.fontSize = `${size}px`;
      }
      if (lineEl.scrollWidth > maxW) {
        lineEl.classList.add("wrap-fallback");
        lineEl.style.fontSize = "10.5px";
      }
    } else {
      const len = lineEl.textContent.length;
      size = Math.max(9.5, Math.min(13.5, Math.floor(320 / Math.max(1, len))));
      lineEl.style.fontSize = `${size}px`;
    }
  });
}

function setDialogue(container, rawText) {
  if (!container) return;
  const text = String(rawText || "").trim();
  container.dataset.rawText = text;
  // Split multi-speaker couple dialogues into one line per speaker
  const normalized = text
    .replace(/([」』！？。!?.~～])\s*(?=(?:布布|一二)(?:（[^）]*）|\([^)]*\))?[:：])/g, "$1\n")
    .replace(/\s+(?=(?:布布|一二)(?:（[^）]*）|\([^)]*\))?[:：])/g, "\n");
  const parts = normalized.split("\n").map((s) => s.trim()).filter(Boolean);

  container.innerHTML = "";
  for (const part of parts) {
    const div = document.createElement("div");
    div.className = "dialogue-line";
    const match = part.match(/^((?:布布|一二)(?:（[^）]*）|\([^)]*\))?[:：])(.*)$/);
    if (match) {
      const sp = document.createElement("span");
      sp.className = `dialogue-speaker ${match[1].startsWith("一二") ? "yier" : "bubu"}`;
      sp.textContent = match[1];
      div.appendChild(sp);
      div.appendChild(document.createTextNode(match[2]));
    } else {
      div.textContent = part;
    }
    container.appendChild(div);
  }
  requestAnimationFrame(() => fitDialogueLines(container));
}

function refitAllDialogues() {
  [el.speechBubble, el.coupleSpeech, el.togetherDialogue].forEach((box) => {
    if (box && box.clientWidth > 0) fitDialogueLines(box);
  });
}

function pickDialogue(key, fallback) {
  const pool = dialogues[key];
  if (Array.isArray(pool) && pool.length > 0) {
    return pool[Math.floor(Math.random() * pool.length)];
  }
  return fallback;
}

function setPetStageMedia(mediaKey, animatePop = false) {
  const meta = PET_META[state.activePet];
  const videoPath = meta.videos?.[mediaKey] || null;
  const imgPath = meta.images?.[mediaKey] || meta.images.study;

  if (el.petVideo && videoPath) {
    el.petImg.hidden = true;
    el.petVideo.hidden = false;
    el.petVideo.muted = true;
    el.petVideo.loop = true;
    el.petVideo.playsInline = true;
    if (el.petVideo.dataset.videoSrc !== videoPath) {
      el.petVideo.dataset.videoSrc = videoPath;
      el.petVideo.src = videoPath;
      el.petVideo.load();
    }
    el.petVideo.onerror = () => {
      el.petVideo.hidden = true;
      el.petImg.hidden = false;
      el.petImg.src = imgPath;
    };
    el.petVideo.play().catch(() => {});
    if (animatePop) {
      el.petVideo.classList.remove("pop");
      void el.petVideo.offsetWidth;
      el.petVideo.classList.add("pop");
    }
    return;
  }

  if (el.petVideo) {
    el.petVideo.pause();
    el.petVideo.hidden = true;
  }
  el.petImg.hidden = false;
  el.petImg.src = imgPath;
  if (animatePop) {
    el.petImg.classList.remove("pop");
    void el.petImg.offsetWidth;
    el.petImg.classList.add("pop");
  }
}

function resolveIdleModeKey(pet, idx = currentDailyIdx) {
  const hunger = pet?.hunger ?? 100;
  const mood = pet?.mood ?? 100;
  const affection = pet?.affection ?? 75;
  const meta = PET_META[state.activePet];

  // Priority 1: Zero emergency states
  if (hunger <= 0) return "starving";
  if (mood <= 0) return "sulking";

  // Priority 2: Low warning states (< 50, pick whichever is lower)
  if (hunger < 50 || mood < 50) {
    return hunger <= mood ? "hungry" : "grumpy";
  }

  // Priority 3: Healthy daily rotation + high-affection video unlocks
  const pool = ["sleep", "daydream", "study", "phone"];
  if (affection >= 40 && meta.videos?.cheer) pool.push("cheer");
  if (affection >= 80 && meta.videos?.clingy) pool.push("clingy");
  return pool[idx % pool.length];
}

function showDailyState(idx = currentDailyIdx) {
  isBusyAction = false;
  const pet = state.pets[state.activePet];
  const meta = PET_META[state.activePet];
  const affection = pet?.affection ?? 75;

  currentDailyIdx = idx % 12;
  const modeKey = resolveIdleModeKey(pet, currentDailyIdx);
  const modeMeta = IDLE_MODE_META[modeKey] || IDLE_MODE_META.study;
  const lines = modeMeta.lines(meta.name);
  let fallbackLine = lines[Math.floor(Math.random() * lines.length)];

  // Affection 0-39: shy / tsundere tone during healthy daily modes
  if (affection < 40 && ["sleep", "daydream", "study", "phone"].includes(modeKey)) {
    const shyLines = [
      `${meta.name}偷偷瞄了你一眼又趕快看回法條…（好感度磨合中）`,
      `${meta.name}小小聲說：才、才不是在等你答題陪我呢！`,
    ];
    fallbackLine = shyLines[Math.floor(Math.random() * shyLines.length)];
  }

  el.activityBadge.textContent = modeMeta.badge;
  setPetStageMedia(modeKey, false);

  // Urgent/low states always show their contextual line; healthy states use rich dialogue pool
  const isSpecialState = ["starving", "sulking", "hungry", "grumpy", "cheer", "clingy"].includes(modeKey);
  setDialogue(
    el.speechBubble,
    isSpecialState ? fallbackLine : pickDialogue(state.activePet, fallbackLine)
  );
}

function startDailyLoop() {
  if (dailyTimer) clearInterval(dailyTimer);
  dailyTimer = setInterval(() => {
    if (activeTab === "pet" && !isBusyAction && el.quizModal.hidden && el.mealModal.hidden && el.shopModal.hidden) {
      showDailyState(currentDailyIdx + 1);
    }
  }, 20000);
}

function setPetActionPose(pose, badge, speech, durationMs = 5200) {
  isBusyAction = true;
  el.activityBadge.textContent = badge;
  setPetStageMedia(pose, true);
  if (speech) setDialogue(el.speechBubble, speech);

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
  setDialogue(el.speechBubble, `哇！是${meal.name}！${name}開心地接過來了！`);

  setTimeout(() => {
    el.serveTray.hidden = true;
    const hasMealVideo = Boolean(PET_META[state.activePet]?.videos?.[meal.key]);
    setPetActionPose(meal.key, `${meal.emoji} 大口進食中`, meal.eatLine(name), hasMealVideo ? 10000 : 6000);
    spawnParticles(meal.emoji, 6);
    spawnParticles("✨", 4);
  }, 1150);
}

function lockDateTheater() {
  dateSessionActive = false;
  activeScenario = null;
  if (theater) theater.stop();
  el.dateLockOverlay.hidden = false;
  el.coupleSceneLabel.hidden = true;
  if (theaterMode === "date") {
    el.lockEmoji.textContent = "💕";
    el.lockTitle.textContent = "布布與一二正在等你安排約會！";
    el.lockSub.textContent = "答對 1 題司律法條，即可開啟專屬像素約會動畫";
    setDialogue(el.coupleSpeech, "回答司律問題，立刻開啟布布與一二的專屬約會！");
    el.unlockSceneBtn.textContent = "✨ 回答司律題目・開啟約會互動 (+🪙30)";
  } else {
    el.lockEmoji.textContent = "🏡";
    el.lockTitle.textContent = "布布與一二在家等你陪他們互動！";
    el.lockSub.textContent = "答對 1 題司律法條，即可解鎖他們的居家同居像素動畫";
    setDialogue(el.coupleSpeech, "答對題目就能偷看布布與一二在家裡的可愛模樣！");
    el.unlockSceneBtn.textContent = "✨ 回答司律題目・開啟居家互動 (+🪙30)";
  }
  renderDateTab();
}

function playScenario(sc, useRandomCoupleLine = false) {
  dateSessionActive = true;
  activeScenario = sc;
  el.dateLockOverlay.hidden = true;
  el.coupleSceneLabel.hidden = false;
  if (theater) {
    theater.setScenario(sc);
    if (activeTab === "date") theater.start();
  }
  el.coupleSceneLabel.textContent = `${sc.mode === "date" ? "💕" : "🏡"} ${sc.title}`;
  setDialogue(
    el.coupleSpeech,
    useRandomCoupleLine ? pickDialogue("couple", sc.dialogue) : sc.dialogue
  );
  el.unlockSceneBtn.textContent =
    theaterMode === "date"
      ? "✨ 再答 1 題・開啟下一個約會 (+🪙30)"
      : "✨ 再答 1 題・看下一個居家日常 (+🪙30)";
  renderDateTab();
}

function isTogetherUnlocked(scene) {
  return (state.couple?.dates || 0) >= scene.requiredDates;
}

function selectTogetherScene(sceneId) {
  const sc = TOGETHER_SCENES.find((s) => s.id === sceneId);
  if (!sc || !isTogetherUnlocked(sc)) return;
  activeTogetherId = sc.id;
  togetherLineIdx = 0;
  el.togetherSceneBadge.textContent = sc.badge;
  el.togetherHdImg.src = sc.img;
  setDialogue(el.togetherDialogue, sc.dialogues[0]);
  renderTogetherTab();
}

function nextTogetherDialogue() {
  const sc = TOGETHER_SCENES.find((s) => s.id === activeTogetherId) || TOGETHER_SCENES[0];
  togetherLineIdx = (togetherLineIdx + 1) % sc.dialogues.length;
  setDialogue(el.togetherDialogue, sc.dialogues[togetherLineIdx]);
  spawnParticles("💕", 4, el.togetherFxLayer);
}

function renderTogetherTab() {
  if (!el.togetherGallery) return;
  const dates = state.couple?.dates || 0;
  const unlockedList = TOGETHER_SCENES.filter(isTogetherUnlocked);
  if (!unlockedList.some((s) => s.id === activeTogetherId)) {
    activeTogetherId = TOGETHER_SCENES[0].id;
  }

  const activeSc = TOGETHER_SCENES.find((s) => s.id === activeTogetherId) || TOGETHER_SCENES[0];
  el.togetherLevelBadge.textContent = `💕 Lv.${state.couple.level} ${getCoupleTitle(state.couple.level)}`;
  el.togetherDatesCount.textContent = dates;
  el.togetherUnlockedCount.textContent = `${unlockedList.length}/${TOGETHER_SCENES.length}`;
  el.togetherSceneBadge.textContent = activeSc.badge;
  if (!el.togetherHdImg.src.endsWith(activeSc.img) || !el.togetherDialogue.dataset.rawText) {
    el.togetherHdImg.src = activeSc.img;
    setDialogue(el.togetherDialogue, activeSc.dialogues[0]);
  }
  if (el.togetherDot) {
    el.togetherDot.hidden = !hasNewTogetherUnlock;
  }

  el.togetherGallery.innerHTML = "";
  for (const sc of TOGETHER_SCENES) {
    const unlocked = isTogetherUnlocked(sc);
    const active = sc.id === activeTogetherId;
    const card = document.createElement("button");
    card.className = `tg-card ${unlocked ? "" : "locked"} ${active ? "active" : ""}`;
    card.innerHTML = `
      <div class="tg-thumb-wrap">
        <img src="${sc.img}" alt="${sc.title}" class="tg-thumb" loading="lazy" />
        ${unlocked ? "" : `<div class="tg-lock-badge">🔒<br/>約會 ${sc.requiredDates} 次</div>`}
      </div>
      <div class="tg-title">${sc.emoji} ${sc.title}</div>
    `;
    card.addEventListener("click", () => {
      if (unlocked) {
        selectTogetherScene(sc.id);
        spawnParticles("💖", 4, el.togetherFxLayer);
      } else {
        const left = sc.requiredDates - dates;
        setDialogue(el.togetherDialogue, `🔒 還差 ${left} 次像素約會解鎖「${sc.title}」！快去約會升好感～`);
        spawnParticles("💕", 2, el.togetherFxLayer);
      }
    });
    el.togetherGallery.appendChild(card);
  }

  for (const soon of COMING_SOON_TOGETHER) {
    const card = document.createElement("div");
    card.className = "tg-card coming-soon";
    card.innerHTML = `
      <div class="tg-thumb-wrap">
        <div class="tg-soon-placeholder">
          <span>${soon.emoji}</span>
          <span class="tg-soon-sub">${soon.sub}</span>
        </div>
      </div>
      <div class="tg-title">${soon.title}</div>
    `;
    el.togetherGallery.appendChild(card);
  }
}

function switchTab(tabName) {
  activeTab = tabName;
  el.tabPet.hidden = tabName !== "pet";
  el.tabDate.hidden = tabName !== "date";
  if (el.tabTogether) el.tabTogether.hidden = tabName !== "together";
  el.tabHub.hidden = tabName !== "hub";

  el.petSwitcher.hidden = tabName !== "pet";
  el.pageTitlePill.hidden = tabName === "pet";
  if (tabName === "date") el.pageTitlePill.textContent = "💕 像素約會";
  if (tabName === "together") {
    el.pageTitlePill.textContent = "🏡 雙熊相處";
    hasNewTogetherUnlock = false;
  }
  if (tabName === "hub") el.pageTitlePill.textContent = "🏆 挑戰成就";

  if (theater) {
    if (tabName === "date" && dateSessionActive && activeScenario) theater.start();
    else theater.stop();
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  render();
  requestAnimationFrame(refitAllDialogues);
}

function getOwnedGachaIds() {
  return Object.keys(state.gacha?.owned || {}).filter((id) => (state.gacha.owned[id] || 0) > 0);
}

function getClaimableGachaMilestones() {
  const ownedIds = getOwnedGachaIds();
  const claimed = state.gacha?.claimedMilestones || [];
  return GACHA_SET_MILESTONES.filter((m) => m.check(ownedIds) && !claimed.includes(m.id));
}

function renderHub() {
  // Gacha Machine & Prop Shop overview
  const ownedIds = getOwnedGachaIds();
  const claimableMilestones = getClaimableGachaMilestones();
  if (el.gachaCountBadge) el.gachaCountBadge.textContent = `${ownedIds.length} / ${GACHA_CARDS.length}`;
  if (el.gachaPityLeft) {
    const left = Math.max(1, GACHA_PITY_LIMIT - (state.gacha?.pity || 0));
    el.gachaPityLeft.textContent = left;
  }
  if (el.gachaPoints) el.gachaPoints.textContent = state.gacha?.points || 0;
  if (el.gachaMilestoneDot) el.gachaMilestoneDot.hidden = claimableMilestones.length === 0;
  if (el.propTotalOwned) {
    const totalProps = Object.values(state.props || {}).reduce((sum, n) => sum + Math.max(0, Number(n) || 0), 0);
    el.propTotalOwned.textContent = totalProps;
  }

  const drawnToday = state.lastLuckyDate === todayKey();
  el.drawLuckyBtn.disabled = drawnToday;
  el.drawLuckyBtn.textContent = drawnToday ? "今日已抽" : "抽今日運勢";
  el.luckyStatus.textContent = drawnToday
    ? "今天已經領過好運熊幣囉，明天再來抽！"
    : "今天還沒抽籤喔！免費抽運勢領熊幣";

  el.blitzBest.textContent = state.blitzBest;
  const filteredMistakes = getFilteredMistakeIds();
  el.mistakeCount.textContent = filteredMistakes.length;
  el.practiceMistakeBtn.disabled = filteredMistakes.length === 0;
  updateMistakeSourceChipCounts();

  let unlockedCount = 0;
  const claimableList = [];
  for (const ach of ACHIEVEMENTS) {
    const unlocked = ach.check(state);
    const claimed = state.claimedAchievements.includes(ach.id);
    if (unlocked) unlockedCount += 1;
    if (unlocked && !claimed) claimableList.push(ach);
  }

  if (el.achClaimAll) {
    el.achClaimAll.hidden = claimableList.length === 0;
    const totalReward = claimableList.reduce((sum, a) => sum + a.reward, 0);
    el.achClaimAll.textContent = `一鍵全領 +🪙${totalReward}`;
  }

  // Render category filters
  if (el.achFilters) {
    el.achFilters.innerHTML = "";
    for (const cat of ACH_CATEGORIES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `ach-filter-pill ${activeAchCat === cat.key ? "active" : ""}`;
      btn.textContent = cat.key === "claimable" && claimableList.length > 0
        ? `${cat.label}(${claimableList.length})`
        : cat.label;
      btn.addEventListener("click", () => {
        activeAchCat = cat.key;
        renderHub();
      });
      el.achFilters.appendChild(btn);
    }
  }

  // Filter & sort: claimable first -> unlocked -> in-progress
  const filtered = ACHIEVEMENTS.filter((ach) => {
    if (activeAchCat === "all") return true;
    if (activeAchCat === "claimable") {
      return ach.check(state) && !state.claimedAchievements.includes(ach.id);
    }
    return ach.cat === activeAchCat;
  }).sort((a, b) => {
    const aUn = a.check(state);
    const bUn = b.check(state);
    const aCl = state.claimedAchievements.includes(a.id);
    const bCl = state.claimedAchievements.includes(b.id);
    const aRank = aUn && !aCl ? 0 : aUn ? 1 : 2;
    const bRank = bUn && !bCl ? 0 : bUn ? 1 : 2;
    return aRank - bRank;
  });

  el.achGrid.innerHTML = "";
  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "gifts-empty";
    empty.style.gridColumn = "1 / -1";
    empty.style.padding = "14px 0";
    empty.style.textAlign = "center";
    empty.textContent = "目前沒有待領取的成就，快去答題或照顧小熊吧！";
    el.achGrid.appendChild(empty);
  } else {
    for (const ach of filtered) {
      const unlocked = ach.check(state);
      const claimed = state.claimedAchievements.includes(ach.id);
      const [cur, target] = ach.progress ? ach.progress(state) : [unlocked ? 1 : 0, 1];
      const pct = Math.min(100, Math.round((Math.min(cur, target) / Math.max(1, target)) * 100));

      const card = document.createElement("div");
      card.className = `ach-item ${unlocked ? "unlocked" : ""}`;
      card.innerHTML = `
        <div class="ach-top">
          <span class="ach-name">${ach.icon} ${ach.name}</span>
          <span class="ach-reward">${claimed ? "✅" : `🪙${ach.reward}`}</span>
        </div>
        <div class="ach-desc">${ach.desc}</div>
        <div class="ach-prog-row">
          <div class="ach-prog-track"><div class="ach-prog-fill" style="width:${pct}%"></div></div>
          <span class="ach-prog-txt">${Math.min(cur, target)}/${target}</span>
        </div>
      `;
      if (unlocked && !claimed) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ach-claim-btn";
        btn.textContent = `領取 🪙 +${ach.reward}`;
        btn.addEventListener("click", () => {
          state.claimedAchievements.push(ach.id);
          state.coins += ach.reward;
          saveState();
          render();
        });
        card.appendChild(btn);
      }
      el.achGrid.appendChild(card);
    }
  }

  el.achProgress.textContent = `${unlockedCount} / ${ACHIEVEMENTS.length}`;
  el.hubDot.hidden = !(claimableList.length > 0 || claimableMilestones.length > 0 || !drawnToday);
}

function renderDateTab() {
  const c = state.couple;
  const unlockedIds = c.memories || [];
  el.coupleTitle.textContent = `💕 Lv.${c.level} ${getCoupleTitle(c.level)}`;
  el.dateCountBadge.textContent = `${unlockedIds.length}/${SCENARIOS.length}`;
  const need = xpNeeded(c.level);
  el.barCouple.style.width = `${Math.min(100, Math.round((c.xp / need) * 100))}%`;
  el.valCouple.textContent = `${c.xp}/${need}`;

  el.modeDateBtn.classList.toggle("active", theaterMode === "date");
  el.modeHomeBtn.classList.toggle("active", theaterMode === "home");
  el.albumModeLabel.textContent = theaterMode === "date" ? "外出約會" : "回家同居";

  // Read-only collection album (cannot click to bypass answering questions!)
  const list = SCENARIOS.filter((s) => s.mode === theaterMode);
  el.dateMemories.innerHTML = "";
  for (const sc of list) {
    const isUnlocked = unlockedIds.includes(sc.id);
    const isActive = dateSessionActive && activeScenario && activeScenario.id === sc.id;
    const chip = document.createElement("span");
    chip.className = `sc-chip readonly ${isUnlocked ? "unlocked" : "locked"} ${isActive ? "active" : ""}`;
    chip.textContent = isUnlocked ? `★ ${sc.title}` : "🔒 ???";
    chip.addEventListener("click", () => {
      showToast("請點上方「回答司律題目」按鈕來解鎖約會動畫喔！💕");
    });
    el.dateMemories.appendChild(chip);
  }
}

function needsCare(p) {
  return p.hunger <= 35 || p.mood <= 35 || (p.affection ?? 75) <= 40;
}

function render() {
  const petKey = state.activePet;
  const pet = state.pets[petKey];
  const meta = PET_META[petKey];

  el.switchBubu.classList.toggle("active", petKey === "bubu");
  el.switchYier.classList.toggle("active", petKey === "yier");
  el.switchBubu.setAttribute("aria-selected", String(petKey === "bubu"));
  el.switchYier.setAttribute("aria-selected", String(petKey === "yier"));
  if (el.dotBubu) el.dotBubu.hidden = !needsCare(state.pets.bubu);
  if (el.dotYier) el.dotYier.hidden = !needsCare(state.pets.yier);

  el.coinCount.textContent = state.coins;
  const mainLuckyBtn = document.getElementById("main-lucky-btn");
  if (mainLuckyBtn) {
    mainLuckyBtn.hidden = state.lastLuckyDate === todayKey();
  }
  if (el.bankToggleBtn) {
    const isPast = state.questionBankMode !== "ai";
    el.bankToggleBtn.textContent = isPast ? "📜 考古題" : "🤖 原題庫";
    el.bankToggleBtn.classList.toggle("is-past", isPast);
    el.bankToggleBtn.title = isPast
      ? "目前：司律歷屆考古題（點此切換 AI 題庫）"
      : "目前：AI 精選題庫（點此切換司律考古題）";
  }
  el.petName.textContent = meta.name;
  el.petTitle.textContent = `Lv.${pet.level} ${getLevelTitle(pet.level)}`;

  if (state.streak >= 2) {
    el.streakBadge.hidden = false;
    el.streakCount.textContent = state.streak;
  } else {
    el.streakBadge.hidden = true;
  }

  const hVal = Math.round(pet.hunger);
  const mVal = Math.round(pet.mood);
  const aVal = Math.round(pet.affection ?? 75);

  el.barHunger.style.width = `${hVal}%`;
  el.valHunger.textContent = hVal;
  el.barHunger.classList.toggle("low", hVal <= 30);

  el.barMood.style.width = `${mVal}%`;
  el.valMood.textContent = mVal;
  el.barMood.classList.toggle("low", mVal <= 30);

  if (el.barAffection && el.valAffection) {
    el.barAffection.style.width = `${aVal}%`;
    el.valAffection.textContent = aVal;
    el.barAffection.classList.toggle("low", aVal <= 35);
  }

  // Care alert banner when hungry / unhappy / low affection
  if (el.careAlert) {
    if (hVal <= 30) {
      el.careAlert.textContent = `🥺 ${meta.name}肚子餓扁了！好感度正在加速下降，快點「餵食」吧～`;
      el.careAlert.hidden = false;
    } else if (mVal <= 30) {
      el.careAlert.textContent = `😢 ${meta.name}覺得好無聊喔…快陪他玩樂或去約會提升好感！`;
      el.careAlert.hidden = false;
    } else if (aVal <= 35) {
      el.careAlert.textContent = `💔 太久沒照顧，${meta.name}的好感度變低囉！快互動挽回芳心～`;
      el.careAlert.hidden = false;
    } else {
      el.careAlert.hidden = true;
    }
  }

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

  renderDateTab();
  renderTogetherTab();
  renderHub();
}

function switchPet(petKey) {
  if (state.activePet === petKey) return;
  state.activePet = petKey;
  saveState(false);
  if (poseTimer) clearTimeout(poseTimer);
  showDailyState(currentDailyIdx);
  render();
}

function getActiveSoloPool() {
  if (state.questionBankMode === "ai") return questions;
  return pastExamQuestions.length > 0 ? pastExamQuestions : questions;
}

function pickQuestion(fromMistakes = false, excludeId = null) {
  if (fromMistakes) {
    const srcMistakes = getFilteredMistakeIds();
    if (srcMistakes.length > 0) {
      const candidates = srcMistakes.filter((id) => id !== excludeId);
      const poolIds = candidates.length > 0 ? candidates : srcMistakes;
      const mId = poolIds[Math.floor(Math.random() * poolIds.length)];
      const found =
        pastExamQuestions.find((q) => q.id === mId) ||
        contractQuestions.find((q) => q.id === mId) ||
        questions.find((q) => q.id === mId);
      if (found) return found;
    }
  }
  const activePool = getActiveSoloPool();
  const pool =
    state.subjectFilter === "ALL"
      ? activePool
      : activePool.filter((q) => q.subject === state.subjectFilter);
  const base = pool.length > 0 ? pool : activePool;
  if (base.length === 0) return null;

  const solvedSet = new Set(Array.isArray(state.solvedIds) ? state.solvedIds : []);
  const mistakeSet = new Set(Array.isArray(state.mistakes) ? state.mistakes : []);
  let unsolved = base.filter((q) => !solvedSet.has(q.id) && !mistakeSet.has(q.id));

  // Once every non-mistake question in this pool has been answered correctly, start a fresh cycle!
  if (unsolved.length === 0) {
    const baseIds = new Set(base.map((q) => q.id));
    state.solvedIds = (state.solvedIds || []).filter((id) => !baseIds.has(id));
    saveState();
    const scopeName = state.subjectFilter === "ALL" ? "全部題庫" : state.subjectFilter;
    showToast(`🎉 太強了！「${scopeName}」全部題目都已輪完一輪，開啟全新一輪刷題！`, 3400);
    unsolved = base.filter((q) => !mistakeSet.has(q.id));
    if (unsolved.length === 0) unsolved = base;
  }

  const candidates = excludeId && unsolved.length > 1 ? unsolved.filter((q) => q.id !== excludeId) : unsolved;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

function buildHintText(q) {
  const correctOpt = String(q.options?.[q.answer] || "").trim();
  let raw = String(q.note || "").trim();
  if (!raw) {
    return `🔍 提示：本題屬於「${q.subject}」核心法條考點，仔細檢視構成要件與數字！`;
  }
  if (correctOpt.length >= 2) {
    raw = raw.split(correctOpt).join("【〇〇】");
  }
  // Mask any 3+ char key clause shared with the correct option (split by punctuation)
  const pieces = correctOpt.split(/[；;、,，（）()\s]+/).filter((p) => p.length >= 3);
  for (const p of pieces) {
    raw = raw.split(p).join("【〇〇】");
  }
  if (raw.length > 72) raw = raw.slice(0, 72) + "…";
  return `🔍 法條提示（${q.subject}）：${raw}`;
}

function renderQuizBuffs() {
  if (!el.quizActiveBuffs || !currentQuiz) return;
  const b = currentQuiz.buffs;
  const tags = [];
  if (b.doubleCoin || currentQuiz.blitzDoubleCoin) tags.push("💰 熊幣×2");
  if (b.doubleXp) tags.push("🌟 成長×2");
  if (b.shield) tags.push("🛡️ 連勝護盾");
  if (b.secondChance) tags.push("💫 上訴復活");
  if (b.goldenIdx >= 0) tags.push("⚖️ 大法官鎖定正解");

  el.quizActiveBuffs.innerHTML = "";
  if (tags.length === 0) {
    el.quizActiveBuffs.hidden = true;
    return;
  }
  for (const t of tags) {
    const span = document.createElement("span");
    span.className = "buff-tag";
    span.textContent = t;
    el.quizActiveBuffs.appendChild(span);
  }
  el.quizActiveBuffs.hidden = false;
}

function renderQuizProps() {
  if (!el.quizPropStrip || !el.quizPropSection) return;
  if (!currentQuiz) {
    el.quizPropSection.hidden = true;
    return;
  }
  el.quizPropSection.hidden = false;
  if (el.quizCoinCount) el.quizCoinCount.textContent = state.coins;
  el.quizPropStrip.innerHTML = "";

  const isBlitz = currentQuiz.actionKey === "blitz";
  const b = currentQuiz.buffs;
  const remainingWrong = currentQuiz.options
    ? currentQuiz.options.filter((o, idx) => !o.isCorrect && !currentQuiz.eliminatedIdxs.has(idx)).length
    : 0;

  for (const prop of QUIZ_PROPS) {
    const owned = Math.max(0, Number(state.props?.[prop.id] || 0));
    const btn = document.createElement("button");
    btn.type = "button";

    let alreadyUsed = false;
    if (prop.id === "hint" && b.hintText) alreadyUsed = true;
    if (prop.id === "double_coin" && (b.doubleCoin || currentQuiz.blitzDoubleCoin)) alreadyUsed = true;
    if (prop.id === "double_xp" && b.doubleXp) alreadyUsed = true;
    if (prop.id === "shield" && b.shield) alreadyUsed = true;
    if (prop.id === "second_chance" && b.secondChance) alreadyUsed = true;
    if (prop.id === "auto_pass" && b.goldenIdx >= 0) alreadyUsed = true;
    if ((prop.id === "cut1" || prop.id === "cut2") && remainingWrong === 0) alreadyUsed = true;
    const blitzBlocked = Boolean(prop.blitzOnly && !isBlitz);

    btn.className = `quiz-prop-chip ${owned > 0 ? "owned" : ""} ${alreadyUsed || currentQuiz.answered || blitzBlocked ? "used" : ""}`;
    btn.disabled = Boolean(currentQuiz.answered || alreadyUsed);
    btn.title = prop.desc;
    btn.innerHTML = `
      <span class="qp-top">${prop.icon} ${prop.shortName}</span>
      <span class="qp-cost">${owned > 0 ? `庫存 ${owned}` : `🪙${prop.price}`}</span>
    `;
    btn.addEventListener("click", () => useQuizProp(prop.id));
    el.quizPropStrip.appendChild(btn);
  }
}

function useQuizProp(propId) {
  if (!currentQuiz || currentQuiz.answered) return;
  const prop = QUIZ_PROPS.find((p) => p.id === propId);
  if (!prop) return;

  const isBlitz = currentQuiz.actionKey === "blitz";
  if (prop.blitzOnly && !isBlitz) {
    showToast("⏳ 閃電加時沙漏僅限「60 秒閃電戰」使用喔！");
    return;
  }

  const b = currentQuiz.buffs;
  const wrongIdxs = currentQuiz.options
    .map((o, idx) => (!o.isCorrect && !currentQuiz.eliminatedIdxs.has(idx) ? idx : -1))
    .filter((idx) => idx >= 0);

  if ((propId === "cut1" || propId === "cut2") && wrongIdxs.length === 0) {
    showToast("已經沒有可刪去的錯誤選項囉！");
    return;
  }
  if (
    (propId === "hint" && b.hintText) ||
    (propId === "double_coin" && (b.doubleCoin || currentQuiz.blitzDoubleCoin)) ||
    (propId === "double_xp" && b.doubleXp) ||
    (propId === "shield" && b.shield) ||
    (propId === "second_chance" && b.secondChance) ||
    (propId === "auto_pass" && b.goldenIdx >= 0)
  ) {
    showToast("這個外掛本題已經生效中囉！");
    return;
  }

  // Consume from inventory if owned, otherwise buy on the spot with Bear Coins!
  const owned = Math.max(0, Number(state.props?.[propId] || 0));
  let paidMsg = "";
  if (owned > 0) {
    state.props[propId] = owned - 1;
    paidMsg = `（消耗庫存，剩 ${state.props[propId]}）`;
  } else {
    if (state.coins < prop.price) {
      showToast(`熊幣不足！需要 🪙${prop.price}（目前 🪙${state.coins}）`);
      return;
    }
    state.coins -= prop.price;
    paidMsg = `（現買 -🪙${prop.price}）`;
  }

  const buttons = Array.from(el.quizOptions.querySelectorAll(".option-btn"));

  if (propId === "cut1" || propId === "cut2") {
    const removeCount = Math.min(propId === "cut2" ? 2 : 1, wrongIdxs.length);
    for (let i = wrongIdxs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [wrongIdxs[i], wrongIdxs[j]] = [wrongIdxs[j], wrongIdxs[i]];
    }
    const targets = wrongIdxs.slice(0, removeCount);
    for (const idx of targets) {
      currentQuiz.eliminatedIdxs.add(idx);
      if (buttons[idx]) {
        buttons[idx].disabled = true;
        buttons[idx].classList.add("eliminated");
      }
    }
    showToast(`${prop.icon} 已刪除 ${removeCount} 個錯誤選項！${paidMsg}`);
  } else if (propId === "hint") {
    b.hintText = buildHintText(currentQuiz.question);
    if (el.quizHintBox) {
      el.quizHintBox.textContent = b.hintText;
      el.quizHintBox.hidden = false;
    }
    showToast(`🔍 法條透視鏡啟動！${paidMsg}`);
  } else if (propId === "swap") {
    const nextQ = pickQuestion(currentQuiz.actionKey === "mistake", currentQuiz.question?.id);
    if (nextQ) {
      saveState();
      render();
      renderQuestionInModal(nextQ, currentQuiz.goalText, isBlitz, true);
      showToast(`🔄 換題轉運成功！保留進行中的增益效果${paidMsg}`);
      return;
    }
  } else if (propId === "double_coin") {
    b.doubleCoin = true;
    if (isBlitz) currentQuiz.blitzDoubleCoin = true;
    showToast(`💰 熊幣翻倍券啟動！答對獎勵 ×2${paidMsg}`);
  } else if (propId === "double_xp") {
    b.doubleXp = true;
    showToast(`🌟 雙倍成長藥水啟動！經驗與好感 ×2${paidMsg}`);
  } else if (propId === "shield") {
    b.shield = true;
    showToast(`🛡️ 連勝守護盾啟動！本題答錯不中斷連勝${paidMsg}`);
  } else if (propId === "second_chance") {
    b.secondChance = true;
    showToast(`💫 律師上訴券啟動！答錯可免費重選 1 次${paidMsg}`);
  } else if (propId === "blitz_time") {
    currentQuiz.blitzLeft += 15;
    if (el.blitzTimer) el.blitzTimer.textContent = `⏱️ ${currentQuiz.blitzLeft}s`;
    showToast(`⏳ 閃電戰時間 +15 秒！${paidMsg}`);
  } else if (propId === "auto_pass") {
    const correctIdx = currentQuiz.options.findIndex((o) => o.isCorrect);
    if (correctIdx >= 0 && buttons[correctIdx]) {
      b.goldenIdx = correctIdx;
      buttons[correctIdx].classList.add("golden-answer");
      if (!buttons[correctIdx].querySelector(".golden-tag")) {
        const tag = document.createElement("span");
        tag.className = "golden-tag";
        tag.textContent = "⚖️ 正解";
        buttons[correctIdx].appendChild(tag);
      }
      showToast(`⚖️ 大法官免死金牌顯現正解！${paidMsg}`);
    }
  }

  saveState();
  render();
  renderQuizBuffs();
  renderQuizProps();
}

function renderQuestionInModal(q, goalText, isBlitz = false, preserveBuffs = false) {
  const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));

  const prevBuffs = preserveBuffs && currentQuiz.buffs ? currentQuiz.buffs : null;
  currentQuiz.question = q;
  currentQuiz.goalText = goalText;
  currentQuiz.options = indexed;
  currentQuiz.answered = false;
  currentQuiz.eliminatedIdxs = new Set();
  currentQuiz.buffs = {
    doubleCoin: prevBuffs ? prevBuffs.doubleCoin : false,
    doubleXp: prevBuffs ? prevBuffs.doubleXp : false,
    shield: prevBuffs ? prevBuffs.shield : false,
    secondChance: prevBuffs ? prevBuffs.secondChance : false,
    goldenIdx: -1,
    hintText: "",
  };

  el.quizSubject.textContent = q.subject;
  el.quizGoal.textContent = goalText;
  el.blitzTimer.hidden = !isBlitz;
  el.quizQuestion.textContent = q.question;
  if (el.quizHintBox) el.quizHintBox.hidden = true;
  el.quizFeedback.hidden = true;
  el.quizOptions.innerHTML = "";

  const letters = ["A", "B", "C", "D"];
  indexed.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    const badge = document.createElement("span");
    badge.className = "option-letter";
    badge.textContent = letters[idx];
    const label = document.createElement("span");
    label.textContent = opt.text;
    btn.appendChild(badge);
    btn.appendChild(label);
    btn.addEventListener("click", () => handleAnswer(idx));
    el.quizOptions.appendChild(btn);
  });

  renderQuizBuffs();
  renderQuizProps();
  el.quizModal.hidden = false;
}

async function fetchQuestionsOnce(url, opts = {}) {
  const res = await fetch(url, opts);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (!Array.isArray(data) || data.length === 0) {
    throw new Error("Empty question bank");
  }
  return data;
}

function ensureQuestionsLoaded(forceRetry = false) {
  if (questions.length > 0 && !usingFallbackQuestions && !forceRetry) {
    return Promise.resolve(questions);
  }
  if (questionsPromise && !forceRetry) {
    return questionsPromise;
  }

  questionsPromise = (async () => {
    try {
      const data = await fetchQuestionsOnce("data/questions.json?v=21");
      questions = data;
      usingFallbackQuestions = false;
      return questions;
    } catch (firstErr) {
      try {
        const fresh = await fetchQuestionsOnce(`data/questions.json?t=${Date.now()}`, { cache: "no-store" });
        questions = fresh;
        usingFallbackQuestions = false;
        return questions;
      } catch (retryErr) {
        console.error("Failed to load questions.json:", firstErr, retryErr);
        if (questions.length === 0) {
          questions = FALLBACK_QUESTIONS;
          usingFallbackQuestions = true;
        }
        return questions;
      }
    } finally {
      questionsPromise = null;
    }
  })();

  return questionsPromise;
}

async function loadDialogues() {
  try {
    const dRes = await fetch("data/dialogues.json");
    if (!dRes.ok) return;
    const data = await dRes.json();
    if (data && typeof data === "object") {
      dialogues = data;
      if (el.speechBubble) {
        setDialogue(el.speechBubble, pickDialogue(state.activePet, el.speechBubble.dataset.rawText || ""));
      }
    }
  } catch (err) {
    console.warn("Failed to load dialogues.json:", err);
  }
}

async function openQuiz(actionKey, extra = null) {
  if (actionKey === "mistake" && state.mistakes.length === 0) {
    showToast("目前錯題本是空的，代表你超強！✨");
    return;
  }

  const reqId = ++quizRequestToken;
  const petName = PET_META[state.activePet]?.name || "布布";

  let goalText = "";
  if (actionKey === "meal") {
    const meal = MEALS[extra];
    if (!meal) return;
    goalText = `答對即端上 ${meal.emoji} ${meal.name} 給${petName}！`;
  } else if (actionKey === "date") {
    goalText = theaterMode === "date" ? "💕 答對即可解鎖甜蜜約會情境！" : "🏡 答對即可解鎖同居日常情境！";
  } else if (actionKey === "mistake") {
    goalText = "📕 錯題雪恥！答對即移出並獲 🪙+20";
  } else if (actionKey === "blitz") {
    goalText = "⚡ 閃電戰：已答對 0 題";
  } else {
    const cfg = ACTION_CONFIG[actionKey];
    if (!cfg) return;
    goalText = `${cfg.goalPrefix}${petName}${cfg.goalSuffix}`;
  }

  // Always show immediate visual feedback inside the modal if questions are still downloading
  const needPast = state.questionBankMode !== "ai";
  const poolEmpty = needPast ? pastExamQuestions.length === 0 : questions.length === 0;
  if (poolEmpty) {
    el.quizSubject.textContent = "載入中";
    el.quizGoal.textContent = goalText;
    el.blitzTimer.hidden = true;
    if (el.quizHintBox) el.quizHintBox.hidden = true;
    if (el.quizActiveBuffs) el.quizActiveBuffs.hidden = true;
    if (el.quizPropSection) el.quizPropSection.hidden = true;
    el.quizQuestion.textContent = "正在準備司律題目，請稍候...";
    el.quizFeedback.hidden = true;
    el.quizOptions.innerHTML = `<div class="quiz-loading"><div class="quiz-spinner"></div><span>題庫下載中，馬上就好！</span></div>`;
    el.quizModal.hidden = false;

    await Promise.all([
      ensureQuestionsLoaded(),
      needPast ? ensurePastExamQuestionsLoaded() : Promise.resolve(),
    ]);
    if (reqId !== quizRequestToken || el.quizModal.hidden) return;
    if (usingFallbackQuestions && !needPast) {
      showToast("網路較慢，先切換離線精選題庫讓你繼續玩！");
    }
  } else if (usingFallbackQuestions) {
    ensureQuestionsLoaded(true);
  }

  const q = pickQuestion(actionKey === "mistake");
  if (!q) {
    el.quizModal.hidden = true;
    showToast("題庫暫時無法載入，請重新整理後再試！");
    return;
  }

  currentQuiz = {
    actionKey,
    extra,
    goalText,
    step: 1,
    totalSteps: 1,
    won: false,
    blitzScore: 0,
    blitzLeft: 60,
    blitzDoubleCoin: false,
    eliminatedIdxs: new Set(),
    buffs: {
      doubleCoin: false,
      doubleXp: false,
      shield: false,
      secondChance: false,
      goldenIdx: -1,
      hintText: "",
    },
  };

  if (actionKey === "blitz") {
    startBlitzTimer();
  }

  renderQuestionInModal(q, goalText, actionKey === "blitz");
}

function startBlitzTimer() {
  if (blitzInterval) clearInterval(blitzInterval);
  el.blitzTimer.textContent = "⏱️ 60s";
  blitzInterval = setInterval(() => {
    if (!currentQuiz || currentQuiz.actionKey !== "blitz") {
      clearInterval(blitzInterval);
      return;
    }
    currentQuiz.blitzLeft -= 1;
    el.blitzTimer.textContent = `⏱️ ${currentQuiz.blitzLeft}s`;
    if (currentQuiz.blitzLeft <= 0) {
      clearInterval(blitzInterval);
      finishBlitz();
    }
  }, 1000);
}

function finishBlitz() {
  if (!currentQuiz) return;
  const score = currentQuiz.blitzScore;
  const baseReward = Math.min(150, score * 10);
  const reward = currentQuiz.blitzDoubleCoin ? baseReward * 2 : baseReward;
  const isNewRecord = score > state.blitzBest;
  if (isNewRecord) state.blitzBest = score;
  state.coins += reward;
  saveState();
  render();

  currentQuiz.answered = true;
  currentQuiz.blitzEnded = true;
  renderQuizProps();
  Array.from(el.quizOptions.querySelectorAll(".option-btn")).forEach((b) => (b.disabled = true));
  const dblTxt = currentQuiz.blitzDoubleCoin ? "（💰翻倍！）" : "";
  el.feedbackTitle.textContent = isNewRecord
    ? `🏆 時間到！新紀錄 ${score} 題，獲得 🪙 +${reward}${dblTxt}！`
    : `⚡ 時間到！本局答對 ${score} 題，獲得 🪙 +${reward}${dblTxt}！`;
  el.feedbackTitle.style.color = "#1D6E42";
  el.feedbackNote.textContent = "布布與一二都被你的超快手速嚇到了！";
  if (el.feedbackStatutes) el.feedbackStatutes.innerHTML = "";
  el.quizContinue.textContent = "領取獎勵並返回";
  el.quizFeedback.hidden = false;
}

function getQuestionBankKey(qId) {
  return String(qId || "").startsWith("past-") ? "past" : "ai";
}

function recordBankAnswer(qId, isCorrect) {
  if (!state.bankStats || typeof state.bankStats !== "object") {
    state.bankStats = { past: { answered: 0, correct: 0 }, ai: { answered: 0, correct: 0 } };
  }
  const key = getQuestionBankKey(qId);
  if (!state.bankStats[key]) state.bankStats[key] = { answered: 0, correct: 0 };
  state.bankStats[key].answered += 1;
  if (isCorrect) state.bankStats[key].correct += 1;
}

let currentMistakeSource = "ALL";

function getFilteredMistakeIds(src = currentMistakeSource) {
  const all = Array.isArray(state.mistakes) ? state.mistakes : [];
  if (src === "ALL") return all;
  const map = state.mistakeSources || {};
  return all.filter((id) => {
    const tags = Array.isArray(map[id]) && map[id].length ? map[id] : ["solo"];
    return tags.includes(src);
  });
}

function updateMistakeSourceChipCounts() {
  const box = document.getElementById("mistake-source-chips");
  if (!box) return;
  const labels = {
    ALL: "全部",
    solo: "🍙 單人互動",
    contract: "🔥 每日共學",
    coop: "🤝 雙人協力",
    pk: "⚔️ 好友PK",
  };
  box.querySelectorAll("button[data-msrc]").forEach((btn) => {
    const key = btn.dataset.msrc;
    const cnt = getFilteredMistakeIds(key).length;
    btn.textContent = `${labels[key] || key} (${cnt})`;
    btn.classList.toggle("active", key === currentMistakeSource);
  });
}

function recordMistake(qId, source = "solo") {
  if (!qId) return;
  if (!Array.isArray(state.mistakes)) state.mistakes = [];
  if (!state.mistakes.includes(qId)) {
    state.mistakes.push(qId);
  }
  if (!state.mistakeSources || typeof state.mistakeSources !== "object") {
    state.mistakeSources = {};
  }
  if (!Array.isArray(state.mistakeSources[qId])) {
    state.mistakeSources[qId] = [];
  }
  if (!state.mistakeSources[qId].includes(source)) {
    state.mistakeSources[qId].push(source);
  }
  // If previously solved, remove from solvedIds so it re-enters practice & mistake review
  if (Array.isArray(state.solvedIds) && state.solvedIds.includes(qId)) {
    state.solvedIds = state.solvedIds.filter((id) => id !== qId);
  }
}

function recordSolved(qId) {
  if (!qId) return;
  if (!Array.isArray(state.solvedIds)) state.solvedIds = [];
  if (!state.solvedIds.includes(qId)) {
    state.solvedIds.push(qId);
  }
}

function handleAnswer(selectedIdx) {
  if (!currentQuiz || currentQuiz.answered) return;
  if (currentQuiz.eliminatedIdxs.has(selectedIdx)) return;

  const buttons = Array.from(el.quizOptions.querySelectorAll(".option-btn"));
  const chosen = currentQuiz.options[selectedIdx];

  // Second Chance (律師上訴券): intercept first wrong click and let player pick again!
  if (!chosen.isCorrect && currentQuiz.buffs?.secondChance) {
    currentQuiz.buffs.secondChance = false;
    currentQuiz.eliminatedIdxs.add(selectedIdx);
    if (buttons[selectedIdx]) {
      buttons[selectedIdx].disabled = true;
      buttons[selectedIdx].classList.add("eliminated");
    }
    renderQuizBuffs();
    renderQuizProps();
    showToast("💫 上訴發回更審成功！已排除錯誤選項，請再選一次！");
    return;
  }

  currentQuiz.answered = true;
  state.totalAnswered += 1;

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (currentQuiz.options[idx].isCorrect) {
      btn.classList.add("correct");
    } else if (idx === selectedIdx) {
      btn.classList.add("wrong");
    }
  });
  renderQuizProps();

  const b = currentQuiz.buffs || {};
  const coinMult = b.doubleCoin ? 2 : 1;
  const xpMult = b.doubleXp ? 2 : 1;

  // Blitz rapid-fire handling
  if (currentQuiz.actionKey === "blitz") {
    const answeredQId = currentQuiz.question.id;
    if (chosen.isCorrect) {
      currentQuiz.blitzScore += 1;
      state.totalCorrect += 1;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      const sub = currentQuiz.question.subject;
      state.stats.subjectCorrect[sub] = (state.stats.subjectCorrect[sub] || 0) + 1;
      recordSolved(answeredQId);
    } else {
      if (!b.shield) state.streak = 0;
      else showToast("🛡️ 連勝守護盾發動！保住連勝紀錄！");
      recordMistake(answeredQId);
    }
    saveState();
    setTimeout(() => {
      if (currentQuiz && currentQuiz.actionKey === "blitz" && !currentQuiz.blitzEnded && currentQuiz.blitzLeft > 0) {
        const nextQ = pickQuestion(false, answeredQId);
        renderQuestionInModal(nextQ, `⚡ 閃電戰：已答對 ${currentQuiz.blitzScore} 題`, true);
      }
    }, 450);
    return;
  }

  if (chosen.isCorrect) {
    state.totalCorrect += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const sub = currentQuiz.question.subject;
    state.stats.subjectCorrect[sub] = (state.stats.subjectCorrect[sub] || 0) + 1;
    recordSolved(currentQuiz.question.id);

    if (currentQuiz.actionKey === "date") {
      currentQuiz.won = true;
      const modePool = SCENARIOS.filter((s) => s.mode === theaterMode);
      const locked = modePool.filter((s) => !state.couple.memories.includes(s.id));
      const picked = locked.length > 0
        ? locked[Math.floor(Math.random() * locked.length)]
        : modePool[Math.floor(Math.random() * modePool.length)];
      currentQuiz.unlockedScenario = picked;

      const prevDates = state.couple.dates;
      state.couple.dates += 1;
      const newlyUnlockedHD = TOGETHER_SCENES.find(
        (sc) => sc.requiredDates > prevDates && sc.requiredDates <= state.couple.dates
      );
      if (newlyUnlockedHD) {
        hasNewTogetherUnlock = true;
        activeTogetherId = newlyUnlockedHD.id;
      }
      const cUp = addXp(state.couple, 35 * xpMult);
      if (!state.couple.memories.includes(picked.id)) {
        state.couple.memories.push(picked.id);
      }
      const gainedCoins = 30 * coinMult;
      state.coins += gainedCoins;
      for (const k of ["bubu", "yier"]) {
        state.pets[k].mood = clamp(state.pets[k].mood + 12);
        state.pets[k].affection = clamp((state.pets[k].affection ?? 75) + 15 * xpMult);
      }
      if (newlyUnlockedHD) {
        el.feedbackTitle.textContent = `🎉 雙熊好感上升！解鎖高畫質相處「${newlyUnlockedHD.title}」＋🪙+${gainedCoins}！`;
      } else {
        el.feedbackTitle.textContent = cUp
          ? `💕 解鎖「${picked.title}」！甜蜜升級＋🪙+${gainedCoins}！`
          : `💕 互動成功！解鎖「${picked.title}」＋🪙+${gainedCoins}！`;
      }
      el.feedbackTitle.style.color = "#C93B6B";
      el.quizContinue.textContent = "去看布布與一二互動 💕";
    } else if (currentQuiz.actionKey === "mistake") {
      currentQuiz.won = true;
      const qId = currentQuiz.question.id;
      state.mistakes = state.mistakes.filter((id) => id !== qId);
      if (state.mistakeSources && state.mistakeSources[qId]) {
        delete state.mistakeSources[qId];
      }
      recordSolved(qId);
      state.stats.mistakesFixed = (state.stats.mistakesFixed || 0) + 1;
      const gainedCoins = 20 * coinMult;
      state.coins += gainedCoins;
      el.feedbackTitle.textContent = `🎉 雪恥成功！已移出錯題本，獲得 🪙 +${gainedCoins}！`;
      el.feedbackTitle.style.color = "#1D6E42";
      el.quizContinue.textContent = "太棒了！返回";
    } else {
      currentQuiz.won = true;
      const bonusCoin = Math.floor(state.streak / 2) * 5;
      const reward =
        currentQuiz.actionKey === "meal"
          ? MEALS[currentQuiz.extra]
          : ACTION_CONFIG[currentQuiz.actionKey];

      if (currentQuiz.actionKey === "meal") {
        state.feedCount += 1;
        state.stats.meals[currentQuiz.extra] = (state.stats.meals[currentQuiz.extra] || 0) + 1;
      } else if (currentQuiz.actionKey === "play") {
        state.stats.playCount = (state.stats.playCount || 0) + 1;
      } else if (currentQuiz.actionKey === "gift") {
        state.stats.outingCount = (state.stats.outingCount || 0) + 1;
      }
      const pet = state.pets[state.activePet];
      pet.hunger = clamp(pet.hunger + reward.hunger);
      pet.mood = clamp(pet.mood + reward.mood);
      const affBase = currentQuiz.actionKey === "meal" ? 10 : currentQuiz.actionKey === "play" ? 12 : 14;
      const affGain = affBase * xpMult;
      pet.affection = clamp((pet.affection ?? 75) + affGain);
      const leveledUp = addXp(pet, reward.xp * xpMult);
      const ur01Mult = state.expedition?.mascot === "u01" ? 1.2 : 1;
      const totalCoins = Math.round((reward.coins + bonusCoin) * coinMult * ur01Mult);
      state.coins += totalCoins;
      if (typeof accelerateExpeditionOnCorrectAnswer === "function") {
        const srcKey = currentQuiz.actionKey === "review" || currentQuiz.isMistake ? "mistake" : "daily";
        accelerateExpeditionOnCorrectAnswer(srcKey);
      }

      const buffNote =
        coinMult > 1 || xpMult > 1
          ? bonusCoin
            ? `（外掛＋🔥${state.streak}連勝 +${bonusCoin}！）`
            : "（外掛加成！）"
          : bonusCoin
          ? `（🔥${state.streak}連勝 +${bonusCoin}！）`
          : "";
      el.feedbackTitle.textContent = leveledUp
        ? `🎉 答對了！熊幣 +${totalCoins}，而且升級啦！${buffNote}`
        : `✅ 答對了！好感 +${affGain}・熊幣 +${totalCoins}${buffNote}`;
      el.feedbackTitle.style.color = "#1D6E42";
      el.quizContinue.textContent = "太棒了！回去看小熊";
    }
  } else {
    currentQuiz.won = false;
    const shielded = Boolean(b.shield);
    if (!shielded) state.streak = 0;
    state.coins += 3;
    recordMistake(currentQuiz.question.id);
    el.feedbackTitle.textContent = shielded
      ? "🛡️ 連勝守護盾發動！保住連勝並收錄錯題・鼓勵熊幣 +3"
      : "💡 已自動收錄至錯題本！送你鼓勵熊幣 +3";
    el.feedbackTitle.style.color = "#A62639";
    el.quizContinue.textContent = "記起來了，返回";
  }

  const rawExp = currentQuiz.question.explanation || currentQuiz.question.note || "繼續加油，下一題一定會對！";
  recordBankAnswer(currentQuiz.question.id, chosen.isCorrect);
  el.feedbackNote.innerHTML = renderInteractiveExplanationHtml(rawExp);
  if (el.feedbackStatutes) {
    el.feedbackStatutes.innerHTML = renderStatutePillsAndDrawer(currentQuiz.question.statutes || []);
  }
  if (el.quizNextMistake) {
    const remainMistakes = getFilteredMistakeIds();
    const showNext = currentQuiz.actionKey === "mistake" && remainMistakes.length > 0;
    el.quizNextMistake.hidden = !showNext;
    if (showNext) {
      el.quizNextMistake.textContent = `➡️ 下一題錯題（剩餘 ${remainMistakes.length} 題）`;
    }
  }
  el.quizFeedback.hidden = false;
  saveState();
  render();
}

function handleNextMistake() {
  if (!currentQuiz || currentQuiz.actionKey !== "mistake") return;
  const remainMistakes = getFilteredMistakeIds();
  if (remainMistakes.length === 0) {
    showToast("🎉 此區錯題已經全部雪恥清空囉！");
    closeQuizModal();
    return;
  }
  const nextQ = pickQuestion(true, currentQuiz.question?.id);
  if (!nextQ) {
    closeQuizModal();
    return;
  }
  renderQuestionInModal(nextQ, currentQuiz.goalText, false);
}

function handleQuizContinue() {
  closeQuizModal();
}

function closeQuizModal() {
  quizRequestToken += 1;
  if (blitzInterval) clearInterval(blitzInterval);
  const finished = currentQuiz;
  el.quizModal.hidden = true;
  el.blitzTimer.hidden = true;
  if (el.quizHintBox) el.quizHintBox.hidden = true;
  if (el.quizActiveBuffs) el.quizActiveBuffs.hidden = true;
  currentQuiz = null;

  if (finished && finished.answered && finished.won) {
    if (finished.actionKey === "meal" && MEALS[finished.extra]) {
      playServeMealAnimation(MEALS[finished.extra]);
    } else if (finished.actionKey === "date" && finished.unlockedScenario) {
      playScenario(finished.unlockedScenario);
      spawnParticles("💕", 8, el.dateFxLayer);
      spawnParticles("✨", 5, el.dateFxLayer);
    } else if (ACTION_CONFIG[finished.actionKey]) {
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
      <div class="shop-bonus">好感+20 經驗+${gift.xp}</div>
      <button type="button" class="buy-btn" ${owned || state.coins < gift.price ? "disabled" : ""}>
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
  pet.affection = clamp((pet.affection ?? 75) + 20);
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

function openPropShopModal() {
  if (!el.propShopModal || !el.propShopGrid) return;
  if (el.propShopCoins) el.propShopCoins.textContent = state.coins;
  el.propShopGrid.innerHTML = "";

  for (const prop of QUIZ_PROPS) {
    const owned = Math.max(0, Number(state.props?.[prop.id] || 0));
    const row = document.createElement("div");
    row.className = "prop-shop-row";
    row.innerHTML = `
      <div class="prop-row-info">
        <div class="prop-row-title">
          <span>${prop.icon} ${prop.name}</span>
          <span class="prop-owned-badge">庫存 ${owned}</span>
        </div>
        <div class="prop-row-desc">${prop.desc}</div>
      </div>
      <button type="button" class="prop-buy-btn" ${state.coins < prop.price ? "disabled" : ""}>🪙 ${prop.price}</button>
    `;
    const btn = row.querySelector(".prop-buy-btn");
    btn.addEventListener("click", () => buyProp(prop));
    el.propShopGrid.appendChild(row);
  }

  el.propShopModal.hidden = false;
}

function buyProp(prop) {
  if (state.coins < prop.price) {
    showToast(`熊幣不足！需要 🪙${prop.price}`);
    return;
  }
  state.coins -= prop.price;
  state.props[prop.id] = Math.max(0, Number(state.props?.[prop.id] || 0)) + 1;
  saveState();
  render();
  openPropShopModal();
  showToast(`已購入 ${prop.icon} ${prop.name}（目前庫存 ${state.props[prop.id]}）`);
}

function rollSingleGachaRarity(pityCount) {
  if (pityCount >= GACHA_PITY_LIMIT) {
    return Math.random() < 0.22 ? "SSR" : "SR";
  }
  const r = Math.random();
  if (r < RARITY_META.SSR.rate) return "SSR";
  if (r < RARITY_META.SSR.rate + RARITY_META.SR.rate) return "SR";
  if (r < RARITY_META.SSR.rate + RARITY_META.SR.rate + RARITY_META.R.rate) return "R";
  return "N";
}

async function loadGachaCardDialogues() {
  try {
    const res = await fetch("data/gacha_dialogues.json?v=19");
    if (!res.ok) return;
    const data = await res.json();
    if (data && typeof data === "object") {
      gachaCardDialogues = data;
    }
  } catch (err) {
    console.warn("Failed to load gacha_dialogues.json:", err);
  }
}

function getCardRankDialogue(card, rankTier) {
  const list = gachaCardDialogues?.[card.id];
  if (Array.isArray(list) && list[rankTier - 1]) {
    return list[rankTier - 1];
  }
  const info = getRankInfo(rankTier);
  return `${card.who}（${info.label}）：「和你在『${card.name}』的羈絆升階了，司律之路一起加油！✨」`;
}

function renderRankBarHtml(rank) {
  const info = getRankInfo(rank);
  if (info.stage === "base") {
    return `<div class="gc-rank-bar stage-base">☆ 待升星</div>`;
  }
  return `<div class="gc-rank-bar stage-${info.stage} ${info.isMax ? "is-max" : ""}" title="${info.label}">${info.icons}</div>`;
}

function buildGachaCardElement(card, opts = {}) {
  const {
    owned = true,
    rank = 0,
    showRank = false,
    statusBadge = "",
    showExchangeHint = false,
    interactive = true,
  } = opts;
  const div = document.createElement("div");
  div.className = `gc-card rarity-${card.rarity} ${owned ? "" : "locked"}`;
  if (interactive) {
    div.setAttribute("role", "button");
    div.setAttribute("tabindex", "0");
  }

  const hasArt = READY_GACHA_ART.has(card.id);
  const artHtml = owned && hasArt
    ? `<img src="${card.img}" alt="${card.name}" decoding="async" />`
    : `<span class="gc-art-emoji">${owned ? card.emoji : "❔"}</span><span class="gc-art-who">${card.who}</span>`;

  const rightBadge = statusBadge
    ? statusBadge
    : `<span class="gc-num">#${String(card.num).padStart(2, "0")}</span>`;

  const exCost = RARITY_META[card.rarity].exchangeCost;
  const bottomHtml = owned && showRank
    ? renderRankBarHtml(rank)
    : !owned && showExchangeHint
    ? `<span class="gc-ex-hint">✨ ${exCost} 點可換</span>`
    : "";

  div.innerHTML = `
    <div class="gc-top-badges">
      <span class="gc-rarity-pill ${card.rarity}">${card.rarity}</span>
      ${rightBadge}
    </div>
    <div class="gc-art-box">${artHtml}</div>
    <div class="gc-name">${owned ? card.name : `未解鎖 #${String(card.num).padStart(2, "0")}`}</div>
    ${bottomHtml}
  `;
  if (interactive) {
    onActivate(div, () => openGachaDetailModal(card.id));
  }
  return div;
}

function playGachaRevealChime(hitSSR, hitSR) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = hitSSR ? [523.25, 659.25, 783.99, 1046.5] : hitSR ? [440, 554.37, 659.25] : [392, 523.25];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = hitSSR ? "triangle" : "sine";
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + idx * 0.08;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.08, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.36);
    });
  } catch {
    // Ignore audio context restrictions
  }
}

function stopGachaIntroVideo() {
  if (gachaSpinTimer) {
    clearTimeout(gachaSpinTimer);
    gachaSpinTimer = null;
  }
  if (el.gachaIntroVideo) {
    el.gachaIntroVideo.onended = null;
    el.gachaIntroVideo.onerror = null;
    el.gachaIntroVideo.pause();
  }
}

function buildGacha3DSpinSlot(cardEl, rarity, idx, isMulti) {
  const backEmblem = { N: "📜", R: "⚖️", SR: "🔨", SSR: "👑" }[rarity] || "⚖️";
  const backSub = { N: "司律法典", R: "正義天平", SR: "憲法法槌", SSR: "金榜傳說" }[rarity] || "司律紀念";

  const slot = document.createElement("div");
  slot.className = `gacha-3d-slot ${rarity === "SSR" ? "is-ssr" : ""}`;

  const inner = document.createElement("div");
  inner.className = "gacha-3d-inner";
  const delayMs = isMulti ? idx * 95 + (rarity === "SSR" ? 120 : 0) : 0;
  inner.style.setProperty("--reveal-delay", `${delayMs}ms`);

  const back = document.createElement("div");
  back.className = `gacha-3d-back rarity-${rarity}`;
  back.innerHTML = `
    <div class="gacha-back-emblem">${backEmblem}</div>
    <div class="gacha-back-tier">${rarity}</div>
    <div class="gacha-back-sub">${backSub}</div>
  `;

  const front = document.createElement("div");
  front.className = "gacha-3d-front";
  front.appendChild(cardEl);

  inner.appendChild(back);
  inner.appendChild(front);
  slot.appendChild(inner);
  return slot;
}

let lastGachaWasTest = false;
let gachaSpinFinishTimer = null;
let activeSkipSpinHandler = null;

function preloadGachaCardArts(results) {
  const tasks = results.map((r) => {
    const src = typeof READY_GACHA_ART !== "undefined" && READY_GACHA_ART.has(r.card.id)
      ? r.card.img
      : null;
    if (!src) return Promise.resolve();
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        if (typeof img.decode === "function") {
          img.decode().then(resolve).catch(resolve);
        } else {
          resolve();
        }
      };
      img.onerror = resolve;
      img.src = src;
    });
  });
  return Promise.all(tasks);
}

function pullGacha(count = 1, { isTest = false } = {}) {
  const cost = count === 10 ? GACHA_TEN_COST : GACHA_COST;
  if (!isTest && state.coins < cost) {
    showToast(`熊幣不足！需要 🪙${cost}（目前 🪙${state.coins}），快去答題賺熊幣吧！`);
    return;
  }

  if (!isTest) {
    state.coins -= cost;
  }
  lastGachaPullCount = count;
  lastGachaWasTest = isTest;

  const results = [];
  let newCount = 0;
  let rankUpCount = 0;
  let totalDupPts = 0;
  let hasHighRarity = false;
  let simPity = state.gacha.pity;

  for (let i = 0; i < count; i++) {
    simPity += 1;
    let rarity = rollSingleGachaRarity(simPity);
    // Guarantee at least one SR/SSR on 10-pull last slot if none hit yet
    if (count === 10 && i === 9 && !hasHighRarity && rarity !== "SR" && rarity !== "SSR") {
      rarity = Math.random() < 0.22 ? "SSR" : "SR";
    }
    if (rarity === "SR" || rarity === "SSR") {
      hasHighRarity = true;
      simPity = 0;
    }

    // Uniform independent probability across all cards in the tier (owned status NEVER alters draw odds)
    const pool = GACHA_CARDS.filter((c) => c.rarity === rarity);
    const card = pool[Math.floor(Math.random() * pool.length)];

    if (isTest) {
      results.push({ card, isNew: true, oldRank: 0, newRank: 1, rankedUp: false, gainedPts: 0 });
      continue;
    }

    state.gacha.totalPulls += 1;
    state.gacha.pity = simPity;
    const prevOwned = Number(state.gacha.owned[card.id] || 0);
    const isNew = prevOwned === 0;
    const oldRank = getCardRank(prevOwned);
    const newOwned = prevOwned + 1;
    const newRank = getCardRank(newOwned);
    const rankedUp = !isNew && newRank > oldRank;
    state.gacha.owned[card.id] = newOwned;

    let gainedPts = 0;
    if (isNew) {
      newCount += 1;
    } else {
      gainedPts = RARITY_META[card.rarity].dupPoints;
      state.gacha.points += gainedPts;
      totalDupPts += gainedPts;
      if (rankedUp) rankUpCount += 1;
    }
    results.push({ card, isNew, oldRank, newRank, rankedUp, gainedPts });
  }

  if (!isTest) {
    saveState();
    render();
  }

  if (!el.gachaResultModal) return;
  stopGachaIntroVideo();
  if (gachaSpinFinishTimer) {
    clearTimeout(gachaSpinFinishTimer);
    gachaSpinFinishTimer = null;
  }

  // Start preloading & decoding all drawn card images while the intro video plays
  const preloadPromise = preloadGachaCardArts(results);

  const hitSSR = results.some((r) => r.card.rarity === "SSR");
  const hitSR = results.some((r) => r.card.rarity === "SR");
  const hitStageEvolve = results.some((r) => r.rankedUp && (r.newRank === 6 || r.newRank === 11 || r.newRank === 15));
  const testPrefix = isTest ? "🧪[測試] " : "";

  el.gachaResultTitle.textContent = hitSSR
    ? `${testPrefix}👑 扭蛋機暴走中！金色光芒湧出…`
    : count === 10
    ? `${testPrefix}✨ 十連扭蛋開啟中…`
    : `${testPrefix}🎰 幸運扭蛋開啟中…`;
  el.gachaCapsuleStage.hidden = false;
  el.gachaRevealBody.hidden = true;
  if (el.gachaSkipSpinBar) el.gachaSkipSpinBar.hidden = true;
  el.gachaResultModal.hidden = false;

  let revealed = false;
  const revealCards = async () => {
    if (revealed) return;
    revealed = true;
    stopGachaIntroVideo();
    if (el.gachaResultModal.hidden) return;

    // Wait briefly (max 350ms) for image decoding so 3D spin starts butter-smooth with 0 lag
    await Promise.race([
      preloadPromise,
      new Promise((r) => setTimeout(r, 350)),
    ]);
    if (el.gachaResultModal.hidden) return;

    el.gachaCapsuleStage.hidden = true;
    el.gachaRevealBody.hidden = false;
    el.gachaResultTitle.textContent = hitSSR
      ? `${testPrefix}👑 金光爆發！抽到 SSR 傳說紀念卡！！`
      : hitStageEvolve
      ? `${testPrefix}🌟 華麗進階！卡牌星級突破並解鎖新對話！`
      : hitSR
      ? `${testPrefix}💜 紫光閃耀！抽到 SR 超稀有紀念卡！`
      : rankUpCount > 0 && count === 1
      ? `${testPrefix}⭐ 卡牌升星至 ${getRankInfo(results[0].newRank).label}！`
      : count === 10
      ? `${testPrefix}🎉 十連扭蛋結果出爐！`
      : `${testPrefix}🎉 恭喜獲得布布與一二紀念卡！`;

    el.gachaRevealGrid.className = `gacha-reveal-grid ${count === 1 ? "single" : "multi"}`;
    el.gachaRevealGrid.innerHTML = "";

    const frag = document.createDocumentFragment();
    results.forEach((res, idx) => {
      let badgeHtml = isTest ? `<span class="gc-status-tag new">TEST</span>` : `<span class="gc-status-tag new">NEW!</span>`;
      if (!isTest && !res.isNew) {
        if (res.rankedUp) {
          const rInfo = getRankInfo(res.newRank);
          const tagTxt = res.newRank === 6 || res.newRank === 11 ? `${rInfo.shortLabel}進階!` : `${rInfo.shortLabel} UP!`;
          badgeHtml = `<span class="gc-status-tag rankup">${tagTxt}</span>`;
        } else {
          badgeHtml = `<span class="gc-status-tag dup">MAX +${res.gainedPts}✨</span>`;
        }
      }
      const cardEl = buildGachaCardElement(res.card, {
        owned: true,
        rank: res.newRank,
        showRank: !isTest,
        statusBadge: badgeHtml,
      });
      const spinSlot = buildGacha3DSpinSlot(cardEl, res.card.rarity, idx, count === 10);
      frag.appendChild(spinSlot);
    });
    el.gachaRevealGrid.appendChild(frag);

    let spinDone = false;
    const skipSpinNow = () => {
      if (spinDone) return;
      spinDone = true;
      activeSkipSpinHandler = null;
      if (gachaSpinFinishTimer) {
        clearTimeout(gachaSpinFinishTimer);
        gachaSpinFinishTimer = null;
      }
      el.gachaRevealGrid.classList.remove("is-spinning");
      el.gachaRevealGrid.classList.add("is-skipped");
      if (el.gachaSkipSpinBar) el.gachaSkipSpinBar.hidden = true;
    };

    activeSkipSpinHandler = skipSpinNow;
    if (el.gachaSkipSpinBar) el.gachaSkipSpinBar.hidden = false;
    if (el.gachaSkipSpinBtn) el.gachaSkipSpinBtn.onclick = skipSpinNow;

    // Trigger 5s 3D spin only after initial layout & paint so frame 0 isn't dropped
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!spinDone && !el.gachaResultModal.hidden) {
          el.gachaRevealGrid.classList.add("is-spinning");
          playGachaRevealChime(hitSSR, hitSR);
        }
      });
    });

    const maxWaitMs = (count === 10 ? 9 * 95 : 0) + (hitSSR ? 5350 : 5100);
    gachaSpinFinishTimer = setTimeout(() => {
      spinDone = true;
      activeSkipSpinHandler = null;
      el.gachaRevealGrid.classList.remove("is-spinning");
      el.gachaRevealGrid.classList.add("is-skipped");
      if (el.gachaSkipSpinBar) el.gachaSkipSpinBar.hidden = true;
    }, maxWaitMs);

    // Highlight newly unlocked rank dialogue right in the reveal modal
    if (el.gachaRankupPreview) {
      const rankUps = isTest ? [] : results.filter((r) => r.rankedUp);
      if (rankUps.length > 0) {
        const featured = rankUps.sort((a, b) => b.newRank - a.newRank)[0];
        const rInfo = getRankInfo(featured.newRank);
        const unlockedLine = getCardRankDialogue(featured.card, featured.newRank);
        el.gachaRankupPreview.innerHTML = `
          <div class="gacha-rankup-preview-head">💬 解鎖「${featured.card.name}」${rInfo.label} 專屬對話${rankUps.length > 1 ? `（共解鎖 ${rankUps.length} 則，點卡片看全部）` : ""}：</div>
          <div>${unlockedLine}</div>
        `;
        el.gachaRankupPreview.hidden = false;
      } else {
        el.gachaRankupPreview.hidden = true;
      }
    }

    const featuredHighlights = count === 10
      ? results
          .filter((r) => r.card.rarity === "SSR" || r.card.rarity === "SR")
          .slice(0, 3)
          .map((r) => `${r.card.rarity === "SSR" ? "👑" : "💜"}${r.card.name}`)
      : [];
    const highlightSuffix = featuredHighlights.length > 0
      ? `（焦點：${featuredHighlights.join("、")}｜點卡片看大圖）`
      : count === 10
      ? "（點任一張卡片可看名稱與詳情）"
      : "";

    if (isTest) {
      el.gachaRevealSummary.textContent = `🧪 測試模式預覽（不扣熊幣、不入圖鑑）${highlightSuffix}`;
      if (el.gachaAgainBtn) {
        el.gachaAgainBtn.textContent = count === 10 ? "🧪 再測十連 (免費)" : "🧪 再測 1 次 (免費)";
      }
    } else {
      const parts = [];
      if (newCount > 0) parts.push(`新卡 ${newCount} 張`);
      if (rankUpCount > 0) parts.push(`升星 ${rankUpCount} 次`);
      if (totalDupPts > 0) parts.push(`重複 +${totalDupPts} ✨點數`);
      parts.push(`圖鑑 ${getOwnedGachaIds().length}/${GACHA_CARDS.length}`);
      el.gachaRevealSummary.textContent = `${parts.join("・")}${highlightSuffix}`;

      if (el.gachaAgainBtn) {
        el.gachaAgainBtn.textContent =
          count === 10 ? `✨ 再來十連 (🪙${GACHA_TEN_COST})` : `🎡 再抽 1 次 (🪙${GACHA_COST})`;
      }
    }
  };

  if (el.gachaSkipVideo) {
    el.gachaSkipVideo.onclick = revealCards;
  }

  if (el.gachaVideoBox) {
    el.gachaVideoBox.classList.toggle("is-ssr", hitSSR);
  }
  if (el.gachaVideoBadge) {
    el.gachaVideoBadge.textContent = hitSSR ? `${testPrefix}👑 SSR 暴走大獎降臨！` : `${testPrefix}🎰 雙熊轉動扭蛋機中…`;
  }

  if (el.gachaIntroVideo) {
    const videoSrc = hitSSR ? "assets/videos/gacha_intro_ssr.mp4" : "assets/videos/gacha_intro.mp4";
    el.gachaIntroVideo.muted = true;
    el.gachaIntroVideo.playsInline = true;
    el.gachaIntroVideo.loop = false;
    el.gachaIntroVideo.src = videoSrc;
    el.gachaIntroVideo.currentTime = 0;
    el.gachaIntroVideo.onended = revealCards;
    el.gachaIntroVideo.onerror = revealCards;
    el.gachaIntroVideo.play().catch(() => {
      gachaSpinTimer = setTimeout(revealCards, 700);
    });
    gachaSpinTimer = setTimeout(revealCards, 11500);
  } else {
    gachaSpinTimer = setTimeout(revealCards, 650);
  }
}

function claimGachaMilestone(milestone) {
  const ownedIds = getOwnedGachaIds();
  if (!milestone.check(ownedIds)) return;
  if (state.gacha.claimedMilestones.includes(milestone.id)) return;
  state.gacha.claimedMilestones.push(milestone.id);
  state.coins += milestone.reward;
  saveState();
  render();
  openGachaAlbumModal();
  showToast(`🎉 領取圖鑑獎勵「${milestone.title}」＋🪙${milestone.reward} 熊幣！`);
}

function exchangeCardWithPoints(cardId) {
  const card = GACHA_CARDS.find((c) => c.id === cardId);
  if (!card) return;
  const prevOwned = Number(state.gacha.owned[card.id] || 0);
  const prevRank = getCardRank(prevOwned);
  if (prevOwned > 0 && prevRank >= MAX_CARD_RANK) {
    showToast("這張卡片已經達到最高滿階 💖💖💖💖💖 囉！");
    return;
  }
  const cost = RARITY_META[card.rarity].exchangeCost;
  if (state.gacha.points < cost) {
    showToast(`扭蛋點數不足！需要 ✨${cost} 點（目前 ✨${state.gacha.points} 點）`);
    return;
  }
  state.gacha.points -= cost;
  state.gacha.owned[card.id] = prevOwned + 1;
  const nextRank = getCardRank(state.gacha.owned[card.id]);
  saveState();
  render();
  if (!el.gachaAlbumModal.hidden) openGachaAlbumModal();
  openGachaDetailModal(card.id);
  if (prevOwned === 0) {
    showToast(`✨ 兌換成功！解鎖「${card.name}」！`);
  } else {
    showToast(`✨ 升星成功！「${card.name}」升至 ${getRankInfo(nextRank).label}，已解鎖專屬對話！`);
  }
}

function openGachaAlbumModal() {
  if (!el.gachaAlbumModal) return;
  const ownedIds = getOwnedGachaIds();
  if (el.albumOwnedCount) el.albumOwnedCount.textContent = ownedIds.length;
  if (el.albumPoints) el.albumPoints.textContent = state.gacha.points || 0;

  // Render set completion milestone rewards
  if (el.gachaMilestones) {
    el.gachaMilestones.innerHTML = "";
    for (const m of GACHA_SET_MILESTONES) {
      const unlocked = m.check(ownedIds);
      const claimed = state.gacha.claimedMilestones.includes(m.id);
      const [cur, target] = m.progress(ownedIds);
      const chip = document.createElement("div");
      chip.className = `gm-chip ${claimed ? "done" : unlocked ? "ready" : ""}`;
      chip.innerHTML = `
        <div class="gm-title">${m.icon} ${m.title}</div>
        <div class="gm-sub"><span>${cur}/${target}</span><span>${claimed ? "✅已領" : `🪙+${m.reward}`}</span></div>
      `;
      if (unlocked && !claimed) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "gm-claim-btn";
        btn.textContent = `領取 🪙+${m.reward}`;
        btn.addEventListener("click", () => claimGachaMilestone(m));
        chip.appendChild(btn);
      }
      el.gachaMilestones.appendChild(chip);
    }
  }

  // Render rarity & star filters
  const starredCount = GACHA_CARDS.filter((c) => getCardRank(state.gacha.owned[c.id] || 0) > 0).length;
  const filters = [
    { key: "all", label: `全部(${GACHA_CARDS.length})` },
    { key: "SSR", label: "👑 SSR(5)" },
    { key: "SR", label: "💜 SR(10)" },
    { key: "R", label: "📘 R(15)" },
    { key: "N", label: "📕 N(20)" },
    { key: "starred", label: `⭐ 已升星(${starredCount})` },
    { key: "exchange", label: "✨ 未擁有" },
  ];
  if (el.gachaFilters) {
    el.gachaFilters.innerHTML = "";
    for (const f of filters) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `ach-filter-pill ${activeGachaFilter === f.key ? "active" : ""}`;
      btn.textContent = f.label;
      btn.addEventListener("click", () => {
        activeGachaFilter = f.key;
        openGachaAlbumModal();
      });
      el.gachaFilters.appendChild(btn);
    }
  }

  // Render card grid
  if (el.gachaAlbumGrid) {
    el.gachaAlbumGrid.innerHTML = "";
    const list = GACHA_CARDS.filter((c) => {
      const cnt = Number(state.gacha.owned[c.id] || 0);
      if (activeGachaFilter === "all") return true;
      if (activeGachaFilter === "starred") return getCardRank(cnt) > 0;
      if (activeGachaFilter === "exchange") return cnt === 0;
      return c.rarity === activeGachaFilter;
    });
    if (list.length === 0) {
      const empty = document.createElement("div");
      empty.className = "gifts-empty";
      empty.style.gridColumn = "1 / -1";
      empty.style.padding = "18px 0";
      empty.style.textAlign = "center";
      empty.textContent =
        activeGachaFilter === "starred"
          ? "尚無已升星卡片，重複抽中同張紀念卡即可升星（⭐→💎→💖）喔！"
          : "👑 太強了！全部 50 張司律紀念卡都已收集完成！";
      el.gachaAlbumGrid.appendChild(empty);
    } else {
      for (const card of list) {
        const cnt = Number(state.gacha.owned[card.id] || 0);
        const isOwned = cnt > 0;
        const cardEl = buildGachaCardElement(card, {
          owned: isOwned,
          rank: getCardRank(cnt),
          showRank: true,
          showExchangeHint: true,
        });
        el.gachaAlbumGrid.appendChild(cardEl);
      }
    }
  }

  el.gachaAlbumModal.hidden = false;
}

function openGachaDetailModal(cardId) {
  const card = GACHA_CARDS.find((c) => c.id === cardId);
  if (!card || !el.gachaDetailModal || !el.gachaDetailBody) return;
  if (Object.keys(gachaCardDialogues).length === 0) {
    loadGachaCardDialogues().then(() => {
      if (!el.gachaDetailModal.hidden) openGachaDetailModal(cardId);
    });
  }
  const count = Number(state.gacha.owned[card.id] || 0);
  const owned = count > 0;
  const rank = getCardRank(count);
  const rankInfo = getRankInfo(rank);
  const meta = RARITY_META[card.rarity];

  el.detailCardHead.textContent = owned
    ? `#${String(card.num).padStart(2, "0")}・${meta.label}・${rankInfo.label}`
    : `#${String(card.num).padStart(2, "0")}・${meta.label}`;
  el.gachaDetailBody.innerHTML = "";

  const showcaseWrap = document.createElement("div");
  showcaseWrap.className = "detail-showcase";
  const cardEl = buildGachaCardElement(card, {
    owned,
    rank,
    showRank: owned,
    interactive: false,
  });
  cardEl.style.cursor = "default";
  showcaseWrap.appendChild(cardEl);
  el.gachaDetailBody.appendChild(showcaseWrap);

  const quote = document.createElement("div");
  quote.className = "detail-quote";
  quote.textContent = owned ? card.quote : `🔒 尚未解鎖「${card.name}」— 可抽扭蛋或直接用點數兌換！`;
  el.gachaDetailBody.appendChild(quote);

  // Rank Progress Card (⭐1~5 -> 💎1~5 -> 💖1~5 MAX)
  if (owned) {
    const rankCard = document.createElement("div");
    rankCard.className = "detail-rank-card";
    const pct = Math.round((rank / MAX_CARD_RANK) * 100);
    const nextInfo = rank < MAX_CARD_RANK ? getRankInfo(rank + 1) : null;
    const nextText = nextInfo
      ? `再重複獲得 1 張即可升至 ${nextInfo.label} 並解鎖新對話！（累計持有 ×${count}）`
      : `👑 已達最高滿階 💖💖💖💖💖！全部 15 則星級對話已完整解鎖（累計持有 ×${count}）`;
    rankCard.innerHTML = `
      <div class="detail-rank-top">
        <span>卡牌星階（${rank} / ${MAX_CARD_RANK}）</span>
        <span class="detail-rank-icons">${rankInfo.icons || "☆ 初解鎖"}</span>
      </div>
      <div class="detail-rank-prog-track"><div class="detail-rank-prog-fill" style="width:${pct}%"></div></div>
      <div class="detail-rank-sub">${nextText}</div>
    `;
    el.gachaDetailBody.appendChild(rankCard);

    // 15-Tier Unlockable Card-Specific Dialogues Panel
    const dlgBox = document.createElement("div");
    dlgBox.className = "rank-dialogues-box";
    dlgBox.innerHTML = `
      <div class="rank-dialogues-head">
        <span>💬 星級專屬對話（⭐→💎→💖）</span>
        <span>已解鎖 ${rank} / ${MAX_CARD_RANK}</span>
      </div>
    `;
    const dlgList = document.createElement("div");
    dlgList.className = "rank-dialogues-list";
    for (let tier = 1; tier <= MAX_CARD_RANK; tier++) {
      const tInfo = getRankInfo(tier);
      const isUnlocked = tier <= rank;
      const row = document.createElement("div");
      row.className = `rd-row stage-${tInfo.stage} ${isUnlocked ? "unlocked" : "locked"}`;
      const badge = document.createElement("div");
      badge.className = "rd-badge";
      const tierText =
        tInfo.stage === "star"
          ? `${tInfo.level}星`
          : tInfo.stage === "diamond"
          ? `${tInfo.level}鑽`
          : `${tInfo.level}心${tInfo.isMax ? " MAX" : ""}`;
      badge.textContent = isUnlocked ? `${tInfo.icons}（${tierText}）` : `🔒 ${tInfo.label}`;
      const txt = document.createElement("div");
      txt.className = "rd-text";
      txt.textContent = isUnlocked
        ? getCardRankDialogue(card, tier)
        : `累計獲得 ${tInfo.neededCopies} 張即可升階解鎖此專屬對話`;
      row.appendChild(badge);
      row.appendChild(txt);
      dlgList.appendChild(row);
    }
    dlgBox.appendChild(dlgList);
    el.gachaDetailBody.appendChild(dlgBox);
  } else {
    const info = document.createElement("div");
    info.className = "detail-meta";
    info.textContent = `登場角色：${card.who}・目前持有扭蛋點數：✨ ${state.gacha.points}`;
    el.gachaDetailBody.appendChild(info);
  }

  if (!owned || rank < MAX_CARD_RANK) {
    const nextInfo = owned ? getRankInfo(rank + 1) : null;
    const exBtn = document.createElement("button");
    exBtn.type = "button";
    exBtn.className = owned ? "secondary-btn" : "primary-btn";
    exBtn.style.width = "100%";
    exBtn.disabled = state.gacha.points < meta.exchangeCost;
    if (!owned) {
      exBtn.textContent =
        state.gacha.points >= meta.exchangeCost
          ? `✨ 使用 ${meta.exchangeCost} 點數直接兌換這張卡`
          : `需要 ✨ ${meta.exchangeCost} 扭蛋點數才能兌換`;
    } else {
      exBtn.textContent =
        state.gacha.points >= meta.exchangeCost
          ? `✨ 用 ${meta.exchangeCost} 扭蛋點數升至 ${nextInfo.label}（目前 ✨${state.gacha.points}）`
          : `用點數升至 ${nextInfo.label}（需 ✨${meta.exchangeCost}・目前 ✨${state.gacha.points}）`;
    }
    exBtn.addEventListener("click", () => exchangeCardWithPoints(card.id));
    el.gachaDetailBody.appendChild(exBtn);
  }

  el.gachaDetailModal.hidden = false;
}

let settingsBankView = "past";

function openSettingsModal() {
  if (settingsBankView === "past" && pastExamQuestions.length === 0) {
    ensurePastExamQuestionsLoaded().then(() => {
      if (!el.settingsModal.hidden) openSettingsModal();
    });
  } else if (settingsBankView === "ai" && questions.length === 0) {
    ensureQuestionsLoaded().then(() => {
      if (!el.settingsModal.hidden) openSettingsModal();
    });
  }

  if (el.settingsBankChips) {
    el.settingsBankChips.querySelectorAll("button[data-sbank]").forEach((b) => {
      b.classList.toggle("active", b.dataset.sbank === settingsBankView);
    });
  }

  const bankList = settingsBankView === "past" ? pastExamQuestions : questions;
  const subjects = ["ALL", ...new Set(bankList.map((q) => q.subject))];
  el.subjectChips.innerHTML = "";
  for (const sub of subjects) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `chip ${state.subjectFilter === sub ? "active" : ""}`;
    btn.textContent = sub === "ALL" ? "全部考科" : sub;
    btn.addEventListener("click", () => {
      state.subjectFilter = sub;
      saveState(false);
      render();
      openSettingsModal();
    });
    el.subjectChips.appendChild(btn);
  }

  const activePool =
    state.subjectFilter === "ALL"
      ? bankList
      : bankList.filter((q) => q.subject === state.subjectFilter);
  const solvedSet = new Set(Array.isArray(state.solvedIds) ? state.solvedIds : []);
  const mistakeSet = new Set(Array.isArray(state.mistakes) ? state.mistakes : []);
  const solvedInPool = activePool.filter((q) => solvedSet.has(q.id)).length;
  const solvedInBank = bankList.filter((q) => solvedSet.has(q.id)).length;
  const mistakesInBank = bankList.filter((q) => mistakeSet.has(q.id)).length;

  el.statTotalQ.textContent = bankList.length;
  if (el.statCycleSolved) el.statCycleSolved.textContent = `${solvedInPool}/${activePool.length}`;

  const bStat = state.bankStats?.[settingsBankView];
  let displayCorrect = Math.max(bStat?.correct || 0, solvedInBank);
  let displayAnswered = Math.max(bStat?.answered || 0, displayCorrect + mistakesInBank);
  if (settingsBankView === "ai" && !bStat) {
    displayCorrect = Math.max(displayCorrect, state.totalCorrect || 0);
    displayAnswered = Math.max(displayAnswered, state.totalAnswered || 0);
  }
  el.statCorrect.textContent = displayCorrect;
  const rate = displayAnswered > 0 ? Math.round((displayCorrect / displayAnswered) * 100) : 0;
  el.statRate.textContent = `${rate}%`;
  el.backupMsg.textContent = "";
  el.settingsModal.hidden = false;
}

// Guaranteed immediate press feedback on iOS Safari & mobile PWAs
function initTouchFeedback() {
  const PRESSABLE_SELECTOR = "button:not(:disabled), [role='button'], .date-lock-overlay";
  let pressedEl = null;
  let clearTimer = null;

  const setPressed = (target) => {
    const btn = target && target.closest ? target.closest(PRESSABLE_SELECTOR) : null;
    if (!btn) return;
    if (clearTimer) {
      clearTimeout(clearTimer);
      clearTimer = null;
    }
    if (pressedEl && pressedEl !== btn) {
      pressedEl.classList.remove("is-pressed");
    }
    pressedEl = btn;
    pressedEl.classList.add("is-pressed");
  };

  const releasePressed = () => {
    if (!pressedEl) return;
    const target = pressedEl;
    pressedEl = null;
    clearTimer = setTimeout(() => {
      target.classList.remove("is-pressed");
    }, 90);
  };

  document.addEventListener("pointerdown", (e) => setPressed(e.target), { passive: true });
  document.addEventListener("pointerup", releasePressed, { passive: true });
  document.addEventListener("pointercancel", releasePressed, { passive: true });
  document.addEventListener("touchstart", (e) => setPressed(e.target), { passive: true });
  document.addEventListener("touchend", releasePressed, { passive: true });
  document.addEventListener("touchcancel", releasePressed, { passive: true });
}

function onActivate(node, handler) {
  if (!node) return;
  node.addEventListener("click", handler);
  if (node.tagName !== "BUTTON") {
    node.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handler(e);
      }
    });
  }
}

// Event listeners
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

if (el.switchBubu) el.switchBubu.addEventListener("click", () => switchPet("bubu"));
if (el.switchYier) el.switchYier.addEventListener("click", () => switchPet("yier"));

onActivate(el.petStage, () => {
  state.stats.petTaps = (state.stats.petTaps || 0) + 1;
  saveState();
  if (isBusyAction) {
    spawnParticles("💖", 3);
    renderHub();
    return;
  }
  showDailyState(currentDailyIdx + 1);
  spawnParticles("💖", 3);
  renderHub();
});

if (el.openMealMenu) {
  el.openMealMenu.addEventListener("click", () => {
    el.mealPetName.textContent = PET_META[state.activePet].name;
    el.mealModal.hidden = false;
  });
}
if (el.closeMeal) el.closeMeal.addEventListener("click", () => (el.mealModal.hidden = true));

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

function switchTheaterMode(mode) {
  if (theaterMode === mode && !dateSessionActive) return;
  theaterMode = mode;
  lockDateTheater();
}

if (el.modeDateBtn) el.modeDateBtn.addEventListener("click", () => switchTheaterMode("date"));
if (el.modeHomeBtn) el.modeHomeBtn.addEventListener("click", () => switchTheaterMode("home"));
if (el.unlockSceneBtn) el.unlockSceneBtn.addEventListener("click", () => openQuiz("date"));
onActivate(el.dateLockOverlay, () => openQuiz("date"));

// Gacha & Prop Shop listeners
if (el.gachaPull1) el.gachaPull1.addEventListener("click", () => pullGacha(1));
if (el.gachaPull10) el.gachaPull10.addEventListener("click", () => pullGacha(10));
if (el.gachaTest1) el.gachaTest1.addEventListener("click", () => pullGacha(1, { isTest: true }));
if (el.gachaTest10) el.gachaTest10.addEventListener("click", () => pullGacha(10, { isTest: true }));
if (el.openGachaAlbum) el.openGachaAlbum.addEventListener("click", openGachaAlbumModal);
if (el.closeGachaAlbum) el.closeGachaAlbum.addEventListener("click", () => (el.gachaAlbumModal.hidden = true));
if (el.closeGachaResult) {
  el.closeGachaResult.addEventListener("click", () => {
    stopGachaIntroVideo();
    el.gachaResultModal.hidden = true;
  });
}
if (el.closeGachaDetail) el.closeGachaDetail.addEventListener("click", () => (el.gachaDetailModal.hidden = true));
if (el.gachaRevealGrid) {
  el.gachaRevealGrid.addEventListener(
    "click",
    (ev) => {
      if (typeof activeSkipSpinHandler === "function") {
        ev.stopPropagation();
        activeSkipSpinHandler();
      }
    },
    { capture: true }
  );
}
if (el.gachaAgainBtn) el.gachaAgainBtn.addEventListener("click", () => pullGacha(lastGachaPullCount, { isTest: lastGachaWasTest }));
if (el.gachaGotoAlbumBtn) {
  el.gachaGotoAlbumBtn.addEventListener("click", () => {
    el.gachaResultModal.hidden = true;
    openGachaAlbumModal();
  });
}
if (el.openPropShop) el.openPropShop.addEventListener("click", openPropShopModal);
if (el.closePropShop) el.closePropShop.addEventListener("click", () => (el.propShopModal.hidden = true));

if (el.drawLuckyBtn) {
  el.drawLuckyBtn.addEventListener("click", () => performDailyLuckyDraw(false));
}

if (el.achClaimAll) {
  el.achClaimAll.addEventListener("click", () => {
    let added = 0;
    for (const ach of ACHIEVEMENTS) {
      if (ach.check(state) && !state.claimedAchievements.includes(ach.id)) {
        state.claimedAchievements.push(ach.id);
        added += ach.reward;
      }
    }
    if (added > 0) {
      state.coins += added;
      saveState();
      render();
      showToast(`🎉 已一次領取全部成就獎勵 🪙 +${added} 熊幣！`);
    }
  });
}

if (el.startBlitzBtn) el.startBlitzBtn.addEventListener("click", () => openQuiz("blitz"));
if (el.practiceMistakeBtn) el.practiceMistakeBtn.addEventListener("click", () => openQuiz("mistake"));

if (el.openShop) el.openShop.addEventListener("click", openShopModal);
if (el.closeShop) el.closeShop.addEventListener("click", () => (el.shopModal.hidden = true));
if (el.closeQuiz) el.closeQuiz.addEventListener("click", closeQuizModal);
if (el.quizNextMistake) el.quizNextMistake.addEventListener("click", handleNextMistake);
if (el.quizContinue) el.quizContinue.addEventListener("click", handleQuizContinue);
if (el.quickGachaBtn) el.quickGachaBtn.addEventListener("click", openGachaAlbumModal);
let currentGachaPoolFilter = "ALL";
const GACHA_SINGLE_CARD_RATE = { UR: "0.5%", SSR: "0.8%", SR: "1.5%", R: "2.0%", N: "2.5%" };

function renderGachaDrawPool(rarityFilter = currentGachaPoolFilter) {
  const grid = document.getElementById("gd-pool-grid");
  if (!grid || typeof GACHA_CARDS === "undefined") return;
  currentGachaPoolFilter = rarityFilter;
  const filterBox = document.getElementById("gd-pool-filters");
  if (filterBox) {
    filterBox.querySelectorAll("button[data-gpool]").forEach((b) => {
      b.classList.toggle("active", b.dataset.gpool === rarityFilter);
    });
  }
  const ownedMap = state.gacha?.owned || {};
  const list =
    rarityFilter === "ALL"
      ? GACHA_CARDS
      : GACHA_CARDS.filter((c) => c.rarity === rarityFilter);

  grid.innerHTML = list
    .map((card) => {
      const count = ownedMap[card.id] || 0;
      const isOwned = count > 0;
      const tier = typeof getCardStarBadge === "function" ? getCardStarBadge(count) : count > 0 ? "⭐".repeat(Math.min(5, count)) : "未解鎖";
      const rate = GACHA_SINGLE_CARD_RATE[card.rarity] || "";
      const imgSrc = card.img || `assets/gacha/${card.id}.webp`;
      const cTitle = card.name || card.title || card.id;
      return `
        <div class="gpool-card rarity-${card.rarity.toLowerCase()}${isOwned ? "" : " is-unowned"}" data-gpub-id="${escapeHtml(card.id)}" role="button" tabindex="0">
          <div class="gpool-card-top">
            <span class="gpool-rarity-badge">${card.rarity}</span>
            <span class="gpool-rate">${rate}</span>
          </div>
          <div class="gpool-art-wrap">
            <img src="${imgSrc}" alt="${escapeHtml(cTitle)}" loading="lazy" />
          </div>
          <div class="gpool-title">${escapeHtml(cTitle)}</div>
          <div class="gpool-meta-row">
            <span class="gpool-owned">${isOwned ? `持有 x${count}` : "🔒 未持有"}</span>
          </div>
          <div class="gpool-stars">${isOwned ? tier : "☆ 待收集"}</div>
        </div>
      `;
    })
    .join("");
}

function openGachaDrawModal() {
  const m = document.getElementById("gacha-draw-modal");
  if (!m) return;
  const cEl = document.getElementById("gd-coins");
  const pEl = document.getElementById("gd-points");
  const pityEl = document.getElementById("gd-pity");
  if (cEl) cEl.textContent = state.coins || 0;
  if (pEl) pEl.textContent = state.gacha?.points || 0;
  if (pityEl) pityEl.textContent = `${state.gacha?.pity || 0}/${GACHA_PITY_LIMIT}`;
  renderGachaDrawPool(currentGachaPoolFilter);
  m.hidden = false;
}

function performDailyLuckyDraw(showModal = false) {
  if (state.lastLuckyDate === todayKey()) {
    showToast("今天已經抽過幸運籤囉，明天再來試手氣！");
    return;
  }
  const f = pickWeightedFortune();
  state.lastLuckyDate = todayKey();
  state.stats.luckyDraws = (state.stats.luckyDraws || 0) + 1;
  if (f.jackpot) {
    state.stats.luckyJackpots = (state.stats.luckyJackpots || 0) + 1;
  }
  state.coins += f.coins;
  saveState();
  if (el.luckyResult) {
    el.luckyResult.innerHTML = `<strong>${f.grade}（免費獲得 🪙 +${f.coins} 熊幣）</strong><br/>${f.quote}`;
    el.luckyResult.hidden = false;
  }
  if (showModal) {
    const lModal = document.getElementById("lucky-result-modal");
    const gEl = document.getElementById("lucky-modal-grade");
    const cEl = document.getElementById("lucky-modal-coins");
    const qEl = document.getElementById("lucky-modal-quote");
    if (gEl) gEl.textContent = f.grade;
    if (cEl) cEl.textContent = `🪙 +${f.coins.toLocaleString()} 熊幣`;
    if (qEl) qEl.textContent = f.quote;
    if (lModal) lModal.hidden = false;
  }
  render();
}

const quickDrawBtn = document.getElementById("quick-draw-btn");
if (quickDrawBtn) {
  quickDrawBtn.addEventListener("click", openGachaDrawModal);
}
const gachaDrawModal = document.getElementById("gacha-draw-modal");
const closeGachaDraw = document.getElementById("close-gacha-draw");
if (closeGachaDraw && gachaDrawModal) {
  closeGachaDraw.addEventListener("click", () => (gachaDrawModal.hidden = true));
  gachaDrawModal.addEventListener("click", (e) => {
    if (e.target === gachaDrawModal) gachaDrawModal.hidden = true;
  });
}
const gdPullOne = document.getElementById("gd-pull-one");
const gdPullTen = document.getElementById("gd-pull-ten");
const gdPullTest = document.getElementById("gd-pull-test");
const gdOpenAlbum = document.getElementById("gd-open-album");
if (gdPullOne) {
  gdPullOne.addEventListener("click", () => {
    if (gachaDrawModal) gachaDrawModal.hidden = true;
    pullGacha(1);
  });
}
if (gdPullTen) {
  gdPullTen.addEventListener("click", () => {
    if (gachaDrawModal) gachaDrawModal.hidden = true;
    pullGacha(10);
  });
}
if (gdPullTest) {
  gdPullTest.addEventListener("click", () => {
    if (gachaDrawModal) gachaDrawModal.hidden = true;
    pullGacha(1, { isTest: true });
  });
}
if (gdOpenAlbum) {
  gdOpenAlbum.addEventListener("click", () => {
    if (gachaDrawModal) gachaDrawModal.hidden = true;
    openGachaAlbumModal();
  });
}

const mainLuckyBtnEl = document.getElementById("main-lucky-btn");
if (mainLuckyBtnEl) {
  mainLuckyBtnEl.addEventListener("click", () => performDailyLuckyDraw(true));
}
const luckyResultModal = document.getElementById("lucky-result-modal");
const closeLuckyModal = document.getElementById("close-lucky-modal");
const luckyModalOk = document.getElementById("lucky-modal-ok");
if (closeLuckyModal && luckyResultModal) {
  closeLuckyModal.addEventListener("click", () => (luckyResultModal.hidden = true));
  luckyResultModal.addEventListener("click", (e) => {
    if (e.target === luckyResultModal) luckyResultModal.hidden = true;
  });
}
if (luckyModalOk && luckyResultModal) {
  luckyModalOk.addEventListener("click", () => (luckyResultModal.hidden = true));
}
if (el.settingsBankChips) {
  el.settingsBankChips.addEventListener("click", (e) => {
    const chip = e.target.closest("button[data-sbank]");
    if (!chip) return;
    settingsBankView = chip.dataset.sbank;
    openSettingsModal();
  });
}
if (el.openSettings) el.openSettings.addEventListener("click", openSettingsModal);
if (el.quickSubjectBtn) el.quickSubjectBtn.addEventListener("click", openSettingsModal);
if (el.closeSettings) el.closeSettings.addEventListener("click", () => (el.settingsModal.hidden = true));

if (el.exportSave) {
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
}

if (el.importSave) {
  el.importSave.addEventListener("click", () => {
    const code = el.saveCodeInput.value.trim();
    if (!code) return;
    try {
      const decoded = JSON.parse(decodeURIComponent(escape(atob(code))));
      if (!decoded.pets || !decoded.pets.bubu || !decoded.pets.yier) {
        throw new Error("invalid");
      }
      state = normalizeState(decoded);
      saveState();
      render();
      showDailyState(currentDailyIdx);
      el.backupMsg.textContent = "匯入成功！";
    } catch {
      el.backupMsg.textContent = "存檔碼格式不正確，請確認是否完整複製。";
    }
  });
}

if (el.resetSave) {
  el.resetSave.addEventListener("click", () => {
    if (!confirm("確定要重置布布與一二的所有進度嗎？")) return;
    state = defaultState();
    saveState();
    lockDateTheater();
    render();
    showDailyState(0);
    el.settingsModal.hidden = true;
  });
}

[
  el.mealModal,
  el.quizModal,
  el.shopModal,
  el.propShopModal,
  el.gachaResultModal,
  el.gachaAlbumModal,
  el.gachaDetailModal,
  el.settingsModal,
].forEach((modal) => {
  if (!modal) return;
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      if (modal === el.quizModal) closeQuizModal();
      else {
        if (modal === el.gachaResultModal) stopGachaIntroVideo();
        modal.hidden = true;
      }
    }
  });
});

if (el.speechBubble) {
  el.speechBubble.addEventListener("click", () => {
    setDialogue(el.speechBubble, pickDialogue(state.activePet, el.speechBubble.dataset.rawText || ""));
    spawnParticles("💬", 2);
  });
}

if (el.coupleSpeech) {
  el.coupleSpeech.addEventListener("click", () => {
    if (!dateSessionActive) {
      openQuiz("date");
      return;
    }
    setDialogue(el.coupleSpeech, pickDialogue("couple", el.coupleSpeech.dataset.rawText || ""));
    spawnParticles("💕", 3, el.dateFxLayer);
  });
}

if (el.pixelCanvas) {
  el.pixelCanvas.addEventListener("click", () => {
    if (!dateSessionActive) return;
    setDialogue(el.coupleSpeech, pickDialogue("couple", el.coupleSpeech.dataset.rawText || ""));
    spawnParticles("💕", 4, el.dateFxLayer);
  });
}

if (el.gotoDateBtn) {
  el.gotoDateBtn.addEventListener("click", () => switchTab("date"));
}
onActivate(el.togetherHdFrame, nextTogetherDialogue);
if (el.togetherDialogue) {
  el.togetherDialogue.addEventListener("click", nextTogetherDialogue);
}

window.addEventListener("resize", refitAllDialogues);

// Re-apply time decay every minute & whenever the iOS PWA resumes from background
function startDecayLoop() {
  if (decayTimer) clearInterval(decayTimer);
  decayTimer = setInterval(() => {
    if (applyTimeDecay()) render();
  }, 60000);
}

document.addEventListener("visibilitychange", () => {
  if (!document.hidden && applyTimeDecay()) {
    render();
  }
});

function hasMeaningfulProgress(st) {
  if (!st) return false;
  const ownedCount = Object.keys(st.gacha?.owned || {}).length;
  return (
    (st.totalAnswered || 0) > 0 ||
    (st.solvedIds?.length || 0) > 0 ||
    (st.feedCount || 0) > 0 ||
    (st.couple?.dates || 0) > 0 ||
    ownedCount > 0 ||
    (st.coins ?? 120) !== 120
  );
}

function mergeLocalAndCloudState(localSt, cloudSt) {
  const localNorm = normalizeState(localSt);
  const cloudNorm = normalizeState(cloudSt);
  const localNewer = (localNorm.lastUpdated || 0) >= (cloudNorm.lastUpdated || 0);
  const base = localNewer ? JSON.parse(JSON.stringify(localNorm)) : JSON.parse(JSON.stringify(cloudNorm));
  const other = localNewer ? cloudNorm : localNorm;
  const rawBase = localNewer ? localSt : cloudSt;
  const rawOther = localNewer ? cloudSt : localSt;

  // Always keep this device's preferred activePet (Bubu/Yier)
  base.activePet = localNorm.activePet;

  // Core assets (coins, gacha, pets, expedition) strictly follow the newer lastUpdated device
  // so spending coins to pull gacha on device A never merges with old unspent coins from device B.
  if (rawBase?.expedition) {
    base.expedition = JSON.parse(JSON.stringify(rawBase.expedition));
  } else if (rawOther?.expedition) {
    base.expedition = JSON.parse(JSON.stringify(rawOther.expedition));
  }

  // Unified Math.max merge for socialSeen read timestamps across all devices
  const mergedSeen = { ...(getSocialSeenMap() || {}) };
  [rawBase?.socialSeen, rawOther?.socialSeen].forEach((m) => {
    if (m && typeof m === "object") {
      Object.entries(m).forEach(([k, v]) => {
        mergedSeen[k] = Math.max(Number(mergedSeen[k] || 0), Number(v || 0));
      });
    }
  });
  base.socialSeen = mergedSeen;
  try {
    localStorage.setItem(SOCIAL_SEEN_KEY, JSON.stringify(mergedSeen));
  } catch {}

  // Preserve mistakeSources from newer device
  if (rawBase?.mistakeSources) {
    base.mistakeSources = JSON.parse(JSON.stringify(rawBase.mistakeSources));
  } else if (rawOther?.mistakeSources) {
    base.mistakeSources = JSON.parse(JSON.stringify(rawOther.mistakeSources));
  }

  // Union solvedIds (excluding current mistakes), claimedAchievements, couple memories
  const mistakeSet = new Set(Array.isArray(base.mistakes) ? base.mistakes : []);
  base.solvedIds = Array.from(new Set([...(base.solvedIds || []), ...(other.solvedIds || [])])).filter(
    (id) => !mistakeSet.has(id)
  );
  base.claimedAchievements = Array.from(new Set([...(base.claimedAchievements || []), ...(other.claimedAchievements || [])]));
  base.couple.memories = Array.from(new Set([...(base.couple?.memories || []), ...(other.couple?.memories || [])]));
  base.totalCorrect = Math.max(base.totalCorrect || 0, other.totalCorrect || 0);
  base.totalAnswered = Math.max(base.totalAnswered || 0, other.totalAnswered || 0);
  base.bestStreak = Math.max(base.bestStreak || 0, other.bestStreak || 0);
  base.blitzBest = Math.max(base.blitzBest || 0, other.blitzBest || 0);

  // Merge per-bank answer stats
  base.bankStats = {
    past: {
      answered: Math.max(base.bankStats?.past?.answered || 0, other.bankStats?.past?.answered || 0),
      correct: Math.max(base.bankStats?.past?.correct || 0, other.bankStats?.past?.correct || 0),
    },
    ai: {
      answered: Math.max(base.bankStats?.ai?.answered || 0, other.bankStats?.ai?.answered || 0),
      correct: Math.max(base.bankStats?.ai?.correct || 0, other.bankStats?.ai?.correct || 0),
    },
  };

  const out = normalizeState(base);
  // Ensure normalizeState does not strip expedition, socialSeen, or mistakeSources
  if (base.expedition) out.expedition = base.expedition;
  if (base.courtBattle) out.courtBattle = base.courtBattle;
  if (base.essayDebate) out.essayDebate = base.essayDebate;
  if (base.essayRadar) out.essayRadar = base.essayRadar;
  if (base.essayPuzzle) out.essayPuzzle = base.essayPuzzle;
  if (base.essayOutline) out.essayOutline = base.essayOutline;
  if (base.essayTurnabout) out.essayTurnabout = base.essayTurnabout;
  if (base.essayRedpen) out.essayRedpen = base.essayRedpen;
  if (base.essayVariants) out.essayVariants = base.essayVariants;
  if (base.essayGraph) out.essayGraph = base.essayGraph;
  if (base.essayFlashcards) out.essayFlashcards = base.essayFlashcards;
  if (base.socialSeen) out.socialSeen = base.socialSeen;
  if (base.mistakeSources) out.mistakeSources = base.mistakeSources;
  return out;
}

function updateCloudAuthUI(user) {
  const quickSyncBtn = document.getElementById("quick-sync-btn");
  if (quickSyncBtn) quickSyncBtn.hidden = !user;
  const gmBtn = document.getElementById("open-gm-btn");
  if (gmBtn) {
    const isGm = Boolean(user?.email && user.email.toLowerCase() === "yles840421@gmail.com");
    gmBtn.hidden = !isGm;
  }
  if (!el.cloudSignedOut || !el.cloudSignedIn) return;
  if (user) {
    el.cloudSignedOut.hidden = true;
    el.cloudSignedIn.hidden = false;
    if (el.cloudUserAvatar) el.cloudUserAvatar.src = user.photoURL || "assets/bubu-idle.png";
    if (el.cloudUserName) el.cloudUserName.textContent = user.displayName || "Google 使用者";
    if (el.cloudUserEmail) el.cloudUserEmail.textContent = user.email || "";
  } else {
    el.cloudSignedOut.hidden = false;
    el.cloudSignedIn.hidden = true;
  }
}

async function runTwoWayCloudSync(triggerBtn = null) {
  const overlay = document.getElementById("sync-loading-overlay");
  if (overlay) overlay.hidden = false;
  if (triggerBtn) triggerBtn.classList.add("is-spinning");
  try {
    const cloudState = await pullCloudState();
    if (cloudState) {
      suppressCloudPush = true;
      state = mergeLocalAndCloudState(state, cloudState);
      saveState();
      suppressCloudPush = false;
      lockDateTheater();
      render();
      showDailyState(currentDailyIdx);
      if (typeof updateExpeditionLiveUI === "function") updateExpeditionLiveUI();
      if (el.settingsModal && !el.settingsModal.hidden) openSettingsModal();
    }
    const ok = await forceCloudSave(state);
    if (typeof refreshSocialHub === "function") {
      await refreshSocialHub(false);
    }
    if (typeof updateExpeditionLiveUI === "function") updateExpeditionLiveUI();
    render();
    if (overlay) overlay.hidden = true;
    showToast(ok ? "☁️ 雙機進度、遠征與已讀提醒已完全同步！" : "⚠️ 同步失敗，請檢查網路連線", 2400);
  } catch (err) {
    console.error("Two-way sync error:", err);
    if (overlay) overlay.hidden = true;
    showToast("⚠️ 雙向同步失敗，請檢查網路或重新登入", 2400);
  } finally {
    if (overlay) overlay.hidden = true;
    if (triggerBtn) {
      setTimeout(() => triggerBtn.classList.remove("is-spinning"), 450);
    }
  }
}

function updateCloudSyncBadge({ code, detail }) {
  if (!el.cloudSyncStatus) return;
  el.cloudSyncStatus.classList.toggle("is-error", code === "error");
  if (code === "syncing") el.cloudSyncStatus.textContent = `⏳ ${detail || "同步中…"}`;
  else if (code === "synced") el.cloudSyncStatus.textContent = `☁️ ${detail || "雲端已同步"}`;
  else if (code === "error") el.cloudSyncStatus.textContent = `⚠️ ${detail || "同步失敗"}`;
  else el.cloudSyncStatus.textContent = "";
}

if (el.googleSigninBtn) {
  el.googleSigninBtn.addEventListener("click", async () => {
    try {
      await signInGoogle();
    } catch {
      showToast("⚠️ Google 登入失敗，請稍後再試", 2600);
    }
  });
}

if (el.cloudSyncNow) {
  el.cloudSyncNow.addEventListener("click", () => runTwoWayCloudSync(el.cloudSyncNow));
}

const quickSyncBtnEl = document.getElementById("quick-sync-btn");
if (quickSyncBtnEl) {
  quickSyncBtnEl.addEventListener("click", () => runTwoWayCloudSync(quickSyncBtnEl));
}

if (el.googleSignoutBtn) {
  el.googleSignoutBtn.addEventListener("click", async () => {
    await signOutGoogle();
    showToast("👋 已登出 Google 帳號（本機進度已保留）", 2400);
  });
}

// ===== Friends, Guestbook, Meal Gifts, Study Contract, PK, Co-op & Leaderboard UI =====
let contractQuestions = [];
let contractQuestionsPromise = null;

async function ensureContractQuestionsLoaded() {
  if (contractQuestions.length > 0) return contractQuestions;
  if (contractQuestionsPromise) return contractQuestionsPromise;
  contractQuestionsPromise = fetch("data/contract_questions.json?v=33")
    .then((r) => (r.ok ? r.json() : []))
    .then((data) => {
      if (Array.isArray(data) && data.length > 0) contractQuestions = data;
      return contractQuestions;
    })
    .catch(() => []);
  return contractQuestionsPromise;
}

let pastExamQuestions = [];
let pastExamQuestionsPromise = null;

async function ensurePastExamQuestionsLoaded() {
  if (pastExamQuestions.length > 0) return pastExamQuestions;
  if (pastExamQuestionsPromise) return pastExamQuestionsPromise;
  pastExamQuestionsPromise = fetch("data/past_exam_questions.json?v=49")
    .then((r) => (r.ok ? r.json() : []))
    .then(async (data) => {
      if (Array.isArray(data) && data.length > 0) {
        pastExamQuestions = data;
        return pastExamQuestions;
      }
      await ensureQuestionsLoaded();
      return questions;
    })
    .catch(async () => {
      await ensureQuestionsLoaded();
      return questions;
    });
  return pastExamQuestionsPromise;
}

// ===== Taiwan Laws Full Text Index & Clickable Statute Expansion =====
let lawIndex = null;
let lawIndexPromise = null;

const LAW_ALIASES = {
  民訴: "民事訴訟法",
  民事訴訟: "民事訴訟法",
  刑訴: "刑事訴訟法",
  刑事訴訟: "刑事訴訟法",
  行訴: "行政訴訟法",
  行程法: "行政程序法",
  證交法: "證券交易法",
  強執法: "強制執行法",
  強執: "強制執行法",
  家事法: "家事事件法",
  涉民法: "涉外民事法律適用法",
  涉民: "涉外民事法律適用法",
  地制法: "地方制度法",
  憲增: "憲法增修條文",
  憲法增修: "憲法增修條文",
  律倫: "律師倫理規範",
};

function normalizeLawName(raw) {
  const s = String(raw || "").replace(/[\s\u3000]+/g, "").trim();
  return LAW_ALIASES[s] || s;
}

function cnNumToArabic(str) {
  const map = { 零: 0, 〇: 0, 一: 1, 二: 2, 兩: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  const unit = { 十: 10, 百: 100, 千: 1000 };
  if (/^\d+$/.test(str)) return str;
  let total = 0;
  let cur = 0;
  for (const ch of str) {
    if (ch in map) {
      cur = map[ch];
    } else if (ch in unit) {
      total += (cur === 0 ? 1 : cur) * unit[ch];
      cur = 0;
    }
  }
  return String(total + cur);
}

function normalizeArticleKey(raw) {
  let s = String(raw || "")
    .replace(/[\s\u3000]+/g, "")
    .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
  if (s.includes("前言")) return "前言";
  s = s.replace(/^第/, "");
  const m = s.match(/^([0-9零〇一二兩三四五六七八九十百千]+)條(?:之([0-9零〇一二兩三四五六七八九十百千]+))?/);
  if (m) {
    const main = cnNumToArabic(m[1]);
    const sub = m[2] ? `-${cnNumToArabic(m[2])}` : "";
    return `${main}${sub}`;
  }
  const mDash = s.match(/^(\d+)-(\d+)條?/);
  if (mDash) return `${mDash[1]}-${mDash[2]}`;
  return s.replace(/條$/, "");
}

async function ensureLawsLoaded() {
  if (lawIndex) return lawIndex;
  if (lawIndexPromise) return lawIndexPromise;
  lawIndexPromise = fetch("data/taiwan_laws_full_2026.json?v=39")
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      const idx = new Map();
      if (!data) {
        lawIndex = idx;
        return lawIndex;
      }
      const allLaws = [...(data.core_subjects || []), ...(data.supporting_laws || [])];
      for (const law of allLaws) {
        const artMap = new Map();
        for (const a of law.articles || []) {
          const key = normalizeArticleKey(a.article_no);
          if (key) artMap.set(key, a);
        }
        const entry = {
          name: law.name,
          latest_amendment: law.latest_amendment || "",
          articlesMap: artMap,
        };
        idx.set(normalizeLawName(law.name), entry);
        if (law.full_name) idx.set(normalizeLawName(law.full_name), entry);
      }
      lawIndex = idx;
      return lawIndex;
    })
    .catch(() => {
      lawIndex = new Map();
      return lawIndex;
    });
  return lawIndexPromise;
}

function lookupStatuteArticle(lawRaw, artRaw) {
  if (!lawIndex) return null;
  const lawEntry = lawIndex.get(normalizeLawName(lawRaw));
  if (!lawEntry) return null;
  const art = lawEntry.articlesMap.get(normalizeArticleKey(artRaw));
  if (!art) return null;
  return {
    lawName: lawEntry.name,
    latest_amendment: lawEntry.latest_amendment,
    chapter: art.chapter || "",
    article_no: art.article_no || artRaw,
    content: art.content || "",
  };
}

const KNOWN_LAW_NAMES_RE =
  "(憲法增修條文|憲法|民事訴訟法|刑事訴訟法|行政訴訟法|行政程序法|強制執行法|證券交易法|涉外民事法律適用法|地方制度法|律師倫理規範|法官倫理規範|家事事件法|公司法|票據法|保險法|法官法|律師法|民法|刑法|民訴|刑訴|行訴|行程法|證交法|強執法|強執|家事法|涉民法|涉民|地制法|憲增)";

function renderInteractiveExplanationHtml(rawText) {
  const txt = String(rawText || "");
  if (!txt) return "";
  const tokenRe = new RegExp(
    `(?:${KNOWN_LAW_NAMES_RE})?第[\\s\\u3000]*[0-9零〇一二兩三四五六七八九十百千]+(?:-[0-9]+)?條(?:之[0-9零〇一二兩三四五六七八九十百千]+)?`,
    "g"
  );
  let lastLaw = "";
  let out = "";
  let lastIdx = 0;
  let m;
  while ((m = tokenRe.exec(txt)) !== null) {
    out += escapeHtml(txt.slice(lastIdx, m.index));
    const full = m[0];
    const explicitLaw = m[1] || "";
    const resolvedLaw = explicitLaw ? normalizeLawName(explicitLaw) : lastLaw;
    if (explicitLaw) lastLaw = resolvedLaw;
    const artPart = explicitLaw ? full.slice(explicitLaw.length) : full;
    if (resolvedLaw) {
      out += `<button type="button" class="statute-link" data-law="${escapeHtml(resolvedLaw)}" data-art="${escapeHtml(artPart)}">${escapeHtml(full)}</button>`;
    } else {
      out += escapeHtml(full);
    }
    lastIdx = tokenRe.lastIndex;
  }
  out += escapeHtml(txt.slice(lastIdx));
  return out.replace(/\n/g, "<br />");
}

function parseStatuteToken(token) {
  const m = String(token || "").match(/^(.+?)(第.+)$/);
  if (!m) return null;
  return { law: normalizeLawName(m[1]), art: m[2].trim() };
}

function renderStatutePillsAndDrawer(statutesArr = []) {
  const pills = Array.isArray(statutesArr)
    ? statutesArr
        .map((st) => {
          const parsed = parseStatuteToken(st);
          if (!parsed) return "";
          return `<button type="button" class="statute-pill" data-law="${escapeHtml(parsed.law)}" data-art="${escapeHtml(parsed.art)}">📜 ${escapeHtml(st)} ▾</button>`;
        })
        .filter(Boolean)
        .join("")
    : "";
  return `${pills ? `<div class="statute-pills-row">${pills}</div>` : ""}<div class="statute-drawer" hidden></div>`;
}

async function handleStatuteClick(btn, scopeContainer) {
  if (!btn || !scopeContainer) return;
  let drawer = scopeContainer.querySelector(".statute-drawer");
  if (!drawer) {
    drawer = document.createElement("div");
    drawer.className = "statute-drawer";
    drawer.hidden = true;
    const anchorBlock = btn.closest(".ta-judge-box, .ta-speech-bubble, .deb-diag-item, .deb-sum-row");
    if (anchorBlock && anchorBlock.parentNode) {
      anchorBlock.insertAdjacentElement("afterend", drawer);
    } else {
      scopeContainer.appendChild(drawer);
    }
  }
  const law = btn.dataset.law;
  const art = btn.dataset.art;
  const key = `${law}::${normalizeArticleKey(art)}`;
  if (!drawer.hidden && drawer.dataset.activeKey === key) {
    drawer.hidden = true;
    drawer.dataset.activeKey = "";
    scopeContainer.querySelectorAll(".statute-link.active, .statute-pill.active").forEach((b) => b.classList.remove("active"));
    return;
  }
  scopeContainer.querySelectorAll(".statute-link.active, .statute-pill.active").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  drawer.dataset.activeKey = key;
  drawer.hidden = false;
  drawer.innerHTML = `<div class="statute-card-body">載入法條全文中…</div>`;

  await ensureLawsLoaded();
  const found = lookupStatuteArticle(law, art);
  if (!found) {
    drawer.innerHTML = `<div class="statute-card-head"><span>📜 ${escapeHtml(law)} ${escapeHtml(art)}</span></div><div class="statute-card-body">此法規暫未收錄於本機 20 部核心法條庫中。</div>`;
    return;
  }
  state.stats.statuteLookups = (state.stats.statuteLookups || 0) + 1;
  saveState(false);
  const metaParts = [found.chapter, found.latest_amendment].filter(Boolean).join("・");
  drawer.innerHTML = `<div class="statute-card-head"><span>📜 ${escapeHtml(found.lawName)} ${escapeHtml(found.article_no)}</span>${
    metaParts ? `<span class="statute-meta">${escapeHtml(metaParts)}</span>` : ""
  }</div><div class="statute-card-body">${escapeHtml(found.content)}</div>`;
}

function findSocialQuestionById(id) {
  return (
    pastExamQuestions.find((q) => q.id === id) ||
    questions.find((q) => q.id === id) ||
    contractQuestions.find((q) => q.id === id) ||
    null
  );
}

function formatLongLegalStem(raw) {
  const txt = String(raw || "").trim();
  if (!txt || txt.includes("\n") || txt.length < 95) return txt;
  return txt
    .replace(/([。！？])(?=\s*(?:試問|下列|關於|依|甲|乙|丙|丁|A|B))/g, "$1\n")
    .replace(/\n{3,}/g, "\n\n");
}

const social = {
  myProfile: null,
  friendData: { accepted: [], incoming: [], outgoing: [], profiles: {} },
  cheers: { received: [], sentToUids: new Set() },
  mealGifts: { received: [], sentToUids: new Set() },
  studyContracts: [],
  pkList: [],
  coopList: [],
  activeTab: "list",
  lbMetric: "totalCorrect",
  chatUnsub: null,
  chatPairId: null,
  guestbookTargetUid: null,
  guestbookStamp: "kiss",
  mealGiftTargetUid: null,
  mealGiftKey: "ramen",
  pkSession: null,
  pkTimerId: null,
  showAllPkHistory: false,
  showAllCoopHistory: false,
  reviewTarget: null,
  reviewFilter: "all",
  myGuestbookNotes: [],
  lastActivityDigest: "",
};

const sel = (id) => document.getElementById(id);

const SOCIAL_SEEN_KEY = "bubu_social_seen_v1";
function getSocialSeenMap() {
  let local = {};
  try {
    local = JSON.parse(localStorage.getItem(SOCIAL_SEEN_KEY) || "{}") || {};
  } catch {}
  const cloud = state?.socialSeen && typeof state.socialSeen === "object" ? state.socialSeen : {};
  const merged = { ...local };
  Object.entries(cloud).forEach(([k, v]) => {
    merged[k] = Math.max(Number(merged[k] || 0), Number(v || 0));
  });
  return merged;
}
function markSocialSeen(key, ts = Date.now()) {
  const m = getSocialSeenMap();
  const nextTs = Math.max(Number(m[key] || 0), ts);
  m[key] = nextTs;
  try {
    localStorage.setItem(SOCIAL_SEEN_KEY, JSON.stringify(m));
  } catch {
    // ignore quota
  }
  if (state) {
    if (!state.socialSeen || typeof state.socialSeen !== "object") state.socialSeen = {};
    if (Number(state.socialSeen[key] || 0) < nextTs) {
      state.socialSeen[key] = nextTs;
      saveState();
    }
  }
}
function getTsMs(ts) {
  if (!ts) return 0;
  if (typeof ts === "number") return ts;
  if (typeof ts.seconds === "number") return ts.seconds * 1000;
  return 0;
}

function getMyProfileStats() {
  return {
    bubuLevel: state.pets?.bubu?.level || 1,
    yierLevel: state.pets?.yier?.level || 1,
    coupleLevel: state.couple?.level || 1,
    totalCorrect: state.totalCorrect || 0,
    bestStreak: state.bestStreak || 0,
    gachaCount: Object.keys(state.gacha?.owned || {}).length,
  };
}

function escapeHtml(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function updateFriendsBadgeDot(notifyToast = false) {
  const dot = sel("friends-badge-dot");
  const user = getCurrentCloudUser();
  const seen = getSocialSeenMap();

  const setTabBadge = (tabName, count) => {
    const btn = document.querySelector(`.friends-tab-btn[data-ftab="${tabName}"]`);
    if (!btn) return;
    let b = btn.querySelector(".tab-unread-dot");
    if (count > 0) {
      if (!b) {
        b = document.createElement("span");
        b.className = "tab-unread-dot";
        btn.appendChild(b);
      }
      b.textContent = count > 9 ? "9+" : String(count);
    } else if (b) {
      b.remove();
    }
  };

  if (!user) {
    if (dot) {
      dot.hidden = true;
      dot.textContent = "";
      dot.classList.remove("has-count");
    }
    ["list", "study", "pk", "coop"].forEach((t) => setTabBadge(t, 0));
    return;
  }

  const reqCount = (social.friendData.incoming || []).length;
  const cheerCount = (social.cheers.received || []).filter((c) => !c.claimed).length;
  const mealCount = (social.mealGifts.received || []).filter((m) => !m.claimed).length;
  const nudgeCount = (social.studyContracts || []).filter(
    (c) => c.nudge && c.nudge.fromUid !== user.uid && Date.now() - (c.nudge.at || 0) < 24 * 3600 * 1000
  ).length;
  const pkCount = (social.pkList || []).filter(
    (c) =>
      (c.status === "waiting_opponent" && c.opponentUid === user.uid) ||
      (c.status === "completed" && !(c.rewardClaimedBy || []).includes(user.uid)) ||
      hasUnreadReviewNotes("pk", c, user.uid, seen)
  ).length;
  const coopCount = (social.coopList || []).filter(
    (c) =>
      (c.status === "waiting_partner" && c.partnerUid === user.uid) ||
      (c.status === "completed" && c.passed && !(c.rewardClaimedBy || []).includes(user.uid)) ||
      hasUnreadReviewNotes("coop", c, user.uid, seen)
  ).length;

  const seenGb = seen.guestbook || 0;
  const gbCount = (social.myGuestbookNotes || []).filter(
    (n) => n.authorUid !== user.uid && getTsMs(n.createdAt) > seenGb
  ).length;

  const unreadChats = (social.friendData.accepted || []).filter((f) => {
    if (!f.lastMsgBy || f.lastMsgBy === user.uid) return false;
    const pid = f.pairId || makePairId(user.uid, f.otherUid);
    return (f.lastMsgAt || 0) > (seen[`chat:${pid}`] || 0);
  }).length;

  const listTabCount = reqCount + cheerCount + mealCount + gbCount + unreadChats;
  const totalCount = listTabCount + nudgeCount + pkCount + coopCount;

  if (dot) {
    dot.hidden = totalCount === 0;
    if (totalCount > 0) {
      dot.textContent = totalCount > 9 ? "9+" : String(totalCount);
      dot.classList.add("has-count");
    } else {
      dot.textContent = "";
      dot.classList.remove("has-count");
    }
  }

  setTabBadge("list", listTabCount);
  setTabBadge("study", nudgeCount);
  setTabBadge("pk", pkCount);
  setTabBadge("coop", coopCount);

  const myGbBtn = sel("my-guestbook-btn");
  if (myGbBtn) {
    let gdot = myGbBtn.querySelector(".btn-unread-dot");
    if (gbCount > 0 && !gdot) {
      gdot = document.createElement("span");
      gdot.className = "btn-unread-dot";
      myGbBtn.appendChild(gdot);
    } else if (gbCount === 0 && gdot) {
      gdot.remove();
    }
  }

  if (notifyToast && totalCount > 0) {
    const parts = [];
    if (reqCount) parts.push(`💌 好友邀請(${reqCount})`);
    if (pkCount) parts.push(`⚔️ PK 動態(${pkCount})`);
    if (coopCount) parts.push(`🤝 協力動態(${coopCount})`);
    if (gbCount) parts.push(`📋 留言板新留言(${gbCount})`);
    if (unreadChats) parts.push(`💬 新私訊(${unreadChats})`);
    if (mealCount) parts.push(`🍱 應援餐點(${mealCount})`);
    if (cheerCount) parts.push(`🐾 打氣(${cheerCount})`);
    if (nudgeCount) parts.push(`🔨 敲法槌催讀書`);
    const digest = parts.join("、");
    if (digest && digest !== social.lastActivityDigest) {
      social.lastActivityDigest = digest;
      showToast(`🔔 好友新動靜：${digest}`, 3800);
    }
  }
}

function hasUnreadReviewNotes(kind, ch, myUid, seenMap) {
  const seenAt = seenMap[`review:${kind}:${ch.id}`] || 0;
  return (ch.notes || []).some((n) => n.uid !== myUid && (n.at || 0) > seenAt);
}

function getFriendUnreadFlags(friendObj, user, seen) {
  if (!user || !friendObj) return { chat: false, guestbook: false, pk: false, coop: false, any: false };
  const fUid = friendObj.otherUid;
  const pid = friendObj.pairId || makePairId(user.uid, fUid);
  const chat =
    Boolean(friendObj.lastMsgBy && friendObj.lastMsgBy !== user.uid) &&
    (friendObj.lastMsgAt || 0) > (seen[`chat:${pid}`] || 0);
  const seenGb = seen.guestbook || 0;
  const guestbook = (social.myGuestbookNotes || []).some(
    (n) => n.authorUid === fUid && getTsMs(n.createdAt) > seenGb
  );
  const pk = (social.pkList || []).some(
    (c) =>
      (c.challengerUid === fUid || c.opponentUid === fUid) &&
      ((c.status === "waiting_opponent" && c.opponentUid === user.uid) ||
        (c.status === "completed" && !(c.rewardClaimedBy || []).includes(user.uid)) ||
        hasUnreadReviewNotes("pk", c, user.uid, seen))
  );
  const coop = (social.coopList || []).some(
    (c) =>
      (c.creatorUid === fUid || c.partnerUid === fUid) &&
      ((c.status === "waiting_partner" && c.partnerUid === user.uid) ||
        (c.status === "completed" && c.passed && !(c.rewardClaimedBy || []).includes(user.uid)) ||
        hasUnreadReviewNotes("coop", c, user.uid, seen))
  );
  return { chat, guestbook, pk, coop, any: chat || guestbook || pk || coop };
}

function hourKey() {
  const d = new Date();
  return `${todayKey()}-${String(d.getHours()).padStart(2, "0")}`;
}

function renderFriendsSubTab() {
  const user = getCurrentCloudUser();
  const myCodeEl = sel("my-friend-code");
  const nickInput = sel("my-nickname-input");
  if (myCodeEl && social.myProfile) myCodeEl.textContent = social.myProfile.friendCode || "------";
  if (nickInput && social.myProfile && !nickInput.value) {
    nickInput.value = social.myProfile.displayName || "";
  }

  // 0a. Study nudges banner
  const nudgeBox = sel("study-nudges-inbox-area");
  if (nudgeBox && user) {
    const today = todayKey();
    const activeNudges = (social.studyContracts || []).filter((c) => {
      const n = c.nudge;
      if (!n || n.fromUid === user.uid) return false;
      if (Date.now() - (n.at || 0) > 24 * 3600 * 1000) return false;
      const myScore = c.daily?.[today]?.[user.uid] || 0;
      return myScore < 5;
    });
    nudgeBox.innerHTML = activeNudges
      .map(
        (c) => `
      <div class="cheer-banner">
        <span>🔨 <strong>${escapeHtml(c.nudge.fromName)}</strong> 敲法槌催你快去完成今天的共學 10 題！</span>
        <button type="button" class="friend-mini-btn" data-goto-study="1">去寫題</button>
      </div>`
      )
      .join("");
  }

  const unclaimedMeals = (social.mealGifts.received || []).filter((m) => !m.claimed);
  const unclaimedCheers = (social.cheers.received || []).filter((c) => !c.claimed);
  const totalGifts = unclaimedMeals.length + unclaimedCheers.length;

  // 0b. Received free meal gifts inbox (+ one-click claim all button)
  const mealBox = sel("meal-gifts-inbox-area");
  if (mealBox) {
    const claimAllHtml =
      totalGifts > 0
        ? `<button type="button" class="claim-all-gifts-btn" data-claim-all-gifts="1">🎁 一鍵領取全部好友贈禮（${
            unclaimedCheers.length ? `打氣×${unclaimedCheers.length}` : ""
          }${unclaimedCheers.length && unclaimedMeals.length ? " ＋ " : ""}${
            unclaimedMeals.length ? `餐點×${unclaimedMeals.length}` : ""
          }）</button>`
        : "";
    mealBox.innerHTML =
      claimAllHtml +
      unclaimedMeals
        .map((m) => {
          const meal = MEALS[m.mealKey] || MEALS.ramen;
          return `
      <div class="cheer-banner">
        <span>${meal.emoji} <strong>${escapeHtml(m.fromName)}</strong> 送你「${meal.name}」：${escapeHtml(m.message || "")}</span>
        <button type="button" class="friend-mini-btn" data-claim-meal="${escapeHtml(m.id)}">免費餵食！</button>
      </div>`;
        })
        .join("");
  }

  // 1. Received hourly cheers inbox
  const cheersBox = sel("cheers-inbox-area");
  if (cheersBox) {
    cheersBox.innerHTML = unclaimedCheers
      .map(
        (c) => `
      <div class="cheer-banner">
        <span>🐾 <strong>${escapeHtml(c.fromName)}</strong> 幫你的雙熊打氣！</span>
        <button type="button" class="friend-mini-btn" data-claim-cheer="${escapeHtml(c.id)}">領 🪙+10</button>
      </div>`
      )
      .join("");
  }

  // 2. Incoming & outgoing friend requests
  const reqBox = sel("friend-requests-area");
  if (reqBox) {
    const inc = social.friendData.incoming || [];
    const out = social.friendData.outgoing || [];
    const incHtml = inc
      .map((r) => {
        const p = social.friendData.profiles[r.otherUid] || {};
        const name = p.displayName || r.requesterName || "司律小熊友";
        return `
      <div class="cheer-banner">
        <span>💌 <strong>${escapeHtml(name)}</strong> 想加你為好友</span>
        <div style="display:flex;gap:4px;">
          <button type="button" class="friend-mini-btn" data-accept-req="${escapeHtml(r.id)}">同意</button>
          <button type="button" class="friend-mini-btn ghost" data-decline-req="${escapeHtml(r.id)}">婉拒</button>
        </div>
      </div>`;
      })
      .join("");
    const outHtml = out
      .map((r) => {
        const p = social.friendData.profiles[r.otherUid] || {};
        const name = p.displayName || "對方";
        return `
      <div class="cheer-banner">
        <span>⏳ 已送出好友邀請給 <strong>${escapeHtml(name)}</strong>（等待對方按「同意」後即可於選單選擇）</span>
      </div>`;
      })
      .join("");
    reqBox.innerHTML = incHtml + outHtml;
  }

  // 3. Accepted friends list (full-width stats & affinity below header row for crisp mobile layout)
  const listBox = sel("friends-list-area");
  if (listBox) {
    const acc = social.friendData.accepted || [];
    const seen = getSocialSeenMap();
    if (acc.length === 0) {
      listBox.innerHTML = `<div class="cloud-auth-hint" style="text-align:center;padding:12px;">還沒有好友，把上方 6 碼好友碼分享給戰友，或輸入對方的代碼加好友吧！</div>`;
    } else {
      listBox.innerHTML = acc
        .map((f) => {
          const p = social.friendData.profiles[f.otherUid] || { uid: f.otherUid, displayName: "好友" };
          const cheered = social.cheers.sentToUids.has(f.otherUid);
          const sentMeal = social.mealGifts.sentToUids.has(f.otherUid);
          const aff = getFriendAffinityInfo(f.affinity || 0);
          const affText = aff.nextMin ? `${aff.affinity}/${aff.nextMin}` : `${aff.affinity} MAX`;
          const flags = getFriendUnreadFlags(f, user, seen);
          return `
        <div class="friend-item-card ${flags.any ? "has-unread" : ""}">
          <div class="friend-item-top">
            <img class="cloud-avatar" src="${escapeHtml(p.photoURL || "assets/bubu-idle.png")}" alt="頭像" referrerpolicy="no-referrer" />
            <div class="cloud-user-meta">
              <div class="cloud-user-name">${escapeHtml(p.displayName || "司律好友")}</div>
            </div>
            <button type="button" class="cheer-corner-btn" data-cheer-uid="${escapeHtml(f.otherUid)}" ${cheered ? "disabled" : ""}>${cheered ? "🐾 本時已打氣" : "💖 打氣+10"}</button>
          </div>
          <div class="friend-item-body-meta">
            <div class="friend-item-stats">🐻 Lv.${p.bubuLevel || 1}・🐼 Lv.${p.yierLevel || 1}・✅ ${p.totalCorrect || 0}題・🎴 ${p.gachaCount || 0}/50</div>
            <div class="friend-affinity-row">
              <span class="friend-affinity-badge">Lv.${aff.level} ${escapeHtml(aff.title)}</span>
              <span class="friend-affinity-val">💖 ${affText}</span>
            </div>
            <div class="friend-affinity-bar"><div class="friend-affinity-fill" style="width:${aff.progressPct}%"></div></div>
          </div>
          <div class="friend-item-actions">
            <button type="button" class="friend-mini-btn ghost" data-guestbook-uid="${escapeHtml(f.otherUid)}">📋 留言板${flags.guestbook ? '<span class="btn-unread-dot"></span>' : ""}</button>
            <button type="button" class="friend-mini-btn ghost" data-meal-uid="${escapeHtml(f.otherUid)}" ${sentMeal ? "disabled" : ""}>${sentMeal ? "🍱 已送餐" : "🍱 送餐點"}</button>
            <button type="button" class="friend-mini-btn ghost" data-chat-uid="${escapeHtml(f.otherUid)}">💬 私訊${flags.chat ? '<span class="btn-unread-dot"></span>' : ""}</button>
          </div>
          <div class="friend-item-actions">
            <button type="button" class="friend-mini-btn ghost" data-coop-uid="${escapeHtml(f.otherUid)}">🤝 協力${flags.coop ? '<span class="btn-unread-dot"></span>' : ""}</button>
            <button type="button" class="friend-mini-btn" data-pk-uid="${escapeHtml(f.otherUid)}">⚔️ PK${flags.pk ? '<span class="btn-unread-dot"></span>' : ""}</button>
          </div>
        </div>`;
        })
        .join("");
    }
  }
}

function populateFriendSelect(selectId, placeholder) {
  const select = sel(selectId);
  if (!select) return;
  const prev = select.value;
  const acc = social.friendData.accepted || [];
  select.innerHTML =
    `<option value="">${placeholder}</option>` +
    acc
      .map((f) => {
        const p = social.friendData.profiles[f.otherUid] || {};
        return `<option value="${escapeHtml(f.otherUid)}">${escapeHtml(p.displayName || "好友")}</option>`;
      })
      .join("");
  if (prev) select.value = prev;
}

function renderStudyContractsSubTab() {
  populateFriendSelect("contract-partner-select", "選擇共學戰友…");
  const box = sel("study-contracts-area");
  const user = getCurrentCloudUser();
  if (!box || !user) return;
  if (!social.studyContracts.length) {
    box.innerHTML = `<div class="cloud-auth-hint" style="text-align:center;padding:10px;">尚未締結共學契約，選一位戰友開始每天 10 題連勝吧！</div>`;
    return;
  }

  const today = todayKey();
  const yest = yesterdayKey();
  box.innerHTML = social.studyContracts
    .map((c) => {
      const partnerUid = (c.users || []).find((u) => u !== user.uid) || "";
      const partnerName =
        social.friendData.profiles[partnerUid]?.displayName || c.names?.[partnerUid] || "戰友";
      const myToday = c.daily?.[today]?.[user.uid];
      const partnerToday = c.daily?.[today]?.[partnerUid];
      const myDone = (myToday ?? -1) >= 5;
      const partnerDone = (partnerToday ?? -1) >= 5;
      const broken = isContractStreakBroken(c, today, yest);
      const displayStreak = broken ? 0 : c.streak || 0;
      const lostStreak = broken ? Math.max(c.brokenPrevStreak || 0, c.streak || 0) : 0;
      const myClaimed = c.claimedMilestones?.[user.uid] || [];

      const msHtml = CONTRACT_MILESTONES.map((m) => {
        const claimed = myClaimed.includes(m.days);
        const ready = !claimed && displayStreak >= m.days;
        return `<button type="button" class="contract-ms-btn ${claimed ? "done" : ready ? "ready" : ""}" ${
          ready ? `data-claim-contract-ms="${escapeHtml(c.id)}:${m.days}"` : "disabled"
        }>${m.days}天<br />${claimed ? "✅已領" : `🪙+${m.reward}`}</button>`;
      }).join("");

      return `<div class="friend-item-card">
        <div class="cloud-user-name">🔥 與 ${escapeHtml(partnerName)} 的共學契約・連勝 ${displayStreak} 天</div>
        <div class="friend-item-stats">今日進度（需各對 ≥5/10 題）：你 ${myToday !== undefined ? `${myToday}/10${myDone ? "✅" : ""}` : "未作答"} ｜ 戰友 ${partnerToday !== undefined ? `${partnerToday}/10${partnerDone ? "✅" : ""}` : "未作答"}</div>
        ${
          broken
            ? `<div class="friend-item-stats" style="color:#a62639;">💔 原 ${lostStreak} 天連勝中斷！可挑戰「😈 地獄補考（20題≥50%）」拿惡魔法槌補回！</div>`
            : ""
        }
        <div class="friend-item-actions">
          <button type="button" class="friend-mini-btn" data-contract-daily="${escapeHtml(c.id)}">${myDone ? "📖 再刷今日10題" : "📖 寫今日10題"}</button>
          ${
            Array.isArray(c.daily?.[today]?.questionIds) && c.daily[today].questionIds.length > 0
              ? `<button type="button" class="friend-mini-btn" data-review-contract="${escapeHtml(c.id)}">📝 檢討今日考卷${
                  (c.daily[today].notes || []).length ? ` (${c.daily[today].notes.length})` : ""
                }</button>`
              : ""
          }
          ${
            !partnerDone
              ? `<button type="button" class="friend-mini-btn ghost" data-contract-nudge="${escapeHtml(c.id)}">🔨 敲法槌催讀書</button>`
              : ""
          }
          ${
            broken
              ? `<button type="button" class="friend-mini-btn" style="background:#7c3aed;" data-contract-hell="${escapeHtml(c.id)}">😈 地獄補考(20題)</button>`
              : ""
          }
        </div>
        <div class="contract-milestones">${msHtml}</div>
      </div>`;
    })
    .join("");
}

function renderPkSubTab() {
  populateFriendSelect("pk-opponent-select", "選擇挑戰好友…");
  const pkBox = sel("pk-challenges-area");
  const user = getCurrentCloudUser();
  if (!pkBox || !user) return;
  if (!social.pkList.length) {
    pkBox.innerHTML = `<div class="cloud-auth-hint" style="text-align:center;padding:10px;">目前還沒有 PK 紀錄，快選一位好友下戰書吧！</div>`;
    return;
  }
  const seen = getSocialSeenMap();
  const visible = social.showAllPkHistory ? social.pkList : social.pkList.slice(0, 5);
  const cardsHtml = visible
    .map((c) => {
      const iAmChallenger = c.challengerUid === user.uid;
      const peerName = iAmChallenger ? c.opponentName : c.challengerName;
      const subLabel = c.subject === "ALL" ? "全科" : c.subject;
      if (c.status === "waiting_opponent") {
        if (iAmChallenger) {
          return `<div class="friend-item-card">
            <div class="cloud-user-name">⚔️ 挑戰 ${escapeHtml(peerName)}（${escapeHtml(subLabel)} 10題）</div>
            <div class="friend-item-stats">你的成績：${c.challengerScore}/10 題（${(c.challengerTimeMs / 1000).toFixed(1)}秒）・等待對方應戰中…</div>
          </div>`;
        }
        return `<div class="friend-item-card has-unread">
          <div class="cloud-user-name">🔥 ${escapeHtml(peerName)} 向你下戰書！（${escapeHtml(subLabel)} 10題）</div>
          <div class="friend-item-stats">對方已作答完畢，輪到你挑戰相同的 10 題！</div>
          <button type="button" class="friend-mini-btn" data-accept-pk="${escapeHtml(c.id)}">⚔️ 接受挑戰！</button>
        </div>`;
      }
      const myScore = iAmChallenger ? c.challengerScore : c.opponentScore;
      const myTime = iAmChallenger ? c.challengerTimeMs : c.opponentTimeMs;
      const opScore = iAmChallenger ? c.opponentScore : c.challengerScore;
      const opTime = iAmChallenger ? c.opponentTimeMs : c.challengerTimeMs;
      const isWin = c.winnerUid === user.uid;
      const isTie = c.winnerUid === "TIE";
      const badge = isWin ? "🏆 獲勝" : isTie ? "🤝 平手" : "💪 惜敗";
      const rewardCoins = isWin ? 50 : isTie ? 25 : 15;
      const claimed = (c.rewardClaimedBy || []).includes(user.uid);
      const noteCount = (c.notes || []).length;
      const hasNewNote = hasUnreadReviewNotes("pk", c, user.uid, seen);
      return `<div class="friend-item-card ${hasNewNote || !claimed ? "has-unread" : ""}">
        <div class="cloud-user-name">${badge} vs ${escapeHtml(peerName)}（${escapeHtml(subLabel)}）</div>
        <div class="friend-item-stats">你：${myScore}/10（${(myTime / 1000).toFixed(1)}秒）｜對方：${opScore}/10（${(opTime / 1000).toFixed(1)}秒）</div>
        <div class="friend-item-actions">
          ${
            claimed
              ? `<span class="friend-item-stats">✅ 已領 🪙+${rewardCoins}</span>`
              : `<button type="button" class="friend-mini-btn" data-claim-pk="${escapeHtml(c.id)}">🎁 領獎勵 🪙+${rewardCoins}</button>`
          }
          <button type="button" class="friend-mini-btn ghost" data-review-pk="${escapeHtml(c.id)}">📝 檢討與留言${noteCount ? ` (${noteCount})` : ""}${hasNewNote ? '<span class="btn-unread-dot"></span>' : ""}</button>
        </div>
      </div>`;
    })
    .join("");
  const toggleBtn =
    social.pkList.length > 5
      ? `<button type="button" class="friend-mini-btn ghost" data-toggle-pk-history="1" style="width:100%;margin-top:4px;">${
          social.showAllPkHistory ? "🔼 收合歷史紀錄" : `📜 查看全部 PK 歷史（共 ${social.pkList.length} 場）`
        }</button>`
      : "";
  pkBox.innerHTML = cardsHtml + toggleBtn;
}

function renderCoopSubTab() {
  populateFriendSelect("coop-partner-select", "選擇協力好友…");
  const coopBox = sel("coop-challenges-area");
  const user = getCurrentCloudUser();
  if (!coopBox || !user) return;
  if (!social.coopList.length) {
    coopBox.innerHTML = `<div class="cloud-auth-hint" style="text-align:center;padding:10px;">尚未有協力通關紀錄，快邀戰友一起挑戰吧！</div>`;
    return;
  }
  const seen = getSocialSeenMap();
  const visible = social.showAllCoopHistory ? social.coopList : social.coopList.slice(0, 5);
  const cardsHtml = visible
    .map((c) => {
      const iAmCreator = c.creatorUid === user.uid;
      const peerName = iAmCreator ? c.partnerName : c.creatorName;
      const subLabel = c.subject === "ALL" ? "全科" : c.subject;
      if (c.status === "waiting_partner") {
        if (iAmCreator) {
          return `<div class="friend-item-card">
            <div class="cloud-user-name">🤝 與 ${escapeHtml(peerName)} 協力（${escapeHtml(subLabel)} 10題）</div>
            <div class="friend-item-stats">你已先答對 ${c.creatorScore}/10 題・等待戰友作答同一份 10 題…</div>
          </div>`;
        }
        return `<div class="friend-item-card has-unread">
          <div class="cloud-user-name">🤝 ${escapeHtml(peerName)} 邀你協力通關！（${escapeHtml(subLabel)}）</div>
          <div class="friend-item-stats">戰友已作答完畢（答對 ${c.creatorScore}/10），換你作答同一份 10 題（合計 ≥15 題通關）！</div>
          <button type="button" class="friend-mini-btn" data-accept-coop="${escapeHtml(c.id)}">🤝 接力挑戰同一份 10 題！</button>
        </div>`;
      }
      const claimed = (c.rewardClaimedBy || []).includes(user.uid);
      const noteCount = (c.notes || []).length;
      const hasNewNote = hasUnreadReviewNotes("coop", c, user.uid, seen);
      return `<div class="friend-item-card ${hasNewNote || (c.passed && !claimed) ? "has-unread" : ""}">
        <div class="cloud-user-name">${c.passed ? "🎉 共同上榜通關" : "💪 未達 15 題門檻"} vs ${escapeHtml(peerName)}（${escapeHtml(subLabel)}）</div>
        <div class="friend-item-stats">合計答對：${c.totalScore}/20 題（${c.creatorName} ${c.creatorScore}/10 ＋ ${c.partnerName} ${c.partnerScore}/10）</div>
        <div class="friend-item-actions">
          ${
            c.passed
              ? claimed
                ? `<span class="friend-item-stats">✅ 已領 🪙+60＋✨+15</span>`
                : `<button type="button" class="friend-mini-btn" data-claim-coop="${escapeHtml(c.id)}">🎁 領寶箱 🪙+60＋✨+15</button>`
              : ""
          }
          <button type="button" class="friend-mini-btn ghost" data-review-coop="${escapeHtml(c.id)}">📝 檢討與留言${noteCount ? ` (${noteCount})` : ""}${hasNewNote ? '<span class="btn-unread-dot"></span>' : ""}</button>
        </div>
      </div>`;
    })
    .join("");
  const toggleBtn =
    social.coopList.length > 5
      ? `<button type="button" class="friend-mini-btn ghost" data-toggle-coop-history="1" style="width:100%;margin-top:4px;">${
          social.showAllCoopHistory ? "🔼 收合歷史紀錄" : `📜 查看全部協力歷史（共 ${social.coopList.length} 場）`
        }</button>`
      : "";
  coopBox.innerHTML = cardsHtml + toggleBtn;
}

function renderLeaderboardSubTab() {
  const lbBox = sel("leaderboard-area");
  if (!lbBox) return;
  const acceptedProfiles = {};
  for (const f of social.friendData.accepted || []) {
    if (social.friendData.profiles[f.otherUid]) {
      acceptedProfiles[f.otherUid] = social.friendData.profiles[f.otherUid];
    }
  }
  const rows = buildLeaderboard(social.myProfile, acceptedProfiles, social.lbMetric);
  const unitMap = {
    totalCorrect: "題",
    bestStreak: "連勝",
    gachaCount: "張",
    pkWins: "勝",
  };
  const unit = unitMap[social.lbMetric] || "";
  lbBox.innerHTML = rows
    .map((r, idx) => {
      const medal = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `${idx + 1}`;
      return `<div class="lb-row ${r.isMe ? "is-me" : ""}">
        <div class="lb-rank">${medal}</div>
        <img class="cloud-avatar" src="${escapeHtml(r.photoURL || "assets/bubu-idle.png")}" alt="頭像" referrerpolicy="no-referrer" />
        <div class="cloud-user-meta">
          <div class="cloud-user-name">${escapeHtml(r.displayName || "小熊友")}${r.isMe ? "（我）" : ""}</div>
          <div class="friend-item-stats">🐻 Lv.${r.bubuLevel || 1}・🐼 Lv.${r.yierLevel || 1}</div>
        </div>
        <div class="lb-score">${r[social.lbMetric] || 0} ${unit}</div>
      </div>`;
    })
    .join("");
}

async function refreshSocialHub(notifyToast = false) {
  const user = getCurrentCloudUser();
  const gate = sel("friends-login-gate");
  const main = sel("friends-main-area");
  if (!user) {
    if (gate) gate.hidden = false;
    if (main) main.hidden = true;
    updateFriendsBadgeDot(false);
    return;
  }
  if (gate) gate.hidden = true;
  if (main) main.hidden = false;
  try {
    social.myProfile = await syncUserProfile(user, getMyProfileStats());
    const today = todayKey();
    const results = await Promise.allSettled([
      loadFriendshipsAndProfiles(user.uid),
      loadTodayCheers(user.uid, today, hourKey()),
      loadTodayMealGifts(user.uid, today),
      loadStudyContracts(user.uid),
      loadMyPkChallenges(user.uid),
      loadCoopChallenges(user.uid),
      loadGuestbook(user.uid),
    ]);
    const names = ["friendships", "cheers", "mealGifts", "studyContracts", "pkChallenges", "coopChallenges", "guestbook"];
    const failed = [];
    results.forEach((r, i) => {
      if (r.status === "rejected") {
        console.error(`Social load failed (${names[i]}):`, r.reason);
        failed.push(names[i]);
      }
    });
    if (results[0].status === "fulfilled") social.friendData = results[0].value;
    if (results[1].status === "fulfilled") social.cheers = results[1].value;
    if (results[2].status === "fulfilled") social.mealGifts = results[2].value;
    if (results[3].status === "fulfilled") social.studyContracts = results[3].value;
    if (results[4].status === "fulfilled") social.pkList = results[4].value;
    if (results[5].status === "fulfilled") social.coopList = results[5].value;
    if (results[6].status === "fulfilled") social.myGuestbookNotes = results[6].value;

    renderFriendsSubTab();
    renderStudyContractsSubTab();
    renderPkSubTab();
    renderCoopSubTab();
    renderLeaderboardSubTab();
    updateFriendsBadgeDot(notifyToast);

    if (failed.length) {
      showToast(`⚠️ 部分互動讀取失敗（${failed.join("、")}），請確認 Firestore 安全規則已更新為最新版本`, 3600);
    }
  } catch (err) {
    console.error("Social hub refresh error:", err);
    showToast("⚠️ 讀取好友資料失敗，請確認 Firestore 安全規則已更新", 3000);
  }
}

async function openGuestbookModal(targetUid, displayName) {
  social.guestbookTargetUid = targetUid;
  const user = getCurrentCloudUser();
  if (user && targetUid === user.uid) {
    markSocialSeen("guestbook", Date.now());
    updateFriendsBadgeDot(false);
  }
  const titleEl = sel("guestbook-title");
  if (titleEl) titleEl.textContent = `📋 ${displayName || "小熊友"}的小窩留言板`;

  const picker = sel("guestbook-stamp-picker");
  if (picker) {
    picker.innerHTML = GUESTBOOK_STAMPS.map(
      (s) =>
        `<button type="button" class="stamp-btn ${social.guestbookStamp === s.id ? "active" : ""}" data-stamp-id="${s.id}">${s.emoji} ${s.label}</button>`
    ).join("");
  }

  const listEl = sel("guestbook-list");
  if (listEl) listEl.innerHTML = `<div class="cloud-auth-hint" style="text-align:center;">載入留言中…</div>`;
  const modal = sel("guestbook-modal");
  if (modal) modal.hidden = false;

  try {
    const entries = await loadGuestbook(targetUid);
    if (!listEl) return;
    if (!entries.length) {
      listEl.innerHTML = `<div class="cloud-auth-hint" style="text-align:center;padding:18px;">還沒有留言，快貼第一張「親一個／抱一下」便利貼吧！</div>`;
      return;
    }
    listEl.innerHTML = entries
      .map(
        (e) => `<div class="guestbook-item">
        <div class="guestbook-item-head">
          <span>${escapeHtml(e.stampEmoji || "💬")} ${escapeHtml(e.authorName || "小熊友")}・${escapeHtml(e.stampLabel || "")}</span>
        </div>
        <div class="guestbook-item-text">${escapeHtml(e.text)}</div>
      </div>`
      )
      .join("");
  } catch (err) {
    console.error("Guestbook load error:", err);
    if (listEl) listEl.innerHTML = `<div class="cloud-auth-hint" style="text-align:center;">讀取留言失敗，請確認 Firestore 規則已更新</div>`;
  }
}

function openMealGiftModal(targetUid, displayName) {
  social.mealGiftTargetUid = targetUid;
  const titleEl = sel("meal-gift-title");
  if (titleEl) titleEl.textContent = `🍱 送應援餐點給 ${displayName || "好友"}`;
  const msgEl = sel("meal-gift-msg");
  if (msgEl) msgEl.value = "";
  const modal = sel("meal-gift-modal");
  if (modal) modal.hidden = false;
}

function renderRandomChatStickers() {
  const stickerRow = sel("chat-stickers-row");
  if (!stickerRow || !CHEER_STICKERS.length) return;
  const pool = [...CHEER_STICKERS];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const picked = pool.slice(0, 2);
  stickerRow.innerHTML = picked
    .map(
      (s) =>
        `<button type="button" class="sticker-chip" data-sticker-text="${escapeHtml(s.emoji + " " + s.text)}">${s.emoji} ${escapeHtml(s.text)}</button>`
    )
    .join("");
}

function openFriendChat(friendUid) {
  const user = getCurrentCloudUser();
  if (!user || !social.myProfile) return;
  const peer = social.friendData.profiles[friendUid] || { displayName: "好友" };
  const pairId = makePairId(user.uid, friendUid);
  social.chatPairId = pairId;
  markSocialSeen(`chat:${pairId}`, Date.now());
  clearTitleAlert();
  renderFriendsSubTab();
  updateFriendsBadgeDot(false);
  if (social.chatUnsub) {
    social.chatUnsub();
    social.chatUnsub = null;
  }
  const titleEl = sel("chat-peer-title");
  if (titleEl) titleEl.textContent = `💬 與 ${peer.displayName || "好友"} 的小紙條`;

  renderRandomChatStickers();

  const msgBox = sel("chat-messages-box");
  if (msgBox) msgBox.innerHTML = `<div class="cloud-auth-hint" style="text-align:center;">載入中…</div>`;

  social.chatUnsub = subscribeChatMessages(
    pairId,
    (msgs) => {
      if (!msgBox) return;
      if (!msgs.length) {
        msgBox.innerHTML = `<div class="cloud-auth-hint" style="text-align:center;margin-top:40px;">還沒有小紙條，傳個布布貼圖打招呼吧！</div>`;
        return;
      }
      msgBox.innerHTML = msgs
        .map((m) => {
          const mine = m.senderUid === user.uid;
          return `<div class="chat-bubble ${mine ? "mine" : "theirs"}">${escapeHtml(m.text || m.sticker)}</div>`;
        })
        .join("");
      msgBox.scrollTop = msgBox.scrollHeight;
    },
    (err) => {
      if (msgBox) {
        msgBox.innerHTML = `<div class="cloud-auth-hint" style="text-align:center;margin-top:32px;">⚠️ 無法讀取小紙條（${escapeHtml(err?.code || "權限不足")}），請確認 Firestore 安全規則已包含 messages 子集合！</div>`;
      }
    }
  );

  const modal = sel("friend-chat-modal");
  if (modal) modal.hidden = false;
}

function closeFriendChat() {
  if (social.chatUnsub) {
    social.chatUnsub();
    social.chatUnsub = null;
  }
  social.chatPairId = null;
  const modal = sel("friend-chat-modal");
  if (modal) modal.hidden = true;
}

function stopPkTimer() {
  if (social.pkTimerId) {
    clearInterval(social.pkTimerId);
    social.pkTimerId = null;
  }
  if (social.coopUnsub) {
    social.coopUnsub();
    social.coopUnsub = null;
  }
  const liveBar = sel("pk-coop-live-bar");
  if (liveBar) liveBar.hidden = true;
}

function renderPkQuestion() {
  const s = social.pkSession;
  if (!s) return;
  const q = s.questions[s.index];
  sel("pk-progress-text").textContent = `第 ${s.index + 1} / ${s.questions.length} 題`;
  sel("pk-score-text").textContent = `答對 ${s.score} 題`;
  sel("pk-question-subject").textContent = q.subject || "司律";

  const srcEl = sel("pk-question-source");
  if (srcEl) {
    if (q.source) {
      srcEl.textContent = q.source;
      srcEl.hidden = false;
    } else {
      srcEl.hidden = true;
    }
  }

  const scrollBox = sel("pk-question-scroll");
  if (scrollBox) {
    scrollBox.scrollTop = 0;
    scrollBox.classList.remove("expanded");
  }
  const expandBtn = sel("pk-expand-btn");
  if (expandBtn) {
    expandBtn.textContent = "🔍 展開閱讀";
    expandBtn.hidden = String(q.question || "").length < 85;
  }

  sel("pk-question-text").textContent = formatLongLegalStem(q.question);
  const optBox = sel("pk-options-box");
  optBox.innerHTML = "";
  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = `${["A", "B", "C", "D"][idx]}. ${opt}`;
    btn.addEventListener("click", () => handlePkAnswer(idx));
    optBox.appendChild(btn);
  });
}

async function handlePkAnswer(selectedIdx) {
  const s = social.pkSession;
  if (!s || s.locked) return;
  s.locked = true;
  if (!Array.isArray(s.answers)) s.answers = [];
  s.answers.push(selectedIdx);

  const q = s.questions[s.index];
  const isCorrect = selectedIdx === q.answer;
  if (isCorrect) {
    s.score += 1;
    state.totalCorrect += 1;
    if (s.kind === "pk" || s.kind === "coop" || s.kind === "contract_daily" || s.kind === "contract_hell") {
      recordSolved(q.id);
      recordBankAnswer(q.id, true);
    }
    if (typeof accelerateExpeditionOnCorrectAnswer === "function") {
      const spSrc = s.kind === "pk" ? "pk" : s.kind === "coop" ? "coop" : "contract";
      accelerateExpeditionOnCorrectAnswer(spSrc);
    }
  } else {
    if (s.kind === "pk" || s.kind === "coop" || s.kind === "contract_daily" || s.kind === "contract_hell") {
      const mSrc = s.kind === "pk" ? "pk" : s.kind === "coop" ? "coop" : "contract";
      recordMistake(q.id, mSrc);
      recordBankAnswer(q.id, false);
    }
  }
  state.totalAnswered += 1;
  saveState();

  if (s.kind === "coop" && s.challenge?.id) {
    const roleKey = s.mode === "create" ? "creator" : "partner";
    updateCoopProgress(s.challenge.id, roleKey, s.index + 1, s.score);
  }

  const btns = sel("pk-options-box").querySelectorAll("button");
  btns.forEach((b, i) => {
    b.disabled = true;
    if (i === q.answer) b.classList.add("correct");
    else if (i === selectedIdx && !isCorrect) b.classList.add("wrong");
  });

  setTimeout(async () => {
    s.index += 1;
    s.locked = false;
    if (s.index < s.questions.length) {
      renderPkQuestion();
      return;
    }
    stopPkTimer();
    const totalMs = Date.now() - s.startedAt;
    sel("pk-quiz-modal").hidden = true;
    const user = getCurrentCloudUser();
    try {
      if (s.kind === "contract_daily") {
        const res = await submitContractDaily(s.contract, user.uid, s.score, todayKey(), yesterdayKey(), {
          questionIds: s.questions.map((x) => x.id),
          correctAnswers: s.questions.map((x) => x.answer),
          answers: s.answers,
        });
        await addFriendAffinity(s.contract.pairId || s.contract.id, 10);
        showToast(
          res.streakIncreased
            ? `🔥 太強了！雙方今日達標，共學連勝推進至 ${res.streak} 天！`
            : res.myPass
            ? `✅ 今日共學達標（${s.score}/10 題）！等戰友完成就能連勝 +1！`
            : `📝 今日共學作答 ${s.score}/10 題（需 ≥5 題達標，可再重考一次！）`,
          3400
        );
      } else if (s.kind === "contract_hell") {
        const res = await submitHellMakeup(s.contract, s.score, s.questions.length, yesterdayKey());
        showToast(
          res.passed
            ? `😈 地獄補考通過（${s.score}/${s.questions.length} 題）！獲得惡魔法槌，連勝已恢復為 ${res.restoredStreak} 天！`
            : `💀 地獄補考未達 50%（${s.score}/${s.questions.length} 題），調整狀態後再戰一次！`,
          3600
        );
      } else if (s.kind === "coop") {
        if (s.mode === "create") {
          await createCoopChallenge({
            myProfile: social.myProfile,
            partnerProfile: s.partnerProfile,
            subject: s.subject,
            questionIds: s.questions.map((x) => x.id),
            correctAnswers: s.questions.map((x) => x.answer),
            score: s.score,
            answers: s.answers,
          });
          showToast(`🤝 協力挑戰已送出！你答對 ${s.score}/10 題，等戰友答這同一份 10 題！`, 3200);
        } else {
          const fallbackCorr = s.questions.map((x) => x.answer);
          const res = await submitCoopPartnerResult(s.challenge, s.score, s.answers, fallbackCorr);
          await addFriendAffinity(s.challenge.pairId || makePairId(user.uid, s.challenge.creatorUid), 12);
          showToast(
            res.passed
              ? `🎉 協力通關成功！合計 ${res.totalScore}/20 題（≥15），快去領 🪙+60＋✨+15！`
              : `💪 協力合計 ${res.totalScore}/20 題（差一點點到 15 題，下次再戰！）`,
            3400
          );
        }
      } else if (s.mode === "create") {
        await createPkChallenge({
          myProfile: social.myProfile,
          opponentProfile: s.opponentProfile,
          subject: s.subject,
          questionIds: s.questions.map((x) => x.id),
          correctAnswers: s.questions.map((x) => x.answer),
          score: s.score,
          timeMs: totalMs,
          answers: s.answers,
        });
        showToast(`⚔️ 戰書已送出！你答對 ${s.score}/10 題（${(totalMs / 1000).toFixed(1)}秒）`, 3200);
      } else {
        const fallbackCorr = s.questions.map((x) => x.answer);
        const winnerUid = await submitOpponentPkResult(s.challenge, user.uid, s.score, totalMs, s.answers, fallbackCorr);
        await addFriendAffinity(makePairId(user.uid, s.challenge.challengerUid), 10);
        const msg =
          winnerUid === user.uid
            ? `🏆 PK 獲勝！你 ${s.score}/10 題擊敗對手，快去領 🪙+50！`
            : winnerUid === "TIE"
            ? `🤝 PK 平手（${s.score}/10 題），快去領 🪙+25！`
            : `💪 完成 PK（${s.score}/10 題），快去領參與獎 🪙+15！`;
        showToast(msg, 3400);
      }
      social.pkSession = null;
      await refreshSocialHub();
    } catch (err) {
      console.error("Social quiz submit error:", err);
      showToast("⚠️ 成績送出失敗，請檢查網路", 2600);
      social.pkSession = null;
    }
  }, 550);
}

function launchSocialQuizModal({ kind, mode, title, questionsList, extra = {} }) {
  social.pkSession = {
    kind,
    mode,
    questions: questionsList,
    answers: [],
    index: 0,
    score: 0,
    locked: false,
    startedAt: Date.now(),
    ...extra,
  };
  sel("pk-quiz-title").textContent = title;
  sel("pk-quiz-modal").hidden = false;
  stopPkTimer();

  const liveBar = sel("pk-coop-live-bar");
  if (liveBar) {
    if (kind === "coop" && extra.challenge?.id) {
      const ch = extra.challenge;
      const partnerName = mode === "create" ? ch.partnerName || "戰友" : ch.creatorName || "戰友";
      const partnerRole = mode === "create" ? "partner" : "creator";
      liveBar.hidden = false;
      liveBar.textContent = `🤝 ${partnerName} 即時進度：${
        ch.creatorScore != null && partnerRole === "creator"
          ? `已完成（答對 ${ch.creatorScore}/10 題）`
          : "連線同步中…"
      }`;
      social.coopUnsub = subscribeCoopChallenge(ch.id, (latest) => {
        const lp = latest?.liveProgress?.[partnerRole];
        if (partnerRole === "creator" && latest?.creatorScore != null && !lp) {
          liveBar.textContent = `🤝 ${partnerName} 已完賽：答對 ${latest.creatorScore} / 10 題`;
        } else if (lp) {
          const done = lp.index >= 10;
          liveBar.textContent = done
            ? `🤝 ${partnerName} 已完賽：答對 ${lp.score} / 10 題 🎉`
            : `🤝 ${partnerName} 即時進度：第 ${lp.index} / 10 題・已答對 ${lp.score} 題`;
        }
      });
    } else {
      liveBar.hidden = true;
    }
  }

  social.pkTimerId = setInterval(() => {
    if (!social.pkSession) return;
    const sec = ((Date.now() - social.pkSession.startedAt) / 1000).toFixed(1);
    sel("pk-timer-text").textContent = `⏱️ ${sec} 秒`;
  }, 100);
  renderPkQuestion();
}

function shuffleArr(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

async function pickPrioritized10Questions(pairId, basePool) {
  const stats = await loadPairQuestionStats(pairId);
  const unseen = [];
  const bothWrong = [];
  const oneWrong = [];
  const bothRight = [];
  for (const q of basePool) {
    const st = stats[q.id];
    if (!st) unseen.push(q);
    else if (st === "both_wrong") bothWrong.push(q);
    else if (st === "one_wrong") oneWrong.push(q);
    else bothRight.push(q);
  }
  const ordered = [
    ...shuffleArr(unseen),
    ...shuffleArr(bothWrong),
    ...shuffleArr(oneWrong),
    ...shuffleArr(bothRight),
  ];
  return ordered.slice(0, 10);
}

async function startPkMatch({ mode, opponentProfile, subject, challenge }) {
  const poolSource = await ensurePastExamQuestionsLoaded();
  await ensureQuestionsLoaded();
  let picked = [];
  if (mode === "accept" && challenge) {
    picked = (challenge.questionIds || []).map((id) => findSocialQuestionById(id)).filter(Boolean);
    if (picked.length < 5) {
      showToast("⚠️ 找不到該場 PK 的題目，請重新整理題庫", 2600);
      return;
    }
  } else {
    const pairId = makePairId(social.myProfile.uid, opponentProfile.uid);
    const basePool = subject === "ALL" ? poolSource : poolSource.filter((q) => q.subject === subject);
    picked = await pickPrioritized10Questions(pairId, basePool);
  }
  launchSocialQuizModal({
    kind: "pk",
    mode,
    title: mode === "accept" ? `⚔️ 應戰 ${challenge.challengerName}` : `⚔️ 挑戰 ${opponentProfile.displayName || "好友"}`,
    questionsList: picked,
    extra: {
      opponentProfile,
      subject: mode === "accept" ? challenge.subject : subject,
      challenge: challenge || null,
    },
  });
}

async function startCoopMatch({ mode, partnerProfile, subject, challenge }) {
  const poolSource = await ensurePastExamQuestionsLoaded();
  await ensureQuestionsLoaded();
  if (mode === "accept" && challenge) {
    const qIds = challenge.questionIds || challenge.partnerQuestionIds || [];
    const picked = qIds.map((id) => findSocialQuestionById(id)).filter(Boolean);
    if (picked.length < 5) {
      showToast("⚠️ 找不到該場協力題目，請重新整理題庫", 2600);
      return;
    }
    launchSocialQuizModal({
      kind: "coop",
      mode: "accept",
      title: `🤝 與 ${challenge.creatorName} 協力同題`,
      questionsList: picked,
      extra: { challenge },
    });
    return;
  }

  const pairId = makePairId(social.myProfile.uid, partnerProfile.uid);
  const basePool = subject === "ALL" ? poolSource : poolSource.filter((q) => q.subject === subject);
  const picked = await pickPrioritized10Questions(pairId, basePool);

  launchSocialQuizModal({
    kind: "coop",
    mode: "create",
    title: `🤝 邀 ${partnerProfile.displayName || "好友"} 協力挑戰`,
    questionsList: picked,
    extra: {
      partnerProfile,
      subject,
    },
  });
}

async function startContractQuiz(contract, kind) {
  await ensurePastExamQuestionsLoaded();
  await ensureContractQuestionsLoaded();
  const fullPool = pastExamQuestions.length > 0 ? pastExamQuestions : contractQuestions;
  if (!fullPool.length) {
    showToast("⚠️ 司律題庫尚未載入，請稍後重試", 2400);
    return;
  }
  const needCount = kind === "contract_hell" ? 20 : 10;
  let picked = [];
  if (kind === "contract_daily") {
    const existingIds = contract?.daily?.[todayKey()]?.questionIds;
    if (Array.isArray(existingIds) && existingIds.length > 0) {
      const qMap = new Map([...fullPool, ...contractQuestions].map((q) => [q.id, q]));
      picked = existingIds.map((id) => qMap.get(id)).filter(Boolean);
    }
  }
  if (picked.length < needCount) {
    const solvedSet = new Set(Array.isArray(state.solvedIds) ? state.solvedIds : []);
    const mistakeSet = new Set(Array.isArray(state.mistakes) ? state.mistakes : []);
    const unseen = fullPool.filter((q) => !solvedSet.has(q.id) && !mistakeSet.has(q.id));
    const sourcePool = unseen.length >= needCount ? [...unseen] : [...fullPool];
    for (let i = sourcePool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [sourcePool[i], sourcePool[j]] = [sourcePool[j], sourcePool[i]];
    }
    picked = sourcePool.slice(0, Math.min(needCount, sourcePool.length));
  }
  launchSocialQuizModal({
    kind,
    mode: kind,
    title: kind === "contract_hell" ? "😈 地獄補考（20 題達 50% 恢復連勝）" : "🔥 每日共學契約（10 題達 5 題即過關）",
    questionsList: picked,
    extra: { contract },
  });
}

async function openExamReviewModal(kind, challengeId) {
  await ensurePastExamQuestionsLoaded();
  await ensureQuestionsLoaded();
  await ensureContractQuestionsLoaded();
  let ch = null;
  if (kind === "contract") {
    const c = (social.studyContracts || []).find((x) => x.id === challengeId);
    if (!c) return;
    const tk = todayKey();
    const rec = c.daily?.[tk] || {};
    if (!Array.isArray(rec.questionIds) || !rec.questionIds.length) {
      showToast("⚠️ 今日共學契約還沒有可檢討的考卷紀錄喔！", 2400);
      return;
    }
    const uIds = c.users || [];
    const u1 = uIds[0];
    const u2 = uIds[1];
    ch = {
      id: c.id,
      dateKey: tk,
      subject: "共學契約",
      questionIds: rec.questionIds,
      notes: Array.isArray(rec.notes) ? rec.notes : [],
      u1,
      u2,
      u1Name: c.names?.[u1] || "戰友A",
      u2Name: c.names?.[u2] || "戰友B",
      u1Score: rec[u1],
      u2Score: rec[u2],
      u1Answers: rec.answers?.[u1] || [],
      u2Answers: rec.answers?.[u2] || [],
      _rawContract: c,
    };
  } else {
    const list = kind === "pk" ? social.pkList : social.coopList;
    ch = list.find((x) => x.id === challengeId);
  }
  if (!ch) return;
  const seenKey = `review:${kind}:${challengeId}`;
  const prevSeenAt = Number(getSocialSeenMap()[seenKey] || 0);
  social.reviewPrevSeenAt = prevSeenAt;
  social.reviewUnreadCursor = 0;

  markSocialSeen(seenKey, Date.now());
  renderFriendsSubTab();
  if (kind === "pk") renderPkSubTab();
  else if (kind === "coop") renderCoopSubTab();
  updateFriendsBadgeDot(false);
  social.reviewTarget = { kind, challenge: ch };
  social.reviewFilter = "all";
  sel("exam-review-filter")
    ?.querySelectorAll("button[data-rfilter]")
    .forEach((b) => b.classList.toggle("active", b.dataset.rfilter === "all"));

  const titleEl = sel("exam-review-title");
  const sumEl = sel("exam-review-summary");
  const subLabel = ch.subject === "ALL" ? "全科" : ch.subject;
  if (kind === "pk") {
    if (titleEl) titleEl.textContent = `📝 PK 試卷檢討（${subLabel}）`;
    if (sumEl) {
      sumEl.textContent = `${ch.challengerName} ${ch.challengerScore}/10 題 vs ${ch.opponentName} ${ch.opponentScore}/10 題`;
    }
  } else if (kind === "contract") {
    if (titleEl) titleEl.textContent = `📝 每日共學契約檢討（${ch.dateKey}）`;
    if (sumEl) {
      sumEl.textContent = `${ch.u1Name} ${ch.u1Score ?? "未寫"}/10 題 ・ ${ch.u2Name} ${ch.u2Score ?? "未寫"}/10 題`;
    }
  } else {
    if (titleEl) titleEl.textContent = `📝 協力試卷檢討（${subLabel}）`;
    if (sumEl) {
      sumEl.textContent = `${ch.creatorName} ${ch.creatorScore}/10 ＋ ${ch.partnerName} ${ch.partnerScore}/10 ＝ 合計 ${ch.totalScore}/20 題`;
    }
  }
  const modal = sel("exam-review-modal");
  if (modal) modal.hidden = false;
  renderExamReviewList(true);
}

function renderExamReviewList(autoScrollUnread = false) {
  const listEl = sel("exam-review-list");
  if (!listEl || !social.reviewTarget) return;
  const { kind, challenge: ch } = social.reviewTarget;
  const user = getCurrentCloudUser();
  const notes = Array.isArray(ch.notes) ? ch.notes : [];
  const prevSeenAt = Number(social.reviewPrevSeenAt || 0);
  const letters = ["A", "B", "C", "D"];

  let items = [];
  if (kind === "contract") {
    const qMap = new Map(contractQuestions.map((q) => [q.id, q]));
    items = (ch.questionIds || []).map((id, idx) => ({
      idx: idx + 1,
      id,
      q: qMap.get(id) || findSocialQuestionById(id),
      players: [
        { name: ch.u1Name, isMe: ch.u1 === user?.uid, ans: ch.u1Answers[idx] },
        { name: ch.u2Name, isMe: ch.u2 === user?.uid, ans: ch.u2Answers[idx] },
      ],
    }));
  } else if (kind === "pk") {
    const qIds = ch.questionIds || [];
    const cAns = ch.challengerAnswers || [];
    const oAns = ch.opponentAnswers || [];
    items = qIds.map((id, idx) => ({
      idx: idx + 1,
      id,
      q: findSocialQuestionById(id),
      players: [
        { name: ch.challengerName || "發起人", isMe: ch.challengerUid === user?.uid, ans: cAns[idx] },
        { name: ch.opponentName || "應戰者", isMe: ch.opponentUid === user?.uid, ans: oAns[idx] },
      ],
    }));
  } else {
    const cIds = ch.creatorQuestionIds || ch.questionIds || [];
    const pIds = ch.partnerQuestionIds || ch.questionIds || [];
    const cAns = ch.creatorAnswers || [];
    const pAns = ch.partnerAnswers || [];
    const isShared10 =
      Boolean(ch.questionIds) ||
      (cIds.length > 0 && cIds.length === pIds.length && cIds.every((id, i) => id === pIds[i]));
    if (isShared10) {
      items = cIds.map((id, idx) => ({
        idx: idx + 1,
        id,
        q: findSocialQuestionById(id),
        players: [
          { name: ch.creatorName || "發起人", isMe: ch.creatorUid === user?.uid, ans: cAns[idx] },
          { name: ch.partnerName || "戰友", isMe: ch.partnerUid === user?.uid, ans: pAns[idx] },
        ],
      }));
    } else {
      items = [
        ...cIds.map((id, idx) => ({
          idx: idx + 1,
          id,
          q: findSocialQuestionById(id),
          players: [{ name: `${ch.creatorName || "創題者"}（前10題）`, isMe: ch.creatorUid === user?.uid, ans: cAns[idx] }],
        })),
        ...pIds.map((id, idx) => ({
          idx: cIds.length + idx + 1,
          id,
          q: findSocialQuestionById(id),
          players: [{ name: `${ch.partnerName || "接力者"}（後10題）`, isMe: ch.partnerUid === user?.uid, ans: pAns[idx] }],
        })),
      ];
    }
  }

  const filtered = items.filter((it) => {
    if (social.reviewFilter !== "wrong") return true;
    if (!it.q) return false;
    return it.players.some((p) => typeof p.ans === "number" && p.ans !== it.q.answer);
  });

  if (!filtered.length) {
    listEl.innerHTML = `<div class="cloud-auth-hint" style="text-align:center;padding:18px;">${
      social.reviewFilter === "wrong" ? "🎉 太強了！這份試卷沒有錯題可看！" : "找不到題目資料"
    }</div>`;
    return;
  }

  listEl.innerHTML = filtered
    .map((it) => {
      const q = it.q;
      if (!q) {
        return `<div class="review-q-card"><div class="review-q-head"><span>第 ${it.idx} 題</span><span>題目不存在</span></div></div>`;
      }
      const qNotes = notes.filter((n) => n.qId === q.id);
      const picksHtml = it.players
        .map((p) => {
          const hasAns = typeof p.ans === "number" && p.ans >= 0 && p.ans < 4;
          const ok = hasAns && p.ans === q.answer;
          const cls = hasAns ? (ok ? "ok" : "bad") : "";
          const label = hasAns ? `${letters[p.ans]} ${ok ? "⭕" : "❌"}` : "未紀錄";
          return `<span class="review-pick-tag ${cls}">${escapeHtml(p.name)}：${label}</span>`;
        })
        .join("");

      const optsHtml = (q.options || [])
        .map((opt, oi) => {
          const isCorr = oi === q.answer;
          const wrongPicked = !isCorr && it.players.some((p) => p.ans === oi);
          const cls = isCorr ? "is-correct" : wrongPicked ? "is-wrong" : "";
          return `<div class="review-opt-row ${cls}"><span>${letters[oi]}. ${escapeHtml(opt)}</span><span>${isCorr ? "✅" : wrongPicked ? "❌" : ""}</span></div>`;
        })
        .join("");

      const notesHtml = qNotes.length
        ? qNotes
            .map((n) => {
              const isNew = Boolean(user?.uid && n.uid !== user.uid && (n.at || 0) > prevSeenAt);
              return `<div class="review-note-item${isNew ? " is-new-note" : ""}">${
                isNew ? `<span class="review-new-badge">✨ 新留言</span>` : ""
              }<span class="review-note-author">${escapeHtml(n.name)}：</span>${escapeHtml(n.text)}</div>`;
            })
            .join("")
        : `<div class="cloud-auth-hint" style="margin:0;">還沒有留言，寫下這題的爭點或心得吧！</div>`;

      const expText = q.explanation || q.note || "";
      return `<div class="review-q-card">
        <div class="review-q-head">
          <span>第 ${it.idx} 題・${escapeHtml(q.subject || "司律")}</span>
          <span>${escapeHtml(q.source || "")}</span>
        </div>
        <div class="review-q-stem">${escapeHtml(formatLongLegalStem(q.question))}</div>
        <div class="review-picks">${picksHtml}</div>
        <div class="review-opts">${optsHtml}</div>
        ${
          expText || (q.statutes && q.statutes.length)
            ? `<div class="review-q-note">💡 解析：${renderInteractiveExplanationHtml(expText)}${renderStatutePillsAndDrawer(
                q.statutes || []
              )}</div>`
            : ""
        }
        <div class="review-notes-box">
          ${notesHtml}
          <div class="friend-inline-form" style="margin-top:2px;">
            <input type="text" class="friend-input" maxlength="140" placeholder="針對這題留言討論…" data-rnote-input="${escapeHtml(q.id)}" />
            <button type="button" class="friend-mini-btn" data-rnote-send="${escapeHtml(q.id)}">留言</button>
          </div>
        </div>
      </div>`;
    })
    .join("");

  const unreadEls = Array.from(listEl.querySelectorAll(".review-note-item.is-new-note"));
  const nextBtn = sel("review-next-unread-btn");
  if (nextBtn) {
    if (unreadEls.length > 1) {
      social.reviewUnreadCursor = 0;
      nextBtn.hidden = false;
      nextBtn.textContent = `💬 下一則新留言 (1/${unreadEls.length}) ▾`;
      nextBtn.onclick = () => {
        const curList = Array.from(listEl.querySelectorAll(".review-note-item.is-new-note"));
        if (!curList.length) {
          nextBtn.hidden = true;
          return;
        }
        social.reviewUnreadCursor = ((social.reviewUnreadCursor || 0) + 1) % curList.length;
        const target = curList[social.reviewUnreadCursor];
        target?.scrollIntoView({ behavior: "smooth", block: "center" });
        nextBtn.textContent = `💬 下一則新留言 (${social.reviewUnreadCursor + 1}/${curList.length}) ▾`;
      };
    } else {
      nextBtn.hidden = true;
      nextBtn.onclick = null;
    }
  }
  if (autoScrollUnread && unreadEls.length > 0) {
    requestAnimationFrame(() => {
      unreadEls[0].scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
}

function bindSocialEvents() {
  const openBtn = sel("open-friends");
  const closeBtn = sel("close-friends");
  const modal = sel("friends-modal");
  if (openBtn) {
    openBtn.addEventListener("click", () => {
      if (modal) modal.hidden = false;
      refreshSocialHub();
    });
  }
  if (closeBtn) closeBtn.addEventListener("click", () => (modal.hidden = true));
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.hidden = true;
    });
  }

  const gateSignIn = sel("friends-google-signin");
  if (gateSignIn) gateSignIn.addEventListener("click", () => signInGoogle().catch(() => {}));

  // Sub-tabs
  const switchSocialTab = (tabName) => {
    social.activeTab = tabName;
    document.querySelectorAll(".friends-tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.ftab === tabName));
    ["list", "study", "pk", "coop", "rank"].forEach((t) => {
      const panel = sel(`ftab-${t}`);
      if (panel) panel.hidden = t !== social.activeTab;
    });
  };
  document.querySelectorAll(".friends-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchSocialTab(btn.dataset.ftab));
  });

  // My guestbook & copy code / nickname / send request
  const myGbBtn = sel("my-guestbook-btn");
  if (myGbBtn) {
    myGbBtn.addEventListener("click", () => {
      const user = getCurrentCloudUser();
      if (user) openGuestbookModal(user.uid, social.myProfile?.displayName || "我");
    });
  }

  const copyBtn = sel("copy-friend-code");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const code = social.myProfile?.friendCode;
      if (!code) return;
      navigator.clipboard?.writeText(code).catch(() => {});
      showToast(`📋 已複製好友碼：${code}`, 2000);
    });
  }

  const nickBtn = sel("save-nickname-btn");
  if (nickBtn) {
    nickBtn.addEventListener("click", async () => {
      const user = getCurrentCloudUser();
      const val = sel("my-nickname-input")?.value || "";
      try {
        const saved = await updateMyNickname(user, val);
        if (social.myProfile) social.myProfile.displayName = saved;
        showToast(`✅ 暱稱已更新為「${saved}」`, 2000);
        renderLeaderboardSubTab();
      } catch (err) {
        showToast(`⚠️ ${err.message}`, 2200);
      }
    });
  }

  const addBtn = sel("send-friend-req-btn");
  if (addBtn) {
    addBtn.addEventListener("click", async () => {
      const input = sel("add-friend-code-input");
      if (!social.myProfile || !input) return;
      try {
        const res = await sendFriendRequestByCode(social.myProfile, input.value);
        input.value = "";
        showToast(
          res.autoAccepted
            ? `🎉 你和 ${res.targetName} 已成為好友！`
            : `💌 已送出好友邀請給 ${res.targetName}！`,
          2600
        );
        await refreshSocialHub();
      } catch (err) {
        showToast(`⚠️ ${err.message}`, 2600);
      }
    });
  }

  // Create study contract
  const createContractBtn = sel("create-contract-btn");
  if (createContractBtn) {
    createContractBtn.addEventListener("click", async () => {
      const pUid = sel("contract-partner-select")?.value;
      if (!pUid) {
        showToast("請先選擇一位共學戰友！", 2000);
        return;
      }
      const pProfile = social.friendData.profiles[pUid] || { uid: pUid, displayName: "戰友" };
      try {
        await createStudyContract(social.myProfile, pProfile);
        showToast(`🔥 已與 ${pProfile.displayName} 締結每日共學契約！`, 2400);
        await refreshSocialHub();
      } catch (err) {
        showToast(`⚠️ ${err.message}`, 2400);
      }
    });
  }

  // Delegated clicks inside Friends modal
  if (modal) {
    modal.addEventListener("click", async (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      const user = getCurrentCloudUser();
      if (!user) return;

      if (btn.dataset.gotoStudy) {
        switchSocialTab("study");
      } else if (btn.dataset.claimAllGifts) {
        const unclaimedCheers = (social.cheers.received || []).filter((c) => !c.claimed);
        const unclaimedMeals = (social.mealGifts.received || []).filter((m) => !m.claimed);
        if (!unclaimedCheers.length && !unclaimedMeals.length) return;
        btn.disabled = true;
        btn.textContent = "領取中…";
        let gainedCoins = 0;
        let lastMeal = null;
        for (const c of unclaimedCheers) {
          try {
            await claimCheerReward(c.id);
            gainedCoins += 10;
            c.claimed = true;
          } catch {
            // ignore individual claim error
          }
        }
        const pet = state.pets[state.activePet];
        for (const g of unclaimedMeals) {
          try {
            await claimMealGift(g.id);
            const meal = MEALS[g.mealKey] || MEALS.ramen;
            pet.hunger = clamp(pet.hunger + meal.hunger);
            pet.mood = clamp(pet.mood + meal.mood);
            pet.affection = clamp((pet.affection ?? 75) + 10);
            addXp(pet, meal.xp);
            state.feedCount += 1;
            lastMeal = meal;
            g.claimed = true;
          } catch {
            // ignore individual claim error
          }
        }
        if (gainedCoins > 0) state.coins += gainedCoins;
        saveState();
        render();
        if (lastMeal) {
          if (modal) modal.hidden = true;
          playServeMealAnimation(lastMeal);
        }
        const parts = [];
        if (unclaimedCheers.length) parts.push(`打氣 🪙+${gainedCoins}`);
        if (unclaimedMeals.length) parts.push(`免費餐點×${unclaimedMeals.length}`);
        showToast(`🎁 已一鍵領取全部贈禮：${parts.join(" ＋ ")}！`, 3000);
        await refreshSocialHub();
      } else if (btn.dataset.claimMeal) {
        const gift = (social.mealGifts.received || []).find((m) => m.id === btn.dataset.claimMeal);
        if (!gift) return;
        await claimMealGift(gift.id);
        const meal = MEALS[gift.mealKey] || MEALS.ramen;
        const pet = state.pets[state.activePet];
        pet.hunger = clamp(pet.hunger + meal.hunger);
        pet.mood = clamp(pet.mood + meal.mood);
        pet.affection = clamp((pet.affection ?? 75) + 10);
        addXp(pet, meal.xp);
        state.coins += meal.coins;
        state.feedCount += 1;
        saveState();
        render();
        modal.hidden = true;
        switchTab("pet");
        playServeMealAnimation(meal);
        showToast(`🍱 已免費享用 ${gift.fromName} 送的${meal.name}！`, 2600);
      } else if (btn.dataset.claimCheer) {
        await claimCheerReward(btn.dataset.claimCheer);
        state.coins += 10;
        saveState();
        render();
        showToast("🐾 領取好友打氣獎勵 🪙+10！", 2200);
        await refreshSocialHub();
      } else if (btn.dataset.acceptReq) {
        await respondFriendRequest(btn.dataset.acceptReq, true);
        showToast("🎉 已成為好友！可以互送餐點、留言與 PK 囉！", 2400);
        await refreshSocialHub();
      } else if (btn.dataset.declineReq) {
        await respondFriendRequest(btn.dataset.declineReq, false);
        showToast("已婉拒好友邀請", 1800);
        await refreshSocialHub();
      } else if (btn.dataset.guestbookUid) {
        const p = social.friendData.profiles[btn.dataset.guestbookUid] || {};
        openGuestbookModal(btn.dataset.guestbookUid, p.displayName || "好友");
      } else if (btn.dataset.mealUid) {
        const p = social.friendData.profiles[btn.dataset.mealUid] || {};
        openMealGiftModal(btn.dataset.mealUid, p.displayName || "好友");
      } else if (btn.dataset.cheerUid) {
        try {
          await sendDailyCheer(social.myProfile, btn.dataset.cheerUid, todayKey(), hourKey());
          await addFriendAffinity(makePairId(user.uid, btn.dataset.cheerUid), 5);
          state.coins += 10;
          for (const k of ["bubu", "yier"]) {
            state.pets[k].affection = clamp((state.pets[k].affection ?? 75) + 5);
          }
          saveState();
          render();
          showToast("🐾 已幫好友的雙熊打氣！獲得 🪙+10、好感+5、好友感情+5", 2400);
          await refreshSocialHub();
        } catch (err) {
          showToast(`⚠️ ${err.message}`, 2200);
        }
      } else if (btn.dataset.chatUid) {
        openFriendChat(btn.dataset.chatUid);
      } else if (btn.dataset.coopUid) {
        switchSocialTab("coop");
        const coopSel = sel("coop-partner-select");
        if (coopSel) coopSel.value = btn.dataset.coopUid;
      } else if (btn.dataset.pkUid) {
        switchSocialTab("pk");
        const opSel = sel("pk-opponent-select");
        if (opSel) opSel.value = btn.dataset.pkUid;
      } else if (btn.dataset.acceptPk) {
        const ch = social.pkList.find((x) => x.id === btn.dataset.acceptPk);
        if (ch) {
          modal.hidden = true;
          await startPkMatch({ mode: "accept", challenge: ch });
        }
      } else if (btn.dataset.claimPk) {
        const ch = social.pkList.find((x) => x.id === btn.dataset.claimPk);
        if (!ch) return;
        const isWin = ch.winnerUid === user.uid;
        const isTie = ch.winnerUid === "TIE";
        const coins = isWin ? 50 : isTie ? 25 : 15;
        await claimPkReward(ch.id, user.uid, isWin && ch.challengerUid === user.uid);
        state.coins += coins;
        saveState();
        render();
        showToast(`🎁 已領取 PK 獎勵 🪙+${coins}！`, 2400);
        await refreshSocialHub();
      } else if (btn.dataset.contractDaily) {
        const c = social.studyContracts.find((x) => x.id === btn.dataset.contractDaily);
        if (c) {
          modal.hidden = true;
          await startContractQuiz(c, "contract_daily");
        }
      } else if (btn.dataset.contractNudge) {
        await sendStudyNudge(btn.dataset.contractNudge, social.myProfile);
        showToast("🔨 已敲法槌提醒戰友去讀書！", 2200);
      } else if (btn.dataset.contractHell) {
        const c = social.studyContracts.find((x) => x.id === btn.dataset.contractHell);
        if (c) {
          modal.hidden = true;
          await startContractQuiz(c, "contract_hell");
        }
      } else if (btn.dataset.claimContractMs) {
        const [cid, daysStr] = btn.dataset.claimContractMs.split(":");
        const days = Number(daysStr);
        const c = social.studyContracts.find((x) => x.id === cid);
        const ms = CONTRACT_MILESTONES.find((m) => m.days === days);
        if (c && ms) {
          const ok = await claimContractMilestone(c, user.uid, days);
          if (ok) {
            state.coins += ms.reward;
            saveState();
            render();
            showToast(`🔥 領取共學 ${days} 天獎勵 🪙+${ms.reward}！`, 2400);
            await refreshSocialHub();
          }
        }
      } else if (btn.dataset.acceptCoop) {
        const ch = social.coopList.find((x) => x.id === btn.dataset.acceptCoop);
        if (ch) {
          modal.hidden = true;
          await startCoopMatch({ mode: "accept", challenge: ch });
        }
      } else if (btn.dataset.claimCoop) {
        const ch = social.coopList.find((x) => x.id === btn.dataset.claimCoop);
        if (ch) {
          await claimCoopReward(ch.id, user.uid);
          state.coins += 60;
          state.gacha.points = (state.gacha.points || 0) + 15;
          saveState();
          render();
          showToast("🎁 已領取協力通關寶箱：🪙+60 ＋ ✨+15 扭蛋點數！", 2600);
          await refreshSocialHub();
        }
      } else if (btn.dataset.reviewPk) {
        await openExamReviewModal("pk", btn.dataset.reviewPk);
      } else if (btn.dataset.reviewCoop) {
        await openExamReviewModal("coop", btn.dataset.reviewCoop);
      } else if (btn.dataset.togglePkHistory) {
        social.showAllPkHistory = !social.showAllPkHistory;
        renderPkSubTab();
      } else if (btn.dataset.toggleCoopHistory) {
        social.showAllCoopHistory = !social.showAllCoopHistory;
        renderCoopSubTab();
      }
    });
  }

  // Start new PK & Co-op buttons
  const startPkBtn = sel("start-pk-btn");
  if (startPkBtn) {
    startPkBtn.addEventListener("click", async () => {
      const opUid = sel("pk-opponent-select")?.value;
      const sub = sel("pk-subject-select")?.value || "ALL";
      if (!opUid) {
        showToast("請先選擇一位要挑戰的好友喔！", 2200);
        return;
      }
      const opProfile = social.friendData.profiles[opUid] || { uid: opUid, displayName: "好友" };
      if (modal) modal.hidden = true;
      await startPkMatch({ mode: "create", opponentProfile: opProfile, subject: sub });
    });
  }

  const startCoopBtn = sel("start-coop-btn");
  if (startCoopBtn) {
    startCoopBtn.addEventListener("click", async () => {
      const pUid = sel("coop-partner-select")?.value;
      const sub = sel("coop-subject-select")?.value || "ALL";
      if (!pUid) {
        showToast("請先選擇一位協力戰友！", 2200);
        return;
      }
      const pProfile = social.friendData.profiles[pUid] || { uid: pUid, displayName: "戰友" };
      if (modal) modal.hidden = true;
      await startCoopMatch({ mode: "create", partnerProfile: pProfile, subject: sub });
    });
  }

  // Guestbook modal listeners
  const gbModal = sel("guestbook-modal");
  const closeGb = sel("close-guestbook");
  if (closeGb) closeGb.addEventListener("click", () => (gbModal.hidden = true));
  if (gbModal) {
    gbModal.addEventListener("click", (e) => {
      if (e.target === gbModal) gbModal.hidden = true;
    });
  }
  const stampPicker = sel("guestbook-stamp-picker");
  if (stampPicker) {
    stampPicker.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-stamp-id]");
      if (!btn) return;
      social.guestbookStamp = btn.dataset.stampId;
      stampPicker.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
    });
  }
  const postGbBtn = sel("guestbook-post-btn");
  if (postGbBtn) {
    postGbBtn.addEventListener("click", async () => {
      const input = sel("guestbook-input");
      if (!social.guestbookTargetUid || !social.myProfile || !input) return;
      try {
        await postGuestbookNote(social.guestbookTargetUid, social.myProfile, social.guestbookStamp, input.value);
        if (social.guestbookTargetUid !== social.myProfile.uid) {
          await addFriendAffinity(makePairId(social.myProfile.uid, social.guestbookTargetUid), 3);
        }
        input.value = "";
        showToast("📋 已貼上打氣留言！", 1800);
        await openGuestbookModal(
          social.guestbookTargetUid,
          social.friendData.profiles[social.guestbookTargetUid]?.displayName || "小熊友"
        );
      } catch (err) {
        showToast(`⚠️ ${err.message}`, 2200);
      }
    });
  }

  // Meal Gift modal listeners
  const mealModal = sel("meal-gift-modal");
  const closeMealBtn = sel("close-meal-gift");
  if (closeMealBtn) closeMealBtn.addEventListener("click", () => (mealModal.hidden = true));
  if (mealModal) {
    mealModal.addEventListener("click", (e) => {
      if (e.target === mealModal) mealModal.hidden = true;
    });
  }
  const mealOpts = sel("meal-gift-options");
  if (mealOpts) {
    mealOpts.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-meal-gift]");
      if (!btn) return;
      social.mealGiftKey = btn.dataset.mealGift;
      mealOpts.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
    });
  }
  const sendMealBtn = sel("send-meal-gift-btn");
  if (sendMealBtn) {
    sendMealBtn.addEventListener("click", async () => {
      if (!social.mealGiftTargetUid || !social.myProfile) return;
      const msg = sel("meal-gift-msg")?.value || "";
      try {
        await sendMealGift(social.myProfile, social.mealGiftTargetUid, social.mealGiftKey, msg, todayKey());
        await addFriendAffinity(makePairId(social.myProfile.uid, social.mealGiftTargetUid), 8);
        if (mealModal) mealModal.hidden = true;
        showToast("🍱 已免費送出應援餐點給好友！好友感情+8", 2400);
        await refreshSocialHub();
      } catch (err) {
        showToast(`⚠️ ${err.message}`, 2200);
      }
    });
  }

  // Leaderboard metric chips
  const lbChips = sel("lb-metric-chips");
  if (lbChips) {
    lbChips.addEventListener("click", (e) => {
      const chip = e.target.closest("button[data-metric]");
      if (!chip) return;
      social.lbMetric = chip.dataset.metric;
      lbChips.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === chip));
      renderLeaderboardSubTab();
    });
  }

  // Chat modal listeners
  const closeChatBtn = sel("close-friend-chat");
  if (closeChatBtn) closeChatBtn.addEventListener("click", closeFriendChat);
  const chatModal = sel("friend-chat-modal");
  if (chatModal) {
    chatModal.addEventListener("click", (e) => {
      if (e.target === chatModal) closeFriendChat();
    });
  }
  const sendChatNow = async () => {
    const input = sel("chat-text-input");
    if (!social.chatPairId || !social.myProfile || !input) return;
    const txt = input.value.trim();
    if (!txt) return;
    input.value = "";
    try {
      await sendChatMessage(social.chatPairId, social.myProfile, txt);
      await addFriendAffinity(social.chatPairId, 2);
    } catch (err) {
      input.value = txt;
      showToast(`⚠️ 傳送失敗：${err?.message || "請確認 Firestore 安全規則已更新"}`, 2800);
    }
  };
  const chatSendBtn = sel("chat-send-btn");
  if (chatSendBtn) chatSendBtn.addEventListener("click", sendChatNow);
  const chatInput = sel("chat-text-input");
  if (chatInput) {
    chatInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") sendChatNow();
    });
  }
  const stickerRow = sel("chat-stickers-row");
  if (stickerRow) {
    stickerRow.addEventListener("click", async (e) => {
      const chip = e.target.closest("button[data-sticker-text]");
      if (!chip || !social.chatPairId || !social.myProfile) return;
      try {
        await sendChatMessage(social.chatPairId, social.myProfile, chip.dataset.stickerText, "sticker");
        await addFriendAffinity(social.chatPairId, 2);
        renderRandomChatStickers();
      } catch (err) {
        showToast(`⚠️ 貼圖傳送失敗：${err?.message || "請確認 Firestore 安全規則已更新"}`, 2800);
      }
    });
  }

  // PK / Co-op / Contract abort & long-stem expand button
  const pkExpandBtn = sel("pk-expand-btn");
  if (pkExpandBtn) {
    pkExpandBtn.addEventListener("click", () => {
      const box = sel("pk-question-scroll");
      if (!box) return;
      const expanded = box.classList.toggle("expanded");
      pkExpandBtn.textContent = expanded ? "🔽 收合題幹" : "🔍 展開閱讀";
    });
  }
  const closePkBtn = sel("close-pk-quiz");
  if (closePkBtn) {
    closePkBtn.addEventListener("click", () => {
      if (!confirm("確定要放棄這場挑戰嗎？")) return;
      stopPkTimer();
      social.pkSession = null;
      sel("pk-quiz-modal").hidden = true;
    });
  }

  // Shared Exam Review Modal listeners
  const reviewModal = sel("exam-review-modal");
  const closeReviewBtn = sel("close-exam-review");
  if (closeReviewBtn) closeReviewBtn.addEventListener("click", () => (reviewModal.hidden = true));
  if (reviewModal) {
    reviewModal.addEventListener("click", (e) => {
      if (e.target === reviewModal) reviewModal.hidden = true;
    });
  }
  const reviewFilter = sel("exam-review-filter");
  if (reviewFilter) {
    reviewFilter.addEventListener("click", (e) => {
      const chip = e.target.closest("button[data-rfilter]");
      if (!chip) return;
      social.reviewFilter = chip.dataset.rfilter;
      reviewFilter.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === chip));
      renderExamReviewList();
    });
  }
  const reviewList = sel("exam-review-list");
  if (reviewList) {
    reviewList.addEventListener("click", async (e) => {
      const stBtn = e.target.closest(".statute-link, .statute-pill");
      if (stBtn) {
        await handleStatuteClick(stBtn, stBtn.closest(".review-q-note"));
        return;
      }
      const btn = e.target.closest("button[data-rnote-send]");
      if (!btn || !social.reviewTarget || !social.myProfile) return;
      const qId = btn.dataset.rnoteSend;
      const input = reviewList.querySelector(`input[data-rnote-input="${CSS.escape(qId)}"]`);
      if (!input) return;
      const { kind, challenge } = social.reviewTarget;
      try {
        let noteObj;
        if (kind === "contract") {
          noteObj = await postContractDailyNote(challenge.id, challenge.dateKey, qId, social.myProfile, input.value);
          if (challenge._rawContract?.daily?.[challenge.dateKey]) {
            if (!Array.isArray(challenge._rawContract.daily[challenge.dateKey].notes)) {
              challenge._rawContract.daily[challenge.dateKey].notes = [];
            }
            challenge._rawContract.daily[challenge.dateKey].notes.push(noteObj);
          }
        } else {
          const colName = kind === "pk" ? "pkChallenges" : "coopChallenges";
          noteObj = await postChallengeNote(colName, challenge.id, qId, social.myProfile, input.value);
        }
        if (!Array.isArray(challenge.notes)) challenge.notes = [];
        challenge.notes.push(noteObj);
        input.value = "";
        renderExamReviewList();
        if (kind === "pk") renderPkSubTab();
        else if (kind === "coop") renderCoopSubTab();
        showToast("💬 已新增題目討論留言！", 1800);
      } catch (err) {
        showToast(`⚠️ ${err.message}`, 2200);
      }
    });
  }
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-review-contract]");
    if (btn) openExamReviewModal("contract", btn.dataset.reviewContract);
  });

  if (el.quizFeedback) {
    el.quizFeedback.addEventListener("click", async (e) => {
      const stBtn = e.target.closest(".statute-link, .statute-pill");
      if (stBtn) {
        await handleStatuteClick(stBtn, el.quizFeedback);
      }
    });
  }

  if (el.bankToggleBtn) {
    el.bankToggleBtn.addEventListener("click", async () => {
      const next = state.questionBankMode === "ai" ? "past" : "ai";
      state.questionBankMode = next;
      saveState(false);
      render();
      if (next === "past") {
        await ensurePastExamQuestionsLoaded();
        showToast("📜 已切換為「司律歷屆考古題（3,657 題）」", 2200);
      } else {
        await ensureQuestionsLoaded();
        showToast("🤖 已切換為「AI 精選題庫」", 2200);
      }
    });
  }
}

bindSocialEvents();

const BASE_DOC_TITLE = document.title || "布布與一二・司律養成小窩";
let titleBlinkTimer = null;
let titleBlinkState = false;
let unsubFriendshipsRt = null;
let unsubCheersRt = null;
const notifiedCheerIds = new Set();
const notifiedMsgKeys = new Set();

function clearTitleAlert() {
  if (titleBlinkTimer) {
    clearInterval(titleBlinkTimer);
    titleBlinkTimer = null;
  }
  document.title = BASE_DOC_TITLE;
}

function setTitleAlert(alertText) {
  clearTitleAlert();
  if (!alertText) return;
  document.title = alertText;
  titleBlinkState = true;
  titleBlinkTimer = setInterval(() => {
    titleBlinkState = !titleBlinkState;
    document.title = titleBlinkState ? alertText : BASE_DOC_TITLE;
  }, 1200);
}

function stopSocialRealtimeListeners() {
  if (unsubFriendshipsRt) {
    unsubFriendshipsRt();
    unsubFriendshipsRt = null;
  }
  if (unsubCheersRt) {
    unsubCheersRt();
    unsubCheersRt = null;
  }
  clearTitleAlert();
}

function startSocialRealtimeListeners(user) {
  stopSocialRealtimeListeners();
  if (!user) return;
  let firstFriendSnap = true;
  unsubFriendshipsRt = subscribeFriendshipsRealtime(user.uid, (list) => {
    const accepted = list.filter((f) => f.status === "accepted");
    const incoming = list.filter((f) => f.status !== "accepted" && f.requester !== user.uid);
    const outgoing = list.filter((f) => f.status !== "accepted" && f.requester === user.uid);
    social.friendData = {
      ...social.friendData,
      accepted,
      incoming,
      outgoing,
    };
    const seen = getSocialSeenMap();
    let newestUnreadSender = "";
    let newestUnreadAt = 0;

    for (const f of accepted) {
      if (!f.lastMsgBy || f.lastMsgBy === user.uid || !f.lastMsgAt) continue;
      const pid = f.pairId || makePairId(user.uid, f.otherUid);
      const isOpenChat = social.chatPairId === pid && !sel("friend-chat-modal")?.hidden;
      if (isOpenChat) {
        markSocialSeen(`chat:${pid}`, f.lastMsgAt);
        continue;
      }
      if (f.lastMsgAt > (seen[`chat:${pid}`] || 0)) {
        const senderName = social.friendData.profiles[f.otherUid]?.displayName || "好友";
        if (f.lastMsgAt > newestUnreadAt) {
          newestUnreadAt = f.lastMsgAt;
          newestUnreadSender = senderName;
        }
        const mKey = `${pid}:${f.lastMsgAt}`;
        if (!firstFriendSnap && !notifiedMsgKeys.has(mKey)) {
          notifiedMsgKeys.add(mKey);
          showToast(`💬 ${senderName} 私訊了你！`, 3400);
        }
      }
    }

    if (newestUnreadSender) {
      setTitleAlert(`💬 ${newestUnreadSender} 私訊了你！`);
    } else {
      clearTitleAlert();
    }

    firstFriendSnap = false;
    renderFriendsSubTab();
    updateFriendsBadgeDot(false);
  });

  let firstCheerSnap = true;
  unsubCheersRt = subscribeTodayCheersRealtime(user.uid, todayKey(), (received) => {
    social.cheers = { ...social.cheers, received };
    if (!firstCheerSnap) {
      for (const c of received) {
        if (!c.claimed && !notifiedCheerIds.has(c.id)) {
          notifiedCheerIds.add(c.id);
          showToast(`🐾 ${c.fromName || "好友"} 剛剛幫你的雙熊打氣了！快去領 🪙+10`, 3600);
        }
      }
    } else {
      received.forEach((c) => notifiedCheerIds.add(c.id));
    }
    firstCheerSnap = false;
    renderFriendsSubTab();
    updateFriendsBadgeDot(false);
  });
}

async function init() {
  initTouchFeedback();
  applyTimeDecay();
  if (!state.luckyResetV47) {
    state.lastLuckyDate = "";
    state.luckyResetV47 = true;
    saveState();
  }
  if (el.pixelCanvas) {
    theater = new PixelTheater(el.pixelCanvas);
    lockDateTheater();
  }
  render();
  showDailyState(currentDailyIdx);
  startDailyLoop();
  startDecayLoop();

  // Render official Google Identity Services buttons (bypasses cross-origin redirect issues on iOS PWA)
  initGoogleIdentityButtons(["gis-signin-container", "friends-gis-signin-container"]);

  // Initialize Firebase Google Sign-In & Cloud Firestore Sync
  initFirebaseSync({
    onUserChanged: (user) => {
      updateCloudAuthUI(user);
      if (user) {
        refreshSocialHub(true);
        startSocialRealtimeListeners(user);
      } else {
        social.myProfile = null;
        stopSocialRealtimeListeners();
        updateFriendsBadgeDot(false);
      }
    },
    onSyncStatusChanged: (info) => {
      updateCloudSyncBadge(info);
    },
    onSessionDisplaced: () => {
      const ov = document.getElementById("session-displaced-overlay");
      if (ov) ov.hidden = false;
    },
    onRemoteUpdate: (remoteState) => {
      if (!remoteState) return;
      suppressCloudPush = true;
      state = mergeLocalAndCloudState(state, remoteState);
      saveState();
      suppressCloudPush = false;
      render();
      if (el.settingsModal && !el.settingsModal.hidden) openSettingsModal();
    },
    onCloudLoaded: async (cloudState) => {
      const localHasData = hasMeaningfulProgress(state);
      if (!cloudState) {
        await forceCloudSave(state);
        showToast("☁️ 已登入 Google！已將目前本機進度自動備份至雲端", 2800);
        return;
      }
      if (!localHasData) {
        suppressCloudPush = true;
        state = normalizeState(cloudState);
        saveState();
        suppressCloudPush = false;
        lockDateTheater();
        render();
        if (el.settingsModal && !el.settingsModal.hidden) openSettingsModal();
        showToast("☁️ 已登入 Google 並載入雲端存檔！", 2600);
        return;
      }
      // Both local and cloud have progress: merge safely without losing anything
      suppressCloudPush = true;
      state = mergeLocalAndCloudState(state, cloudState);
      saveState();
      suppressCloudPush = false;
      await forceCloudSave(state);
      lockDateTheater();
      render();
      if (el.settingsModal && !el.settingsModal.hidden) openSettingsModal();
      showToast("☁️ 已登入並安全合併本機與雲端進度！", 2600);
    },
  });

  // v68: Single-Device Standby Reclaim Button (no Google re-login needed)
  document.getElementById("reclaim-session-btn")?.addEventListener("click", async () => {
    const btn = document.getElementById("reclaim-session-btn");
    const ov = document.getElementById("session-displaced-overlay");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "⏳ 正在同步最新進度並切換中…";
    }
    try {
      const latestCloud = await reclaimCloudSession();
      if (latestCloud) {
        suppressCloudPush = true;
        state = normalizeState(latestCloud);
        if (latestCloud.expedition) state.expedition = latestCloud.expedition;
        if (latestCloud.courtBattle) state.courtBattle = latestCloud.courtBattle;
        if (latestCloud.essayDebate) state.essayDebate = latestCloud.essayDebate;
        if (latestCloud.essayRadar) state.essayRadar = latestCloud.essayRadar;
        if (latestCloud.essayPuzzle) state.essayPuzzle = latestCloud.essayPuzzle;
        if (latestCloud.essayOutline) state.essayOutline = latestCloud.essayOutline;
        if (latestCloud.essayTurnabout) state.essayTurnabout = latestCloud.essayTurnabout;
        if (latestCloud.essayRedpen) state.essayRedpen = latestCloud.essayRedpen;
        if (latestCloud.essayVariants) state.essayVariants = latestCloud.essayVariants;
        if (latestCloud.essayGraph) state.essayGraph = latestCloud.essayGraph;
        if (latestCloud.essayFlashcards) state.essayFlashcards = latestCloud.essayFlashcards;
        if (latestCloud.socialSeen) state.socialSeen = latestCloud.socialSeen;
        if (latestCloud.mistakeSources) state.mistakeSources = latestCloud.mistakeSources;
        try {
          localStorage.setItem(SAVE_KEY, JSON.stringify(state));
        } catch {}
        suppressCloudPush = false;
      }
      lockDateTheater();
      render();
      if (typeof updateExpeditionLiveUI === "function") updateExpeditionLiveUI();
      if (typeof refreshSocialHub === "function") refreshSocialHub(false);
      if (ov) ov.hidden = true;
      showToast("☁️ 已同步最新進度並切換回此裝置！", 2600);
    } catch (err) {
      console.error("Reclaim session error:", err);
      showToast("⚠️ 切換失敗，請檢查網路連線後重試", 2600);
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = "🔄 切換回此裝置繼續遊玩";
      }
    }
  });

  // v69: Initialize 15-Subject Court Battle Game (一試專用)
  initCourtBattle({
    getState: () => state,
    saveState,
    renderMain: render,
    showToast,
    getGachaCards: () => (typeof GACHA_CARDS !== "undefined" ? GACHA_CARDS : []),
    getCardEffectiveStats,
    getQuizProps: () => (typeof QUIZ_PROPS !== "undefined" ? QUIZ_PROPS : []),
    todayKey,
  });

  // v81: Initialize Phase 2 Essay Hub Modal (✍️ 申論：9 大全科通用二試模式)
  const essayCommonDeps = {
    getState: () => state,
    saveState,
    renderMain: render,
    showToast,
    getGachaCards: () => (typeof GACHA_CARDS !== "undefined" ? GACHA_CARDS : []),
    getCardEffectiveStats,
    getQuizProps: () => (typeof QUIZ_PROPS !== "undefined" ? QUIZ_PROPS : []),
    todayKey,
    renderStatutePillsAndDrawer,
    handleStatuteClick,
    linkifyStatutes: typeof linkifyStatutesInText === "function" ? linkifyStatutesInText : null,
  };
  const essayDebateCtrl = createEssayDebateController({ ...essayCommonDeps, containerEl: document.getElementById("essay-debate-body") });
  const essayTurnaboutCtrl = createEssayTurnaboutController({ ...essayCommonDeps, containerEl: document.getElementById("essay-turnabout-body") });
  const essayRadarCtrl = createEssayRadarController({ ...essayCommonDeps, containerEl: document.getElementById("essay-radar-body") });
  const essayPuzzleCtrl = createEssayPuzzleController({ ...essayCommonDeps, containerEl: document.getElementById("essay-puzzle-body") });
  const essayRedpenCtrl = createEssayRedpenController({ ...essayCommonDeps, containerEl: document.getElementById("essay-redpen-body") });
  const essayVariantsCtrl = createEssayVariantsController({ ...essayCommonDeps, containerEl: document.getElementById("essay-variants-body") });
  const essayGraphCtrl = createEssayGraphController({ ...essayCommonDeps, containerEl: document.getElementById("essay-graph-body") });
  const essayOutlineCtrl = createEssayOutlineController({ ...essayCommonDeps, containerEl: document.getElementById("essay-outline-body") });
  const essayFlashcardsCtrl = createEssayFlashcardsController({ ...essayCommonDeps, containerEl: document.getElementById("essay-flashcards-body") });

  const essayModal = document.getElementById("essay-hub-modal");
  const essayTabs = {
    debate: { tab: document.getElementById("essay-tab-debate"), body: document.getElementById("essay-debate-body"), ctrl: essayDebateCtrl },
    turnabout: { tab: document.getElementById("essay-tab-turnabout"), body: document.getElementById("essay-turnabout-body"), ctrl: essayTurnaboutCtrl },
    radar: { tab: document.getElementById("essay-tab-radar"), body: document.getElementById("essay-radar-body"), ctrl: essayRadarCtrl },
    puzzle: { tab: document.getElementById("essay-tab-puzzle"), body: document.getElementById("essay-puzzle-body"), ctrl: essayPuzzleCtrl },
    redpen: { tab: document.getElementById("essay-tab-redpen"), body: document.getElementById("essay-redpen-body"), ctrl: essayRedpenCtrl },
    variants: { tab: document.getElementById("essay-tab-variants"), body: document.getElementById("essay-variants-body"), ctrl: essayVariantsCtrl },
    graph: { tab: document.getElementById("essay-tab-graph"), body: document.getElementById("essay-graph-body"), ctrl: essayGraphCtrl },
    outline: { tab: document.getElementById("essay-tab-outline"), body: document.getElementById("essay-outline-body"), ctrl: essayOutlineCtrl },
    flashcards: { tab: document.getElementById("essay-tab-flashcards"), body: document.getElementById("essay-flashcards-body"), ctrl: essayFlashcardsCtrl },
  };

  const showEssayTab = (which) => {
    Object.entries(essayTabs).forEach(([key, entry]) => {
      entry.ctrl.stop();
      const active = key === which;
      entry.tab?.classList.toggle("is-active", active);
      if (entry.body) entry.body.hidden = !active;
    });
    essayTabs[which]?.ctrl.open();
  };

  document.getElementById("open-essay-hub-btn")?.addEventListener("click", () => {
    if (essayModal) essayModal.hidden = false;
    showEssayTab("debate");
  });
  document.getElementById("close-essay-hub-modal")?.addEventListener("click", () => {
    Object.values(essayTabs).forEach((entry) => entry.ctrl.stop());
    if (essayModal) essayModal.hidden = true;
  });
  Object.keys(essayTabs).forEach((key) => {
    essayTabs[key].tab?.addEventListener("click", () => showEssayTab(key));
  });

  // Load questions independently from dialogues so slow/failed dialogues never block quizzes
  ensureQuestionsLoaded();
  ensurePastExamQuestionsLoaded();
  ensureLawsLoaded();
  loadDialogues();
  loadGachaCardDialogues();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}

init();

// ===== Study Companion Mode & Friends Study Room (看書陪伴模式＋好友自習室 v50) =====
const STUDY_QUOTES = [
  "布布也在認真背法條喔，再撐一下下就很棒了！",
  "一二幫你把重點畫好螢光筆了，深呼吸繼續看～",
  "每多看一頁，離上榜就更近一步，我們陪著你！",
  "眼睛酸的話可以稍微看遠方 20 秒再回來喔！",
  "法條雖然很多，但你每天都在悄悄變強呢！",
  "喝口水吧！布布跟一二都超佩服這麼努力的你！",
  "這題爭點看懂了嗎？沒關係，慢慢讀最紮實！",
  "專注的背影最帥氣了，繼續保持這個節奏！",
];

const studyState = {
  pet: "bubu",
  subject: "民法",
  mode: "pomo25", // pomo25 | pomo50 | free
  running: false,
  startedAt: 0,
  timerId: null,
  dimIdleTimer: null,
  dimQuoteHideTimer: null,
  isDimmed: false,
  activeFriends: [],
  wakeLock: null,
  roomUnsub: null,
  noiseOn: false,
  audioCtx: null,
  noiseNode: null,
  gainNode: null,
};

function buildDynamicStudyQuote() {
  const friends = studyState.activeFriends || [];
  if (friends.length > 0 && Math.random() < 0.65) {
    const f = friends[Math.floor(Math.random() * friends.length)];
    const mins = Math.max(1, Math.floor((Date.now() - (f.startedAt || Date.now())) / 60000));
    const templates = [
      `✨ 「${f.displayName}」此時也正在唸【${f.subject}】一起努力唷！( •̀ ω •́ )✧`,
      `🔥 「${f.displayName}」已經專注讀了 ${mins} 分鐘了呢，我們也繼續加油！(ง •̀_•́)ง`,
      `📚 「${f.displayName}」累計已經完成 ${f.todaySolved || 0} 題司律題囉，一起衝上榜！(｡•̀ᴗ-)✧`,
    ];
    return templates[Math.floor(Math.random() * templates.length)];
  }
  return STUDY_QUOTES[Math.floor(Math.random() * STUDY_QUOTES.length)];
}

function showDimWhiteBox(text, durationMs = 30000) {
  const box = document.getElementById("study-dim-white-box");
  if (!box) return;
  box.textContent = text;
  box.hidden = false;
  clearTimeout(studyState.dimQuoteHideTimer);
  studyState.dimQuoteHideTimer = setTimeout(() => {
    box.hidden = true;
  }, durationMs);
}

function enterStudyDimMode() {
  if (!studyState.running) return;
  studyState.isDimmed = true;
  const ov = document.getElementById("study-dim-overlay");
  if (ov) ov.hidden = false;
}

function wakeStudyDimMode() {
  studyState.isDimmed = false;
  const ov = document.getElementById("study-dim-overlay");
  if (ov) ov.hidden = true;
  clearTimeout(studyState.dimIdleTimer);
  if (studyState.running) {
    studyState.dimIdleTimer = setTimeout(() => enterStudyDimMode(), 10000);
  }
}

async function ensureSocialReadyForStudy(user) {
  if (!user) return [];
  try {
    if (!social.myProfile) {
      social.myProfile = await ensureUserProfile(user, {
        displayName: user.displayName || "小熊友",
        photoURL: user.photoURL || "",
        totalCorrect: state.totalCorrect || 0,
        streak: state.streak || 0,
      });
    }
    if (!Array.isArray(social.friends) || social.friends.length === 0) {
      const fData = await loadFriendshipsAndProfiles(user.uid);
      social.friends = fData?.accepted || [];
    }
    return (social.friends || [])
      .map((f) => f.otherUid || f.uid || f.profile?.uid)
      .filter((id) => id && id !== user.uid);
  } catch (err) {
    console.warn("ensureSocialReadyForStudy skipped:", err?.message || err);
    return [];
  }
}

function ensureStudyStats() {
  if (!state.stats) state.stats = { meals: {}, playCount: 0, outingCount: 0 };
  if (typeof state.stats.studyMinutes !== "number") state.stats.studyMinutes = 0;
  if (!state.stats.studyBySubject || typeof state.stats.studyBySubject !== "object") {
    state.stats.studyBySubject = {};
  }
  if (!state.stats.studyDailyRewarded || typeof state.stats.studyDailyRewarded !== "object") {
    state.stats.studyDailyRewarded = {};
  }
}

function updateStudySummaryText() {
  ensureStudyStats();
  const elSum = document.getElementById("study-total-summary");
  if (!elSum) return;
  const totalMin = state.stats.studyMinutes || 0;
  const hrs = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  const todayRewarded = state.stats.studyDailyRewarded[todayKey()] || 0;
  elSum.textContent = `累計專注：${hrs > 0 ? `${hrs} 小時 ${mins} 分` : `${mins} 分鐘`}・今日已領伴讀獎勵：${todayRewarded}/240 分鐘`;
}

function formatStudyMMSS(totalSec) {
  const s = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

function toggleStudyNoise(forceOff = false) {
  const btn = document.getElementById("study-noise-btn");
  if (forceOff || studyState.noiseOn) {
    studyState.noiseOn = false;
    try {
      studyState.noiseNode?.stop();
      studyState.audioCtx?.close();
    } catch {}
    studyState.noiseNode = null;
    studyState.audioCtx = null;
    studyState.gainNode = null;
    if (btn) btn.textContent = "🌧️ 白噪音：關";
    return;
  }
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      showToast("⚠️ 此瀏覽器不支援白噪音合成", 2000);
      return;
    }
    const ctx = new AudioCtx();
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 1.8;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 520;

    const gain = ctx.createGain();
    gain.gain.value = 0.14;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();

    studyState.audioCtx = ctx;
    studyState.noiseNode = noise;
    studyState.gainNode = gain;
    studyState.noiseOn = true;
    if (btn) btn.textContent = "🌧️ 白噪音：開";
  } catch (err) {
    console.warn("White noise failed:", err);
  }
}

async function requestStudyWakeLock() {
  try {
    if ("wakeLock" in navigator) {
      studyState.wakeLock = await navigator.wakeLock.request("screen");
    }
  } catch {}
}

function releaseStudyWakeLock() {
  try {
    studyState.wakeLock?.release();
  } catch {}
  studyState.wakeLock = null;
}

function showFloatingStudyCheer(cheer) {
  const floatEl = document.getElementById("study-cheer-float");
  if (!floatEl || !cheer) return;
  floatEl.textContent = `${cheer.emoji || "☕"} ${cheer.fromName || "戰友"}：${cheer.label || "默默為你加油！"}`;
  floatEl.hidden = false;
  floatEl.classList.remove("is-pop");
  void floatEl.offsetWidth;
  floatEl.classList.add("is-pop");
  clearTimeout(floatEl._hideTimer);
  floatEl._hideTimer = setTimeout(() => {
    floatEl.hidden = true;
  }, 4200);
}

function renderStudyRoomFriends(activeFriends) {
  const listEl = document.getElementById("study-room-list");
  const countEl = document.getElementById("study-room-count");
  if (!listEl || !countEl) return;
  const now = Date.now();
  const live = (activeFriends || []).filter((f) => now - (f.lastPingAt || f.startedAt || 0) < 60 * 60 * 1000);
  countEl.textContent = `${live.length} 人在線`;
  if (!live.length) {
    listEl.innerHTML = `<div class="cloud-auth-hint" style="margin:0;">目前還沒有其他好友在自習室，快約戰友一起唸書吧！</div>`;
    return;
  }
  listEl.innerHTML = live
    .map((f) => {
      const mins = Math.max(1, Math.floor((now - (f.startedAt || now)) / 60000));
      const petIcon = f.pet === "yier" ? "🐼" : f.pet === "both" ? "💕" : "🐻";
      return `
        <div class="study-room-row">
          <div class="study-room-info">
            <span class="study-room-name">${petIcon} ${escapeHtml(f.displayName || "戰友")}</span>
            <span class="study-room-sub">正在唸【${escapeHtml(f.subject || "司律")}】・已專注 ${mins} 分鐘</span>
          </div>
          <button type="button" class="study-cheer-btn" data-cheer-uid="${escapeHtml(f.uid)}" data-cheer-name="${escapeHtml(f.displayName || "戰友")}">☕ 加油</button>
        </div>
      `;
    })
    .join("");
}

const STUDY_PERSIST_KEY = "bubu_active_study_session_v1";

function saveActiveStudyPersist() {
  try {
    localStorage.setItem(
      STUDY_PERSIST_KEY,
      JSON.stringify({
        pet: studyState.pet,
        subject: studyState.subject,
        mode: studyState.mode,
        startedAt: studyState.startedAt,
      })
    );
  } catch {}
}

function clearActiveStudyPersist() {
  try {
    localStorage.removeItem(STUDY_PERSIST_KEY);
  } catch {}
}

async function beginStudyCompanion(resumeStartedAt = null) {
  studyState.running = true;
  studyState.startedAt = typeof resumeStartedAt === "number" && resumeStartedAt > 0 ? resumeStartedAt : Date.now();
  studyState.activeFriends = [];
  saveActiveStudyPersist();

  const setupView = document.getElementById("study-setup-view");
  const activeView = document.getElementById("study-active-view");
  if (setupView) setupView.hidden = true;
  if (activeView) activeView.hidden = false;

  const imgEl = document.getElementById("study-companion-img");
  if (imgEl) {
    if (studyState.pet === "yier") imgEl.src = "assets/scenes/yier_study.webp";
    else if (studyState.pet === "both") imgEl.src = "assets/together/study_cozy.webp";
    else imgEl.src = "assets/scenes/bubu_study.webp";
  }

  const pillEl = document.getElementById("study-subject-pill");
  if (pillEl) pillEl.textContent = `📖 ${studyState.subject}專注中`;

  const modeLabelEl = document.getElementById("study-timer-mode-label");
  const targetSec = studyState.mode === "pomo25" ? 25 * 60 : studyState.mode === "pomo50" ? 50 * 60 : 0;
  if (modeLabelEl) {
    modeLabelEl.textContent =
      studyState.mode === "pomo25"
        ? "🍅 番茄鐘倒數（25 分鐘）"
        : studyState.mode === "pomo50"
        ? "📚 司律長專注倒數（50 分鐘）"
        : "⏱️ 自由正計時（隨時可結算）";
  }

  const displayEl = document.getElementById("study-timer-display");
  const dimClockEl = document.getElementById("study-dim-clock");
  const quoteEl = document.getElementById("study-quote-bubble");
  if (quoteEl) quoteEl.textContent = buildDynamicStudyQuote();

  await requestStudyWakeLock();
  wakeStudyDimMode(); // Starts 10-second countdown to ultra-dark OLED mode

  // Auto-load friends & start Firestore Study Room presence if signed in
  const user = getCurrentCloudUser();
  if (user) {
    const friendUids = await ensureSocialReadyForStudy(user);
    if (social.myProfile) {
      startStudySession(social.myProfile, studyState.pet, studyState.subject, state.totalCorrect || 0);
      if (studyState.roomUnsub) studyState.roomUnsub();
      studyState.roomUnsub = subscribeStudyRoom(
        user.uid,
        friendUids,
        (activeFriends) => {
          studyState.activeFriends = activeFriends;
          renderStudyRoomFriends(activeFriends);
        },
        (cheer) => {
          showFloatingStudyCheer(cheer);
          if (studyState.isDimmed) {
            showDimWhiteBox(
              `${cheer.emoji || "☕"} ${cheer.fromName || "戰友"}：${cheer.label || "默默為你加油！"}`,
              12000
            );
          }
        }
      );
    }
  }

  const tick = () => {
    if (!studyState.running) return;
    const elapsedSec = Math.floor((Date.now() - studyState.startedAt) / 1000);
    let formatted = "00:00";
    if (targetSec > 0) {
      const remain = Math.max(0, targetSec - elapsedSec);
      formatted = formatStudyMMSS(remain);
      if (displayEl) displayEl.textContent = formatted;
      if (dimClockEl) dimClockEl.textContent = formatted;
      if (remain === 0) {
        finishStudyCompanion(true);
        return;
      }
    } else {
      formatted = formatStudyMMSS(elapsedSec);
      if (displayEl) displayEl.textContent = formatted;
      if (dimClockEl) dimClockEl.textContent = formatted;
    }
    // Every 15 seconds: refresh friend study minutes locally & prune stale (>5min) sessions
    if (elapsedSec > 0 && elapsedSec % 15 === 0) {
      renderStudyRoomFriends(studyState.activeFriends);
    }
    // Every 3 minutes (180s): send lightweight heartbeat ping
    if (elapsedSec > 0 && elapsedSec % 180 === 0) {
      const u = getCurrentCloudUser();
      if (u) pingStudySession(u.uid);
    }
    // Every 5 minutes (300s): show low-glare encouragement box for 30 seconds in OLED dark mode
    if (elapsedSec > 0 && elapsedSec % 300 === 0) {
      const msg = buildDynamicStudyQuote();
      if (quoteEl) quoteEl.textContent = msg;
      showDimWhiteBox(msg, 30000);
    }
  };
  tick();
  clearInterval(studyState.timerId);
  studyState.timerId = setInterval(tick, 1000);
}

async function finishStudyCompanion(completedFullPomo = false) {
  if (!studyState.running) return;
  studyState.running = false;
  clearActiveStudyPersist();
  clearInterval(studyState.timerId);
  studyState.timerId = null;
  clearTimeout(studyState.dimIdleTimer);
  clearTimeout(studyState.dimQuoteHideTimer);
  studyState.isDimmed = false;
  const ov = document.getElementById("study-dim-overlay");
  if (ov) ov.hidden = true;
  const box = document.getElementById("study-dim-white-box");
  if (box) box.hidden = true;

  toggleStudyNoise(true);
  releaseStudyWakeLock();

  if (studyState.roomUnsub) {
    studyState.roomUnsub();
    studyState.roomUnsub = null;
  }
  const user = getCurrentCloudUser();
  if (user) endStudySession(user.uid);

  const elapsedMin = Math.floor((Date.now() - studyState.startedAt) / 60000);
  ensureStudyStats();

  const setupView = document.getElementById("study-setup-view");
  const activeView = document.getElementById("study-active-view");
  if (setupView) setupView.hidden = false;
  if (activeView) activeView.hidden = true;

  if (elapsedMin < 1) {
    showToast("📖 伴讀時間未滿 1 分鐘，休息一下再回來喔！", 2600);
    updateStudySummaryText();
    return;
  }

  state.stats.studyMinutes += elapsedMin;
  state.stats.studyBySubject[studyState.subject] =
    (state.stats.studyBySubject[studyState.subject] || 0) + elapsedMin;

  const tk = todayKey();
  const prevRewarded = state.stats.studyDailyRewarded[tk] || 0;
  const remainingCap = Math.max(0, 240 - prevRewarded);
  const rewardableMin = Math.min(elapsedMin, remainingCap);
  const blocks = Math.floor(rewardableMin / 15);
  const earnedCoins = blocks * 300;
  const affGain = blocks > 0 ? blocks * 50 : Math.min(15, Math.max(3, elapsedMin));
  const hungerGain = blocks > 0 ? blocks * 50 : Math.min(15, Math.max(3, elapsedMin));
  const xpGain = Math.min(120, Math.max(5, elapsedMin * 2));

  if (blocks > 0) {
    state.stats.studyDailyRewarded[tk] = prevRewarded + blocks * 15;
    state.coins += earnedCoins;
  }

  const targetPets = studyState.pet === "both" ? ["bubu", "yier"] : [studyState.pet];
  targetPets.forEach((pk) => {
    const p = state.pets[pk];
    if (!p) return;
    p.affection = clamp((p.affection ?? 75) + affGain);
    p.hunger = clamp((p.hunger ?? 70) + hungerGain);
    p.mood = clamp(p.mood + Math.min(30, Math.max(5, elapsedMin)));
    addXp(p, xpGain);
  });

  saveState();
  render();
  updateStudySummaryText();

  const titlePrefix = completedFullPomo ? "🎉 完成專注計時！" : "📖 伴讀結算完成！";
  const coinText =
    earnedCoins > 0
      ? `・🪙 +${earnedCoins}・❤️ +${affGain}・🍙 +${hungerGain}`
      : elapsedMin < 15
      ? `・❤️ +${affGain}・🍙 +${hungerGain}（滿 15 分鐘可領 🪙+300）`
      : "（今日伴讀熊幣已達上限）";
  showToast(`${titlePrefix} 專注【${studyState.subject}】${elapsedMin} 分鐘${coinText}`, 4200);
}

function bindStudyCompanionEvents() {
  const openBtn = document.getElementById("open-study-mode");
  const closeBtn = document.getElementById("close-study-modal");
  const modal = document.getElementById("study-companion-modal");
  if (!openBtn || !modal) return;

  openBtn.addEventListener("click", () => {
    updateStudySummaryText();
    modal.hidden = false;
  });

  const handleClose = () => {
    if (studyState.running) {
      if (!confirm("正在專注伴讀中，確定要提前結束並結算嗎？")) return;
      finishStudyCompanion(false);
    }
    modal.hidden = true;
  };
  if (closeBtn) closeBtn.addEventListener("click", handleClose);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) handleClose();
  });

  document.getElementById("study-pet-chips")?.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-spet]");
    if (!b) return;
    studyState.pet = b.dataset.spet;
    document.querySelectorAll("#study-pet-chips .chip").forEach((c) => c.classList.toggle("active", c === b));
  });

  document.getElementById("study-subject-chips")?.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-ssub]");
    if (!b) return;
    studyState.subject = b.dataset.ssub;
    document.querySelectorAll("#study-subject-chips .chip").forEach((c) => c.classList.toggle("active", c === b));
  });

  document.getElementById("study-mode-chips")?.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-smode]");
    if (!b) return;
    studyState.mode = b.dataset.smode;
    document.querySelectorAll("#study-mode-chips .chip").forEach((c) => c.classList.toggle("active", c === b));
  });

  document.getElementById("start-study-btn")?.addEventListener("click", () => beginStudyCompanion());
  document.getElementById("study-finish-btn")?.addEventListener("click", () => finishStudyCompanion(false));
  document.getElementById("study-noise-btn")?.addEventListener("click", () => toggleStudyNoise(false));

  document.getElementById("study-quote-bubble")?.addEventListener("click", () => {
    const q = document.getElementById("study-quote-bubble");
    if (q) q.textContent = STUDY_QUOTES[Math.floor(Math.random() * STUDY_QUOTES.length)];
  });

  document.getElementById("study-room-list")?.addEventListener("click", async (e) => {
    const btn = e.target.closest("button[data-cheer-uid]");
    if (!btn || !social.myProfile) return;
    const uid = btn.dataset.cheerUid;
    const name = btn.dataset.cheerName || "戰友";
    btn.disabled = true;
    btn.textContent = "已送出 ☕";
    await sendStudyCheer(uid, social.myProfile, "☕", "靜音送上一杯提神咖啡！");
    showToast(`☕ 已默默為 ${name} 加油！`, 2000);
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = "☕ 加油";
    }, 15000);
  });
  document.getElementById("study-dim-overlay")?.addEventListener("click", () => {
    wakeStudyDimMode();
  });

  document.getElementById("study-active-view")?.addEventListener("pointerdown", () => {
    if (studyState.running && !studyState.isDimmed) {
      wakeStudyDimMode();
    }
  });
}

bindStudyCompanionEvents();

// v58: Visibilitychange instant heartbeat + auto-resume study session if iOS reloaded the tab
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && studyState.running) {
    const u = getCurrentCloudUser();
    if (u) pingStudySession(u.uid);
    renderStudyRoomFriends(studyState.activeFriends);
    requestStudyWakeLock();
  }
});

(function tryResumeStudySession() {
  try {
    const raw = localStorage.getItem(STUDY_PERSIST_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!saved || !saved.startedAt) {
      clearActiveStudyPersist();
      return;
    }
    const ageMs = Date.now() - saved.startedAt;
    if (ageMs > 6 * 3600 * 1000 || ageMs < 0) {
      clearActiveStudyPersist();
      return;
    }
    studyState.pet = saved.pet || "bubu";
    studyState.subject = saved.subject || "民法";
    studyState.mode = saved.mode || "free";
    setTimeout(() => {
      const modal = document.getElementById("study-companion-modal");
      if (modal) modal.hidden = false;
      beginStudyCompanion(saved.startedAt);
      showToast("📖 已自動接續您剛剛的伴讀計時！", 2600);
    }, 600);
  } catch {
    clearActiveStudyPersist();
  }
})();

// v58/v60: Public Gacha Card Info Preview Modal (from #gd-pool-grid or active expedition)
function openPublicGachaPreview(cardId) {
  if (typeof GACHA_CARDS === "undefined") return;
  const card = GACHA_CARDS.find((c) => c.id === cardId);
  if (!card) return;
  const modal = document.getElementById("gacha-public-preview-modal");
  if (!modal) return;
  const titleEl = document.getElementById("gpub-title");
  const rarityEl = document.getElementById("gpub-rarity");
  const idEl = document.getElementById("gpub-id");
  const rateEl = document.getElementById("gpub-rate");
  const tagsEl = document.getElementById("gpub-tags");
  const imgEl = document.getElementById("gpub-img");
  const descEl = document.getElementById("gpub-desc");
  const statsEl = document.getElementById("gpub-ygo-stats");
  const cTitle = card.name || card.title || card.id;
  const expMeta = typeof getCardExpeditionMeta === "function" ? getCardExpeditionMeta(card.id) : null;
  if (titleEl) titleEl.textContent = `🎴 ${cTitle}`;
  if (rarityEl) {
    rarityEl.textContent = card.rarity;
    rarityEl.className = `gpool-rarity-badge rarity-${card.rarity.toLowerCase()}`;
  }
  if (idEl) idEl.textContent = `#${String(card.num || card.id).replace(/\D/g, "").padStart(2, "0")}`;
  if (rateEl) rateEl.textContent = `單卡抽中機率：${GACHA_SINGLE_CARD_RATE[card.rarity] || ""}`;
  if (tagsEl) {
    const tagsArr = expMeta?.tags || [];
    tagsEl.innerHTML = tagsArr.length
      ? tagsArr.map((t) => `<span class="gpub-tag-pill">${TAG_EMOJI[t] || ""}${escapeHtml(t)}</span>`).join("")
      : "";
  }
  if (imgEl) imgEl.src = card.img || `assets/gacha/${card.id}.webp`;
  if (descEl) {
    descEl.textContent =
      card.lore ||
      card.quote ||
      card.desc ||
      `【${card.rarity} 司律紀念卡】${cTitle} — 收集重複卡片可自動升星（5星 → 5鑽 → 5愛心）解鎖專屬彩蛋對話！`;
  }
  if (statsEl) {
    statsEl.textContent = expMeta
      ? `⚡ 效率 ${expMeta.eff}　／　🍀 幸運 ${expMeta.luck}`
      : `⚡ 效率 15　／　🍀 幸運 8`;
  }
  modal.hidden = false;
}

document.getElementById("gd-pool-grid")?.addEventListener("click", (e) => {
  const cardEl = e.target.closest(".gpool-card[data-gpub-id]");
  if (cardEl) openPublicGachaPreview(cardEl.dataset.gpubId);
});

const gpubModal = document.getElementById("gacha-public-preview-modal");
document.getElementById("close-gpub-modal")?.addEventListener("click", () => {
  if (gpubModal) gpubModal.hidden = true;
});
gpubModal?.addEventListener("click", (e) => {
  if (e.target === gpubModal) gpubModal.hidden = true;
});

// v58: Always scroll Gacha Album card detail modal back to top when opening any new card
document.getElementById("gacha-album-grid")?.addEventListener("click", () => {
  requestAnimationFrame(() => {
    document.querySelectorAll("#gacha-detail-modal .modal-card, #gacha-card-modal .modal-card, .gacha-detail-card").forEach((el) => {
      el.scrollTop = 0;
    });
  });
});

(function setupMobileCareAlertWaveStrip() {
  const alertEl = document.getElementById("care-alert");
  if (!alertEl || typeof MutationObserver === "undefined") return;
  const obs = new MutationObserver(() => {
    if (window.innerWidth < 768 && /[～~]/.test(alertEl.textContent || "")) {
      alertEl.textContent = (alertEl.textContent || "").replace(/[～~]/g, "");
    }
  });
  obs.observe(alertEl, { childList: true, characterData: true, subtree: true });
})();

// v56: Bind mistake source chips & gacha pool rarity filter chips
document.getElementById("mistake-source-chips")?.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-msrc]");
  if (!btn) return;
  currentMistakeSource = btn.dataset.msrc || "ALL";
  const filtered = getFilteredMistakeIds();
  if (el.mistakeCount) el.mistakeCount.textContent = filtered.length;
  if (el.practiceMistakeBtn) el.practiceMistakeBtn.disabled = filtered.length === 0;
  updateMistakeSourceChipCounts();
});

document.getElementById("gd-pool-filters")?.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-gpool]");
  if (!btn) return;
  renderGachaDrawPool(btn.dataset.gpool || "ALL");
});

// ===== 52-Card Idle Expedition UI & UR Dual-Core Integration (v59/v61) =====
(function registerURCardsInPool() {
  if (typeof RARITY_META !== "undefined" && RARITY_META && !RARITY_META.UR) {
    RARITY_META.UR = {
      label: "UR",
      color: "#ec4899",
      bg: "#fdf2f8",
      exchangeCost: 1500,
      points: 250,
    };
  }
  if (typeof READY_GACHA_ART !== "undefined" && READY_GACHA_ART && typeof READY_GACHA_ART.add === "function") {
    READY_GACHA_ART.add("u01");
    READY_GACHA_ART.add("u02");
  }
  if (typeof GACHA_CARDS === "undefined" || !Array.isArray(GACHA_CARDS)) return;
  const urCards = [
    {
      id: "u01",
      num: 51,
      rarity: "UR",
      who: "布布",
      emoji: "⚔️",
      character: "布布",
      name: "⚔️ 聖劍騎士・正義審判布布",
      title: "⚔️ 聖劍騎士・正義審判布布",
      img: "assets/gacha/u01.webp",
      quote: "「以天平之劍斬開迷霧！今天每一道答對的題目，都是通往金榜的榮耀劍光⚔️」",
      lore: "「以天平之劍斬開迷霧！今天每一道答對的題目，都是通往金榜的榮耀劍光⚔️」\n【光環技能】放入遠征吉祥物光環位永久生效：答題金幣 +20%，且每答對 1 題的遠征縮時效果翻倍（-4 分鐘／題）！\n【解鎖】累計答對 1,000 題免費解鎖，或扭蛋直抽。",
    },
    {
      id: "u02",
      num: 52,
      rarity: "UR",
      who: "一二",
      emoji: "🔮",
      character: "一二",
      name: "🔮 星辰魔導・真理詠唱一二",
      title: "🔮 星辰魔導・真理詠唱一二",
      img: "assets/gacha/u02.webp",
      quote: "「星辰魔法陣啟動！願所有溫柔與努力，都化作閃耀的奇蹟飛向我們✨」",
      lore: "「星辰魔法陣啟動！願所有溫柔與努力，都化作閃耀的奇蹟飛向我們✨」\n【光環技能】放入遠征吉祥物光環位永久生效：遠征結算有 25% 機率升級「雙倍獎勵」，並穩定額外帶回萬用星塵！\n【解鎖】圖鑑收集達 45 張免費解鎖，或扭蛋直抽。",
    },
  ];
  urCards.forEach((u) => {
    if (!GACHA_CARDS.some((c) => c.id === u.id)) GACHA_CARDS.push(u);
  });
})();

function ensureExpeditionState() {
  if (!state.expedition || typeof state.expedition !== "object") {
    state.expedition = {
      selectedRouteId: "patrol",
      mascot: null,
      members: [],
      stardust: 0,
      active: null, // { routeId, startedAt, durationMin, speedupMin, mascot, members, diaryIdx }
      completedCount: 0,
    };
  }
  if (!Array.isArray(state.expedition.members)) state.expedition.members = [];
  if (typeof state.expedition.stardust !== "number") state.expedition.stardust = 0;
  // Auto-unlock UR milestones!
  if (!state.gacha) state.gacha = { owned: {}, points: 0, pity: 0 };
  if (!state.gacha.owned) state.gacha.owned = {};
  const ownedCount = Object.keys(state.gacha.owned).filter((k) => (state.gacha.owned[k] || 0) > 0).length;
  if ((state.totalCorrect || 0) >= 1000 && !state.gacha.owned.u01) {
    state.gacha.owned.u01 = 1;
    showToast("🎉 達成 1,000 題里程碑！免費解鎖 UR【⚔️ 聖劍騎士・正義審判布布】！", 4200);
  }
  if (ownedCount >= 45 && !state.gacha.owned.u02) {
    state.gacha.owned.u02 = 1;
    showToast("🎉 圖鑑收集達 45 張！免費解鎖 UR【🔮 星辰魔導・真理詠唱一二】！", 4200);
  }
  return state.expedition;
}

function getExpeditionSlotCap() {
  const ownedCount = Object.keys(state.gacha?.owned || {}).filter((k) => (state.gacha.owned[k] || 0) > 0).length;
  return ownedCount >= 25 || (state.totalCorrect || 0) >= 300 ? 4 : 3;
}

function getCardObjById(cid) {
  return (typeof GACHA_CARDS !== "undefined" ? GACHA_CARDS : []).find((c) => c.id === cid) || null;
}

function getExpeditionProgress(act) {
  if (!act) return { pct: 0, remainSec: 0, done: false };
  const route = EXPEDITION_ROUTES.find((r) => r.id === act.routeId) || EXPEDITION_ROUTES[0];
  const totalSec = (act.durationMin || route.durationMin) * 60;
  const elapsedSec = Math.floor((Date.now() - (act.startedAt || Date.now())) / 1000) + (act.speedupMin || 0) * 60;
  const remainSec = Math.max(0, totalSec - elapsedSec);
  const pct = Math.min(100, Math.max(0, Math.round((elapsedSec / Math.max(1, totalSec)) * 100)));
  return { pct, remainSec, done: remainSec <= 0 };
}

function formatExpTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

const EXP_SPEEDUP_SOURCE_META = {
  daily: { icon: "🍖", label: "日常互動" },
  mistake: { icon: "📝", label: "錯題複習" },
  coop: { icon: "🤝", label: "協力模式" },
  pk: { icon: "⚔️", label: "好友 PK" },
  contract: { icon: "📜", label: "共學契約" },
};

function accelerateExpeditionOnCorrectAnswer(source = "daily") {
  const exp = ensureExpeditionState();
  if (!exp.active) return;
  const route = EXPEDITION_ROUTES.find((r) => r.id === exp.active.routeId) || EXPEDITION_ROUTES[0];
  const stepMin = exp.active.mascot === "u01" ? 4 : 2;
  const maxSpeed = route.maxSpeedupMin || 60;
  const curSpeed = exp.active.speedupMin || 0;
  if (curSpeed >= maxSpeed) return;
  const actualAdd = Math.min(maxSpeed - curSpeed, stepMin);
  if (actualAdd <= 0) return;
  exp.active.speedupMin = curSpeed + actualAdd;
  if (!exp.active.speedupLog || typeof exp.active.speedupLog !== "object") {
    exp.active.speedupLog = {};
  }
  const key = EXP_SPEEDUP_SOURCE_META[source] ? source : "daily";
  if (!exp.active.speedupLog[key]) exp.active.speedupLog[key] = { count: 0, min: 0 };
  exp.active.speedupLog[key].count += 1;
  exp.active.speedupLog[key].min += actualAdd;
  updateExpeditionLiveUI();
}

function updateExpeditionLiveUI() {
  const exp = ensureExpeditionState();
  const miniPill = document.getElementById("expedition-mini-pill");
  const act = exp.active;
  if (!act) {
    if (miniPill) miniPill.hidden = true;
    return;
  }
  const route = EXPEDITION_ROUTES.find((r) => r.id === act.routeId) || EXPEDITION_ROUTES[0];
  const { pct, remainSec, done } = getExpeditionProgress(act);

  // Corner mini pill
  if (miniPill) {
    miniPill.hidden = false;
    miniPill.classList.toggle("is-ready", done);
    const leaderId = act.mascot || act.members?.[0] || "g01";
    const leaderCard = getCardObjById(leaderId);
    const avEl = document.getElementById("exp-mini-avatar");
    if (avEl) avEl.src = leaderCard?.img || `assets/gacha/${leaderId}.webp`;
    const tEl = document.getElementById("exp-mini-title");
    if (tEl) tEl.textContent = done ? `🎁 ${route.name}完成！` : `${route.icon} ${route.name} (${pct}%)`;
    const fEl = document.getElementById("exp-mini-fill");
    if (fEl) fEl.style.width = `${pct}%`;
    const tmEl = document.getElementById("exp-mini-time");
    if (tmEl) tmEl.textContent = done ? "開箱" : formatExpTime(remainSec);
  }

  // Modal active stage (if open)
  const modal = document.getElementById("expedition-modal");
  if (!modal || modal.hidden) return;
  const banner = document.getElementById("exp-scene-banner");
  if (banner) {
    banner.className = `exp-scene-banner ${route.themeClass}${route.id === "overnight" && pct >= 70 ? " is-dawn" : ""}`;
  }
  const rName = document.getElementById("exp-active-route-name");
  if (rName) rName.textContent = `${route.icon} ${route.name}・${route.subtitle}`;
  const rRem = document.getElementById("exp-active-remain");
  if (rRem) rRem.textContent = done ? "🎉 遠征完成！" : `剩餘 ${formatExpTime(remainSec)}`;
  const pFill = document.getElementById("exp-progress-fill");
  if (pFill) pFill.style.width = `${pct}%`;
  const spInfo = document.getElementById("exp-speedup-info");
  if (spInfo) {
    const urNote = act.mascot === "u01" ? "（⚔️ UR-01 縮時翻倍生效中）" : "";
    spInfo.textContent = `⚡ 答題已加速：${act.speedupMin || 0} / ${route.maxSpeedupMin} 分鐘${urNote}`;
  }
  const claimBtn = document.getElementById("exp-claim-btn");
  if (claimBtn) claimBtn.hidden = !done;

  const diaryEl = document.getElementById("exp-active-diary");
  if (diaryEl && route.diaries?.length) {
    const dIdx = Math.min(route.diaries.length - 1, Math.floor((pct / 100) * route.diaries.length));
    diaryEl.textContent = `📖 ${route.diaries[dIdx]}`;
  }
}

async function renderExpeditionModal() {
  await ensureExpeditionCardsLoaded();
  const exp = ensureExpeditionState();
  const slotCap = getExpeditionSlotCap();
  const sum = computeTeamSummary(state, exp.selectedRouteId);

  const sdEl = document.getElementById("exp-stardust");
  const effEl = document.getElementById("exp-total-eff");
  const luckEl = document.getElementById("exp-total-luck");
  const synEl = document.getElementById("exp-synergy-pill");
  const capEl = document.getElementById("exp-slot-cap");
  if (sdEl) sdEl.textContent = exp.stardust || 0;
  if (effEl) effEl.textContent = sum.totalEff;
  if (luckEl) luckEl.textContent = sum.totalLuck;
  if (synEl) synEl.textContent = sum.synergyText;
  if (capEl) capEl.textContent = slotCap;

  const activeStage = document.getElementById("exp-active-stage");
  const routesSection = document.getElementById("exp-routes-section");
  const launchBtn = document.getElementById("exp-launch-btn");
  const isRunning = Boolean(exp.active);

  if (activeStage) activeStage.hidden = !isRunning;
  if (routesSection) routesSection.hidden = isRunning;
  const auraBar = document.getElementById("exp-aura-bar");
  const estBar = document.getElementById("exp-estimate-bar");
  const est = estimateExpeditionRewards(state, exp.selectedRouteId);
  if (auraBar) {
    if (exp.mascot && est.auraDesc) {
      auraBar.hidden = false;
      auraBar.textContent = `👑 光環發動【${est.auraName || "專屬光環"}】：${est.auraDesc}`;
    } else {
      auraBar.hidden = true;
    }
  }
  if (estBar) {
    estBar.innerHTML = `📊 預期收益：<strong>🪙 ${est.minCoins}～${est.maxCoins}</strong> ・ <strong>✨ ${est.minDust}～${est.maxDust} 星塵</strong> ・ 🌟 幸運雙倍機率 <strong>${est.doublePct}%</strong>`;
  }

  if (launchBtn) {
    launchBtn.hidden = isRunning;
    launchBtn.disabled = exp.members.length === 0 && !exp.mascot;
    launchBtn.textContent =
      exp.members.length === 0 && !exp.mascot
        ? "請先選擇至少 1 張卡牌"
        : `🚀 派出遠征隊（${(EXPEDITION_ROUTES.find((r) => r.id === exp.selectedRouteId) || EXPEDITION_ROUTES[0]).name}）`;
  }

  const modalCard = document.querySelector("#expedition-modal .expedition-modal-card");
  if (modalCard) modalCard.classList.toggle("is-expedition-running", isRunning);

  if (isRunning) {
    const avBox = document.getElementById("exp-active-avatars");
    const auraBanner = document.getElementById("exp-active-aura-banner");
    const sunId = exp.active.mascot || exp.active.members?.[0] || "g01";
    const planetIds = (exp.active.members || []).filter((id) => id && id !== sunId);

    if (auraBanner) {
      const mMeta = exp.active.mascot ? getCardExpeditionMeta(exp.active.mascot) : null;
      if (mMeta && mMeta.aura) {
        auraBanner.hidden = false;
        auraBanner.textContent = `👑 恆星光環生效中【${mMeta.skillName || "專屬光環"}】：${mMeta.aura}`;
      } else {
        auraBanner.hidden = true;
      }
    }

    if (avBox) {
      const sunCard = getCardObjById(sunId);
      const sunLower = (sunCard?.rarity || "N").toLowerCase();
      const sunName = sunCard?.name || sunCard?.title || sunId;
      const sunHtml = `
        <div class="exp-sun-card rarity-${sunLower}" data-gpub-id="${escapeHtml(sunId)}" title="恆星光環卡（點擊查看）">
          <div class="exp-3d-face exp-3d-front">
            <img src="${sunCard?.img || `assets/gacha/${sunId}.webp`}" alt="${escapeHtml(sunName)}" />
          </div>
          <div class="exp-3d-face exp-3d-back back-${sunLower}">
            <img src="assets/gacha/back_${sunLower}.webp" alt="${sunCard?.rarity || "N"}卡背" />
          </div>
        </div>
      `;

      const pCount = Math.max(1, planetIds.length);
      const orbitRadius = 155;
      const planetsHtml = planetIds
        .map((id, i) => {
          const c = getCardObjById(id);
          const rLower = (c?.rarity || "N").toLowerCase();
          const cName = c?.name || c?.title || id;
          const angle = Math.round((360 / pCount) * i);
          return `
            <div class="exp-planet-card rarity-${rLower}" style="transform: rotateY(${angle}deg) translateZ(${orbitRadius}px);" data-gpub-id="${escapeHtml(id)}">
              <div class="exp-3d-face exp-3d-front">
                <img src="${c?.img || `assets/gacha/${id}.webp`}" alt="${escapeHtml(cName)}" />
              </div>
              <div class="exp-3d-face exp-3d-back back-${rLower}">
                <img src="assets/gacha/back_${rLower}.webp" alt="${c?.rarity || "N"}卡背" />
              </div>
            </div>
          `;
        })
        .join("");

      avBox.innerHTML = `${sunHtml}<div class="exp-planet-orbit">${planetsHtml}</div>`;
    }
    updateExpeditionLiveUI();
  }

  // Render 4 Atmospheric Route Cards
  const rGrid = document.getElementById("exp-routes-grid");
  if (rGrid) {
    const dailyTag = getDailyBountyTag();
    const countdown = getDailyResetCountdownText();
    rGrid.innerHTML = EXPEDITION_ROUTES.map((r) => {
      const isSel = exp.selectedRouteId === r.id;
      const tagList = r.id === "bounty" ? [dailyTag] : r.tags;
      const tagsHtml = tagList
        .map((t) => `<span class="exp-tag-chip">${TAG_EMOJI[t] || ""}${t}</span>`)
        .join("");
      const bountyBadge =
        r.id === "bounty"
          ? `<span class="exp-2x-badge">✨ 2x ${TAG_EMOJI[dailyTag]}${dailyTag}・${countdown}</span>`
          : "";
      return `
        <button type="button" class="exp-route-card ${r.themeClass}${isSel ? " is-selected" : ""}" data-exp-route="${r.id}">
          ${bountyBadge}
          <div class="exp-route-top">
            <span class="exp-route-name">${r.icon} ${r.name}</span>
            <span class="exp-route-dur">${r.durationMin >= 60 ? `${r.durationMin / 60} 小時` : `${r.durationMin} 分鐘`}</span>
          </div>
          <div class="exp-route-sub">${r.subtitle}</div>
          <div class="exp-route-desc">${r.sceneDesc}</div>
          <div class="exp-route-tags">${tagsHtml}</div>
        </button>
      `;
    }).join("");
  }

  // Render Team Slots (1 Mascot Aura + 3~4 Battle Slots)
  const slotsRow = document.getElementById("exp-slots-row");
  if (slotsRow) {
    const renderSlot = (label, cid, slotType, idx) => {
      const c = cid ? getCardObjById(cid) : null;
      if (!c) {
        return `<div class="exp-slot is-empty" data-slot-type="${slotType}" data-slot-idx="${idx}">
          <span class="exp-slot-label">${label}</span>
          <span class="exp-slot-plus">＋</span>
        </div>`;
      }
      const ownedCnt = state.gacha?.owned?.[cid] || 1;
      const st = getCardEffectiveStats(cid, c.rarity, ownedCnt);
      return `<div class="exp-slot is-filled star-${st.star}" data-remove-card="${cid}" title="點擊移出隊伍">
        <span class="exp-slot-label">${label}</span>
        <img src="${c.img || `assets/gacha/${cid}.webp`}" alt="${escapeHtml(c.title)}" />
        <span class="exp-slot-stat">⚡${st.eff} 🍀${st.luck}</span>
      </div>`;
    };
    let html = renderSlot("👑 光環位", exp.mascot, "mascot", 0);
    for (let i = 0; i < slotCap; i++) {
      html += renderSlot(`出戰 ${i + 1}`, exp.members[i] || null, "member", i);
    }
    slotsRow.innerHTML = html;
  }

  // Render Owned Card Picker
  const picker = document.getElementById("exp-card-picker");
  if (picker) {
    const ownedMap = state.gacha?.owned || {};
    const ownedCards = (typeof GACHA_CARDS !== "undefined" ? GACHA_CARDS : []).filter((c) => (ownedMap[c.id] || 0) > 0);
    if (!ownedCards.length) {
      picker.innerHTML = `<div class="cloud-auth-hint" style="grid-column:1/-1;text-align:center;">還沒有抽到紀念卡，快去扭蛋機抽卡組建你的司律遠征隊吧！</div>`;
    } else {
      picker.innerHTML = ownedCards
        .map((c) => {
          const cnt = ownedMap[c.id] || 1;
          const st = getCardEffectiveStats(c.id, c.rarity, cnt);
          const inTeam = exp.mascot === c.id || exp.members.includes(c.id);
          const tagsHtml = st.tags
            .map((t) => `<span class="exp-pick-tag-chip">${TAG_EMOJI[t] || ""}${t}</span>`)
            .join("");
          return `
            <button type="button" class="exp-pick-card rarity-${c.rarity.toLowerCase()} star-${st.star}${inTeam ? " is-picked" : ""}" data-pick-card="${c.id}">
              <div class="exp-pick-art-wrap">
                <div class="exp-pick-tags-top">${tagsHtml}</div>
                <img src="${c.img || `assets/gacha/${c.id}.webp`}" alt="${escapeHtml(c.name || c.title || c.id)}" loading="lazy" />
                ${inTeam ? `<span class="exp-picked-tag">已上場</span>` : ""}
              </div>
              <div class="exp-pick-meta">
                <span class="exp-pick-name">${c.rarity} ★${st.star}</span>
                <span class="exp-pick-stats">⚡${st.eff} 🍀${st.luck}</span>
              </div>
            </button>
          `;
        })
        .join("");
    }
  }
}

function autoPickRecommendedTeam() {
  const exp = ensureExpeditionState();
  if (exp.active) return;
  const ownedMap = state.gacha?.owned || {};
  const ownedCards = (typeof GACHA_CARDS !== "undefined" ? GACHA_CARDS : []).filter((c) => (ownedMap[c.id] || 0) > 0);
  if (!ownedCards.length) {
    showToast("⚠️ 還沒有卡牌可編隊喔，先去扭蛋機抽一張吧！", 2200);
    return;
  }
  const route = EXPEDITION_ROUTES.find((r) => r.id === exp.selectedRouteId) || EXPEDITION_ROUTES[0];
  const targetTags = route.id === "bounty" ? [getDailyBountyTag()] : route.tags;

  const scoredAll = ownedCards
    .map((c) => {
      const meta = getCardExpeditionMeta(c.id);
      const st = getCardEffectiveStats(c.id, c.rarity, ownedMap[c.id] || 1);
      const tagMatch = st.tags.some((t) => targetTags.includes(t)) ? 1.45 : 1;
      const routeMatch = meta.recRoute && meta.recRoute.includes(route.name) ? 1.25 : 1;
      return { id: c.id, score: (st.eff + st.luck) * tagMatch * routeMatch };
    })
    .sort((a, b) => b.score - a.score);

  // Pick UR for Aura slot if owned; otherwise pick the #1 highest-scoring card for Aura slot!
  if (ownedMap.u01 && (route.id === "patrol" || route.id === "tavern" || !ownedMap.u02)) {
    exp.mascot = "u01";
  } else if (ownedMap.u02) {
    exp.mascot = "u02";
  } else {
    exp.mascot = scoredAll[0]?.id || null;
  }

  const candidates = scoredAll.filter((x) => x.id !== exp.mascot);
  const cap = getExpeditionSlotCap();
  exp.members = candidates.slice(0, cap).map((x) => x.id);
  saveState();
  renderExpeditionModal();
  showToast("✨ 已依本日推薦標籤完成最佳編隊（含恆星光環位）！", 2000);
}

function launchExpedition() {
  const exp = ensureExpeditionState();
  if (exp.active) return;
  if (!exp.members.length) {
    showToast("⚠️ 請先選擇至少 1 張出戰卡牌！", 2200);
    return;
  }
  const route = EXPEDITION_ROUTES.find((r) => r.id === exp.selectedRouteId) || EXPEDITION_ROUTES[0];
  exp.active = {
    routeId: route.id,
    startedAt: Date.now(),
    durationMin: route.durationMin,
    speedupMin: 0,
    mascot: exp.mascot,
    members: [...exp.members],
  };
  saveState();
  renderExpeditionModal();
  updateExpeditionLiveUI();
  showToast(`🚀 遠征隊出發前往【${route.name}】囉！答題可加速推進！`, 2800);
}

function claimExpeditionRewards() {
  const exp = ensureExpeditionState();
  const act = exp.active;
  if (!act) return;
  const { done } = getExpeditionProgress(act);
  if (!done) return;

  const route = EXPEDITION_ROUTES.find((r) => r.id === act.routeId) || EXPEDITION_ROUTES[0];
  const est = estimateExpeditionRewards(state, route.id);
  const sum = est.sum;

  const randRange = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const rawCoins = randRange(route.baseCoins[0], route.baseCoins[1]);
  const effMult = 1 + sum.totalEff / 200;
  const tagMult = 1 + sum.synergyBonus + sum.bountyBonus;
  let finalCoins = Math.round(rawCoins * effMult * tagMult);

  let stardustGain = randRange(route.baseShards[0], route.baseShards[1]) * 10;
  if (act.mascot === "u02") stardustGain += 25;

  const doubleChance = Math.min(0.65, sum.totalLuck / 350 + (act.mascot === "u02" ? 0.25 : 0));
  const isDouble = Math.random() < doubleChance;
  if (isDouble) {
    finalCoins *= 2;
    stardustGain *= 2;
  }

  const speedupMin = act.speedupMin || 0;
  state.coins += finalCoins;
  exp.stardust = (exp.stardust || 0) + stardustGain;
  exp.completedCount = (exp.completedCount || 0) + 1;
  exp.active = null;
  saveState();
  render();
  renderExpeditionModal();
  updateExpeditionLiveUI();

  // Populate & open 🏆 Expedition Settlement Result Modal
  const resModal = document.getElementById("exp-result-modal");
  if (resModal) {
    const titleEl = document.getElementById("exp-res-title");
    const dblEl = document.getElementById("exp-res-double-badge");
    const cmpEl = document.getElementById("exp-res-compare");
    const effEl = document.getElementById("exp-res-effort");
    const diaEl = document.getElementById("exp-res-diaries");
    if (titleEl) titleEl.textContent = `🏆 ${route.icon} ${route.name}・戰果結算`;
    if (dblEl) dblEl.hidden = !isDouble;
    if (cmpEl) {
      cmpEl.innerHTML = `
        <div class="exp-res-row"><span>原本預期收益</span><span>🪙 ${est.minCoins}～${est.maxCoins} ・ ✨ ${est.minDust}～${est.maxDust}</span></div>
        <div class="exp-res-row is-actual"><span>實際獲得戰利品</span><span>🪙 +${finalCoins} ・ ✨ +${stardustGain} 星塵</span></div>
      `;
    }
    if (effEl) {
      effEl.textContent =
        speedupMin > 0
          ? `⚡ 因為您的努力答題，本次遠征共加速縮短了 ${speedupMin} 分鐘！`
          : `🌿 隊伍悠閒漫步完成了整趟遠征旅程（下次答題可加速縮短時間喔！）`;
    }
    if (diaEl) {
      if (speedupMin > 0) {
        const log = act.speedupLog && typeof act.speedupLog === "object" ? act.speedupLog : {};
        const entries = Object.entries(log)
          .filter(([, v]) => v && v.min > 0)
          .sort((a, b) => b[1].min - a[1].min)
          .slice(0, 3);
        if (entries.length > 0) {
          diaEl.innerHTML = entries
            .map(([k, v]) => {
              const meta = EXP_SPEEDUP_SOURCE_META[k] || { icon: "⚡", label: "努力答題" };
              return `<div class="exp-res-diary-item">${meta.icon} 因為【${meta.label}】答對了 ${v.count} 次，縮短了 ${v.min} 分鐘！</div>`;
            })
            .join("");
        } else {
          diaEl.innerHTML = `<div class="exp-res-diary-item">⚡ 因為這段期間的努力答題，總共縮短了 ${speedupMin} 分鐘！</div>`;
        }
      } else {
        const diaries = (route.diaries || []).slice(0, 3);
        diaEl.innerHTML = diaries.map((d) => `<div class="exp-res-diary-item">📖 ${escapeHtml(d)}</div>`).join("");
      }
    }
    resModal.hidden = false;
  } else {
    showToast(`🎁 ${route.name}結算完成！獲得 🪙 +${finalCoins}・✨ 萬用星塵 +${stardustGain}！`, 4200);
  }
}

// Bind Expedition UI events
(function bindExpeditionEvents() {
  const modal = document.getElementById("expedition-modal");
  const openBtn = document.getElementById("open-expedition-btn");
  const miniPill = document.getElementById("expedition-mini-pill");
  const closeBtn = document.getElementById("close-expedition-modal");

  const openExp = () => {
    if (modal) modal.hidden = false;
    renderExpeditionModal();
  };
  openBtn?.addEventListener("click", openExp);
  miniPill?.addEventListener("click", openExp);
  closeBtn?.addEventListener("click", () => {
    if (modal) modal.hidden = true;
  });
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.hidden = true;
  });

  document.getElementById("exp-routes-grid")?.addEventListener("click", (e) => {
    const card = e.target.closest("button[data-exp-route]");
    if (!card) return;
    const exp = ensureExpeditionState();
    if (exp.active) return;
    exp.selectedRouteId = card.dataset.expRoute;
    saveState();
    renderExpeditionModal();
  });

  document.getElementById("exp-auto-team-btn")?.addEventListener("click", autoPickRecommendedTeam);
  document.getElementById("exp-launch-btn")?.addEventListener("click", launchExpedition);
  document.getElementById("exp-claim-btn")?.addEventListener("click", claimExpeditionRewards);
  document.getElementById("exp-abort-btn")?.addEventListener("click", () => {
    const exp = ensureExpeditionState();
    if (!exp.active) return;
    if (!confirm("確定要中斷目前的遠征嗎？（中斷後不會獲得本次遠征獎勵）")) return;
    exp.active = null;
    saveState();
    renderExpeditionModal();
    updateExpeditionLiveUI();
    showToast("⛔ 已中斷本次遠征，可重新編隊出發！", 2200);
  });

  document.getElementById("exp-active-avatars")?.addEventListener("click", (e) => {
    const cardEl = e.target.closest("[data-gpub-id]");
    if (cardEl) openPublicGachaPreview(cardEl.dataset.gpubId);
  });

  document.getElementById("exp-slots-row")?.addEventListener("click", (e) => {
    const slot = e.target.closest("[data-remove-card]");
    if (!slot) return;
    const exp = ensureExpeditionState();
    if (exp.active) return;
    const cid = slot.dataset.removeCard;
    if (exp.mascot === cid) exp.mascot = null;
    exp.members = exp.members.filter((id) => id !== cid);
    saveState();
    renderExpeditionModal();
  });

  document.getElementById("exp-card-picker")?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-pick-card]");
    if (!btn) return;
    const exp = ensureExpeditionState();
    const cid = btn.dataset.pickCard;
    if (exp.active) {
      openPublicGachaPreview(cid);
      return;
    }
    if (exp.mascot === cid) {
      exp.mascot = null;
    } else if (exp.members.includes(cid)) {
      exp.members = exp.members.filter((id) => id !== cid);
    } else if (!exp.mascot || cid === "u01" || cid === "u02") {
      exp.mascot = cid;
    } else {
      const cap = getExpeditionSlotCap();
      if (exp.members.length >= cap) {
        showToast(`⚠️ 目前最多派出 ${cap} 張出戰卡（圖鑑達 25 張或答對 300 題解鎖第 4 格）！`, 2400);
        return;
      }
      exp.members.push(cid);
    }
    saveState();
    renderExpeditionModal();
  });

  // Live 5-second ticker for corner mini pill & active expedition progress
  setInterval(() => {
    if (state.expedition?.active) updateExpeditionLiveUI();
  }, 5000);
  setTimeout(() => {
    ensureExpeditionCardsLoaded();
    updateExpeditionLiveUI();
  }, 800);
})();

// ===== v64: Expedition Help, Result Modal & GM Admin Dashboard Controller =====
(function bindV64Modals() {
  // 1. Expedition ? Help Modal
  const helpModal = document.getElementById("exp-help-modal");
  document.getElementById("open-exp-help")?.addEventListener("click", () => {
    if (helpModal) helpModal.hidden = false;
  });
  document.getElementById("close-exp-help")?.addEventListener("click", () => {
    if (helpModal) helpModal.hidden = true;
  });
  helpModal?.addEventListener("click", (e) => {
    if (e.target === helpModal) helpModal.hidden = true;
  });

  // 2. Expedition Settlement Result Modal
  const resModal = document.getElementById("exp-result-modal");
  const closeRes = () => {
    if (resModal) resModal.hidden = true;
  };
  document.getElementById("close-exp-result")?.addEventListener("click", closeRes);
  document.getElementById("exp-res-ok")?.addEventListener("click", closeRes);
  resModal?.addEventListener("click", (e) => {
    if (e.target === resModal) closeRes();
  });

  // 3. GM Admin Dashboard Modal (yles840421@gmail.com only)
  const gmModal = document.getElementById("gm-dashboard-modal");
  const gmBody = document.getElementById("gm-overview-body");

  async function renderGmOverview() {
    if (!gmBody) return;
    gmBody.innerHTML = `<div class="cloud-auth-hint" style="text-align:center;padding:16px;">⏳ 正在讀取全站玩家與互動資料…</div>`;
    try {
      const { profiles, contracts, pks, coops } = await gmLoadOverview();
      const now = Date.now();
      const tk = todayKey();

      const playersHtml = profiles
        .map((p) => {
          const studying = p.studyStatus?.active && now - (p.studyStatus.lastPingAt || p.studyStatus.startedAt || 0) < 60 * 60 * 1000;
          const studyTag = studying ? `<span class="gm-live-tag">📖 伴讀中(${escapeHtml(p.studyStatus.subject || "")})</span>` : "";
          return `
            <div class="gm-row">
              <strong>${escapeHtml(p.displayName || "未命名")}</strong> ${studyTag}
              <span class="gm-meta">🐻Lv.${p.bubuLevel || 1} 🐼Lv.${p.yierLevel || 1}・✅${p.totalCorrect || 0}題・🎴${p.gachaCount || 0}/52</span>
            </div>
          `;
        })
        .join("");

      const contractsHtml = contracts
        .map((c) => {
          const names = Object.values(c.names || {}).join(" × ");
          const rec = c.daily?.[tk];
          const todayInfo = rec ? `今日已作答 (${Object.keys(rec.answers || {}).length}人)` : "今日尚未作答";
          return `<div class="gm-row"><strong>🔥 ${escapeHtml(names || c.id)}</strong><span class="gm-meta">連勝 ${c.streak || 0} 天・${todayInfo}</span></div>`;
        })
        .join("");

      const pkHtml = pks
        .slice(0, 12)
        .map((pk) => {
          return `<div class="gm-row"><strong>⚔️ ${escapeHtml(pk.challengerName || "")} vs ${escapeHtml(pk.opponentName || "")}</strong><span class="gm-meta">${pk.status || ""}・${pk.challengerScore ?? "-"}/${pk.opponentScore ?? "-"}</span></div>`;
        })
        .join("");

      const coopHtml = coops
        .slice(0, 12)
        .map((co) => {
          return `<div class="gm-row"><strong>🤝 ${escapeHtml(co.creatorName || "")} ＋ ${escapeHtml(co.partnerName || "")}</strong><span class="gm-meta">${co.status || ""}・合計 ${co.totalScore ?? "-"}/20</span></div>`;
        })
        .join("");

      gmBody.innerHTML = `
        <div class="gm-section">
          <div class="gm-sec-title">👥 全站玩家總覽（${profiles.length} 人）</div>
          ${playersHtml || '<div class="cloud-auth-hint">尚無玩家資料</div>'}
        </div>
        <div class="gm-section">
          <div class="gm-sec-title">🔥 每日共學契約（${contracts.length} 組）</div>
          ${contractsHtml || '<div class="cloud-auth-hint">尚無共學契約</div>'}
        </div>
        <div class="gm-section">
          <div class="gm-sec-title">⚔️ 近期 PK 賽（${pks.length} 場）</div>
          ${pkHtml || '<div class="cloud-auth-hint">尚無 PK 紀錄</div>'}
        </div>
        <div class="gm-section">
          <div class="gm-sec-title">🤝 近期雙人協力（${coops.length} 場）</div>
          ${coopHtml || '<div class="cloud-auth-hint">尚無協力紀錄</div>'}
        </div>
      `;
    } catch (err) {
      console.error("GM overview error:", err);
      gmBody.innerHTML = `<div class="cloud-auth-hint" style="color:#b91c1c;">⚠️ 讀取失敗：${escapeHtml(err?.message || String(err))}</div>`;
    }
  }

  document.getElementById("open-gm-btn")?.addEventListener("click", () => {
    if (gmModal) gmModal.hidden = false;
    renderGmOverview();
  });
  document.getElementById("close-gm-modal")?.addEventListener("click", () => {
    if (gmModal) gmModal.hidden = true;
  });
  gmModal?.addEventListener("click", (e) => {
    if (e.target === gmModal) gmModal.hidden = true;
  });
  document.getElementById("gm-refresh-btn")?.addEventListener("click", renderGmOverview);

  document.getElementById("gm-reset-contracts-btn")?.addEventListener("click", async () => {
    if (!confirm(`確定要重置全站所有玩家今日（${todayKey()}）的共學契約作答紀錄嗎？`)) return;
    try {
      const cnt = await gmResetTodayContracts(todayKey());
      showToast(`🛡️ 已重置 ${cnt} 組今日共學契約！大家可以重抽 3,657 題司律考古題囉！`, 3400);
      await renderGmOverview();
      if (typeof refreshSocialHub === "function") await refreshSocialHub(false);
    } catch (err) {
      showToast(`⚠️ 重置失敗：${err?.message || err}`, 2800);
    }
  });

  document.getElementById("gm-reset-lucky-btn")?.addEventListener("click", () => {
    state.lastLuckyDate = "";
    saveState();
    render();
    showToast("🧧 已重置本機今日幸運籤！", 2200);
  });

  document.getElementById("gm-finish-exp-btn")?.addEventListener("click", () => {
    const exp = ensureExpeditionState();
    if (!exp.active) {
      showToast("⚠️ 目前沒有進行中的遠征喔！", 2200);
      return;
    }
    const route = (typeof EXPEDITION_ROUTES !== "undefined" ? EXPEDITION_ROUTES : []).find((r) => r.id === exp.active.routeId);
    const totalMin = exp.active.durationMin || route?.durationMin || 60;
    exp.active.startedAt = Date.now() - totalMin * 60000 - 5000;
    saveState();
    if (typeof updateExpeditionLiveUI === "function") updateExpeditionLiveUI();
    if (typeof renderExpeditionModal === "function") renderExpeditionModal();
    showToast("⚡ 已一鍵完成現有遠征！請前往遠征畫面開箱領獎～", 2600);
  });
})();

// v65: GM Manual Update 52-Card Stats from Google Sheet (only runs when GM clicks the button!)
document.getElementById("gm-sync-sheet-btn")?.addEventListener("click", async () => {
  if (!confirm("確定要從雲端試算表手動同步最新的 52 張卡牌數值與光環技能到全站嗎？")) return;
  try {
    showToast("⏳ 正在從試算表讀取最新 52 張卡牌數值…", 2000);
    const csvUrl = "https://docs.google.com/spreadsheets/d/1Q_URrFGCgyMwYfbWy5UuiGQwbSuOnkxopmW7JLXSL5I/export?format=csv";
    let cardsMap = null;
    try {
      const res = await fetch(csvUrl);
      if (res.ok) {
        const text = await res.text();
        const lines = text.split(/\r?\n/).filter((l) => l.trim());
        const parsed = {};
        lines.forEach((line) => {
          const cols = line.split(",").map((s) => s.replace(/^"|"$/g, "").trim());
          const cid = cols[1];
          if (cid && /^[gu]\d+$/.test(cid)) {
            const tags = [cols[6], cols[7]].filter((t) => t && t !== "-");
            parsed[cid] = {
              id: cid,
              rarity: cols[3] || "N",
              char: cols[4] || "",
              name: cols[5] || "",
              tags,
              eff: Math.round(Number(cols[8]) || 10),
              luck: Math.round(Number(cols[10]) || 5),
              skillName: cols[12] || "",
              aura: cols[13] || "",
              recRoute: cols[14] || "",
              battleUltName: cols[15] || "-",
              battleUltDesc: cols[16] || "-",
              debateUltName: cols[17] || "-",
              debateUltDesc: cols[18] || "-",
            };
          }
        });
        if (Object.keys(parsed).length >= 50) cardsMap = parsed;
      }
    } catch {}

    if (!cardsMap) {
      const fallback = await fetch(`data/expedition_cards.json?t=${Date.now()}`);
      if (fallback.ok) cardsMap = await fallback.json();
    }
    if (!cardsMap || !Object.keys(cardsMap).length) throw new Error("無法讀取試算表資料（請確認試算表已設為知道連結者可檢視）");

    await gmSaveExpeditionCardsOverride(cardsMap);
    applyExpeditionCardsOverride(cardsMap);
    showToast(`✅ 已成功同步 ${Object.keys(cardsMap).length} 張卡牌數值與光環技能到全站！`, 3400);
  } catch (err) {
    showToast(`⚠️ 同步失敗：${err?.message || err}`, 3200);
  }
});

// Load GM-pushed card overrides if present (read-only cache, never scans Google Sheets automatically)
setTimeout(async () => {
  const ov = await loadExpeditionCardsOverride();
  if (ov) applyExpeditionCardsOverride(ov);
}, 1200);

// ===== v73: Version Info & Full-Screen Changelog Modal =====
const APP_CHANGELOG = [
  {
    ver: "v82",
    date: "2026-12-30",
    items: [
      "「✍️ 申論」9 大模式全數擴充至完整 8 年（108～115 年《民法與民事訴訟法（一）》）歷屆真題詳解，零遺漏一次上線：",
      "🎭【逆轉法庭】擴充至 24 場攻防庭審（85 回合主張→抗辯→再抗辯）；🔍【爭點雷達】擴充至 16 大題（172 個真爭點與干擾項）",
      "🧩【三段拼圖】擴充至全套 49 小題（376 塊三段論法骨架與陷阱卡）；🩺【紅筆閱卷】擴充至 16 份擬答考卷（110 句、64 處國考地雷）",
      "🔀【變體模擬】擴充至 16 組共 64 道事實微調變體題；🕸️【關係圖譜】擴充至 16 張互動式 SVG 關係圖（88 節點、74 條時序連線，並升級自動寬度防截斷膠囊標籤）",
      "✍️【限時開標】擴充至 16 份 75 分大題演練（135 個細緻採分點 Checklist），加上原本全 8 年的🔥大題盲測與🧠考前閃卡，9 大模式全面齊備",
      "七大申論大廳全面新增「📅 年份篩選（全部／108年～115年）」與通關進度統計，平板與手機切換歷屆年度更流暢",
    ],
  },
  {
    ver: "v81",
    date: "2026-12-29",
    items: [
      "「✍️ 申論」大廳一口氣擴充至完整 9 大全科通用二試模式，全新上線五大模式：",
      "🎭【逆轉法庭（主張→抗辯→再抗辯）】：化身律師與對造展開多回合攻防，每回合從手牌選出最精準的法律攻防武器，內建法感血條、Combo 連擊、52 卡牌大招（提示／刪錯／回血）與戰報法條全文展開",
      "🩺【紅筆閱卷官（擬答抓蟲批改）】：化身心目中的典試委員，逐句審閱考生擬答並用紅筆揪出「法條誤用、要件漏涵攝、計算錯誤、學說實務混淆」，即時對照出題評分要點與正確修訂版",
      "🔀【變體題模擬器（改一個事實會怎樣？）】：鎖定 109 年國考經典原題，每次微調 1 個關鍵事實（例如靠行改借牌、拋棄改僅免除、過失比例變動等共 8 題），專治死背擬答、訓練看穿要件翻轉的實戰反應",
      "🕸️【案情關係圖譜（人物／時間軸填空）】：以互動式 SVG 視覺化呈現複雜多角法律關係與時序箭頭，逐一補齊空白節點與法律效果標籤，練就考場 30 秒畫出關係圖的真功夫",
      "🧠【考前防遺忘閃卡（Anki 間隔重複）】：自動收割《司律二試題庫》全部 49 道實務 vs 學說與爭點（未來擴充科目自動同步加入），支援「忘記／模糊／秒答」間隔排程、科目篩選與正面反面點擊法條全文展開",
    ],
  },
  {
    ver: "v80",
    date: "2026-12-29",
    items: [
      "「✍️ 申論」大廳全新推出第四款全科通用二試模式：【✍️ 10 分鐘限時開標＋採分點 Checklist】（首批收錄 109 年民法第一、二大題）",
      "支援分小題快速寫下開標、條號與核心涵攝（自動保存上次開標草稿），專注卡延長計時、靈感卡可偷看必寫條文關鍵字，超時不強制交卷僅扣 10% 評分",
      "交卷後採左右對照自評：每個採分點支援三段評分（未寫 0 分／部分寫到半數分／完整寫到滿分），結算即時列出漏寫補強清單、標準開標範本與點擊法條展開全文",
    ],
  },
  {
    ver: "v79",
    date: "2026-12-29",
    items: [
      "「✍️ 申論」大廳全新推出第三款二試模式：【🧩 三段論法拼圖（申論骨架組裝）】，首批精細手作 109 年民法（一）全套 6 小題",
      "玩家免打字即可將論述積木依「開標 → 大前提 → 涵攝 → 結論」排序組裝，並把邏輯陷阱卡丟入「🗑️ 剔除區」",
      "完整支援 52 張卡牌智囊連動（靈感自動鎖定第 1 層開標、幸運預警陷阱卡、專注延長計時、療癒免費校對一次），且嚴格維持「超時不跳題（僅扣 10% 評分）」原則與法條點擊展開全文",
    ],
  },
  {
    ver: "v78",
    date: "2026-12-29",
    items: [
      "主畫面新增獨立「✍️ 申論」按鈕，將所有二試申論訓練遊戲集中整合（「⚖️ 法庭」回歸一試 15 科專用）",
      "全新推出「🔍 爭點雷達（審題抓爭點）」模式（首批收錄 109 年民法第一、二大題），支援 52 張卡牌智囊加成（專注加時、幸運金框提示、靈感排除干擾項）",
      "嚴格落實「超時不跳題」設計原則：倒數歸零僅扣 10% 評分，玩家仍可從容作答完畢並檢視標準開標大綱與點擊展開法條全文",
    ],
  },
  {
    ver: "v77",
    date: "2026-12-29",
    items: [
      "二試盲測批改頁新增「✍️ 依你作答拼湊的『管見以為』論述」，逐句診斷哪段能自圓其說、哪段邏輯有誤",
      "支援獨立爭點分點給分（半對機制）：即使結論走錯路線，單一爭點若完整符合學說或實務見解仍給部分分數",
      "請求權基礎改為分條比例計分並逐條展開必寫／不適用理由（所有法條皆可點擊展開全文）",
      "精細手作完成 108～115 年全 8 年《民法與民事訴訟法（一）》共 49 道小題＋16 題完整大題（全數含實務 vs 學說忠實併陳與管見以為），並同步更新 Google 試算表總表",
    ],
  },
  {
    ver: "v76",
    date: "2026-12-29",
    items: [
      "二試「完整大題實戰」升級為【盲測不破梗＋不卡關】模式：作答過程完全不顯示對錯，選完直接進下一步，最後一次展開逐層批改診斷表",
      "實作【多路線邏輯一貫評分】：實務派（路線 A）與學說派（路線 B）皆為合法路線，只要後續請求權與爭點理由與所選立場前後一貫即可拿滿分",
      "109 年《民法與民事訴訟法（一）》全套 6 小題全面升級為雙路線邏輯推演，並同步更新 Google 試算表總表",
    ],
  },
  {
    ver: "v75",
    date: "2026-12-29",
    items: [
      "二試「📜 完整大題實戰」全面改版為【4 步驟不破梗層層推演】：Step 1 結論立場 → Step 2 請求權基礎複選 → Step 3 各爭點是／否與理由涵攝 → Step 4 完整詳解整理",
      "精細手作 109 年《民法與民事訴訟法（一）》全套 6 小題示範關卡，並同步更新 Google 試算表總表",
      "全面接通二試詳解的「點擊法條展開全文」功能（法條標籤與推論脈絡文字中的法條皆可點擊展開）",
    ],
  },
  {
    ver: "v74",
    date: "2026-12-29",
    items: [
      "設定視窗（⚙️）升級平板與網頁寬螢幕全畫面展開",
      "完整收錄 108～115 年共 8 年《民法與民事訴訟法（一）》歷屆二試考題與詳解（46 道小題拆解＋16 題完整大題實戰）",
      "二試大廳新增「科目 → 年份」雙層篩選，並建立多工作表 Google 試算表總表供後續各科擴充",
    ],
  },
  {
    ver: "v73",
    date: "2026-12-29",
    items: [
      "設定頁新增「目前版本顯示」與全螢幕版本更新紀錄視窗",
      "二試大辯論移除示範範例題，完整保留 109 年民法與民訴（一）全套國考題",
      "二試大辯論倒數延長至 25 秒（含專注加成最高 33 秒），且超時不再自動跳題，改為評分扣分標準",
      "新增「📜 完整大題實戰模式」：左側固定閱讀完整冗長原題，右側依序完成 (一)→(二)→(三) 連環解題與 75 分模擬結算",
    ],
  },
  {
    ver: "v72",
    date: "2026-12-29",
    items: [
      "修正平板與網頁寬螢幕下法庭彈窗被 480px 上限擠壓的排版問題",
    ],
  },
  {
    ver: "v71",
    date: "2026-12-29",
    items: [
      "一試與二試法庭遊戲全面升級寬螢幕雙欄舞台（左側對戰、右側即時展示 4 張上場卡牌與大招）",
      "完整收錄 109 年《民法與民事訴訟法（一）》6 小題詳解脈絡與精確算式",
    ],
  },
  {
    ver: "v70",
    date: "2026-12-29",
    items: [
      "全新推出「🔥 二試：實務 vs 學說大辯論」雙階段遊戲引擎（論據歸類＋本文見解邏輯一貫涵攝＋司法院一鍵查案號）",
      "5 張 SSR 與 2 張 UR 新增專屬大辯論主動大招，並同步更新至 Google 試算表",
    ],
  },
  {
    ver: "v69",
    date: "2026-12-28",
    items: [
      "全新推出「⚖️ 一試：15 科法庭攻防即時分流對決」（150 張易混淆案件事實卡）",
      "通關獎勵改為發放熊幣＋現有日常答題輔助道具",
    ],
  },
  {
    ver: "v68",
    date: "2026-12-28",
    items: [
      "實作「單機待機鎖定＋一鍵無縫接管」機制，免重登 Google 即可安全切換雙機不互蓋",
      "徹底修復開機飽食度衰減誤改時間戳導致舊機覆蓋新機的漏洞",
    ],
  },
  {
    ver: "v67",
    date: "2026-12-28",
    items: [
      "新增秘境研習與跨夜遠征動態 WebP 背景",
      "遠征結算下方框框改為顯示真實答題加速來源明細（日常互動／協力／PK／共學契約／錯題複習）",
    ],
  },
];

(function bindChangelogModal() {
  const openBtn = document.getElementById("open-changelog-btn");
  const modal = document.getElementById("changelog-modal");
  const closeBtn = document.getElementById("close-changelog-modal");
  const body = document.getElementById("changelog-list-body");
  const verLabel = document.getElementById("app-version-label");
  if (verLabel && APP_CHANGELOG[0]) verLabel.textContent = APP_CHANGELOG[0].ver;

  openBtn?.addEventListener("click", () => {
    if (!modal || !body) return;
    body.innerHTML = APP_CHANGELOG.map(
      (c, idx) => `
      <div class="cl-card${idx === 0 ? " is-latest" : ""}">
        <div class="cl-head">
          <span class="cl-ver">${c.ver}${idx === 0 ? "（目前版本）" : ""}</span>
          <span class="cl-date">${c.date}</span>
        </div>
        <ul class="cl-items">${c.items.map((it) => `<li>${it}</li>`).join("")}</ul>
      </div>`
    ).join("");
    modal.hidden = false;
  });
  closeBtn?.addEventListener("click", () => {
    if (modal) modal.hidden = true;
  });
})();
