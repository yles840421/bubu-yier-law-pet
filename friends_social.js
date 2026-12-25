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
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";
import { db } from "./firebase_sync.js?v=33";

export const CHEER_STICKERS = [
  { id: "gavel", emoji: "⚖️", text: "布布幫你敲法槌加油！" },
  { id: "study", emoji: "📚", text: "一二提醒你快去刷法條！" },
  { id: "ramen", emoji: "🍜", text: "刷完這輪一起吃拉麵！" },
  { id: "pass", emoji: "🏆", text: "司律必勝！上榜衝衝衝！" },
  { id: "hug", emoji: "🐻", text: "累了就讓雙熊抱抱你！" },
];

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
export function subscribeChatMessages(pairId, onMessages) {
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
      onMessages([]);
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
}

// ===== Daily Cheer (拜訪好友小窩打氣) =====
export async function sendDailyCheer(myProfile, targetUid, dateKey) {
  const cheerId = `${myProfile.uid}_${targetUid}_${dateKey}`;
  const ref = doc(db, "cheers", cheerId);
  const snap = await getDoc(ref);
  if (snap.exists()) {
    throw new Error("今天已經幫這位好友的雙熊打氣過囉！");
  }
  await setDoc(ref, {
    id: cheerId,
    fromUid: myProfile.uid,
    fromName: myProfile.displayName || "小熊友",
    toUid: targetUid,
    dateKey,
    claimed: false,
    createdAt: serverTimestamp(),
  });
  return true;
}

export async function loadTodayCheers(myUid, dateKey) {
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
  outSnap.forEach((d) => sentToUids.add(d.data().toUid));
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
  score,
  timeMs,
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
    challengerScore: score,
    challengerTimeMs: timeMs,
    opponentScore: null,
    opponentTimeMs: null,
    status: "waiting_opponent",
    winnerUid: "",
    rewardClaimedBy: [],
    createdAt: serverTimestamp(),
    completedAt: null,
  });
  return docRef.id;
}

export async function submitOpponentPkResult(challenge, myUid, score, timeMs) {
  let winnerUid = "TIE";
  if (score > challenge.challengerScore) winnerUid = myUid;
  else if (score < challenge.challengerScore) winnerUid = challenge.challengerUid;
  else if (timeMs < challenge.challengerTimeMs) winnerUid = myUid;
  else if (timeMs > challenge.challengerTimeMs) winnerUid = challenge.challengerUid;

  await updateDoc(doc(db, "pkChallenges", challenge.id), {
    opponentScore: score,
    opponentTimeMs: timeMs,
    status: "completed",
    winnerUid,
    completedAt: serverTimestamp(),
  });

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
    limit(30)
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

export async function submitContractDaily(contract, myUid, score, dateKey, yesterdayKey) {
  const ref = doc(db, "studyContracts", contract.id);
  const snap = await getDoc(ref);
  const cur = snap.exists() ? snap.data() : contract;
  const daily = { ...(cur.daily || {}) };
  const todayScores = { ...(daily[dateKey] || {}), [myUid]: score };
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
export async function loadCoopPassedIds(pairId) {
  const snap = await getDoc(doc(db, "coopHistory", pairId));
  if (!snap.exists()) return new Set();
  const arr = snap.data().passedIds;
  return new Set(Array.isArray(arr) ? arr : []);
}

export async function loadCoopChallenges(myUid) {
  const q = query(collection(db, "coopChallenges"), where("users", "array-contains", myUid), limit(25));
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
  creatorQuestionIds,
  partnerQuestionIds,
  score,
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
    creatorQuestionIds,
    partnerQuestionIds,
    creatorScore: score,
    partnerScore: null,
    totalScore: score,
    passed: false,
    status: "waiting_partner",
    rewardClaimedBy: [],
    createdAt: serverTimestamp(),
    completedAt: null,
  });
  return docRef.id;
}

export async function submitCoopPartnerResult(challenge, score) {
  const totalScore = (challenge.creatorScore || 0) + score;
  const passed = totalScore >= 15;
  await updateDoc(doc(db, "coopChallenges", challenge.id), {
    partnerScore: score,
    totalScore,
    passed,
    status: "completed",
    completedAt: serverTimestamp(),
  });

  if (passed) {
    const all20Ids = [
      ...(challenge.creatorQuestionIds || []),
      ...(challenge.partnerQuestionIds || []),
    ];
    if (all20Ids.length > 0) {
      await setDoc(
        doc(db, "coopHistory", challenge.pairId),
        {
          pairId: challenge.pairId,
          users: challenge.users,
          passedIds: arrayUnion(...all20Ids),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    }
  }
  return { totalScore, passed };
}

export async function claimCoopReward(challengeId, myUid) {
  await updateDoc(doc(db, "coopChallenges", challengeId), {
    rewardClaimedBy: arrayUnion(myUid),
  });
}
