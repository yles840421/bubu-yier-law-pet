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
import { db } from "./firebase_sync.js?v=32";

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
