import { PixelTheater, SCENARIOS } from "./pixel_theater.js?v=12";
import { ACHIEVEMENTS, ACH_CATEGORIES } from "./achievements.js?v=14";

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
  { grade: "🌟 上榜大吉", coins: 50, quote: "今天手感發燙！考點法條一眼就看穿，布布與一二替你歡呼！" },
  { grade: "✨ 法學大吉", coins: 40, quote: "構成要件與實務見解全都清晰無比，適合來場 60 秒閃電戰！" },
  { grade: "🍀 順心吉", coins: 30, quote: "穩紮穩打就是最強的實力，記得帶布布和一二去約會放鬆喔！" },
  { grade: "🌸 小確幸吉", coins: 25, quote: "答錯一兩題沒關係，收進錯題本就是多賺一分上榜實力！" },
];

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
    lastUpdated: now,
    lastDecayAt: now,
    lastLuckyDate: "",
    blitzBest: 0,
    mistakes: [],
    claimedAchievements: [],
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

function saveState() {
  state.lastUpdated = Date.now();
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors (e.g. Safari private mode / quota) so gameplay never stalls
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
  saveState();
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

function showDailyState(idx = currentDailyIdx) {
  isBusyAction = false;
  currentDailyIdx = idx % DAILY_STATES.length;
  const daily = DAILY_STATES[currentDailyIdx];
  const meta = PET_META[state.activePet];
  const lines = daily.lines(meta.name);
  const fallbackLine = lines[Math.floor(Math.random() * lines.length)];

  el.activityBadge.textContent = daily.badge;
  el.petImg.src = meta.images[daily.key];
  setDialogue(el.speechBubble, pickDialogue(state.activePet, fallbackLine));
}

function startDailyLoop() {
  if (dailyTimer) clearInterval(dailyTimer);
  dailyTimer = setInterval(() => {
    if (activeTab === "pet" && !isBusyAction && el.quizModal.hidden && el.mealModal.hidden && el.shopModal.hidden) {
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
    setPetActionPose(meal.key, `${meal.emoji} 大口進食中`, meal.eatLine(name), 6000);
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

function renderHub() {
  const drawnToday = state.lastLuckyDate === todayKey();
  el.drawLuckyBtn.disabled = drawnToday;
  el.drawLuckyBtn.textContent = drawnToday ? "今日已抽" : "抽今日運勢";
  el.luckyStatus.textContent = drawnToday
    ? "今天已經領過好運金幣囉，明天再來抽！"
    : "今天還沒抽籤喔！免費抽運勢領金幣";

  el.blitzBest.textContent = state.blitzBest;
  el.mistakeCount.textContent = state.mistakes.length;
  el.practiceMistakeBtn.disabled = state.mistakes.length === 0;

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
  el.hubDot.hidden = !(claimableList.length > 0 || !drawnToday);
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
  saveState();
  if (poseTimer) clearTimeout(poseTimer);
  showDailyState(currentDailyIdx);
  render();
}

function pickQuestion(fromMistakes = false) {
  if (fromMistakes && state.mistakes.length > 0) {
    const mId = state.mistakes[Math.floor(Math.random() * state.mistakes.length)];
    const found = questions.find((q) => q.id === mId);
    if (found) return found;
  }
  const pool =
    state.subjectFilter === "ALL"
      ? questions
      : questions.filter((q) => q.subject === state.subjectFilter);
  const source = pool.length > 0 ? pool : questions;
  return source[Math.floor(Math.random() * source.length)];
}

function renderQuestionInModal(q, goalText, isBlitz = false) {
  const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }

  currentQuiz.question = q;
  currentQuiz.options = indexed;
  currentQuiz.answered = false;

  el.quizSubject.textContent = q.subject;
  el.quizGoal.textContent = goalText;
  el.blitzTimer.hidden = !isBlitz;
  el.quizQuestion.textContent = q.question;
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
      const data = await fetchQuestionsOnce("data/questions.json");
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
  if (questions.length === 0) {
    el.quizSubject.textContent = "載入中";
    el.quizGoal.textContent = goalText;
    el.blitzTimer.hidden = true;
    el.quizQuestion.textContent = "正在準備司律題目，請稍候...";
    el.quizFeedback.hidden = true;
    el.quizOptions.innerHTML = `<div class="quiz-loading"><div class="quiz-spinner"></div><span>題庫下載中，馬上就好！</span></div>`;
    el.quizModal.hidden = false;

    await ensureQuestionsLoaded();
    if (reqId !== quizRequestToken || el.quizModal.hidden) return;
    if (usingFallbackQuestions) {
      showToast("網路較慢，先切換離線精選題庫讓你繼續玩！");
    }
  } else if (usingFallbackQuestions) {
    // Try upgrading back to the full 1028-question bank silently in the background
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
    step: 1,
    totalSteps: 1,
    won: false,
    blitzScore: 0,
    blitzLeft: 60,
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
  const reward = Math.min(150, score * 10);
  const isNewRecord = score > state.blitzBest;
  if (isNewRecord) state.blitzBest = score;
  state.coins += reward;
  saveState();
  render();

  currentQuiz.answered = true;
  currentQuiz.blitzEnded = true;
  Array.from(el.quizOptions.querySelectorAll(".option-btn")).forEach((b) => (b.disabled = true));
  el.feedbackTitle.textContent = isNewRecord
    ? `🏆 時間到！新紀錄 ${score} 題，獲得 🪙 +${reward}！`
    : `⚡ 時間到！本局答對 ${score} 題，獲得 🪙 +${reward}！`;
  el.feedbackTitle.style.color = "#1D6E42";
  el.feedbackNote.textContent = "布布與一二都被你的超快手速嚇到了！";
  el.quizContinue.textContent = "領取獎勵並返回";
  el.quizFeedback.hidden = false;
}

function recordMistake(qId) {
  if (!state.mistakes.includes(qId)) {
    state.mistakes.push(qId);
  }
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

  // Blitz rapid-fire handling
  if (currentQuiz.actionKey === "blitz") {
    if (chosen.isCorrect) {
      currentQuiz.blitzScore += 1;
      state.totalCorrect += 1;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      const sub = currentQuiz.question.subject;
      state.stats.subjectCorrect[sub] = (state.stats.subjectCorrect[sub] || 0) + 1;
    } else {
      state.streak = 0;
      recordMistake(currentQuiz.question.id);
    }
    saveState();
    setTimeout(() => {
      if (currentQuiz && currentQuiz.actionKey === "blitz" && !currentQuiz.blitzEnded && currentQuiz.blitzLeft > 0) {
        const nextQ = pickQuestion(false);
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
      const cUp = addXp(state.couple, 35);
      if (!state.couple.memories.includes(picked.id)) {
        state.couple.memories.push(picked.id);
      }
      state.coins += 30;
      for (const k of ["bubu", "yier"]) {
        state.pets[k].mood = clamp(state.pets[k].mood + 12);
        state.pets[k].affection = clamp((state.pets[k].affection ?? 75) + 15);
      }
      if (newlyUnlockedHD) {
        el.feedbackTitle.textContent = `🎉 雙熊好感上升！解鎖高畫質相處「${newlyUnlockedHD.title}」＋🪙+30！`;
      } else {
        el.feedbackTitle.textContent = cUp
          ? `💕 解鎖「${picked.title}」！甜蜜升級＋🪙+30！`
          : `💕 互動成功！解鎖「${picked.title}」＋🪙+30！`;
      }
      el.feedbackTitle.style.color = "#C93B6B";
      el.quizContinue.textContent = "去看布布與一二互動 💕";
    } else if (currentQuiz.actionKey === "mistake") {
      currentQuiz.won = true;
      state.mistakes = state.mistakes.filter((id) => id !== currentQuiz.question.id);
      state.stats.mistakesFixed = (state.stats.mistakesFixed || 0) + 1;
      state.coins += 20;
      el.feedbackTitle.textContent = "🎉 雪恥成功！已移出錯題本，獲得 🪙 +20！";
      el.feedbackTitle.style.color = "#1D6E42";
      el.quizContinue.textContent = "太棒了！返回";
    } else {
      currentQuiz.won = true;
      const bonusCoin = state.streak >= 3 ? 5 : 0;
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
      const affGain = currentQuiz.actionKey === "meal" ? 10 : currentQuiz.actionKey === "play" ? 12 : 14;
      pet.affection = clamp((pet.affection ?? 75) + affGain);
      const leveledUp = addXp(pet, reward.xp);
      state.coins += reward.coins + bonusCoin;

      el.feedbackTitle.textContent = leveledUp
        ? `🎉 答對了！金幣 +${reward.coins + bonusCoin}，而且升級啦！`
        : `✅ 答對了！好感 +${affGain}・金幣 +${reward.coins + bonusCoin}${bonusCoin ? "（連勝加成！）" : ""}`;
      el.feedbackTitle.style.color = "#1D6E42";
      el.quizContinue.textContent = "太棒了！回去看小熊";
    }
  } else {
    currentQuiz.won = false;
    state.streak = 0;
    state.coins += 3;
    recordMistake(currentQuiz.question.id);
    el.feedbackTitle.textContent = "💡 已自動收錄至錯題本！送你鼓勵金幣 +3";
    el.feedbackTitle.style.color = "#A62639";
    el.quizContinue.textContent = "記起來了，返回";
  }

  el.feedbackNote.textContent = currentQuiz.question.note || "繼續加油，下一題一定會對！";
  el.quizFeedback.hidden = false;
  saveState();
  render();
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

function openSettingsModal() {
  if (questions.length === 0) {
    ensureQuestionsLoaded().then(() => {
      if (!el.settingsModal.hidden) openSettingsModal();
    });
  }
  const subjects = ["ALL", ...new Set(questions.map((q) => q.subject))];
  el.subjectChips.innerHTML = "";
  for (const sub of subjects) {
    const btn = document.createElement("button");
    btn.type = "button";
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

if (el.drawLuckyBtn) {
  el.drawLuckyBtn.addEventListener("click", () => {
    if (state.lastLuckyDate === todayKey()) return;
    const f = LUCKY_FORTUNES[Math.floor(Math.random() * LUCKY_FORTUNES.length)];
    state.lastLuckyDate = todayKey();
    state.stats.luckyDraws = (state.stats.luckyDraws || 0) + 1;
    state.coins += f.coins;
    saveState();
    el.luckyResult.innerHTML = `<strong>${f.grade}（免費獲得 🪙 +${f.coins}）</strong><br/>${f.quote}`;
    el.luckyResult.hidden = false;
    render();
  });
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
      showToast(`🎉 已一次領取全部成就獎勵 🪙 +${added}！`);
    }
  });
}

if (el.startBlitzBtn) el.startBlitzBtn.addEventListener("click", () => openQuiz("blitz"));
if (el.practiceMistakeBtn) el.practiceMistakeBtn.addEventListener("click", () => openQuiz("mistake"));

if (el.openShop) el.openShop.addEventListener("click", openShopModal);
if (el.closeShop) el.closeShop.addEventListener("click", () => (el.shopModal.hidden = true));
if (el.closeQuiz) el.closeQuiz.addEventListener("click", closeQuizModal);
if (el.quizContinue) el.quizContinue.addEventListener("click", handleQuizContinue);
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

[el.mealModal, el.quizModal, el.shopModal, el.settingsModal].forEach((modal) => {
  if (!modal) return;
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      if (modal === el.quizModal) closeQuizModal();
      else modal.hidden = true;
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

async function init() {
  initTouchFeedback();
  applyTimeDecay();
  if (el.pixelCanvas) {
    theater = new PixelTheater(el.pixelCanvas);
    lockDateTheater();
  }
  render();
  showDailyState(currentDailyIdx);
  startDailyLoop();
  startDecayLoop();

  // Load questions independently from dialogues so slow/failed dialogues never block quizzes
  ensureQuestionsLoaded();
  loadDialogues();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}

init();
