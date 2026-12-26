// 100 Creative Taiwan Bar & Bear Nurturing Achievements

export const ACH_CATEGORIES = [
  { key: "all", label: "全部" },
  { key: "claimable", label: "🎁 可領取" },
  { key: "quiz", label: "📚 答題連勝" },
  { key: "subject", label: "⚖️ 考科專精" },
  { key: "care", label: "🐻 寵物養成" },
  { key: "couple", label: "💕 約會相處" },
  { key: "social", label: "🤝 好友共學" },
  { key: "gacha", label: "🎴 抽卡圖鑑" },
  { key: "challenge", label: "⚡ 挑戰藏品" },
];

const SUBJECT_ACH_SPECS = [
  { sub: "刑法", icon: "🔪", names: ["罪刑法定見習", "構成要件獵人", "刑法一代宗師"] },
  { sub: "民法", icon: "📜", names: ["善意第三人", "請求權精算師", "民法至尊泰斗"] },
  { sub: "商法", icon: "💼", names: ["小股東入場券", "忠實義務董事", "商法華爾街之熊"] },
  { sub: "憲法", icon: "🏛️", names: ["比例原則學徒", "違憲審查達人", "傳說大法官熊"] },
  { sub: "行政法", icon: "📋", names: ["行政處分新手", "信賴保護守護者", "公法鐵面判官"] },
  { sub: "刑事訴訟法", icon: "🔍", names: ["無罪推定新手", "傳聞法則破譯者", "檢辯全能王牌"] },
  { sub: "民事訴訟法", icon: "⚖️", names: ["舉證責任入門", "既判力掌控者", "民訴辯論戰神"] },
  { sub: "其他司律考科", icon: "🌐", names: ["強執國私初探", "跨法域通才熊", "法學倫理典範"] },
];

function buildSubjectAchievements() {
  const list = [];
  const tiers = [
    { count: 5, reward: 30 },
    { count: 20, reward: 60 },
    { count: 50, reward: 120 },
  ];
  SUBJECT_ACH_SPECS.forEach((spec, sIdx) => {
    tiers.forEach((t, tIdx) => {
      list.push({
        id: `sub_${sIdx}_${t.count}`,
        cat: "subject",
        icon: spec.icon,
        name: spec.names[tIdx],
        desc: `${spec.sub}累計答對 ${t.count} 題`,
        reward: t.reward,
        progress: (s) => [s.stats?.subjectCorrect?.[spec.sub] || 0, t.count],
        check: (s) => (s.stats?.subjectCorrect?.[spec.sub] || 0) >= t.count,
      });
    });
  });
  return list;
}

export const ACHIEVEMENTS = [
  // ================= 1. 答題里程碑 (15) =================
  { id: "c_1", cat: "quiz", icon: "🌱", name: "司律第一小步", desc: "累計答對 1 題", reward: 15, progress: (s) => [s.totalCorrect, 1], check: (s) => s.totalCorrect >= 1 },
  { id: "c_5", cat: "quiz", icon: "🌿", name: "法條暖身完畢", desc: "累計答對 5 題", reward: 20, progress: (s) => [s.totalCorrect, 5], check: (s) => s.totalCorrect >= 5 },
  { id: "c_10", cat: "quiz", icon: "🍀", name: "初試啼聲小熊", desc: "累計答對 10 題", reward: 30, progress: (s) => [s.totalCorrect, 10], check: (s) => s.totalCorrect >= 10 },
  { id: "c_25", cat: "quiz", icon: "📖", name: "六法翻頁手", desc: "累計答對 25 題", reward: 40, progress: (s) => [s.totalCorrect, 25], check: (s) => s.totalCorrect >= 25 },
  { id: "c_50", cat: "quiz", icon: "📘", name: "法條熟手", desc: "累計答對 50 題", reward: 60, progress: (s) => [s.totalCorrect, 50], check: (s) => s.totalCorrect >= 50 },
  { id: "c_100", cat: "quiz", icon: "⚖️", name: "司律百題斬", desc: "累計答對 100 題", reward: 100, progress: (s) => [s.totalCorrect, 100], check: (s) => s.totalCorrect >= 100 },
  { id: "c_200", cat: "quiz", icon: "📕", name: "二百題苦行僧", desc: "累計答對 200 題", reward: 140, progress: (s) => [s.totalCorrect, 200], check: (s) => s.totalCorrect >= 200 },
  { id: "c_300", cat: "quiz", icon: "🏛️", name: "考場常勝軍", desc: "累計答對 300 題", reward: 180, progress: (s) => [s.totalCorrect, 300], check: (s) => s.totalCorrect >= 300 },
  { id: "c_500", cat: "quiz", icon: "🏆", name: "五百題法學巨擘", desc: "累計答對 500 題", reward: 250, progress: (s) => [s.totalCorrect, 500], check: (s) => s.totalCorrect >= 500 },
  { id: "c_800", cat: "quiz", icon: "🌟", name: "一試榜首氣場", desc: "累計答對 800 題", reward: 320, progress: (s) => [s.totalCorrect, 800], check: (s) => s.totalCorrect >= 800 },
  { id: "c_1000", cat: "quiz", icon: "👑", name: "千題金榜題名神", desc: "累計答對 1000 題", reward: 500, progress: (s) => [s.totalCorrect, 1000], check: (s) => s.totalCorrect >= 1000 },
  { id: "a_50", cat: "quiz", icon: "✍️", name: "刷題小蜜蜂", desc: "累計作答 50 題", reward: 30, progress: (s) => [s.totalAnswered, 50], check: (s) => s.totalAnswered >= 50 },
  { id: "a_200", cat: "quiz", icon: "📝", name: "題海衝浪手", desc: "累計作答 200 題", reward: 60, progress: (s) => [s.totalAnswered, 200], check: (s) => s.totalAnswered >= 200 },
  { id: "a_500", cat: "quiz", icon: "📚", name: "筆耕不輟學人", desc: "累計作答 500 題", reward: 120, progress: (s) => [s.totalAnswered, 500], check: (s) => s.totalAnswered >= 500 },
  { id: "a_1000", cat: "quiz", icon: "🎓", name: "千題淬鍊考神", desc: "累計作答 1000 題", reward: 250, progress: (s) => [s.totalAnswered, 1000], check: (s) => s.totalAnswered >= 1000 },

  // ================= 2. 連勝學霸之路 (10) =================
  { id: "st_3", cat: "quiz", icon: "🔥", name: "三連勝暖機", desc: "最高連對 3 題", reward: 25, progress: (s) => [s.bestStreak, 3], check: (s) => s.bestStreak >= 3 },
  { id: "st_5", cat: "quiz", icon: "🔥", name: "五連勝學霸", desc: "最高連對 5 題", reward: 40, progress: (s) => [s.bestStreak, 5], check: (s) => s.bestStreak >= 5 },
  { id: "st_8", cat: "quiz", icon: "💥", name: "八連破竹勢", desc: "最高連對 8 題", reward: 60, progress: (s) => [s.bestStreak, 8], check: (s) => s.bestStreak >= 8 },
  { id: "st_10", cat: "quiz", icon: "⚡", name: "十全十美連勝", desc: "最高連對 10 題", reward: 80, progress: (s) => [s.bestStreak, 10], check: (s) => s.bestStreak >= 10 },
  { id: "st_15", cat: "quiz", icon: "🌠", name: "十五連不敗神話", desc: "最高連對 15 題", reward: 110, progress: (s) => [s.bestStreak, 15], check: (s) => s.bestStreak >= 15 },
  { id: "st_20", cat: "quiz", icon: "☄️", name: "二十連法學雷射", desc: "最高連對 20 題", reward: 150, progress: (s) => [s.bestStreak, 20], check: (s) => s.bestStreak >= 20 },
  { id: "st_30", cat: "quiz", icon: "🏅", name: "三十連人形六法", desc: "最高連對 30 題", reward: 200, progress: (s) => [s.bestStreak, 30], check: (s) => s.bestStreak >= 30 },
  { id: "st_50", cat: "quiz", icon: "💎", name: "五十連無瑕判例", desc: "最高連對 50 題", reward: 300, progress: (s) => [s.bestStreak, 50], check: (s) => s.bestStreak >= 50 },
  { id: "st_75", cat: "quiz", icon: "🌌", name: "七十五連滿分魂", desc: "最高連對 75 題", reward: 400, progress: (s) => [s.bestStreak, 75], check: (s) => s.bestStreak >= 75 },
  { id: "st_100", cat: "quiz", icon: "👑", name: "百連勝法界傳奇", desc: "最高連對 100 題", reward: 600, progress: (s) => [s.bestStreak, 100], check: (s) => s.bestStreak >= 100 },

  // ================= 3. 八大司律考科專精 (24) =================
  ...buildSubjectAchievements(),

  // ================= 4. 美食餵食與照顧 (12) =================
  { id: "feed_1", cat: "care", icon: "🍽️", name: "新手飼養員", desc: "成功餵食 1 次", reward: 20, progress: (s) => [s.feedCount, 1], check: (s) => s.feedCount >= 1 },
  { id: "feed_5", cat: "care", icon: "🍜", name: "五星小熊大廚", desc: "成功餵食 5 次", reward: 40, progress: (s) => [s.feedCount, 5], check: (s) => s.feedCount >= 5 },
  { id: "feed_15", cat: "care", icon: "👨‍🍳", name: "米其林熊餐廳", desc: "成功餵食 15 次", reward: 75, progress: (s) => [s.feedCount, 15], check: (s) => s.feedCount >= 15 },
  { id: "feed_30", cat: "care", icon: "🍱", name: "滿漢全席總管", desc: "成功餵食 30 次", reward: 120, progress: (s) => [s.feedCount, 30], check: (s) => s.feedCount >= 30 },
  { id: "feed_60", cat: "care", icon: "🍲", name: "傳說食神飼主", desc: "成功餵食 60 次", reward: 200, progress: (s) => [s.feedCount, 60], check: (s) => s.feedCount >= 60 },
  { id: "ramen_5", cat: "care", icon: "🍜", name: "深夜拉麵常客", desc: "餵食拉麵 5 次", reward: 45, progress: (s) => [s.stats?.meals?.ramen || 0, 5], check: (s) => (s.stats?.meals?.ramen || 0) >= 5 },
  { id: "ramen_15", cat: "care", icon: "🍥", name: "豚骨湯頭職人", desc: "餵食拉麵 15 次", reward: 90, progress: (s) => [s.stats?.meals?.ramen || 0, 15], check: (s) => (s.stats?.meals?.ramen || 0) >= 15 },
  { id: "burger_5", cat: "care", icon: "🍔", name: "起司漢堡同好", desc: "餵食漢堡 5 次", reward: 45, progress: (s) => [s.stats?.meals?.burger || 0, 5], check: (s) => (s.stats?.meals?.burger || 0) >= 5 },
  { id: "burger_15", cat: "care", icon: "🧀", name: "雙層起司霸主", desc: "餵食漢堡 15 次", reward: 90, progress: (s) => [s.stats?.meals?.burger || 0, 15], check: (s) => (s.stats?.meals?.burger || 0) >= 15 },
  { id: "chicken_5", cat: "care", icon: "🍗", name: "炸雞宵夜黨", desc: "餵食炸雞 5 次", reward: 45, progress: (s) => [s.stats?.meals?.chicken || 0, 5], check: (s) => (s.stats?.meals?.chicken || 0) >= 5 },
  { id: "play_10", cat: "care", icon: "🎠", name: "歡樂陪玩王", desc: "陪小熊玩樂 10 次", reward: 60, progress: (s) => [s.stats?.playCount || 0, 10], check: (s) => (s.stats?.playCount || 0) >= 10 },
  { id: "out_10", cat: "care", icon: "🎒", name: "出遊領隊達人", desc: "帶小熊出遊 10 次", reward: 60, progress: (s) => [s.stats?.outingCount || 0, 10], check: (s) => (s.stats?.outingCount || 0) >= 10 },

  // ================= 5. 雙熊成長與滿載好感 (10) =================
  { id: "bubu_lv2", cat: "care", icon: "🐻", name: "布布初長成", desc: "布布達到 Lv.2", reward: 40, progress: (s) => [s.pets.bubu.level, 2], check: (s) => s.pets.bubu.level >= 2 },
  { id: "bubu_lv4", cat: "care", icon: "🐻", name: "布布預備律師", desc: "布布達到 Lv.4", reward: 90, progress: (s) => [s.pets.bubu.level, 4], check: (s) => s.pets.bubu.level >= 4 },
  { id: "bubu_lv7", cat: "care", icon: "🐻", name: "布布大法官熊", desc: "布布達到 Lv.7", reward: 220, progress: (s) => [s.pets.bubu.level, 7], check: (s) => s.pets.bubu.level >= 7 },
  { id: "yier_lv2", cat: "care", icon: "🐼", name: "一二初長成", desc: "一二達到 Lv.2", reward: 40, progress: (s) => [s.pets.yier.level, 2], check: (s) => s.pets.yier.level >= 2 },
  { id: "yier_lv4", cat: "care", icon: "🐼", name: "一二預備律師", desc: "一二達到 Lv.4", reward: 90, progress: (s) => [s.pets.yier.level, 4], check: (s) => s.pets.yier.level >= 4 },
  { id: "yier_lv7", cat: "care", icon: "🐼", name: "一二大法官熊", desc: "一二達到 Lv.7", reward: 220, progress: (s) => [s.pets.yier.level, 7], check: (s) => s.pets.yier.level >= 7 },
  { id: "both_lv3", cat: "care", icon: "🌟", name: "雙熊齊頭並進", desc: "布布與一二皆達 Lv.3", reward: 120, progress: (s) => [Math.min(s.pets.bubu.level, s.pets.yier.level), 3], check: (s) => s.pets.bubu.level >= 3 && s.pets.yier.level >= 3 },
  { id: "bubu_aff100", cat: "care", icon: "💗", name: "布布滿分偏愛", desc: "布布好感度達 100", reward: 50, progress: (s) => [Math.round(s.pets.bubu.affection ?? 75), 100], check: (s) => (s.pets.bubu.affection ?? 0) >= 100 },
  { id: "yier_aff100", cat: "care", icon: "💖", name: "一二滿分偏愛", desc: "一二好感度達 100", reward: 50, progress: (s) => [Math.round(s.pets.yier.affection ?? 75), 100], check: (s) => (s.pets.yier.affection ?? 0) >= 100 },
  { id: "pet_20", cat: "care", icon: "🖐️", name: "摸摸狂魔", desc: "點擊摸摸小熊 20 次", reward: 35, progress: (s) => [s.stats?.petTaps || 0, 20], check: (s) => (s.stats?.petTaps || 0) >= 20 },

  // ================= 6. 禮物收藏與財富大亨 (9) =================
  { id: "gift_1", cat: "challenge", icon: "🎁", name: "第一份心意", desc: "送出第 1 份禮物", reward: 30, progress: (s) => [(s.pets.bubu.gifts.length + s.pets.yier.gifts.length), 1], check: (s) => (s.pets.bubu.gifts.length + s.pets.yier.gifts.length) >= 1 },
  { id: "gift_bubu_all", cat: "challenge", icon: "🎀", name: "布布禮物收藏家", desc: "送滿布布全部 8 份禮物", reward: 180, progress: (s) => [s.pets.bubu.gifts.length, 8], check: (s) => s.pets.bubu.gifts.length >= 8 },
  { id: "gift_yier_all", cat: "challenge", icon: "🎀", name: "一二禮物收藏家", desc: "送滿一二全部 8 份禮物", reward: 180, progress: (s) => [s.pets.yier.gifts.length, 8], check: (s) => s.pets.yier.gifts.length >= 8 },
  { id: "gift_16", cat: "challenge", icon: "👑", name: "全禮物大滿貫", desc: "雙熊集滿 16 份禮物", reward: 350, progress: (s) => [(s.pets.bubu.gifts.length + s.pets.yier.gifts.length), 16], check: (s) => (s.pets.bubu.gifts.length + s.pets.yier.gifts.length) >= 16 },
  { id: "coin_100", cat: "challenge", icon: "🪙", name: "百元小金庫", desc: "手頭熊幣達 100", reward: 25, progress: (s) => [s.coins, 100], check: (s) => s.coins >= 100 },
  { id: "coin_300", cat: "challenge", icon: "💰", name: "事務所合夥人", desc: "手頭熊幣達 300", reward: 50, progress: (s) => [s.coins, 300], check: (s) => s.coins >= 300 },
  { id: "coin_600", cat: "challenge", icon: "🏦", name: "法學理財專家", desc: "手頭熊幣達 600", reward: 80, progress: (s) => [s.coins, 600], check: (s) => s.coins >= 600 },
  { id: "coin_1500", cat: "challenge", icon: "💎", name: "頂級大律身價", desc: "手頭熊幣達 1500", reward: 150, progress: (s) => [s.coins, 1500], check: (s) => s.coins >= 1500 },
  { id: "coin_3000", cat: "challenge", icon: "👑", name: "法界億萬富翁熊", desc: "手頭熊幣達 3000", reward: 300, progress: (s) => [s.coins, 3000], check: (s) => s.coins >= 3000 },

  // ================= 7. 像素約會與高畫質相處 (10) =================
  { id: "date_1", cat: "couple", icon: "💕", name: "甜蜜初約會", desc: "完成第 1 次像素約會", reward: 40, progress: (s) => [s.couple.dates, 1], check: (s) => s.couple.dates >= 1 },
  { id: "date_5", cat: "couple", icon: "💞", name: "模範情侶熊", desc: "完成 5 次像素約會", reward: 80, progress: (s) => [s.couple.dates, 5], check: (s) => s.couple.dates >= 5 },
  { id: "date_15", cat: "couple", icon: "💘", name: "熱戀放閃大師", desc: "完成 15 次像素約會", reward: 130, progress: (s) => [s.couple.dates, 15], check: (s) => s.couple.dates >= 15 },
  { id: "date_30", cat: "couple", icon: "💍", name: "神仙眷侶日常", desc: "完成 30 次像素約會", reward: 200, progress: (s) => [s.couple.dates, 30], check: (s) => s.couple.dates >= 30 },
  { id: "date_60", cat: "couple", icon: "💒", name: "百年好合永恆約", desc: "完成 60 次像素約會", reward: 350, progress: (s) => [s.couple.dates, 60], check: (s) => s.couple.dates >= 60 },
  { id: "mem_10", cat: "couple", icon: "📸", name: "回憶初收集", desc: "收集 10 種像素互動", reward: 60, progress: (s) => [s.couple.memories.length, 10], check: (s) => s.couple.memories.length >= 10 },
  { id: "mem_30", cat: "couple", icon: "🎞️", name: "半數回憶相簿", desc: "收集 30 種像素互動", reward: 150, progress: (s) => [s.couple.memories.length, 30], check: (s) => s.couple.memories.length >= 30 },
  { id: "mem_60", cat: "couple", icon: "🏆", name: "全圖鑑 60 滿收藏", desc: "收集全部 60 種像素互動", reward: 400, progress: (s) => [s.couple.memories.length, 60], check: (s) => s.couple.memories.length >= 60 },
  { id: "cpl_lv3", cat: "couple", icon: "🌸", name: "曖昧升溫中", desc: "雙熊甜蜜達 Lv.3", reward: 90, progress: (s) => [s.couple.level, 3], check: (s) => s.couple.level >= 3 },
  { id: "cpl_lv6", cat: "couple", icon: "👑", name: "金榜神仙眷侶", desc: "雙熊甜蜜達 Lv.6", reward: 260, progress: (s) => [s.couple.level, 6], check: (s) => s.couple.level >= 6 },

  // ================= 8. 挑戰中心與彩蛋 (10) =================
  { id: "blitz_5", cat: "challenge", icon: "⚡", name: "閃電快手新手", desc: "60秒閃電戰單局對 5 題", reward: 40, progress: (s) => [s.blitzBest, 5], check: (s) => s.blitzBest >= 5 },
  { id: "blitz_8", cat: "challenge", icon: "⚡", name: "閃電戰神", desc: "60秒閃電戰單局對 8 題", reward: 70, progress: (s) => [s.blitzBest, 8], check: (s) => s.blitzBest >= 8 },
  { id: "blitz_12", cat: "challenge", icon: "🌩️", name: "音速答題機", desc: "60秒閃電戰單局對 12 題", reward: 120, progress: (s) => [s.blitzBest, 12], check: (s) => s.blitzBest >= 12 },
  { id: "blitz_18", cat: "challenge", icon: "🚀", name: "光速司律超人", desc: "60秒閃電戰單局對 18 題", reward: 200, progress: (s) => [s.blitzBest, 18], check: (s) => s.blitzBest >= 18 },
  { id: "blitz_25", cat: "challenge", icon: "👑", name: "傳說殘影手速", desc: "60秒閃電戰單局對 25 題", reward: 350, progress: (s) => [s.blitzBest, 25], check: (s) => s.blitzBest >= 25 },
  { id: "mis_1", cat: "challenge", icon: "📕", name: "知錯能改小熊", desc: "錯題本雪恥 1 題", reward: 25, progress: (s) => [s.stats?.mistakesFixed || 0, 1], check: (s) => (s.stats?.mistakesFixed || 0) >= 1 },
  { id: "mis_10", cat: "challenge", icon: "🧹", name: "盲點掃除專家", desc: "錯題本雪恥 10 題", reward: 70, progress: (s) => [s.stats?.mistakesFixed || 0, 10], check: (s) => (s.stats?.mistakesFixed || 0) >= 10 },
  { id: "mis_30", cat: "challenge", icon: "🛡️", name: "零破綻考場神盾", desc: "錯題本雪恥 30 題", reward: 160, progress: (s) => [s.stats?.mistakesFixed || 0, 30], check: (s) => (s.stats?.mistakesFixed || 0) >= 30 },
  { id: "lucky_1", cat: "challenge", icon: "🎰", name: "開運第一籤", desc: "抽每日幸運籤 1 次", reward: 20, progress: (s) => [s.stats?.luckyDraws || 0, 1], check: (s) => (s.stats?.luckyDraws || 0) >= 1 },
  { id: "lucky_7", cat: "challenge", icon: "🍀", name: "七日幸運星", desc: "抽每日幸運籤 7 次", reward: 100, progress: (s) => [s.stats?.luckyDraws || 0, 7], check: (s) => (s.stats?.luckyDraws || 0) >= 7 },

  // ================= 9. 八大考科高階傳說專精 (16) =================
  ...(() => {
    const adv = [];
    const advTiers = [
      { count: 100, reward: 200, suffix: "大宗師" },
      { count: 250, reward: 400, suffix: "神話" },
    ];
    SUBJECT_ACH_SPECS.forEach((spec, sIdx) => {
      advTiers.forEach((t) => {
        adv.push({
          id: `sub_adv_${sIdx}_${t.count}`,
          cat: "subject",
          icon: spec.icon,
          name: `${spec.sub.slice(0, 2)}${t.suffix}`,
          desc: `${spec.sub}累計答對 ${t.count} 題`,
          reward: t.reward,
          progress: (s) => [s.stats?.subjectCorrect?.[spec.sub] || 0, t.count],
          check: (s) => (s.stats?.subjectCorrect?.[spec.sub] || 0) >= t.count,
        });
      });
    });
    return adv;
  })(),

  // ================= 10. 司律歷屆考古題與法條專精 (20) =================
  ...(() => {
    const pastCount = (s) =>
      Math.max(
        s.bankStats?.past?.correct || 0,
        (s.solvedIds || []).filter((id) => String(id).startsWith("past-")).length
      );
    const pastTiers = [
      [10, "📜", "考古題初體驗", 40],
      [30, "📜", "歷屆入門生", 60],
      [80, "📖", "真題熟練熊", 100],
      [150, "📖", "考點雷達開啟", 150],
      [300, "⚖️", "三百真題達人", 220],
      [500, "⚖️", "五百考古悍將", 300],
      [800, "🏛️", "八百題海征服", 420],
      [1200, "🏛️", "千題考古王者", 550],
      [2000, "👑", "歷屆試題霸主", 800],
      [3657, "🌟", "3657全真題制霸", 1500],
    ];
    const statTiers = [
      [1, "🔍", "第一次翻法條", 25],
      [5, "🔍", "條文查閱新手", 40],
      [15, "📑", "六法小書童", 65],
      [30, "📑", "條文精準對照", 95],
      [60, "📚", "法條活字典", 140],
      [100, "📚", "百條精通大師", 200],
      [200, "🏆", "人形六法全書", 350],
    ];
    const aiCount = (s) => s.bankStats?.ai?.correct || 0;
    const aiTiers = [
      [20, "🤖", "原題庫暖身熊", 40],
      [100, "🤖", "原題庫百題斬", 120],
      [300, "🤖", "雙題庫雙修王", 260],
    ];
    return [
      ...pastTiers.map(([n, icon, name, reward]) => ({
        id: `past_c_${n}`,
        cat: "quiz",
        icon,
        name,
        desc: `司律歷屆考古題累計答對 ${n} 題`,
        reward,
        progress: (s) => [pastCount(s), n],
        check: (s) => pastCount(s) >= n,
      })),
      ...statTiers.map(([n, icon, name, reward]) => ({
        id: `statute_${n}`,
        cat: "quiz",
        icon,
        name,
        desc: `於詳解點擊展開法條全文達 ${n} 次`,
        reward,
        progress: (s) => [s.stats?.statuteLookups || 0, n],
        check: (s) => (s.stats?.statuteLookups || 0) >= n,
      })),
      ...aiTiers.map(([n, icon, name, reward]) => ({
        id: `ai_c_${n}`,
        cat: "quiz",
        icon,
        name,
        desc: `原題庫累計答對 ${n} 題`,
        reward,
        progress: (s) => [aiCount(s), n],
        check: (s) => aiCount(s) >= n,
      })),
    ];
  })(),

  // ================= 11. 好友互動與共學競賽 (22) =================
  ...[
    ["fr_1", "🤝", "初遇司律戰友", "擁有 1 位司律好友", 50, (s) => s.stats?.friendsCount || 0, 1],
    ["fr_3", "🤝", "三人讀書小隊", "擁有 3 位司律好友", 100, (s) => s.stats?.friendsCount || 0, 3],
    ["fr_5", "👥", "五人黃金讀書會", "擁有 5 位司律好友", 160, (s) => s.stats?.friendsCount || 0, 5],
    ["fr_10", "🌟", "法界人氣王熊", "擁有 10 位司律好友", 300, (s) => s.stats?.friendsCount || 0, 10],
    ["aff_lv3", "☕", "咖啡戰友認證", "任一好友感情達 Lv.3", 80, (s) => s.stats?.maxFriendAffinityLv || 1, 3],
    ["aff_lv5", "⚖️", "訴狀好夥伴", "任一好友感情達 Lv.5", 150, (s) => s.stats?.maxFriendAffinityLv || 1, 5],
    ["aff_lv8", "💎", "黃金鐵桿戰友", "任一好友感情達 Lv.8", 280, (s) => s.stats?.maxFriendAffinityLv || 1, 8],
    ["aff_lv10", "💖", "靈魂伴侶熊認證", "任一好友感情達 Lv.10", 500, (s) => s.stats?.maxFriendAffinityLv || 1, 10],
    ["pk_play_1", "⚔️", "初試啼聲 PK", "完成 1 場好友 PK", 40, (s) => s.stats?.pkCompleted || 0, 1],
    ["pk_play_5", "⚔️", "PK 常勝約戰王", "完成 5 場好友 PK", 100, (s) => s.stats?.pkCompleted || 0, 5],
    ["pk_play_20", "🔥", "二十場法學決鬥", "完成 20 場好友 PK", 240, (s) => s.stats?.pkCompleted || 0, 20],
    ["pk_win_1", "🏆", "PK 首勝到手", "好友 PK 獲勝 1 場", 60, (s) => s.stats?.pkWins || 0, 1],
    ["pk_win_5", "🏆", "五勝擂台霸主", "好友 PK 獲勝 5 場", 160, (s) => s.stats?.pkWins || 0, 5],
    ["pk_win_15", "👑", "司律決鬥之王", "好友 PK 獲勝 15 場", 360, (s) => s.stats?.pkWins || 0, 15],
    ["coop_1", "🤝", "首次協力通關", "雙人協力通關 1 場", 60, (s) => s.stats?.coopPassed || 0, 1],
    ["coop_5", "🤝", "默契搭檔五連", "雙人協力通關 5 場", 160, (s) => s.stats?.coopPassed || 0, 5],
    ["coop_15", "🌟", "無敵協力雙熊", "雙人協力通關 15 場", 360, (s) => s.stats?.coopPassed || 0, 15],
    ["ct_3", "🔥", "共學三日連勝", "共學契約連勝達 3 天", 80, (s) => s.stats?.maxContractStreak || 0, 3],
    ["ct_7", "🔥", "共學七日不間斷", "共學契約連勝達 7 天", 180, (s) => s.stats?.maxContractStreak || 0, 7],
    ["ct_14", "💎", "雙週共學神隊友", "共學契約連勝達 14 天", 350, (s) => s.stats?.maxContractStreak || 0, 14],
    ["soc_10", "💌", "暖心應援小天使", "打氣/送餐/私訊/留言累計 10 次", 80, (s) => s.stats?.socialActions || 0, 10],
    ["soc_50", "💖", "司律社交暖男熊", "打氣/送餐/私訊/留言累計 50 次", 240, (s) => s.stats?.socialActions || 0, 50],
  ].map(([id, icon, name, desc, reward, fn, target]) => ({
    id,
    cat: "social",
    icon,
    name,
    desc,
    reward,
    progress: (s) => [fn(s), target],
    check: (s) => fn(s) >= target,
  })),

  // ================= 12. 扭蛋收集與卡牌升星 (18) =================
  ...(() => {
    const ownedCnt = (s) => Object.keys(s.gacha?.owned || {}).length;
    const totalPulls = (s) => s.gacha?.totalPulls || 0;
    const maxRank = (s) => {
      const owned = s.gacha?.owned || {};
      return Math.max(0, ...Object.values(owned).map((c) => Math.min(15, Number(c) || 0)));
    };
    const ssrCount = (s) => {
      const owned = s.gacha?.owned || {};
      return ["g46", "g47", "g48", "g49", "g50"].filter((id) => (owned[id] || 0) > 0).length;
    };
    return [
      ["g_pull_1", "🎲", "首次轉蛋開箱", "扭蛋抽卡 1 次", 30, totalPulls, 1],
      ["g_pull_10", "🎲", "十抽入門玩家", "扭蛋累計抽卡 10 次", 80, totalPulls, 10],
      ["g_pull_30", "✨", "三十抽扭蛋迷", "扭蛋累計抽卡 30 次", 160, totalPulls, 30],
      ["g_pull_60", "✨", "六十抽狂熱收藏", "扭蛋累計抽卡 60 次", 260, totalPulls, 60],
      ["g_pull_120", "👑", "百抽扭蛋大富翁", "扭蛋累計抽卡 120 次", 450, totalPulls, 120],
      ["g_own_5", "🎴", "圖鑑五張起手", "收集 5 種紀念卡", 50, ownedCnt, 5],
      ["g_own_15", "🎴", "圖鑑十五張達成", "收集 15 種紀念卡", 120, ownedCnt, 15],
      ["g_own_25", "📚", "卡冊半數收藏", "收集 25 種紀念卡", 220, ownedCnt, 25],
      ["g_own_35", "📚", "卡冊資深藏家", "收集 35 種紀念卡", 340, ownedCnt, 35],
      ["g_own_45", "💎", "差一步全圖鑑", "收集 45 種紀念卡", 500, ownedCnt, 45],
      ["g_own_50", "👑", "50張全圖鑑大滿貫", "集滿全部 50 種紀念卡", 1000, ownedCnt, 50],
      ["g_ssr_1", "🌟", "首張 SSR 降臨", "抽中 1 種 SSR 紀念卡", 150, ssrCount, 1],
      ["g_ssr_3", "🌟", "三張 SSR 歐皇", "收集 3 種 SSR 紀念卡", 350, ssrCount, 3],
      ["g_ssr_5", "👑", "五張 SSR 全制霸", "集滿全部 5 種 SSR 紀念卡", 800, ssrCount, 5],
      ["g_rk_3", "⭐", "三星進階卡牌", "任一卡牌升至 3 星", 60, maxRank, 3],
      ["g_rk_5", "⭐", "五星閃耀卡牌", "任一卡牌升至 5 星", 150, maxRank, 5],
      ["g_rk_10", "💎", "五鑽傳奇卡牌", "任一卡牌升至 5 鑽", 350, maxRank, 10],
      ["g_rk_15", "💖", "五愛心極致滿星", "任一卡牌升至 5 愛心滿星", 800, maxRank, 15],
    ].map(([id, icon, name, desc, reward, fn, target]) => ({
      id,
      cat: "gacha",
      icon,
      name,
      desc,
      reward,
      progress: (s) => [fn(s), target],
      check: (s) => fn(s) >= target,
    }));
  })(),

  // ================= 13. 雙熊養成、幸運籤與經濟大亨 (14) =================
  ...[
    ["lucky_14", "🍀", "十四日好運連連", "抽每日幸運籤 14 次", 160, (s) => s.stats?.luckyDraws || 0, 14],
    ["lucky_30", "🌟", "滿月幸運之神", "抽每日幸運籤 30 次", 320, (s) => s.stats?.luckyDraws || 0, 30],
    ["lucky_60", "👑", "六十日開運傳說", "抽每日幸運籤 60 次", 600, (s) => s.stats?.luckyDraws || 0, 60],
    ["lucky_jackpot", "💎", "5288 歐皇頭獎！", "抽中每日幸運籤 5,288 頭獎", 500, (s) => s.stats?.luckyJackpots || 0, 1],
    ["coin_5000", "💰", "五千熊幣大富翁", "手頭熊幣達 5,000", 350, (s) => s.coins || 0, 5000],
    ["coin_10000", "👑", "萬幣司律首富熊", "手頭熊幣達 10,000", 800, (s) => s.coins || 0, 10000],
    ["feed_50", "🍜", "五十餐美食管家", "累計餵食雙熊 50 次", 150, (s) => s.feedCount || 0, 50],
    ["feed_150", "🍜", "百五餐五星主廚", "累計餵食雙熊 150 次", 350, (s) => s.feedCount || 0, 150],
    ["play_30", "🎠", "遊樂園常客熊", "累計陪雙熊玩樂 30 次", 120, (s) => s.stats?.playCount || 0, 30],
    ["play_100", "🎠", "百次歡樂玩伴", "累計陪雙熊玩樂 100 次", 300, (s) => s.stats?.playCount || 0, 100],
    ["out_30", "🎒", "環島旅遊小熊", "累計帶雙熊出遊 30 次", 120, (s) => s.stats?.outingCount || 0, 30],
    ["out_100", "✈️", "百次冒險旅伴", "累計帶雙熊出遊 100 次", 300, (s) => s.stats?.outingCount || 0, 100],
    ["bubu_lv10", "👑", "布布十級傳說熊", "布布等級達 Lv.10", 300, (s) => s.pets?.bubu?.level || 1, 10],
    ["yier_lv10", "👑", "一二十級傳說熊", "一二等級達 Lv.10", 300, (s) => s.pets?.yier?.level || 1, 10],
  ].map(([id, icon, name, desc, reward, fn, target]) => ({
    id,
    cat: "care",
    icon,
    name,
    desc,
    reward,
    progress: (s) => [fn(s), target],
    check: (s) => fn(s) >= target,
  })),

  // ================= 14. 錯題雪恥、閃電戰與道具大師 (10) =================
  ...[
    ["mis_5", "📕", "五題盲點突破", "錯題本雪恥 5 題", 50, (s) => s.stats?.mistakesFixed || 0, 5],
    ["mis_20", "🧹", "二十題錯題剋星", "錯題本雪恥 20 題", 120, (s) => s.stats?.mistakesFixed || 0, 20],
    ["mis_60", "🛡️", "六十題無懈可擊", "錯題本雪恥 60 題", 260, (s) => s.stats?.mistakesFixed || 0, 60],
    ["mis_120", "👑", "百二錯題終結者", "錯題本雪恥 120 題", 500, (s) => s.stats?.mistakesFixed || 0, 120],
    ["prop_1", "🎒", "初試考場外掛", "使用考場外掛道具 1 次", 30, (s) => s.stats?.propsUsed || 0, 1],
    ["prop_10", "🎒", "道具戰術高手", "累計使用考場外掛 10 次", 90, (s) => s.stats?.propsUsed || 0, 10],
    ["prop_30", "✨", "外掛道具大師", "累計使用考場外掛 30 次", 200, (s) => s.stats?.propsUsed || 0, 30],
    ["prop_80", "👑", "合法外掛神人", "累計使用考場外掛 80 次", 420, (s) => s.stats?.propsUsed || 0, 80],
    ["blitz_35", "⚡", "極速三十五題", "60秒閃電戰單局對 35 題", 500, (s) => s.blitzBest || 0, 35],
    ["str_100", "🔥", "百連對法學之神", "連續答對達 100 題", 600, (s) => s.bestStreak || 0, 100],
  ].map(([id, icon, name, desc, reward, fn, target]) => ({
    id,
    cat: "challenge",
    icon,
    name,
    desc,
    reward,
    progress: (s) => [fn(s), target],
    check: (s) => fn(s) >= target,
  })),
];
