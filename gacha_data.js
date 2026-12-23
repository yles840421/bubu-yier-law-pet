// 10 Quiz Power-Up Props + 50 Taiwan Bar Law Exam Gacha Collectible Cards (Bubu & Yier)

export const GACHA_COST = 200;
export const GACHA_TEN_COST = 1800;
export const GACHA_PITY_LIMIT = 10;
export const MAX_CARD_RANK = 15; // 1..5: ⭐1~5, 6..10: 💎1~5, 11..15: 💖1~5

// Total copies -> Rank tier (1 copy = base unlock rank 0; each duplicate promotes 1 tier up to rank 15)
export function getCardRank(count) {
  const n = Math.max(0, Number(count) || 0);
  if (n <= 1) return 0;
  return Math.min(MAX_CARD_RANK, n - 1);
}

export function getRankInfo(rank) {
  const r = Math.max(0, Math.min(MAX_CARD_RANK, Number(rank) || 0));
  if (r === 0) {
    return {
      rank: 0,
      stage: "base",
      level: 0,
      symbol: "☆",
      icons: "",
      label: "初解鎖",
      shortLabel: "初解鎖",
      isMax: false,
      neededCopies: 1,
    };
  }
  if (r <= 5) {
    return {
      rank: r,
      stage: "star",
      level: r,
      symbol: "⭐",
      icons: "⭐".repeat(r),
      label: `⭐ ${r}星`,
      shortLabel: `⭐${r}`,
      isMax: false,
      neededCopies: r + 1,
    };
  }
  if (r <= 10) {
    const lv = r - 5;
    return {
      rank: r,
      stage: "diamond",
      level: lv,
      symbol: "💎",
      icons: "💎".repeat(lv),
      label: `💎 ${lv}鑽`,
      shortLabel: `💎${lv}`,
      isMax: false,
      neededCopies: r + 1,
    };
  }
  const lv = r - 10;
  return {
    rank: r,
    stage: "heart",
    level: lv,
    symbol: "💖",
    icons: "💖".repeat(lv),
    label: `💖 ${lv}心${lv === 5 ? " MAX" : ""}`,
    shortLabel: `💖${lv}`,
    isMax: lv === 5,
    neededCopies: r + 1,
  };
}

export const RARITY_META = {
  N: {
    key: "N",
    label: "N 普通",
    rate: 0.52,
    dupPoints: 20,
    exchangeCost: 60,
    color: "#8D6E63",
    bg: "linear-gradient(135deg, #FFFDF9 0%, #F6EDE2 100%)",
    border: "#DFCBB5",
  },
  R: {
    key: "R",
    label: "R 稀有",
    rate: 0.30,
    dupPoints: 40,
    exchangeCost: 120,
    color: "#2B6CB0",
    bg: "linear-gradient(135deg, #F0F8FF 0%, #D9ECFF 100%)",
    border: "#90CDF4",
  },
  SR: {
    key: "SR",
    label: "SR 超稀有",
    rate: 0.14,
    dupPoints: 80,
    exchangeCost: 240,
    color: "#7B3FE4",
    bg: "linear-gradient(135deg, #FAF5FF 0%, #E9D8FD 100%)",
    border: "#C4A1FF",
  },
  SSR: {
    key: "SSR",
    label: "SSR 傳說",
    rate: 0.04,
    dupPoints: 160,
    exchangeCost: 400,
    color: "#B7791F",
    bg: "linear-gradient(135deg, #FFFBEB 0%, #FFE49E 50%, #FFD6E8 100%)",
    border: "#F6AD55",
  },
};

export const QUIZ_PROPS = [
  {
    id: "cut1",
    icon: "🖍️",
    name: "螢光排雷筆",
    shortName: "刪1錯項",
    price: 15,
    desc: "立刻劃掉 1 個錯誤選項，考場最親民的排雷小幫手。",
    tag: "🖍️ -1錯項",
  },
  {
    id: "hint",
    icon: "🔍",
    name: "法條透視鏡",
    shortName: "法條提示",
    price: 20,
    desc: "作答前偷看本題法典解析關鍵線索（已遮蔽直接答案字眼）。",
    tag: "🔍 透視",
  },
  {
    id: "swap",
    icon: "🔄",
    name: "換題轉運籤",
    shortName: "換一題",
    price: 20,
    desc: "遇到冷門考點？不扣連勝也不進錯題本，立刻重抽一題！",
    tag: "🔄 換題",
  },
  {
    id: "cut2",
    icon: "✂️",
    name: "刪去法剪刀",
    shortName: "刪2錯項",
    price: 25,
    desc: "直接剪掉 2 個錯誤選項，瞬間變 50/50 二選一！",
    tag: "✂️ 50/50",
  },
  {
    id: "double_coin",
    icon: "💰",
    name: "熊幣翻倍券",
    shortName: "熊幣×2",
    price: 30,
    desc: "本題答對後獲得的所有熊幣獎勵直接翻倍（×2）！",
    tag: "💰 熊幣×2",
  },
  {
    id: "double_xp",
    icon: "🌟",
    name: "雙倍成長藥水",
    shortName: "經驗好感×2",
    price: 30,
    desc: "本題答對後寵物經驗值、好感度或雙熊甜蜜度獎勵翻倍！",
    tag: "🌟 成長×2",
  },
  {
    id: "shield",
    icon: "🛡️",
    name: "連勝守護盾",
    shortName: "連勝護盾",
    price: 35,
    desc: "本題就算不小心答錯，也能完整保住你的連勝紀錄不斷線！",
    tag: "🛡️ 護盾",
  },
  {
    id: "second_chance",
    icon: "💫",
    name: "律師上訴券",
    shortName: "答錯重選",
    price: 40,
    desc: "獲得一次「上訴發回更審」機會：點到錯項可撤銷再重選一次！",
    tag: "💫 上訴機會",
  },
  {
    id: "blitz_time",
    icon: "⏳",
    name: "閃電加時沙漏",
    shortName: "閃電+15s",
    price: 40,
    blitzOnly: true,
    desc: "專為 60 秒閃電戰設計，使用後倒數計時立刻 +15 秒！",
    tag: "⏳ +15s",
  },
  {
    id: "auto_pass",
    icon: "⚖️",
    name: "大法官免死金牌",
    shortName: "鎖定正解",
    price: 80,
    desc: "終極神級外掛！直接用金光標記出本題唯一正確答案！",
    tag: "⚖️ 正解顯現",
  },
];

// Set of card IDs whose generated art files exist in assets/gacha/<id>.webp
// Once the user supplies the 50 generated images, we convert them to assets/gacha/g01.webp..g50.webp and populate this Set.
export const READY_GACHA_ART = new Set([
  "g01", "g02", "g03", "g04", "g05", "g06",
  "g46", "g47", "g48", "g49", "g50",
]);

// Character fidelity anchor phrases (matching user's exact reference sheet: NO nose, NO vertical nose line, Bubu uniform brown face with NO light muzzle patch)
const BUBU_SPEC =
  "Bubu (chubby cute round warm milk-tea brown chibi bear with small round brown ears, completely uniform solid warm brown face with NO lighter muzzle patch, NO nose, NO vertical nose line, two small round dark-brown dot eyes, soft warm peach-apricot circular blush cheeks, tiny curved 'w' cat-like smile, bold dark-brown outlines)";
const YIER_SPEC =
  "Yier (chubby cute round pure-white chibi panda bear with two small solid dark-brown round ears, completely pure white face with NO dark eye patches, NO nose, NO vertical nose line, two small round dark-brown dot eyes, soft pink circular blush cheeks, tiny curved 'w' cat-like smile, dark-brown bow-tie collar around neck, tiny dark-brown paws, bold dark-brown outlines)";
const STYLE_N =
  "Cute Japanese-Taiwanese kawaii chibi collectible trading card illustration, clean dark-brown lineart, soft warm pastel shading, cozy minimal background, centered vertical 3:4 composition, high resolution, NO text, NO letters, NO watermark.";
const STYLE_R =
  "Cute Japanese-Taiwanese kawaii chibi collectible trading card illustration, clean dark-brown lineart, rich vibrant pastel illustration with detailed cozy environment and glowing highlights, centered vertical 3:4 composition, high resolution, NO text, NO letters, NO watermark.";
const STYLE_SR =
  "Premium kawaii chibi collectible trading card illustration, clean dark-brown lineart, cinematic warm dramatic lighting, floating magic sparkles and bokeh, richly detailed legal-themed background, centered vertical 3:4 composition, masterpiece quality, NO text, NO letters, NO watermark.";
const STYLE_SSR =
  "Ultra-rare SSR legendary kawaii chibi collectible trading card illustration, clean dark-brown lineart, breathtaking radiant golden aura, floating golden dust, glowing law scales and cherry blossoms or starlight halo, epic majestic composition, centered vertical 3:4 framing, masterpiece quality, NO text, NO letters, NO watermark.";

function makePrompt(who, rarity, sceneEn) {
  const charDesc =
    who === "布布"
      ? BUBU_SPEC
      : who === "一二"
      ? YIER_SPEC
      : `${BUBU_SPEC} and ${YIER_SPEC}`;
  const style =
    rarity === "SSR" ? STYLE_SSR : rarity === "SR" ? STYLE_SR : rarity === "R" ? STYLE_R : STYLE_N;
  return `${charDesc}. Scene: ${sceneEn} Strictly keep both bears' faces faithful with NO nose, NO vertical nose line, and NO light muzzle patch on Bubu. ${style}`;
}

const RAW_CARDS = [
  // ==================== N 普通卡 (20張：日常法學生篇) ====================
  {
    id: "g01", rarity: "N", who: "布布", emoji: "📕",
    name: "初次翻開六法的布布",
    quote: "「這本紅皮書比我還厚耶…先從第 1 條開始看！」",
    sceneZh: "布布坐在木頭書桌前，雙手捧著一本比身體還厚的紅色精裝大法典，眼神充滿好奇與幹勁，背景是溫暖米色書房。",
    sceneEn: "Bubu sitting at a wooden desk holding a giant thick red hardcover law code book bigger than his torso, looking curious and determined in a cozy warm beige study room.",
  },
  {
    id: "g02", rarity: "N", who: "一二", emoji: "🖍️",
    name: "螢光筆畫滿整頁的一二",
    quote: "「全部都是考點！整頁畫成彩虹色就不會漏看了～」",
    sceneZh: "一二開心地一手拿黃色螢光筆、一手拿粉紅螢光筆，面前打開的法條書整頁畫滿彩色螢光線條，桌上散落彩色便利貼。",
    sceneEn: "Yier happily holding a yellow highlighter in one paw and a pink highlighter in the other, in front of an open textbook completely covered in colorful rainbow highlights and sticky notes on a desk.",
  },
  {
    id: "g03", rarity: "N", who: "布布", emoji: "☕",
    name: "早八冰美式續命布布",
    quote: "「早八民總課，沒有這杯特大冰美式會失去行為能力…」",
    sceneZh: "布布迷迷糊糊地抱著一杯超大杯冰美式咖啡吸管喝著，桌上擺著法學講義，背後透出清晨柔和陽光。",
    sceneEn: "Sleepy Bubu hugging an oversized iced Americano coffee cup and sipping through a straw, law lecture notes on the desk, soft morning sunlight through a window behind.",
  },
  {
    id: "g04", rarity: "N", who: "一二", emoji: "🔖",
    name: "標籤貼成刺蝟的一二",
    quote: "「每張彩色標籤都是我珍貴的記憶碎片✨」",
    sceneZh: "一二驕傲地高舉一本側邊貼滿密密麻麻彩虹便利標籤紙的法典，書本膨脹得像可愛刺蝟，周圍飄著閃亮小星星。",
    sceneEn: "Yier proudly holding up a thick law book whose edges are packed with dozens of colorful rainbow index tabs sticking out like a fluffy hedgehog, tiny sparkles around.",
  },
  {
    id: "g05", rarity: "N", who: "布布", emoji: "🎧",
    name: "耳機循環函授的布布",
    quote: "「二倍速聽課！老師的聲音已經刻進 DNA 裡了！」",
    sceneZh: "布布戴著大大的白色耳罩式耳機，盯著平板電腦裡的線上課程畫面，一手拿筆點頭記筆記，畫面飄著音符小圖示。",
    sceneEn: "Bubu wearing big cute white over-ear headphones, watching a tablet screen at a desk while taking notes with a pen, tiny musical and study icons floating nearby.",
  },
  {
    id: "g06", rarity: "N", who: "一二", emoji: "🍡",
    name: "K書中心偷吃麻糬的一二",
    quote: "「輕輕咬一口…沒有發出聲音就不算違反閱覽室規則吧？」",
    sceneZh: "一二坐在書桌隔板裡，腮幫子鼓鼓的雙手捧著一串粉白綠三色糰子偷吃，眼神心虛又可愛，旁邊放著法條筆記本。",
    sceneEn: "Yier sitting inside a cozy wooden study carrel with puffy cheeks, sneaking a bite of pastel pink-white-green dango skewers with both paws, looking adorably guilty beside an open notebook.",
  },
  {
    id: "g07", rarity: "N", who: "布布", emoji: "📝",
    name: "默寫法條卡關的布布",
    quote: "「民法 184 條…因故意或過失…下一句突然消滅時效完成了！」",
    sceneZh: "布布咬著鉛筆尾端歪頭苦思，頭頂飄出問號與小烏雲，桌上的筆記本畫了幾個小塗鴉，表情呆萌。",
    sceneEn: "Bubu tilting his head and thinking hard while holding a pencil near his chin, cute question marks and a tiny doodle cloud floating above his head, open notebook on desk.",
  },
  {
    id: "g08", rarity: "N", who: "一二", emoji: "🎒",
    name: "背著磚塊六法通勤的一二",
    quote: "「法律系不用去健身房，每天背書包就練出二頭肌💪」",
    sceneZh: "一二背著鼓鼓的帆布大後背包走在人行道上，背包拉鍊裡露出好幾本厚重法典的書角，一二微微流汗但元氣滿滿。",
    sceneEn: "Yier walking energetically on a sunny sidewalk wearing a huge stuffed canvas backpack overflowing with thick hardcover law books poking out the top, a cute tiny sweat drop.",
  },
  {
    id: "g09", rarity: "N", who: "布布", emoji: "🧋",
    name: "全糖珍奶補腦布布",
    quote: "「念民訴太燒腦，大腦依法請求給付全糖珍珠奶茶一杯！」",
    sceneZh: "布布雙手開心地捧著一杯滿滿黑糖珍珠的奶茶大口吸，頭上冒出幸福愛心與閃亮星星，背景是溫馨粉橘色。",
    sceneEn: "Bubu joyfully hugging and sipping a big cup of brown sugar bubble milk tea with lots of tapioca pearls, tiny happy hearts and stars floating around on a warm pastel peach background.",
  },
  {
    id: "g10", rarity: "N", who: "一二", emoji: "⏰",
    name: "番茄鐘倒數專注的一二",
    quote: "「再撐 25 分鐘就可以滑手機 5 分鐘…加油一二！」",
    sceneZh: "一二坐在書桌前盯著一顆超可愛的紅色番茄造型計時器，雙手握拳替自己加油，桌上擺著整齊文具與筆袋。",
    sceneEn: "Yier sitting attentively at a desk staring at an adorable red tomato-shaped kitchen timer, pumping both tiny fists in encouragement, neat pastel stationery beside.",
  },
  {
    id: "g11", rarity: "N", who: "布布", emoji: "🍜",
    name: "圖書館外嗑泡麵的布布",
    quote: "「念完刑總來碗熱湯麵，這就是考生的最高確幸🍜」",
    sceneZh: "布布坐在戶外木椅上，用筷子夾起冒著熱氣的泡麵，旁邊放著剛蓋上的六法全書，表情超滿足。",
    sceneEn: "Bubu sitting on a cozy bench happily lifting steaming noodles with chopsticks from a cute cup noodle bowl, closed law book resting next to him, warm evening glow.",
  },
  {
    id: "g12", rarity: "N", who: "一二", emoji: "🐾",
    name: "貼滿勵志紙條的書桌一二",
    quote: "「今天也要跟布布一起把考點通通收服！」",
    sceneZh: "一二踮起腳尖在軟木留言板上貼上一張愛心便利貼，留言板上貼滿可愛小貼紙、小熊照片與計畫表，暖黃檯燈照耀。",
    sceneEn: "Yier standing on tiptoes pinning a heart-shaped pastel sticky note onto a corkboard filled with cute stickers and tiny polaroid bear photos under warm desk lamp light.",
  },
  {
    id: "g13", rarity: "N", who: "布布", emoji: "☔",
    name: "撐小傘趕補習班的布布",
    quote: "「下雨天也要出門拿最新修法講義，絕不遲到！」",
    sceneZh: "布布一手撐著透明可愛小雨傘、一手緊抱裝滿講義的防水透明文件袋，在細雨中蹦蹦跳跳前進，地上有小水窪。",
    sceneEn: "Bubu trotting through gentle rain holding a cute clear pastel umbrella in one paw and hugging a clear folder of study handouts tightly in the other, tiny puddles reflecting warm street lights.",
  },
  {
    id: "g14", rarity: "N", who: "一二", emoji: "🧸",
    name: "抱法典抱枕午休的一二",
    quote: "「我不是在偷懶，是在進行記憶固化工程 Zzz…」",
    sceneZh: "一二趴在柔軟毛毯上，緊緊抱著一個做成紅皮法典造型的毛絨抱枕香甜午睡，旁有小 zzz 氣泡。",
    sceneEn: "Yier napping peacefully on a soft cream blanket while hugging a plush red book-shaped pillow tightly, cozy pastel room with gentle floating sparkles.",
  },
  {
    id: "g15", rarity: "N", who: "布布", emoji: "🖊️",
    name: "黑筆寫到沒水的布布",
    quote: "「寫完第 10 支筆芯！每一滴墨水都是實力的證明！」",
    sceneZh: "布布得意地坐在滿桌空原子筆管小山旁邊，高舉一支亮晶晶的新黑筆，眼神閃閃發光。",
    sceneEn: "Bubu sitting proudly beside a cute little pile of finished gel pens on a study desk, holding up a brand new shiny pen with sparkles around him.",
  },
  {
    id: "g16", rarity: "N", who: "一二", emoji: "📚",
    name: "被參考書城牆包圍的一二",
    quote: "「我在這裡～只要不看書堆的高度，我就不會有壓力！」",
    sceneZh: "一二只露出一顆白圓圓的腦袋與兩隻小黑耳，從左右疊得像城牆一樣高的彩色法律教科書中間探頭微笑。",
    sceneEn: "Yier peeking adorably from between two tall fortress-like stacks of colorful thick law textbooks on a desk, showing her cute white round head and dark round ears.",
  },
  {
    id: "g17", rarity: "N", who: "布布", emoji: "🍩",
    name: "買甜甜圈犒賞自己的布布",
    quote: "「今天刷完 50 題選擇題，獎勵自己一顆草莓糖霜甜甜圈！」",
    sceneZh: "布布戴著小圍巾站在溫馨麵包店櫥窗前，雙眼發亮捧著一盒粉紅草莓糖霜甜甜圈，周圍洋溢甜蜜氣氛。",
    sceneEn: "Bubu wearing a cozy scarf happily holding a pastel box with a pink strawberry-glazed donut decorated with sprinkles, glowing warm bakery vibe in soft pastel background.",
  },
  {
    id: "g18", rarity: "N", who: "一二", emoji: "📱",
    name: "搭捷運滑題庫的一二",
    quote: "「通勤十分鐘也能刷五題，零碎時間最珍貴了！」",
    sceneZh: "一二坐在可愛卡通感捷運座位上，雙手拿著手機專注刷選擇題，車窗外是柔和晴空與白雲。",
    sceneEn: "Yier sitting neatly on a cute pastel subway train seat, holding a smartphone with both paws studying intently, bright sky and fluffy clouds seen through the train window.",
  },
  {
    id: "g19", rarity: "N", who: "布布 × 一二", emoji: "🤝",
    name: "圖書館並肩佔位的雙熊",
    quote: "「靠窗兩個好位子！今天也一起衝刺吧！」",
    sceneZh: "布布與一二並肩坐在陽光灑落的木質圖書館窗邊座位，各自擺好書本與水壺，轉頭相視而笑比出加油小手勢。",
    sceneEn: "Bubu and Yier sitting side by side at a sunny wooden library window table with their books and cute water bottles neatly arranged, smiling warmly at each other.",
  },
  {
    id: "g20", rarity: "N", who: "布布 × 一二", emoji: "🍱",
    name: "交換愛心便當的雙熊",
    quote: "「玉子燒給你，唐揚雞分我一半，這叫雙務契約交換！」",
    sceneZh: "布布與一二在公園木桌上打開可愛便當盒，布布用筷子夾起金黃玉子燒遞給一二，一二開心張嘴迎接，充滿幸福感。",
    sceneEn: "Bubu and Yier sharing cute homemade bento lunchboxes on a sunny park table, Bubu using chopsticks to offer a fluffy yellow tamagoyaki to a delighted Yier.",
  },

  // ==================== R 稀有卡 (15張：司律考場苦戰篇) ====================
  {
    id: "g21", rarity: "R", who: "布布", emoji: "😴",
    name: "翻六法翻到睡著的布布",
    quote: "「呼嚕…民法 767 條…所有物返還…夢裡也在背條文…」",
    sceneZh: "布布戴著滑落的圓框眼鏡，直接把臉枕在攤開的厚重六法全書上流口水睡著，暖黃桌燈照著書桌，窗外是溫柔星空。",
    sceneEn: "Bubu with oversized round glasses slipped slightly down, fast asleep with his cheek resting right on an open thick hardcover law book at a study desk under a warm glowing yellow desk lamp, starry night window behind.",
  },
  {
    id: "g22", rarity: "R", who: "一二", emoji: "🔎",
    name: "放大鏡找實務見解的一二",
    quote: "「大法庭裁定！這個最新見解今年一試絕對會考！」",
    sceneZh: "一二戴著可愛棕色偵探小帽，拿著一把金色大放大鏡湊近觀察桌上攤開的判決書與法典，神情認真又超萌。",
    sceneEn: "Yier wearing a cute tiny beige detective cap, holding a shiny brass magnifying glass closely examining open court casebooks and legal scrolls on a wooden desk, warm library lighting.",
  },
  {
    id: "g23", rarity: "R", who: "布布", emoji: "🧮",
    name: "畫繼承應繼分算到冒煙的布布",
    quote: "「配偶加兩名子女還有代位繼承…我的小腦袋快過熱啦！」",
    sceneZh: "布布在白板前畫了滿滿的親屬關係樹狀圖與圓餅分數圖，一手拿白板筆、一手抓頭，頭頂冒出可愛卡通小白煙。",
    sceneEn: "Bubu standing in front of a whiteboard covered with cute family-tree diagrams and pie chart fractions, holding a marker while adorable tiny puffs of cartoon steam rise from his head.",
  },
  {
    id: "g24", rarity: "R", who: "一二", emoji: "🏛️",
    name: "最高法院門口打卡的一二",
    quote: "「有一天我也要帥氣走進這扇大門出庭辯論！」",
    sceneZh: "一二穿著小西裝外套站在典雅莊嚴的古典石柱法院建築階梯前，雙手舉高比 YA 拍照留念，天空藍白明朗，櫻花樹點綴。",
    sceneEn: "Yier wearing a cute smart blazer standing proudly on the grand stone steps in front of a classical pillared courthouse building under a bright blue sky with soft cherry blossom trees.",
  },
  {
    id: "g25", rarity: "R", who: "布布", emoji: "⚖️",
    name: "練習比例原則量體重的布布",
    quote: "「適當性、必要性、衡平性…吃第二塊炸雞符合比例原則嗎？」",
    sceneZh: "布布煞有其事地把一個復古金色小天平擺在桌上，左盤放一本迷你法典、右盤放一隻香脆雞腿，認真思考衡量中。",
    sceneEn: "Bubu earnestly examining a shiny brass balance scale on a wooden table, with a tiny red law book on one pan and a crispy fried chicken drumstick on the other pan, funny adorable expression.",
  },
  {
    id: "g26", rarity: "R", who: "一二", emoji: "✏️",
    name: "二試模擬考狂飆申論的一二",
    quote: "「甲主張乙構成民法 184 條…手速已經突破音速了🔥」",
    sceneZh: "一二額頭綁著熱血白色頭帶，在書桌前飛快書寫國考申論卷，筆尖劃出閃亮動態光軌，旁邊倒放著沙漏計時器。",
    sceneEn: "Yier wearing a cute determined white headband, writing furiously on exam answer sheets with glowing motion sparkles trailing from her pen tip and a wooden hourglass beside her.",
  },
  {
    id: "g27", rarity: "R", who: "布布", emoji: "🗂️",
    name: "整理十年考古題山脈的布布",
    quote: "「翻越這座十年考古題聖母峰，上榜就在前方！」",
    sceneZh: "布布背著小登山包爬到一座由整齊試卷與考古題冊堆成的小山山頂，在頂端插上一面可愛小紅旗歡呼。",
    sceneEn: "Bubu wearing a mini explorer backpack triumphantly standing atop a mountain made of neat exam papers and past-question booklets, planting a tiny red flag at the summit under sunny pastel skies.",
  },
  {
    id: "g28", rarity: "R", who: "一二", emoji: "🕯️",
    name: "文昌宮祈福求上榜的一二",
    quote: "「文昌帝君保佑～帶了蔥、芹菜跟准考證，拜託今年一次過！」",
    sceneZh: "一二雙手合十在溫暖紅燈籠高掛的傳統文昌廟前虔誠許願，供桌上整齊擺著青蔥、包子、粽子與可愛准考證吊飾，氣氛溫馨神聖。",
    sceneEn: "Yier clasping her paws together praying earnestly at a warm glowing traditional Taiwanese temple altar decorated with red lanterns, offerings of green onions, buns, and a lucky charm.",
  },
  {
    id: "g29", rarity: "R", who: "布布", emoji: "👓",
    name: "假裝教授講課的布布",
    quote: "「同學注意！這裡的甲說、乙說、實務見解都要背起來喔！」",
    sceneZh: "布布戴上圓框眼鏡穿上小格子西裝，手拿木頭教鞭站在黑板前講解，黑板上畫著可愛小熊圖解與箭頭，講台擺著法典。",
    sceneEn: "Bubu wearing round scholar glasses and a cozy tweed blazer, holding a wooden pointer in front of a green classroom chalkboard covered in cute bear-themed arrow diagrams.",
  },
  {
    id: "g30", rarity: "R", who: "一二", emoji: "💼",
    name: "提公事包面試實習的一二",
    quote: "「面試官好！我擅長背法條、泡咖啡跟吃光下午茶點心！」",
    sceneZh: "一二穿著合身海軍藍小套裝、繫著蝴蝶結，拎著咖啡色皮革迷你公事包，站在明亮現代化法律事務所大廳裡自信微笑。",
    sceneEn: "Yier dressed in a neat navy mini suit with a cute ribbon bow, carrying a small brown leather briefcase in a sunlit modern law office lobby with potted plants and bookshelves.",
  },
  {
    id: "g31", rarity: "R", who: "布布", emoji: "🌙",
    name: "深夜檯燈孤獨刷題的布布",
    quote: "「凌晨一點的台燈最溫暖，每刷對一題就離夢想更近一點✨」",
    sceneZh: "深夜靜謐書房裡，一盞暖橘復古檯燈照亮布布認真做筆記的側臉，旁邊是一杯冒煙熱可可，窗外掛著彎月與微光星辰。",
    sceneEn: "Bubu studying earnestly late at night at a wooden desk illuminated by a warm amber banker lamp, a steaming mug of hot cocoa beside him, crescent moon and twinkling stars outside the window.",
  },
  {
    id: "g32", rarity: "R", who: "一二", emoji: "🍵",
    name: "喝抹茶消滅焦慮的一二",
    quote: "「深呼吸～吸氣背民法、吐氣忘煩惱，一切都會順利的！」",
    sceneZh: "一二盤腿坐在日式榻榻米坐墊上，雙手捧著溫熱的陶杯抹茶拿鐵，臉頰泛起療癒紅暈，旁邊擺著翻開的憲法筆記與小盆栽。",
    sceneEn: "Yier sitting cross-legged on a cozy tatami cushion hugging a warm ceramic cup of green matcha tea with rising steam, peaceful happy expression, open notebook and tiny bonsai plant nearby.",
  },
  {
    id: "g33", rarity: "R", who: "布布 × 一二", emoji: "🎴",
    name: "互相抽考法條的雙熊",
    quote: "「答錯的人要請喝珍奶喔！」「哼哼我不可能輸的！」",
    sceneZh: "布布與一二面對面坐在地毯上玩記憶字卡抽考，布布舉起一張題目卡露出狡黠笑容，一二舉手搶答眼神閃亮。",
    sceneEn: "Bubu and Yier sitting face to face on a soft rug playing law flashcard quiz, Bubu holding up a pastel flashcard with a playful smile while Yier eagerly raises her paw to answer.",
  },
  {
    id: "g34", rarity: "R", who: "布布 × 一二", emoji: "🚲",
    name: "考完模擬考去兜風的雙熊",
    quote: "「交卷那一刻，海風吹起來連構成要件都變甜了～」",
    sceneZh: "夕陽橘紅天空下，布布與一二共騎一台復古奶油色協力腳踏車沿河濱公園開心兜風，車籃裡裝著鮮花與法典。",
    sceneEn: "Bubu and Yier joyfully riding a cute cream tandem bicycle along a riverside park path under a glowing golden-orange sunset sky, front basket filled with flowers and a red book.",
  },
  {
    id: "g35", rarity: "R", who: "布布 × 一二", emoji: "🍲",
    name: "考前夜宵吃鍋補元的雙熊",
    quote: "「先吃飽這鍋暖呼呼火鍋，明天進考場火力全開！」",
    sceneZh: "布布與一二圍坐在滾燙冒煙的豐盛小火鍋旁，兩人舉著湯匙和筷子開心地夾起肉片與蔬菜，屋內暖黃燈串閃耀。",
    sceneEn: "Bubu and Yier sitting warmly around a bubbling steaming hotpot filled with veggies and tofu under cozy fairy lights, happily holding chopsticks and ladles together.",
  },

  // ==================== SR 超稀有卡 (10張：王牌律師與檢察官篇) ====================
  {
    id: "g36", rarity: "SR", who: "一二", emoji: "💻",
    name: "熬夜寫訴狀的一二",
    quote: "「最後一段理由書改完就存檔！明早九點準時遞狀衝啊⚡」",
    sceneZh: "深夜華麗法律事務所書房內，一二披著小毛毯、戴著小眼鏡坐在筆電前奮筆疾書撰寫訴狀，桌旁疊滿卷宗夾、熱咖啡杯與發光的桌燈，周圍飄著閃耀藍金微光。",
    sceneEn: "Yier draped in a cozy blanket wearing cute round glasses working intensely late at night on a glowing laptop in a stylish law office, surrounded by neat stacks of legal case folders, a steaming coffee mug, and dramatic warm amber banker-lamp lighting with sparkling bokeh.",
  },
  {
    id: "g37", rarity: "SR", who: "布布", emoji: "🧥",
    name: "披上白邊律師袍的布布",
    quote: "「異議！檢察官的誘導訊問違反刑事訴訟法規定！」",
    sceneZh: "布布帥氣地披上台灣特色黑底鑲白邊律師法袍，在莊嚴明亮的法庭辯護席上自信伸出小熊掌指著前方，陽光從彩繪高窗灑下，氣場全開。",
    sceneEn: "Bubu looking heroic and adorable wearing a Taiwanese black lawyer robe with crisp white trim, standing at a polished wooden courtroom podium pointing forward confidently, dramatic sunbeams streaming through tall courtroom windows.",
  },
  {
    id: "g38", rarity: "SR", who: "一二", emoji: "🔥",
    name: "紫邊檢察官正義一二",
    quote: "「依法追訴絕不寬貸！真相只有一個，看我的舉證責任！」",
    sceneZh: "一二穿上黑底鑲紫邊的台灣檢察官法袍，英姿颯爽地捧著厚厚起訴卷宗站在莊嚴法庭中，身後綻放夢幻紫金正義光暈與微光粒子。",
    sceneEn: "Yier looking fierce yet super cute wearing a Taiwanese black prosecutor robe with rich purple trim, holding a thick case dossier proudly in a majestic courtroom with glowing purple-and-gold justice aura and floating sparkles.",
  },
  {
    id: "g39", rarity: "SR", who: "布布", emoji: "🔨",
    name: "藍邊法官敲槌的布布",
    quote: "「咚！本院判決布布與一二永遠幸福，不得上訴！」",
    sceneZh: "布布穿上黑底鑲藍邊的台灣法官法袍，威風凜凜地坐在高大木雕審判席上，雙手高舉發光的木製法槌準備敲下，背景是莊嚴藍金光暈。",
    sceneEn: "Bubu sitting grandly behind a carved mahogany judge bench wearing a Taiwanese black judge robe with royal blue trim, holding up a glowing wooden gavel mid-swing with luminous blue-gold bokeh around.",
  },
  {
    id: "g40", rarity: "SR", who: "一二", emoji: "📜",
    name: "萬年書記官神速打字一二",
    quote: "「筆錄一字不漏每分鐘 150 字！法庭最速傳說就是我！」",
    sceneZh: "一二穿著黑底鑲黑/灰邊法袍坐在書記官席位上，雙手化出可愛殘影飛快敲擊發光鍵盤，空中飛舞著閃亮的文字光點與筆錄頁。",
    sceneEn: "Yier sitting at a court clerk desk wearing a neat dark court robe, her tiny paws typing at super speed with glowing sparkle trails over a luminous keyboard, shimmering floating pages in the warm air.",
  },
  {
    id: "g41", rarity: "SR", who: "布布", emoji: "🛡️",
    name: "綠邊公設辯護人布布",
    quote: "「再困難的案件，我都會站在被告身旁守護無罪推定！」",
    sceneZh: "布布身穿黑底鑲翠綠邊的台灣公設辯護人法袍，手持散發柔和綠光的守護法盾與法典，眼神溫柔堅定，周圍飛舞翠綠光羽與星光。",
    sceneEn: "Bubu wearing a Taiwanese black public defender robe with emerald green trim, holding a law book with a gentle glowing emerald-green protective aura and floating luminous leaves in a grand sunlit hall.",
  },
  {
    id: "g42", rarity: "SR", who: "一二", emoji: "💼",
    name: "華爾街商法王牌一二",
    quote: "「併購契約、股東會決議與證交法內線條款，全部交給我！」",
    sceneZh: "一二戴著時尚金邊細框眼鏡、穿著俐落酒紅西裝套裝，站在高樓落地窗前眺望璀璨城市夜景，手拿黃金鋼筆與商務文件夾，氣勢非凡。",
    sceneEn: "Yier wearing chic gold-rimmed glasses and a sharp burgundy tailored blazer, holding a golden fountain pen and sleek portfolio in front of floor-to-ceiling skyscraper windows overlooking twinkling golden city night lights.",
  },
  {
    id: "g43", rarity: "SR", who: "布布", emoji: "🏛️",
    name: "公法戰神行政救濟布布",
    quote: "「這個行政處分違法！立刻提起訴願加行政訴訟！」",
    sceneZh: "布布披著帥氣卡其風衣與小領帶，手持發光的卷軸與天平徽章，站在古希臘風格圓柱廣場中央，身後是壯麗晚霞雲海與金色光芒。",
    sceneEn: "Bubu wearing a stylish beige detective trench coat and tiny tie, holding a glowing legal scroll and golden scale emblem in a grand marble colonnade plaza against a breathtaking dramatic sunset sky.",
  },
  {
    id: "g44", rarity: "SR", who: "布布 × 一二", emoji: "⚔️",
    name: "法庭攻防最強檢辯雙熊",
    quote: "「檢方證據確鑿！」「辯方請求調查新證據！」（下庭後：一起去吃拉麵吧💕）",
    sceneZh: "華麗莊嚴的大法庭中，布布穿著白邊律師袍與穿著紫邊檢察官袍的一二隔空相對，兩人表情又認真又帶點甜蜜火花，中央浮現閃耀的金色天平光影。",
    sceneEn: "Bubu in a black-and-white-trimmed lawyer robe and Yier in a black-and-purple-trimmed prosecutor robe facing each other playfully across a grand dramatic courtroom, a glowing golden balance scale hovering radiantly between them with cinematic lighting.",
  },
  {
    id: "g45", rarity: "SR", who: "布布 × 一二", emoji: "🎆",
    name: "放榜夜共賞煙火的雙熊",
    quote: "「查榜網頁跳出來了——我們兩個的名字都在上面！！😭🎉」",
    sceneZh: "璀璨夜空綻放五彩斑斕的巨型煙火，布布與一二穿著暖暖外套並肩坐在河岸草地上緊緊牽手仰望煙火，旁邊手機螢幕發出金色光芒，兩人開心到眼中含淚。",
    sceneEn: "Bubu and Yier holding paws closely on a riverside lawn wearing cozy coats, looking up with joyful teary smiles as dazzling giant colorful fireworks burst across a starry night sky.",
  },

  // ==================== SSR 傳說限定卡 (5張：憲法法庭與金榜雙熊篇) ====================
  {
    id: "g46", rarity: "SSR", who: "布布", emoji: "👑",
    name: "黃金法槌大法官熊",
    quote: "「本大法官宣告：凡認真刷題者，必享金榜題名之憲法基本權！」",
    sceneZh: "布布頭戴華麗迷你金冠，身穿鑲嵌金絲滾邊與紅紫色披肩的最高尊榮大法官袍，端坐於雲端大理石憲法寶座上，手握綻放耀眼金光的傳說黃金法槌，背後是巨大神聖光輪與星辰雨。",
    sceneEn: "Bubu wearing an ornate miniature golden crown and an ultra-regal supreme constitutional justice robe with gold-embroidered trim and royal burgundy-purple mantle, seated on a grand marble throne among glowing clouds, holding a radiant legendary golden gavel with a massive luminous golden halo and stardust.",
  },
  {
    id: "g47", rarity: "SSR", who: "一二", emoji: "⚖️",
    name: "星辰正義女神一二",
    quote: "「以光之天平權衡善意與正義，守護世上每一個溫柔的靈魂✨」",
    sceneZh: "一二身著夢幻純白與星金交織的華麗正義女神禮服，頭戴閃耀橄欖金葉冠，雙手托舉散發銀河星光的璀璨黃金天平，周圍環繞漂浮水晶光翼、粉紫星雲與金色花瓣。",
    sceneEn: "Yier dressed in an ethereal flowing white-and-gold Justice Goddess gown with a delicate golden laurel wreath on her head, gracefully holding glowing celestial golden scales of justice amidst swirling pastel stardust, floating crystal sparkles, and golden petals.",
  },
  {
    id: "g48", rarity: "SSR", who: "布布 × 一二", emoji: "🏆",
    name: "司律雙榜首金榜雙熊",
    quote: "「律師、司法官雙料榜首！所有熬過的夜都化成了最亮的星冠🌟」",
    sceneZh: "金碧輝煌的頒獎殿堂紅毯上，布布與一二同時戴著璀璨黃金桂冠與紅金榮譽綬帶，兩人一起高舉一座發光巨大獎盃，天空中灑落無數金色彩帶、櫻花瓣與耀眼光芒。",
    sceneEn: "Bubu and Yier standing together on a grand red carpet in a golden triumph hall, both wearing sparkling golden laurel crowns and crimson-gold honor sashes, jointly lifting a radiant giant golden trophy as golden confetti and cherry blossom petals rain down.",
  },
  {
    id: "g49", rarity: "SSR", who: "布布 × 一二", emoji: "🌌",
    name: "憲法法庭殿堂守護雙熊",
    quote: "「憲法精神永恆不滅，布布與一二的默契也永遠合憲有效！」",
    sceneZh: "宏偉壯麗的星空穹頂憲法殿堂中央，布布與一二身披白金大法官禮袍並肩而立，面前懸浮著一本綻放七彩光芒的傳說水晶大法典，四周環繞十二道金色光柱與飄舞光蝶。",
    sceneEn: "Bubu and Yier standing majestically side by side in matching white-and-gold ceremonial constitutional robes inside a breathtaking domed celestial courthouse, a radiant floating crystal law tome emitting rainbow-gold light before them, surrounded by luminous golden pillars and glowing butterflies.",
  },
  {
    id: "g50", rarity: "SSR", who: "布布 × 一二", emoji: "💍",
    name: "百年好合永恆契約雙熊",
    quote: "「依民法最甜蜜之合意，簽下這份永不撤回的幸福終身契約💕」",
    sceneZh: "夢幻夕陽櫻花莊園的金色花拱門下，布布穿著帥氣奶油白小禮服、一二戴著可愛蕾絲小頭紗與捧花，兩人手牽手站在發光的粉金花瓣雨中微笑，畫面如童話般璀璨浪漫。",
    sceneEn: "Bubu in an adorable cream-white mini tuxedo and Yier in a dainty pastel lace veil holding a tiny rose bouquet, holding paws sweetly beneath a glowing golden floral arch in a dreamy cherry-blossom garden bathed in magical golden sunset light and floating pink petals.",
  },
];

export const GACHA_CARDS = RAW_CARDS.map((c, idx) => ({
  ...c,
  num: idx + 1,
  img: `assets/gacha/${c.id}.webp`,
  suggestedFilename: `${c.id}.png`,
  prompt: makePrompt(c.who, c.rarity, c.sceneEn),
}));

export const GACHA_SET_MILESTONES = [
  { id: "gset_5", icon: "🎁", title: "初入扭蛋坑", desc: "收集 5 張不重複紀念卡", reward: 150, check: (owned) => owned.length >= 5, progress: (owned) => [owned.length, 5] },
  { id: "gset_15", icon: "🗂️", title: "卡冊達人", desc: "收集 15 張不重複紀念卡", reward: 300, check: (owned) => owned.length >= 15, progress: (owned) => [owned.length, 15] },
  { id: "gset_all_n", icon: "📕", title: "N 卡全收集", desc: "集齊全部 20 張 N 卡", reward: 400, check: (owned) => GACHA_CARDS.filter((c) => c.rarity === "N").every((c) => owned.includes(c.id)), progress: (owned) => [GACHA_CARDS.filter((c) => c.rarity === "N" && owned.includes(c.id)).length, 20] },
  { id: "gset_all_r", icon: "📘", title: "R 卡全收集", desc: "集齊全部 15 張 R 卡", reward: 600, check: (owned) => GACHA_CARDS.filter((c) => c.rarity === "R").every((c) => owned.includes(c.id)), progress: (owned) => [GACHA_CARDS.filter((c) => c.rarity === "R" && owned.includes(c.id)).length, 15] },
  { id: "gset_all_sr", icon: "💜", title: "SR 卡全收集", desc: "集齊全部 10 張 SR 卡", reward: 900, check: (owned) => GACHA_CARDS.filter((c) => c.rarity === "SR").every((c) => owned.includes(c.id)), progress: (owned) => [GACHA_CARDS.filter((c) => c.rarity === "SR" && owned.includes(c.id)).length, 10] },
  { id: "gset_all_ssr", icon: "👑", title: "SSR 傳說全制霸", desc: "集齊全部 5 張 SSR 傳說卡", reward: 1500, check: (owned) => GACHA_CARDS.filter((c) => c.rarity === "SSR").every((c) => owned.includes(c.id)), progress: (owned) => [GACHA_CARDS.filter((c) => c.rarity === "SSR" && owned.includes(c.id)).length, 5] },
  { id: "gset_all_50", icon: "🏆", title: "50 張全圖鑑大滿貫", desc: "集齊全部 50 張司律紀念卡！", reward: 3000, check: (owned) => owned.length >= 50, progress: (owned) => [owned.length, 50] },
];
