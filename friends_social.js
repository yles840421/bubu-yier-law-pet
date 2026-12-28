// Friends, Realtime Chat, 10Q Async Law PK, Leaderboard, and Daily Cheer for 布布與一二
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  addDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  getDocs,
  onSnapshot,
  arrayUnion,
  increment,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";
import { db } from "./firebase_sync.js?v=33";

export const CHEER_STICKERS = [
  { id: "s01", emoji: "⚖️", text: "布布幫你敲法槌加油！" },
  { id: "s02", emoji: "📚", text: "一二提醒你快去刷法條！" },
  { id: "s03", emoji: "🍜", text: "刷完這輪一起吃拉麵！" },
  { id: "s04", emoji: "🏆", text: "司律必勝！上榜衝衝衝！" },
  { id: "s05", emoji: "🐻", text: "累了就讓雙熊抱抱你！" },
  { id: "s06", emoji: "☕", text: "一二幫你泡好熱美式了，繼續撐住！" },
  { id: "s07", emoji: "🔥", text: "今天題感超燙，趁勝追擊！" },
  { id: "s08", emoji: "📖", text: "六法翻起來，大法官都在看著你！" },
  { id: "s09", emoji: "🍔", text: "答對十題就一起去吃雙層漢堡！" },
  { id: "s10", emoji: "🍗", text: "布布把脆皮炸雞留給努力的你！" },
  { id: "s11", emoji: "🧠", text: "構成要件該當性秒殺！太強了！" },
  { id: "s12", emoji: "✍️", text: "申論爭點抓得超準，筆下生風！" },
  { id: "s13", emoji: "🌟", text: "今天的你也離金榜更近一步了！" },
  { id: "s14", emoji: "🛡️", text: "信賴保護啟動！雙熊守護你的進度！" },
  { id: "s15", emoji: "⚡", text: "比例原則三步驟，解題快狠準！" },
  { id: "s16", emoji: "🍀", text: "布布送你四葉幸運草，考題全都會！" },
  { id: "s17", emoji: "🐼", text: "一二默默幫你畫好重點螢光筆了！" },
  { id: "s18", emoji: "💤", text: "讀累了記得小睡 15 分鐘再戰喔！" },
  { id: "s19", emoji: "🎯", text: "請求權基礎一條條對，穩穩拿分！" },
  { id: "s20", emoji: "🚀", text: "二試倒數衝刺，一起火箭升空！" },
  { id: "s21", emoji: "🧋", text: "珍珠奶茶應援送到！補滿糖分再寫一回！" },
  { id: "s22", emoji: "🏛️", text: "憲法法庭精神同在，基本權守護神是你！" },
  { id: "s23", emoji: "📜", text: "釋字跟憲判字都乖乖進你腦袋裡！" },
  { id: "s24", emoji: "🔍", text: "違法性跟罪責看清楚，陷阱題退散！" },
  { id: "s25", emoji: "💪", text: "就算錯題也沒關係，錯一次就多記住一題！" },
  { id: "s26", emoji: "🎀", text: "布布幫你綁上必勝頭帶！" },
  { id: "s27", emoji: "🍰", text: "寫完這科就吃塊草莓蛋糕慶祝！" },
  { id: "s28", emoji: "🕊️", text: "善意第三人保護傘開起來，好運滿滿！" },
  { id: "s29", emoji: "📌", text: "這個考點超重要，一二幫你釘在心上！" },
  { id: "s30", emoji: "🎵", text: "讀書節奏剛剛好，聽著雨聲繼續刷！" },
  { id: "s31", emoji: "🌈", text: "熬過題海就是屬於你的彩虹榜單！" },
  { id: "s32", emoji: "🥊", text: "把刑法三階論打得落花流水吧！" },
  { id: "s33", emoji: "📦", text: "公司證交條文打包帶走，一題都不漏！" },
  { id: "s34", emoji: "🧭", text: "行政處分定性不迷路，雙熊當你的指南針！" },
  { id: "s35", emoji: "💌", text: "收到來自戰友的溫暖應援小紙條！" },
  { id: "s36", emoji: "🌙", text: "夜深了還一起拚，我們都是榜上有名的人！" },
  { id: "s37", emoji: "☀️", text: "早安戰友！今天先來 10 題暖暖腦！" },
  { id: "s38", emoji: "🍰", text: "民事訴訟既判力範圍，今天一定搞懂它！" },
  { id: "s39", emoji: "🔐", text: "傳聞法則例外背熟，刑訴穩穩拿高分！" },
  { id: "s40", emoji: "🎉", text: "連勝不能斷！布布在終點線揮旗等你！" },
  { id: "s41", emoji: "🧸", text: "抱緊一二充個電，馬上元氣滿滿！" },
  { id: "s42", emoji: "📝", text: "實務見解跟學說爭議一次通通拿下！" },
  { id: "s43", emoji: "🍡", text: "雙熊遞上熱呼呼糰子，讀書辛苦啦！" },
  { id: "s44", emoji: "🏅", text: "未來的律師／司法官，現在正在發光中！" },
  { id: "s45", emoji: "🌊", text: "題目再難也不怕，我們一起乘風破浪！" },
  { id: "s46", emoji: "🔔", text: "叮咚！布布提醒你喝口水伸伸懶腰！" },
  { id: "s47", emoji: "✨", text: "你認真的樣子連 SSR 卡都要給你鼓掌！" },
  { id: "s48", emoji: "🍲", text: "考完這回就約去吃大餐慶功！" },
  { id: "s49", emoji: "🤝", text: "有戰友陪著刷題，一點都不孤單！" },
  { id: "s50", emoji: "💖", text: "雙熊最喜歡努力不懈的你了，加油！" },
];

export const FRIEND_AFFINITY_LEVELS = [
  { level: 1, min: 0, title: "🌱 初識法友" },
  { level: 2, min: 20, title: "📖 同窗書友" },
  { level: 3, min: 50, title: "☕ 咖啡戰友" },
  { level: 4, min: 90, title: "📚 六法搭檔" },
  { level: 5, min: 140, title: "⚖️ 訴狀夥伴" },
  { level: 6, min: 200, title: "🔥 衝刺盟友" },
  { level: 7, min: 280, title: "🍜 宵夜飯友" },
  { level: 8, min: 380, title: "💎 黃金戰友" },
  { level: 9, min: 500, title: "👑 司律神隊友" },
  { level: 10, min: 650, title: "💖 靈魂伴侶熊" },
];

export function getFriendAffinityInfo(rawAffinity = 0) {
  const affinity = Math.max(0, Math.floor(Number(rawAffinity) || 0));
  let cur = FRIEND_AFFINITY_LEVELS[0];
  let next = FRIEND_AFFINITY_LEVELS[1];
  for (let i = 0; i < FRIEND_AFFINITY_LEVELS.length; i++) {
    if (affinity >= FRIEND_AFFINITY_LEVELS[i].min) {
      cur = FRIEND_AFFINITY_LEVELS[i];
      next = FRIEND_AFFINITY_LEVELS[i + 1] || null;
    }
  }
  const progressPct = next
    ? Math.min(100, Math.round(((affinity - cur.min) / (next.min - cur.min)) * 100))
    : 100;
  return {
    level: cur.level,
    title: cur.title,
    affinity,
    nextMin: next ? next.min : null,
    progressPct,
  };
}

export async function addFriendAffinity(pairId, delta) {
  if (!pairId || !delta) return;
  try {
    await updateDoc(doc(db, "friendships", pairId), {
      affinity: increment(delta),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    console.warn("addFriendAffinity skipped:", err?.message || err);
  }
}

export function makePairId(uidA, uidB) {
  return [uidA, uidB].sort().join("_");
}

function deriveFriendCode(uid) {
  // Deterministic readable 6-char code from uid (no ambiguous O/0/I/1)
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let h1 = 2166136261;
  let h2 = 16777619;
  for (let i = 0; i < uid.length; i++) {
    const c = uid.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 16777619) >>> 0;
    h2 = Math.imul(h2 ^ (c + i * 31), 2246822519) >>> 0;
  }
  let code = "";
  let v = h1;
  for (let i = 0; i < 3; i++) {
    code += alphabet[v % alphabet.length];
    v = Math.floor(v / alphabet.length);
  }
  v = h2;
  for (let i = 0; i < 3; i++) {
    code += alphabet[v % alphabet.length];
    v = Math.floor(v / alphabet.length);
  }
  return code;
}

export async function syncUserProfile(user, stats) {
  if (!user) return null;
  const ref = doc(db, "profiles", user.uid);
  const snap = await getDoc(ref);
  const existing = snap.exists() ? snap.data() : {};
  const friendCode = existing.friendCode || deriveFriendCode(user.uid);
  const displayName = existing.displayName || user.displayName || "司律小熊友";

  const profile = {
    uid: user.uid,
    displayName,
    photoURL: user.photoURL || "",
    friendCode,
    bubuLevel: stats.bubuLevel || 1,
    yierLevel: stats.yierLevel || 1,
    coupleLevel: stats.coupleLevel || 1,
    totalCorrect: stats.totalCorrect || 0,
    bestStreak: stats.bestStreak || 0,
    gachaCount: stats.gachaCount || 0,
    pkWins: existing.pkWins || 0,
    updatedAt: serverTimestamp(),
  };

  await setDoc(ref, profile, { merge: true });
  // Map friendCode -> uid for instant O(1) lookup
  await setDoc(
    doc(db, "friendCodes", friendCode),
    { uid: user.uid, displayName, updatedAt: serverTimestamp() },
    { merge: true }
  );
  return { ...existing, ...profile };
}

export async function updateMyNickname(user, newName) {
  const clean = String(newName || "").trim().slice(0, 16);
  if (!user || !clean) throw new Error("暱稱不可為空");
  await setDoc(
    doc(db, "profiles", user.uid),
    { displayName: clean, updatedAt: serverTimestamp() },
    { merge: true }
  );
  return clean;
}

export async function sendFriendRequestByCode(myProfile, rawCode) {
  const code = String(rawCode || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .replace(/^BUBU/, "");
  if (code.length !== 6) {
    throw new Error("請輸入 6 碼好友代碼（例如 A7K9M2）");
  }
  if (code === myProfile.friendCode) {
    throw new Error("不能加自己為好友喔！");
  }

  const codeSnap = await getDoc(doc(db, "friendCodes", code));
  if (!codeSnap.exists()) {
    throw new Error("找不到這個好友代碼，請確認對方已登入 Google 並開啟過好友頁");
  }
  const targetUid = codeSnap.data().uid;
  if (!targetUid || targetUid === myProfile.uid) {
    throw new Error("找不到有效的好友帳號");
  }

  const pairId = makePairId(myProfile.uid, targetUid);
  const fRef = doc(db, "friendships", pairId);
  const fSnap = await getDoc(fRef);
  if (fSnap.exists()) {
    const data = fSnap.data();
    if (data.status === "accepted") throw new Error("你們已經是好友囉！");
    if (data.requester === myProfile.uid) throw new Error("已經送出邀請，等待對方同意中！");
    // The other side already invited us -> auto accept!
    await updateDoc(fRef, { status: "accepted", updatedAt: serverTimestamp() });
    return { autoAccepted: true, targetName: codeSnap.data().displayName || "好友" };
  }

  await setDoc(fRef, {
    pairId,
    users: [myProfile.uid, targetUid].sort(),
    requester: myProfile.uid,
    requesterName: myProfile.displayName || "司律小熊友",
    targetUid,
    status: "pending",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return { autoAccepted: false, targetName: codeSnap.data().displayName || "好友" };
}

export async function respondFriendRequest(pairId, accept) {
  const fRef = doc(db, "friendships", pairId);
  if (accept) {
    await updateDoc(fRef, { status: "accepted", updatedAt: serverTimestamp() });
  } else {
    await deleteDoc(fRef);
  }
}

export async function removeFriendship(pairId) {
  await deleteDoc(doc(db, "friendships", pairId));
}

export async function loadFriendshipsAndProfiles(myUid) {
  const q = query(collection(db, "friendships"), where("users", "array-contains", myUid));
  const snap = await getDocs(q);

  const accepted = [];
  const incoming = [];
  const outgoing = [];
  const otherUids = new Set();

  snap.forEach((d) => {
    const data = { id: d.id, ...d.data() };
    const otherUid = (data.users || []).find((u) => u !== myUid);
    if (!otherUid) return;
    data.otherUid = otherUid;
    otherUids.add(otherUid);
    if (data.status === "accepted") accepted.push(data);
    else if (data.requester === myUid) outgoing.push(data);
    else incoming.push(data);
  });

  const profiles = {};
  await Promise.all(
    Array.from(otherUids).map(async (uid) => {
      try {
        const pSnap = await getDoc(doc(db, "profiles", uid));
        if (pSnap.exists()) profiles[uid] = pSnap.data();
      } catch {
        // Ignore single profile read error
      }
    })
  );

  return { accepted, incoming, outgoing, profiles };
}

// ===== Realtime Chat (小紙條) =====
export function subscribeChatMessages(pairId, onMessages, onError) {
  const q = query(
    collection(db, "friendships", pairId, "messages"),
    orderBy("createdAt", "desc"),
    limit(40)
  );
  return onSnapshot(
    q,
    (snap) => {
      const list = [];
      snap.forEach((d) => list.push({ id: d.id, ...d.data() }));
      list.reverse();
      onMessages(list);
    },
    (err) => {
      console.error("Chat subscribe error:", err);
      if (onError) onError(err);
      else onMessages([]);
    }
  );
}

export async function sendChatMessage(pairId, myProfile, text, sticker = "") {
  const cleanText = String(text || "").trim().slice(0, 160);
  if (!cleanText && !sticker) return;
  await addDoc(collection(db, "friendships", pairId, "messages"), {
    senderUid: myProfile.uid,
    senderName: myProfile.displayName || "小熊友",
    text: cleanText,
    sticker: sticker || "",
    createdAt: serverTimestamp(),
  });
  try {
    await updateDoc(doc(db, "friendships", pairId), {
      lastMsgAt: Date.now(),
      lastMsgBy: myProfile.uid,
    });
  } catch {
    // Ignore metadata update failure
  }
}

// ===== Hourly Cheer (每小時一次：拜訪好友小窩打氣) =====
export async function sendDailyCheer(myProfile, targetUid, dateKey, hourKey = dateKey) {
  const cheerId = `${myProfile.uid}_${targetUid}_${hourKey}`;
  const ref = doc(db, "cheers", cheerId);
  const snap = await getDoc(ref);
  if (snap.exists()) {
    throw new Error("這個小時已經幫這位好友打氣過囉，下個整點再來！");
  }
  await setDoc(ref, {
    id: cheerId,
    fromUid: myProfile.uid,
    fromName: myProfile.displayName || "小熊友",
    toUid: targetUid,
    dateKey,
    hourKey,
    claimed: false,
    createdAt: serverTimestamp(),
  });
  return true;
}

export async function loadTodayCheers(myUid, dateKey, currentHourKey = dateKey) {
  const qIn = query(
    collection(db, "cheers"),
    where("toUid", "==", myUid),
    where("dateKey", "==", dateKey)
  );
  const qOut = query(
    collection(db, "cheers"),
    where("fromUid", "==", myUid),
    where("dateKey", "==", dateKey)
  );
  const [inSnap, outSnap] = await Promise.all([getDocs(qIn), getDocs(qOut)]);
  const received = [];
  const sentToUids = new Set();
  inSnap.forEach((d) => received.push({ id: d.id, ...d.data() }));
  outSnap.forEach((d) => {
    const data = d.data();
    // Only mark as already cheered if cheered in the current hour slot
    if ((data.hourKey || data.dateKey) === currentHourKey) {
      sentToUids.add(data.toUid);
    }
  });
  return { received, sentToUids };
}

export async function claimCheerReward(cheerId) {
  await updateDoc(doc(db, "cheers", cheerId), { claimed: true });
}

// ===== Async 10-Question Law PK (好友司律 PK 賽) =====
export async function createPkChallenge({
  myProfile,
  opponentProfile,
  subject,
  questionIds,
  correctAnswers = [],
  score,
  timeMs,
  answers = [],
}) {
  const pairId = makePairId(myProfile.uid, opponentProfile.uid);
  const docRef = await addDoc(collection(db, "pkChallenges"), {
    pairId,
    users: [myProfile.uid, opponentProfile.uid].sort(),
    challengerUid: myProfile.uid,
    challengerName: myProfile.displayName || "小熊友",
    opponentUid: opponentProfile.uid,
    opponentName: opponentProfile.displayName || "好友",
    subject,
    questionIds,
    correctAnswers,
    challengerScore: score,
    challengerTimeMs: timeMs,
    challengerAnswers: answers,
    opponentScore: null,
    opponentTimeMs: null,
    opponentAnswers: [],
    notes: [],
    status: "waiting_opponent",
    winnerUid: "",
    rewardClaimedBy: [],
    createdAt: serverTimestamp(),
    completedAt: null,
  });
  return docRef.id;
}

export async function submitOpponentPkResult(challenge, myUid, score, timeMs, answers = [], fallbackCorrectAnswers = []) {
  let winnerUid = "TIE";
  if (score > challenge.challengerScore) winnerUid = myUid;
  else if (score < challenge.challengerScore) winnerUid = challenge.challengerUid;
  else if (timeMs < challenge.challengerTimeMs) winnerUid = myUid;
  else if (timeMs > challenge.challengerTimeMs) winnerUid = challenge.challengerUid;

  await updateDoc(doc(db, "pkChallenges", challenge.id), {
    opponentScore: score,
    opponentTimeMs: timeMs,
    opponentAnswers: answers,
    status: "completed",
    winnerUid,
    completedAt: serverTimestamp(),
  });

  const cAns = challenge.correctAnswers?.length ? challenge.correctAnswers : fallbackCorrectAnswers;
  await recordPairQuestionResults(
    challenge.pairId || makePairId(challenge.challengerUid, myUid),
    challenge.users,
    challenge.questionIds || [],
    cAns,
    challenge.challengerAnswers || [],
    answers
  );

  if (winnerUid === myUid) {
    // Increment my pkWins in my own profile
    const pRef = doc(db, "profiles", myUid);
    const pSnap = await getDoc(pRef);
    const curWins = pSnap.exists() ? pSnap.data().pkWins || 0 : 0;
    await setDoc(pRef, { pkWins: curWins + 1, updatedAt: serverTimestamp() }, { merge: true });
  }
  return winnerUid;
}

export async function claimPkReward(challengeId, myUid, isWinner) {
  await updateDoc(doc(db, "pkChallenges", challengeId), {
    rewardClaimedBy: arrayUnion(myUid),
  });
  if (isWinner) {
    const pRef = doc(db, "profiles", myUid);
    const pSnap = await getDoc(pRef);
    const curWins = pSnap.exists() ? pSnap.data().pkWins || 0 : 0;
    await setDoc(pRef, { pkWins: curWins + 1, updatedAt: serverTimestamp() }, { merge: true });
  }
}

export async function loadMyPkChallenges(myUid) {
  const q = query(
    collection(db, "pkChallenges"),
    where("users", "array-contains", myUid),
    limit(100)
  );
  const snap = await getDocs(q);
  const list = [];
  snap.forEach((d) => list.push({ id: d.id, ...d.data() }));
  list.sort((a, b) => {
    const ta = a.createdAt?.seconds || 0;
    const tb = b.createdAt?.seconds || 0;
    return tb - ta;
  });
  return list;
}

export function buildLeaderboard(myProfile, friendProfilesMap, metric = "totalCorrect") {
  const rows = [];
  if (myProfile) rows.push({ ...myProfile, isMe: true });
  for (const p of Object.values(friendProfilesMap || {})) {
    if (p && p.uid && p.uid !== myProfile?.uid) {
      rows.push({ ...p, isMe: false });
    }
  }
  rows.sort((a, b) => (b[metric] || 0) - (a[metric] || 0));
  return rows;
}

// ===== 1. Friend Guestbook (公開打氣留言板 + 親一個/抱一下小印章) =====
export const GUESTBOOK_STAMPS = [
  { id: "kiss", emoji: "😘", label: "親一個" },
  { id: "hug", emoji: "🫂", label: "抱一下" },
  { id: "coffee", emoji: "☕", label: "遞咖啡" },
  { id: "fire", emoji: "🔥", label: "衝刺中" },
];

export async function loadGuestbook(targetUid) {
  const q = query(
    collection(db, "profiles", targetUid, "guestbook"),
    orderBy("createdAt", "desc"),
    limit(25)
  );
  const snap = await getDocs(q);
  const list = [];
  snap.forEach((d) => list.push({ id: d.id, ...d.data() }));
  return list;
}

export async function postGuestbookNote(targetUid, myProfile, stampId, text) {
  const clean = String(text || "").trim().slice(0, 120);
  const stamp = GUESTBOOK_STAMPS.find((s) => s.id === stampId) || GUESTBOOK_STAMPS[0];
  if (!clean) throw new Error("請輸入留言內容喔！");
  await addDoc(collection(db, "profiles", targetUid, "guestbook"), {
    authorUid: myProfile.uid,
    authorName: myProfile.displayName || "小熊友",
    authorPhoto: myProfile.photoURL || "",
    stampId: stamp.id,
    stampEmoji: stamp.emoji,
    stampLabel: stamp.label,
    text: clean,
    createdAt: serverTimestamp(),
  });
}

// ===== 4. Free Daily Meal Gift (應援拉麵/漢堡/炸雞免費餵食) =====
export async function sendMealGift(myProfile, targetUid, mealKey, message, dateKey) {
  const giftId = `${myProfile.uid}_${targetUid}_${dateKey}`;
  const ref = doc(db, "mealGifts", giftId);
  const snap = await getDoc(ref);
  if (snap.exists()) {
    throw new Error("今天已經送過這位好友應援餐點囉！");
  }
  const cleanMsg = String(message || "").trim().slice(0, 60) || "加油！吃飽繼續衝司律！";
  await setDoc(ref, {
    id: giftId,
    fromUid: myProfile.uid,
    fromName: myProfile.displayName || "小熊友",
    toUid: targetUid,
    mealKey,
    message: cleanMsg,
    dateKey,
    claimed: false,
    createdAt: serverTimestamp(),
  });
}

export async function loadTodayMealGifts(myUid, dateKey) {
  const qIn = query(
    collection(db, "mealGifts"),
    where("toUid", "==", myUid),
    where("dateKey", "==", dateKey)
  );
  const qOut = query(
    collection(db, "mealGifts"),
    where("fromUid", "==", myUid),
    where("dateKey", "==", dateKey)
  );
  const [inSnap, outSnap] = await Promise.all([getDocs(qIn), getDocs(qOut)]);
  const received = [];
  const sentToUids = new Set();
  inSnap.forEach((d) => received.push({ id: d.id, ...d.data() }));
  outSnap.forEach((d) => sentToUids.add(d.data().toUid));
  return { received, sentToUids };
}

export async function claimMealGift(giftId) {
  await updateDoc(doc(db, "mealGifts", giftId), { claimed: true });
}

// ===== 3. Daily 10Q Study Contract + Nudge + Hell Makeup Exam =====
export const CONTRACT_MILESTONES = [
  { days: 3, reward: 50 },
  { days: 7, reward: 120 },
  { days: 14, reward: 260 },
  { days: 30, reward: 600 },
];

export async function loadStudyContracts(myUid) {
  const q = query(collection(db, "studyContracts"), where("users", "array-contains", myUid));
  const snap = await getDocs(q);
  const list = [];
  snap.forEach((d) => list.push({ id: d.id, ...d.data() }));
  return list;
}

export async function createStudyContract(myProfile, partnerProfile) {
  const pairId = makePairId(myProfile.uid, partnerProfile.uid);
  const ref = doc(db, "studyContracts", pairId);
  const snap = await getDoc(ref);
  if (snap.exists()) {
    throw new Error("你們已經締結共學連勝契約囉！");
  }
  await setDoc(ref, {
    pairId,
    users: [myProfile.uid, partnerProfile.uid].sort(),
    names: {
      [myProfile.uid]: myProfile.displayName || "小熊友",
      [partnerProfile.uid]: partnerProfile.displayName || "好友",
    },
    streak: 0,
    brokenPrevStreak: 0,
    lastCompletedDate: "",
    daily: {},
    claimedMilestones: {},
    nudge: null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export function isContractStreakBroken(contract, todayKey, yesterdayKey) {
  if (!contract) return false;
  if ((contract.brokenPrevStreak || 0) > 0) return true;
  if (
    (contract.streak || 0) > 0 &&
    contract.lastCompletedDate &&
    contract.lastCompletedDate !== todayKey &&
    contract.lastCompletedDate !== yesterdayKey
  ) {
    return true;
  }
  return false;
}

export async function submitContractDaily(contract, myUid, score, dateKey, yesterdayKey, extra = {}) {
  const ref = doc(db, "studyContracts", contract.id);
  const snap = await getDoc(ref);
  const cur = snap.exists() ? snap.data() : contract;
  const daily = { ...(cur.daily || {}) };
  const prevToday = daily[dateKey] || {};
  const todayScores = {
    ...prevToday,
    [myUid]: score,
    questionIds: prevToday.questionIds?.length ? prevToday.questionIds : extra.questionIds || [],
    correctAnswers: prevToday.correctAnswers?.length ? prevToday.correctAnswers : extra.correctAnswers || [],
    answers: {
      ...(prevToday.answers || {}),
      ...(Array.isArray(extra.answers) ? { [myUid]: extra.answers } : {}),
    },
    notes: Array.isArray(prevToday.notes) ? prevToday.notes : [],
  };
  daily[dateKey] = todayScores;

  const partnerUid = (cur.users || []).find((u) => u !== myUid);
  const myPass = (todayScores[myUid] || 0) >= 5;
  const partnerPass = partnerUid ? (todayScores[partnerUid] || 0) >= 5 : false;

  let streak = cur.streak || 0;
  let brokenPrevStreak = cur.brokenPrevStreak || 0;
  let lastCompletedDate = cur.lastCompletedDate || "";
  let streakIncreased = false;

  // Detect if previous streak had already broken before today
  if (streak > 0 && lastCompletedDate && lastCompletedDate !== dateKey && lastCompletedDate !== yesterdayKey) {
    brokenPrevStreak = Math.max(brokenPrevStreak, streak);
    streak = 0;
  }

  if (myPass && partnerPass && lastCompletedDate !== dateKey) {
    streak += 1;
    lastCompletedDate = dateKey;
    streakIncreased = true;
  }

  await updateDoc(ref, {
    daily,
    streak,
    brokenPrevStreak,
    lastCompletedDate,
    updatedAt: serverTimestamp(),
  });
  return { streak, streakIncreased, myPass, partnerPass };
}

export async function postContractDailyNote(contractId, dateKey, questionId, myProfile, text) {
  const clean = String(text || "").trim().slice(0, 140);
  if (!clean) throw new Error("請輸入留言內容喔！");
  const noteObj = {
    qId: questionId,
    uid: myProfile.uid,
    name: myProfile.displayName || "小熊友",
    text: clean,
    at: Date.now(),
  };
  await updateDoc(doc(db, "studyContracts", contractId), {
    [`daily.${dateKey}.notes`]: arrayUnion(noteObj),
    updatedAt: serverTimestamp(),
  });
  return noteObj;
}

export async function sendStudyNudge(contractId, myProfile) {
  await updateDoc(doc(db, "studyContracts", contractId), {
    nudge: {
      fromUid: myProfile.uid,
      fromName: myProfile.displayName || "戰友",
      at: Date.now(),
    },
    updatedAt: serverTimestamp(),
  });
}

export async function submitHellMakeup(contract, score, total, yesterdayKey) {
  const passed = total > 0 && score / total >= 0.5;
  if (!passed) return { passed: false, restoredStreak: contract.streak || 0 };

  const ref = doc(db, "studyContracts", contract.id);
  const snap = await getDoc(ref);
  const cur = snap.exists() ? snap.data() : contract;
  const restored = Math.max(cur.streak || 0, cur.brokenPrevStreak || 0, 1);

  await updateDoc(ref, {
    streak: restored,
    brokenPrevStreak: 0,
    lastCompletedDate: yesterdayKey,
    updatedAt: serverTimestamp(),
  });
  return { passed: true, restoredStreak: restored };
}

export async function claimContractMilestone(contract, myUid, days) {
  const ref = doc(db, "studyContracts", contract.id);
  const claimedMap = { ...(contract.claimedMilestones || {}) };
  const mine = Array.isArray(claimedMap[myUid]) ? [...claimedMap[myUid]] : [];
  if (mine.includes(days)) return false;
  mine.push(days);
  claimedMap[myUid] = mine;
  await updateDoc(ref, { claimedMilestones: claimedMap, updatedAt: serverTimestamp() });
  return true;
}

// ===== 5. Co-op 20Q Relay Challenge (雙人協力通關 + 記錄已通過題目不重複) =====
export async function loadPairQuestionStats(pairId) {
  const snap = await getDoc(doc(db, "coopHistory", pairId));
  if (!snap.exists()) return {};
  const data = snap.data();
  if (data.stats && typeof data.stats === "object") return data.stats;
  // Backward compatibility: older passedIds become "both_right"
  const legacy = {};
  if (Array.isArray(data.passedIds)) {
    for (const id of data.passedIds) legacy[id] = "both_right";
  }
  return legacy;
}

export async function recordPairQuestionResults(pairId, users, questionIds, correctAnswers, answers1, answers2) {
  if (!pairId || !Array.isArray(questionIds) || !questionIds.length) return;
  try {
    const ref = doc(db, "coopHistory", pairId);
    const snap = await getDoc(ref);
    const existingStats = snap.exists() && snap.data().stats ? { ...snap.data().stats } : {};
    questionIds.forEach((qId, i) => {
      const corr = correctAnswers?.[i];
      const a1 = answers1?.[i];
      const a2 = answers2?.[i];
      if (typeof corr !== "number" || typeof a1 !== "number" || typeof a2 !== "number") return;
      const ok1 = a1 === corr;
      const ok2 = a2 === corr;
      existingStats[qId] = ok1 && ok2 ? "both_right" : !ok1 && !ok2 ? "both_wrong" : "one_wrong";
    });
    await setDoc(
      ref,
      {
        pairId,
        users,
        stats: existingStats,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (err) {
    console.warn("recordPairQuestionResults skipped:", err?.message || err);
  }
}

export async function loadCoopChallenges(myUid) {
  const q = query(collection(db, "coopChallenges"), where("users", "array-contains", myUid), limit(100));
  const snap = await getDocs(q);
  const list = [];
  snap.forEach((d) => list.push({ id: d.id, ...d.data() }));
  list.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
  return list;
}

export async function createCoopChallenge({
  myProfile,
  partnerProfile,
  subject,
  questionIds,
  correctAnswers = [],
  score,
  answers = [],
}) {
  const pairId = makePairId(myProfile.uid, partnerProfile.uid);
  const docRef = await addDoc(collection(db, "coopChallenges"), {
    pairId,
    users: [myProfile.uid, partnerProfile.uid].sort(),
    creatorUid: myProfile.uid,
    creatorName: myProfile.displayName || "小熊友",
    partnerUid: partnerProfile.uid,
    partnerName: partnerProfile.displayName || "好友",
    subject,
    questionIds,
    correctAnswers,
    creatorQuestionIds: questionIds,
    partnerQuestionIds: questionIds,
    creatorScore: score,
    creatorAnswers: answers,
    partnerScore: null,
    partnerAnswers: [],
    notes: [],
    totalScore: score,
    passed: false,
    status: "waiting_partner",
    rewardClaimedBy: [],
    createdAt: serverTimestamp(),
    completedAt: null,
  });
  return docRef.id;
}

export async function submitCoopPartnerResult(challenge, score, answers = [], fallbackCorrectAnswers = []) {
  const totalScore = (challenge.creatorScore || 0) + score;
  const passed = totalScore >= 15;
  await updateDoc(doc(db, "coopChallenges", challenge.id), {
    partnerScore: score,
    partnerAnswers: answers,
    totalScore,
    passed,
    status: "completed",
    completedAt: serverTimestamp(),
  });

  const qIds = challenge.questionIds || challenge.creatorQuestionIds || [];
  const cAns = challenge.correctAnswers?.length ? challenge.correctAnswers : fallbackCorrectAnswers;
  await recordPairQuestionResults(
    challenge.pairId,
    challenge.users,
    qIds,
    cAns,
    challenge.creatorAnswers || [],
    answers
  );

  return { totalScore, passed };
}

export async function claimCoopReward(challengeId, myUid) {
  await updateDoc(doc(db, "coopChallenges", challengeId), {
    rewardClaimedBy: arrayUnion(myUid),
  });
}

// ===== Realtime Co-op Progress Sync (協力模式雙方即時進度同步) =====
export async function updateCoopProgress(challengeId, roleKey, index, score) {
  if (!challengeId || !roleKey) return;
  try {
    await updateDoc(doc(db, "coopChallenges", challengeId), {
      [`liveProgress.${roleKey}`]: {
        index,
        score,
        updatedAt: Date.now(),
      },
    });
  } catch (err) {
    console.warn("updateCoopProgress skipped:", err?.message || err);
  }
}

export function subscribeCoopChallenge(challengeId, onUpdate) {
  if (!challengeId) return () => {};
  return onSnapshot(
    doc(db, "coopChallenges", challengeId),
    (snap) => {
      if (snap.exists()) {
        onUpdate({ id: snap.id, ...snap.data() });
      }
    },
    (err) => {
      console.warn("Coop realtime listener error:", err?.message || err);
    }
  );
}


// ===== Shared Exam Review Notes (雙人試卷單題討論留言) =====
export async function postChallengeNote(collectionName, challengeId, questionId, myProfile, text) {
  const clean = String(text || "").trim().slice(0, 140);
  if (!clean) throw new Error("請輸入留言內容喔！");
  const noteObj = {
    qId: questionId,
    uid: myProfile.uid,
    name: myProfile.displayName || "小熊友",
    text: clean,
    at: Date.now(),
  };
  await updateDoc(doc(db, collectionName, challengeId), {
    notes: arrayUnion(noteObj),
  });
  return noteObj;
}

// ===== Realtime Notifications (免重整即時私訊紅點 & 打氣通知) =====
export function subscribeFriendshipsRealtime(myUid, onSnapshotList) {
  const q = query(collection(db, "friendships"), where("users", "array-contains", myUid));
  return onSnapshot(
    q,
    (snap) => {
      const list = [];
      snap.forEach((d) => {
        const data = { id: d.id, ...d.data() };
        const otherUid = (data.users || []).find((u) => u !== myUid);
        if (otherUid) {
          data.otherUid = otherUid;
          list.push(data);
        }
      });
      onSnapshotList(list);
    },
    (err) => {
      console.warn("Friendships realtime listener error:", err?.message || err);
    }
  );
}

export function subscribeTodayCheersRealtime(myUid, dateKey, onReceivedList) {
  const q = query(
    collection(db, "cheers"),
    where("toUid", "==", myUid),
    where("dateKey", "==", dateKey)
  );
  return onSnapshot(
    q,
    (snap) => {
      const received = [];
      snap.forEach((d) => received.push({ id: d.id, ...d.data() }));
      onReceivedList(received);
    },
    (err) => {
      console.warn("Cheers realtime listener error:", err?.message || err);
    }
  );
}

// ===== Study Companion & Friends Study Room (改用既有 profiles 與 cheers 集合，免改權限即刻同步) =====
export async function startStudySession(myProfile, pet, subject, todaySolved = 0) {
  if (!myProfile?.uid) return;
  const now = Date.now();
  try {
    await setDoc(
      doc(db, "profiles", myProfile.uid),
      {
        studyStatus: {
          active: true,
          pet: pet || "bubu",
          subject: subject || "民法",
          startedAt: now,
          lastPingAt: now,
          todaySolved: Number(todaySolved) || 0,
        },
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (err) {
    console.warn("startStudySession skipped:", err?.message || err);
  }
}

export async function pingStudySession(myUid) {
  if (!myUid) return;
  try {
    await updateDoc(doc(db, "profiles", myUid), {
      "studyStatus.lastPingAt": Date.now(),
    });
  } catch (err) {
    console.warn("pingStudySession skipped:", err?.message || err);
  }
}

export async function endStudySession(myUid) {
  if (!myUid) return;
  try {
    await setDoc(
      doc(db, "profiles", myUid),
      {
        studyStatus: {
          active: false,
          endedAt: Date.now(),
        },
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (err) {
    console.warn("endStudySession skipped:", err?.message || err);
  }
}

export async function sendStudyCheer(targetUid, myProfile, emoji = "☕", label = "送你一杯提神咖啡！") {
  if (!targetUid || !myProfile?.uid) return;
  try {
    await addDoc(collection(db, "cheers"), {
      fromUid: myProfile.uid,
      fromName: myProfile.displayName || "戰友",
      toUid: targetUid,
      type: "study_coffee",
      emoji,
      label,
      at: Date.now(),
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    console.warn("sendStudyCheer skipped:", err?.message || err);
  }
}

export function subscribeStudyRoom(myUid, friendUids, onFriendsUpdate, onMyCheer) {
  const unsubs = [];
  const friendMap = new Map();

  const emitFriends = () => {
    const now = Date.now();
    const list = [];
    friendMap.forEach((data) => {
      const st = data?.studyStatus;
      const lastPing = st?.lastPingAt || st?.startedAt || 0;
      if (st?.active && now - lastPing < 60 * 60 * 1000) {
        list.push({
          uid: data.uid,
          displayName: data.displayName || "戰友",
          pet: st.pet || "bubu",
          subject: st.subject || "司律",
          startedAt: st.startedAt || now,
          lastPingAt: lastPing,
          todaySolved: st.todaySolved ?? data.totalCorrect ?? 0,
        });
      }
    });
    list.sort((a, b) => (a.startedAt || 0) - (b.startedAt || 0));
    onFriendsUpdate?.(list);
  };

  (friendUids || []).forEach((fUid) => {
    if (!fUid || fUid === myUid) return;
    const u = onSnapshot(
      doc(db, "profiles", fUid),
      (snap) => {
        if (snap.exists()) {
          friendMap.set(fUid, { uid: fUid, ...snap.data() });
        } else {
          friendMap.delete(fUid);
        }
        emitFriends();
      },
      (err) => {
        console.warn("Friend study profile listener error:", err?.message || err);
      }
    );
    unsubs.push(u);
  });

  if (myUid) {
    const listenStart = Date.now();
    const seenCheerIds = new Set();
    const qCheers = query(collection(db, "cheers"), where("toUid", "==", myUid));
    const uCheer = onSnapshot(
      qCheers,
      (snap) => {
        snap.forEach((d) => {
          const data = d.data();
          if (
            data?.type === "study_coffee" &&
            data.fromUid !== myUid &&
            (data.at || 0) >= listenStart &&
            !seenCheerIds.has(d.id)
          ) {
            seenCheerIds.add(d.id);
            onMyCheer?.(data);
          }
        });
      },
      (err) => {
        console.warn("Study cheer listener error:", err?.message || err);
      }
    );
    unsubs.push(uCheer);
  }

  return () => {
    unsubs.forEach((fn) => {
      try {
        fn();
      } catch {}
    });
  };
}

// ===== GM Admin Dashboard Helpers (僅限 GM 帳號使用 v64) =====
export async function gmLoadOverview() {
  const [pSnap, cSnap, pkSnap, coSnap] = await Promise.all([
    getDocs(query(collection(db, "profiles"), limit(60))),
    getDocs(query(collection(db, "studyContracts"), limit(50))),
    getDocs(query(collection(db, "pkChallenges"), limit(40))),
    getDocs(query(collection(db, "coopChallenges"), limit(40))),
  ]);
  const profiles = [];
  pSnap.forEach((d) => profiles.push({ id: d.id, ...d.data() }));
  profiles.sort((a, b) => (b.totalCorrect || 0) - (a.totalCorrect || 0));

  const contracts = [];
  cSnap.forEach((d) => contracts.push({ id: d.id, ...d.data() }));

  const pks = [];
  pkSnap.forEach((d) => pks.push({ id: d.id, ...d.data() }));
  pks.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));

  const coops = [];
  coSnap.forEach((d) => coops.push({ id: d.id, ...d.data() }));
  coops.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));

  return { profiles, contracts, pks, coops };
}

export async function gmResetTodayContracts(dateKey) {
  const snap = await getDocs(collection(db, "studyContracts"));
  let count = 0;
  await Promise.all(
    snap.docs.map(async (d) => {
      const data = d.data() || {};
      if (data.daily && data.daily[dateKey]) {
        const nextDaily = { ...data.daily };
        delete nextDaily[dateKey];
        await updateDoc(doc(db, "studyContracts", d.id), {
          daily: nextDaily,
          updatedAt: serverTimestamp(),
        });
        count += 1;
      }
    })
  );
  return count;
}

export async function gmSaveExpeditionCardsOverride(cardsMap) {
  await setDoc(
    doc(db, "appConfig", "expeditionCards"),
    {
      cards: cardsMap,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export async function loadExpeditionCardsOverride() {
  try {
    const snap = await getDoc(doc(db, "appConfig", "expeditionCards"));
    if (snap.exists() && snap.data()?.cards) return snap.data().cards;
  } catch {}
  return null;
}
