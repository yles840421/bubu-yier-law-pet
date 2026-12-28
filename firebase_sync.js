// Firebase Google Sign-In & Cloud Firestore Sync for 布布與一二・司律法條養成
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithCredential,
  getRedirectResult,
  signOut,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  onSnapshot,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD8bExLXCTZ7f_fanTsmM4LDRPoPSP2Z48",
  authDomain: "bubu-yier-law-pet.firebaseapp.com",
  projectId: "bubu-yier-law-pet",
  storageBucket: "bubu-yier-law-pet.firebasestorage.app",
  messagingSenderId: "892672502257",
  appId: "1:892672502257:web:050dca2c00567288e5bc50",
  measurementId: "G-BNSNMYY33E",
};

const GOOGLE_CLIENT_ID = "892672502257-cs6spuv4fmecl4ehf1sf0msln42imkeb.apps.googleusercontent.com";

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

const DEVICE_ID = `dev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

let currentUser = null;
let syncTimer = null;
let statusCb = null;
let syncInFlight = false;
let pendingState = null;
let unsubUserDoc = null;
let lastAppliedCloudTs = 0;
let isSessionDisplaced = false;
let initialPullComplete = false;

function notifyStatus(stateCode, detail = "") {
  if (typeof statusCb === "function") {
    statusCb({ code: stateCode, detail, user: currentUser });
  }
}

export function getCurrentCloudUser() {
  return currentUser;
}

export function isCloudSessionDisplaced() {
  return isSessionDisplaced;
}

async function claimActiveSession() {
  if (!currentUser) return;
  const ref = doc(db, "users", currentUser.uid);
  await setDoc(
    ref,
    {
      activeSessionId: DEVICE_ID,
      activeSessionAt: Date.now(),
    },
    { merge: true }
  );
  isSessionDisplaced = false;
}

export function initFirebaseSync({ onUserChanged, onCloudLoaded, onRemoteUpdate, onSyncStatusChanged, onSessionDisplaced }) {
  statusCb = onSyncStatusChanged || null;

  // Complete any pending redirect sign-in (iOS Safari / PWA fallback)
  getRedirectResult(auth).catch((err) => {
    if (err && err.code && err.code !== "auth/no-auth-event") {
      notifyStatus("error", err.message || err.code);
    }
  });

  onAuthStateChanged(auth, async (user) => {
    currentUser = user || null;
    initialPullComplete = false;
    isSessionDisplaced = false;
    if (unsubUserDoc) {
      unsubUserDoc();
      unsubUserDoc = null;
    }
    if (typeof onUserChanged === "function") {
      onUserChanged(currentUser);
    }
    if (!currentUser) {
      if (syncTimer) {
        clearTimeout(syncTimer);
        syncTimer = null;
      }
      pendingState = null;
      notifyStatus("signed_out");
      return;
    }

    notifyStatus("syncing", "正在讀取雲端存檔…");
    try {
      const ref = doc(db, "users", currentUser.uid);
      const snap = await getDoc(ref);
      const cloudData = snap.exists() ? snap.data() : null;
      lastAppliedCloudTs = cloudData?.clientUpdatedAt || 0;
      initialPullComplete = true;
      if (typeof onCloudLoaded === "function") {
        await onCloudLoaded(cloudData?.state || null, lastAppliedCloudTs, currentUser);
      }
      await claimActiveSession();
      notifyStatus("synced", "雲端已同步");

      // Realtime listener: detect if another device takes over activeSessionId
      unsubUserDoc = onSnapshot(
        ref,
        (docSnap) => {
          if (!docSnap.exists() || docSnap.metadata.hasPendingWrites) return;
          const data = docSnap.data();
          if (data?.activeSessionId && data.activeSessionId !== DEVICE_ID) {
            isSessionDisplaced = true;
            if (syncTimer) {
              clearTimeout(syncTimer);
              syncTimer = null;
            }
            pendingState = null;
            notifyStatus("error", "帳號已在其他裝置開啟，此裝置已暫停同步");
            if (typeof onSessionDisplaced === "function") {
              onSessionDisplaced();
            }
            return;
          }
          const ts = data?.clientUpdatedAt || 0;
          if (!data?.state) return;
          if (data.lastDeviceId === DEVICE_ID) return;
          if (ts <= lastAppliedCloudTs) return;
          lastAppliedCloudTs = ts;
          if (typeof onRemoteUpdate === "function") {
            onRemoteUpdate(data.state, ts);
          }
          notifyStatus("synced", "已即時同步另一裝置進度");
        },
        (err) => {
          console.error("Realtime sync listener error:", err);
        }
      );
    } catch (err) {
      console.error("Firestore load error:", err);
      initialPullComplete = true;
      notifyStatus("error", err?.code === "permission-denied" ? "請確認 Firestore 規則已發布" : "雲端讀取失敗，暫以本機存檔遊玩");
    }
  });
}

export async function reclaimCloudSession() {
  if (!currentUser) return null;
  notifyStatus("syncing", "正在同步最新進度並切換至此裝置…");
  const ref = doc(db, "users", currentUser.uid);
  const snap = await getDoc(ref);
  const data = snap.exists() ? snap.data() : null;
  if (data?.clientUpdatedAt) {
    lastAppliedCloudTs = Math.max(lastAppliedCloudTs, data.clientUpdatedAt);
  }
  initialPullComplete = true;
  await claimActiveSession();
  notifyStatus("synced", "已切換回此裝置並同步完成");
  return data?.state || null;
}

export async function pullCloudState() {
  if (!currentUser) return null;
  notifyStatus("syncing", "正在從雲端拉取最新進度…");
  const ref = doc(db, "users", currentUser.uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  const data = snap.data();
  if (data?.clientUpdatedAt) {
    lastAppliedCloudTs = Math.max(lastAppliedCloudTs, data.clientUpdatedAt);
  }
  return data?.state || null;
}

let gisInitialized = false;

async function handleGisCredential(response) {
  const idToken = response?.credential;
  if (!idToken) return;
  notifyStatus("syncing", "正在驗證 Google 憑證…");
  try {
    const cred = GoogleAuthProvider.credential(idToken);
    await signInWithCredential(auth, cred);
  } catch (err) {
    console.error("GIS signInWithCredential error:", err);
    notifyStatus("error", "Google 憑證驗證失敗，請重試");
  }
}

export function initGoogleIdentityButtons(containerIds = []) {
  let attempts = 0;
  const tryInit = () => {
    const gis = window.google?.accounts?.id;
    if (!gis) {
      if (attempts < 24) {
        attempts += 1;
        setTimeout(tryInit, 250);
      }
      return;
    }
    if (!gisInitialized) {
      gis.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleGisCredential,
        auto_select: false,
        cancel_on_tap_outside: true,
        ux_mode: "popup",
      });
      gisInitialized = true;
    }
    for (const id of containerIds) {
      const el = document.getElementById(id);
      if (!el || el.dataset.gisRendered === "1") continue;
      el.innerHTML = "";
      gis.renderButton(el, {
        type: "standard",
        theme: "outline",
        size: "large",
        text: "signin_with",
        shape: "pill",
        logo_alignment: "left",
        locale: "zh-TW",
        width: 260,
      });
      el.dataset.gisRendered = "1";
    }
  };
  tryInit();
}

export async function signInGoogle() {
  notifyStatus("syncing", "正在開啟 Google 登入…");
  try {
    await signInWithPopup(auth, googleProvider);
  } catch (err) {
    const code = err?.code || "";
    if (
      code === "auth/popup-blocked" ||
      code === "auth/operation-not-supported-in-this-environment"
    ) {
      // Trigger GIS One Tap / avoid broken cross-origin signInWithRedirect on iOS PWA
      try {
        window.google?.accounts?.id?.prompt();
      } catch {
        // ignore
      }
      notifyStatus("error", "請點擊上方官方 Google 按鈕登入，或允許彈出式視窗");
      throw new Error("POPUP_BLOCKED_USE_GIS");
    }
    if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
      notifyStatus(currentUser ? "synced" : "signed_out", "已取消登入");
      return;
    }
    console.error("Google sign-in error:", err);
    notifyStatus("error", code === "auth/unauthorized-domain" ? "網域尚未加入授權清單" : "登入失敗，請稍後再試");
    throw err;
  }
}

export async function signOutGoogle() {
  if (syncTimer) {
    clearTimeout(syncTimer);
    syncTimer = null;
  }
  if (unsubUserDoc) {
    unsubUserDoc();
    unsubUserDoc = null;
  }
  await signOut(auth);
}

async function flushCloudSave(stateSnapshot) {
  if (!currentUser || isSessionDisplaced || !initialPullComplete) return false;
  if (syncInFlight) {
    pendingState = stateSnapshot;
    return false;
  }
  syncInFlight = true;
  notifyStatus("syncing", "同步至雲端中…");
  try {
    const ref = doc(db, "users", currentUser.uid);
    // Clean JSON-serializable clone so Firestore never rejects undefined values
    const cleanState = JSON.parse(JSON.stringify(stateSnapshot));
    const now = Date.now();
    lastAppliedCloudTs = now;
    await setDoc(
      ref,
      {
        state: cleanState,
        clientUpdatedAt: now,
        lastDeviceId: DEVICE_ID,
        activeSessionId: DEVICE_ID,
        updatedAt: serverTimestamp(),
        email: currentUser.email || "",
        displayName: currentUser.displayName || "",
      },
      { merge: true }
    );
    notifyStatus("synced", "雲端已同步");
    return true;
  } catch (err) {
    console.error("Firestore save error:", err);
    notifyStatus("error", "雲端同步失敗（本機已保存）");
    return false;
  } finally {
    syncInFlight = false;
    if (pendingState && currentUser && !isSessionDisplaced) {
      const next = pendingState;
      pendingState = null;
      flushCloudSave(next);
    }
  }
}

export function scheduleCloudSave(stateObj) {
  if (!currentUser || isSessionDisplaced || !initialPullComplete) return;
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    syncTimer = null;
    flushCloudSave(stateObj);
  }, 1200);
}

export async function forceCloudSave(stateObj) {
  if (!currentUser || isSessionDisplaced) return false;
  if (syncTimer) {
    clearTimeout(syncTimer);
    syncTimer = null;
  }
  return flushCloudSave(stateObj);
}
