// 100 Creative Taiwan Bar & Bear Nurturing Achievements

export const ACH_CATEGORIES = [
  { key: "all", label: "全部" },
  { key: "claimable", label: "🎁 可領取" },
  { key: "quiz", label: "📚 答題連勝" },
  { key: "subject", label: "⚖️ 考科專精" },
  { key: "care", label: "🐻 寵物養成" },
  { key: "couple", label: "💕 約會相處" },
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
  { id: "coin_100", cat: "challenge", icon: "🪙", name: "百元小金庫", desc: "手頭金幣達 100", reward: 25, progress: (s) => [s.coins, 100], check: (s) => s.coins >= 100 },
  { id: "coin_300", cat: "challenge", icon: "💰", name: "事務所合夥人", desc: "手頭金幣達 300", reward: 50, progress: (s) => [s.coins, 300], check: (s) => s.coins >= 300 },
  { id: "coin_600", cat: "challenge", icon: "🏦", name: "法學理財專家", desc: "手頭金幣達 600", reward: 80, progress: (s) => [s.coins, 600], check: (s) => s.coins >= 600 },
  { id: "coin_1500", cat: "challenge", icon: "💎", name: "頂級大律身價", desc: "手頭金幣達 1500", reward: 150, progress: (s) => [s.coins, 1500], check: (s) => s.coins >= 1500 },
  { id: "coin_3000", cat: "challenge", icon: "👑", name: "法界億萬富翁熊", desc: "手頭金幣達 3000", reward: 300, progress: (s) => [s.coins, 3000], check: (s) => s.coins >= 3000 },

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
];
