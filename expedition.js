// ===== 52-Card Idle Expedition System (放置遠征系統 v59) =====
// Routes: 疾風巡邏 (30m), 秘境研習 (2h), 跨夜遠征 (8h w/ 70% dawn shift), 公會懸賞 (4h w/ 2x daily tag)

export const EXPEDITION_TAGS = ["專注", "體力", "療癒", "靈感", "幸運"];
export const TAG_EMOJI = {
  專注: "📚",
  體力: "⚡",
  療癒: "🍵",
  靈感: "💡",
  幸運: "🍀",
};

export const EXPEDITION_ROUTES = [
  {
    id: "patrol",
    name: "疾風巡邏",
    subtitle: "明亮魔導書庫長廊",
    icon: "🏃",
    durationMin: 30,
    maxSpeedupMin: 20,
    baseCoins: [60, 90],
    baseShards: [0, 1],
    tags: ["專注", "體力"],
    themeClass: "route-patrol",
    sceneDesc: "書架背景緩慢捲動，背著小書包與小燈籠輕快小跑，偶爾翻閱漂浮魔法書！",
    diaries: [
      "在魔導書庫長廊發現一本發光的《民法總則秘笈》，靈感滿滿！",
      "小燈籠照亮了書架角落，意外撿到幾枚閃亮熊幣 ✨",
      "背著小書包輕快衝刺，順手把漂浮在空中的判例整理好啦！",
      "中途停下來翻了兩頁漂浮魔法書，爭點瞬間融會貫通！",
    ],
  },
  {
    id: "tavern",
    name: "秘境研習",
    subtitle: "暖黃燭光冒險酒館午後",
    icon: "🕯️",
    durationMin: 120,
    maxSpeedupMin: 60,
    baseCoins: [180, 260],
    baseShards: [1, 2],
    tags: ["療癒", "靈感"],
    themeClass: "route-tavern",
    sceneDesc: "暖黃燭光與窗外飄動光塵，在木桌旁品嚐熱茶與小點心，穩定翻閱厚重典籍。",
    diaries: [
      "在冒險酒館點了熱紅茶與司康，伴著暖黃燭光翻完一整章債各 🍵",
      "窗外飄進微微發光的光塵，大家安靜地各自畫著重點筆記～",
      "酒館老闆招待了小餅乾，隊伍士氣大振、發現了升星碎片！",
      "午後的木桌暖洋洋的，討論完一個冷門實務見解超有成就感！",
    ],
  },
  {
    id: "overnight",
    name: "跨夜遠征",
    subtitle: "深藍星空與營火迷霧荒野",
    icon: "🌌",
    durationMin: 480,
    maxSpeedupMin: 180,
    baseCoins: [520, 750],
    baseShards: [3, 5],
    tags: ["體力", "幸運"],
    themeClass: "route-overnight",
    sceneDesc: "戴著尖尖睡帽靠在帳篷旁打盹，營火輕微跳動；進度過 70% 後天空漸轉橘粉破曉！",
    diaries: [
      "在深藍星空下生起營火，戴著尖尖睡帽靠在帳篷旁安心打盹 🔥",
      "半夜流星劃過迷霧荒野，默默許下了「司律金榜題名」的心願 🌠",
      "進度突破 70%！天空漸漸染上橘粉色的破曉微光，迎來收成時刻 🌅",
      "清晨露水閃閃發亮，在營火旁發現了滿滿的稀有紀念品與星塵！",
    ],
  },
  {
    id: "bounty",
    name: "公會懸賞",
    subtitle: "木製懸賞佈告欄（每日輪替）",
    icon: "📌",
    durationMin: 240,
    maxSpeedupMin: 120,
    baseCoins: [320, 460],
    baseShards: [2, 4],
    tags: [], // Dynamic daily tag!
    themeClass: "route-bounty",
    sceneDesc: "貼滿懸賞海報的木製佈告欄，符合今日「2x 標籤」的隊伍可獲得 1.5x 豐厚懸賞！",
    diaries: [
      "揭下木製佈告欄上閃閃發亮的「2x 標籤」特派委託，全隊熱血出發！",
      "順利完成公會委託的法條搜查任務，獲得滿滿懸賞金與抽卡券碎片！",
      "冷門卡牌今天大顯神威，連公會會長都拍手稱讚 👏",
      "趕在每日輪替倒數前凱旋歸來，把委託徽章貼滿了行李箱！",
    ],
  },
];

const STAR_THRESHOLDS = {
  N: [1, 3, 6, 10, 15],
  R: [1, 3, 6, 10, 15],
  SR: [1, 2, 4, 6, 9],
  SSR: [1, 2, 3, 4, 6],
  UR: [1, 2, 3, 4, 5],
};

export const STARDUST_OVERFLOW = { N: 5, R: 15, SR: 40, SSR: 100, UR: 250 };

let cardStatsMap = {};
let cardStatsPromise = null;

export async function ensureExpeditionCardsLoaded() {
  if (Object.keys(cardStatsMap).length > 0) return cardStatsMap;
  if (cardStatsPromise) return cardStatsPromise;
  cardStatsPromise = fetch("data/expedition_cards.json?v=64")
    .then((r) => (r.ok ? r.json() : {}))
    .then((d) => {
      if (d && typeof d === "object") cardStatsMap = d;
      return cardStatsMap;
    })
    .catch(() => ({}));
  return cardStatsPromise;
}

export function getCardExpeditionMeta(cardId) {
  return (
    cardStatsMap[cardId] || {
      id: cardId,
      rarity: cardId.startsWith("u") ? "UR" : "N",
      eff: 15,
      luck: 8,
      tags: ["專注"],
    }
  );
}

export function getCardStarLevel(rarity, count) {
  const c = Number(count) || 0;
  if (c <= 0) return 0;
  const arr = STAR_THRESHOLDS[rarity] || STAR_THRESHOLDS.N;
  let star = 1;
  for (let i = 0; i < arr.length; i++) {
    if (c >= arr[i]) star = i + 1;
  }
  return star;
}

export function getCardEffectiveStats(cardId, rarity, count) {
  const meta = getCardExpeditionMeta(cardId);
  const star = Math.max(1, getCardStarLevel(rarity || meta.rarity, count || 1));
  const mult = 1 + (star - 1) * 0.15;
  return {
    star,
    eff: Math.round((meta.eff || 15) * mult),
    luck: Math.round((meta.luck || 8) * mult),
    tags: meta.tags || ["專注"],
  };
}

export function getDailyBountyTag(dateObj = new Date()) {
  const dayNum = Math.floor(dateObj.getTime() / 86400000);
  return EXPEDITION_TAGS[dayNum % EXPEDITION_TAGS.length];
}

export function getDailyResetCountdownText() {
  const now = new Date();
  const next = new Date(now);
  next.setHours(24, 0, 0, 0);
  const diffSec = Math.max(0, Math.floor((next - now) / 1000));
  const h = Math.floor(diffSec / 3600);
  const m = Math.floor((diffSec % 3600) / 60);
  return `${String(h).padStart(2, "0")}時${String(m).padStart(2, "0")}分後輪替`;
}

export function computeTeamSummary(state, routeId) {
  const exp = state.expedition || {};
  const mascot = exp.mascot || null;
  const members = Array.isArray(exp.members) ? exp.members.filter(Boolean) : [];
  const owned = state.gacha?.owned || {};
  const route = EXPEDITION_ROUTES.find((r) => r.id === routeId) || EXPEDITION_ROUTES[0];
  const targetTags = route.id === "bounty" ? [getDailyBountyTag()] : route.tags;

  let totalEff = 0;
  let totalLuck = 0;
  const tagCounts = {};

  const allTeam = [...members];
  allTeam.forEach((cid) => {
    const meta = getCardExpeditionMeta(cid);
    const st = getCardEffectiveStats(cid, meta.rarity, owned[cid] || 1);
    totalEff += st.eff;
    totalLuck += st.luck;
    st.tags.forEach((t) => {
      tagCounts[t] = (tagCounts[t] || 0) + 1;
    });
  });

  // Tag synergy bonus (2 same tags = +15%, 3+ same tags = +30%)
  let synergyBonus = 0;
  let synergyText = "尚未觸發標籤羈絆";
  Object.entries(tagCounts).forEach(([t, cnt]) => {
    if (cnt >= 3 && synergyBonus < 0.3) {
      synergyBonus = 0.3;
      synergyText = `✨ 三卡【${TAG_EMOJI[t] || ""}${t}】羈絆：收益 +30%`;
    } else if (cnt >= 2 && synergyBonus < 0.15) {
      synergyBonus = 0.15;
      synergyText = `✨ 雙卡【${TAG_EMOJI[t] || ""}${t}】羈絆：收益 +15%`;
    }
  });

  // Route recommended tag match
  const matchedRouteTag = targetTags.some((t) => (tagCounts[t] || 0) > 0);
  const bountyBonus = route.id === "bounty" && matchedRouteTag ? 0.5 : matchedRouteTag ? 0.15 : 0;

  return {
    mascot,
    members,
    totalEff,
    totalLuck,
    synergyBonus,
    synergyText,
    bountyBonus,
    hasUr01: mascot === "u01",
    hasUr02: mascot === "u02",
  };
}

export function estimateExpeditionRewards(state, routeId) {
  const route = EXPEDITION_ROUTES.find((r) => r.id === routeId) || EXPEDITION_ROUTES[0];
  const sum = computeTeamSummary(state, route.id);
  const effMult = 1 + sum.totalEff / 200;
  const tagMult = 1 + sum.synergyBonus + sum.bountyBonus;
  const minCoins = Math.round(route.baseCoins[0] * effMult * tagMult);
  const maxCoins = Math.round(route.baseCoins[1] * effMult * tagMult);
  const baseMinDust = route.baseShards[0] * 10 + (sum.hasUr02 ? 25 : 0);
  const baseMaxDust = route.baseShards[1] * 10 + (sum.hasUr02 ? 25 : 0);
  const doublePct = Math.round(Math.min(0.65, sum.totalLuck / 350 + (sum.hasUr02 ? 0.25 : 0)) * 100);
  const auraMeta = sum.mascot ? getCardExpeditionMeta(sum.mascot) : null;
  return {
    minCoins,
    maxCoins,
    minDust: baseMinDust,
    maxDust: baseMaxDust,
    doublePct,
    auraName: auraMeta?.skillName || "",
    auraDesc: auraMeta?.aura || "",
    sum,
  };
}

export function applyExpeditionCardsOverride(overrideMap) {
  if (overrideMap && typeof overrideMap === "object" && Object.keys(overrideMap).length > 0) {
    cardStatsMap = { ...cardStatsMap, ...overrideMap };
  }
}
