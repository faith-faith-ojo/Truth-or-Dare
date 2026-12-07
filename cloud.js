// =====================================================================
// CLOUD (Firebase): accounts + syncing your stuff to your account.
// Used by login.html and index.html as a module.
//
// What gets synced (one document per user: users/{uid}):
//   tod_custom   your own prompts + punishments
//   tod_settings language, theme, sound…
//   tod_players2 your player list
//   tod_game     the saved game (Continue)
//
// If firebase-config.js has no apiKey, or Firebase can't load
// (offline), window.Cloud stays null and the app works as guest.
// =====================================================================
const V = "11.10.0"; // Firebase SDK version
const cfg = window.FIREBASE_CONFIG || {};
let Cloud = null;

if (cfg.apiKey) {
  try {
    const { initializeApp } = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
    const A = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`);
    const F = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);

    const app = initializeApp(cfg);
    const auth = A.getAuth(app);
    const db = F.getFirestore(app);

    const KEYS = ["tod_custom", "tod_settings", "tod_players2", "tod_game"];
    const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
    const localData = () => Object.fromEntries(KEYS.map((k) => [k, read(k)]));
    function applyData(d) {
      KEYS.forEach((k) => {
        if (!(k in d)) return;
        if (d[k] === null) localStorage.removeItem(k);
        else localStorage.setItem(k, JSON.stringify(d[k]));
      });
    }
    const userDoc = () => F.doc(db, "users", auth.currentUser.uid);

    // first auth check (Firebase remembers the login on this device)
    const ready = new Promise((resolve) => {
      const stop = A.onAuthStateChanged(auth, (u) => { stop(); resolve(u); });
    });

    async function push() {
      if (!auth.currentUser) return;
      const now = Date.now();
      // stored as one JSON string: simple, and avoids Firestore type limits
      await F.setDoc(userDoc(), { data: JSON.stringify(localData()), updatedAt: now });
      localStorage.setItem("tod_synced_at", String(now));
    }
    let timer = null;
    function schedulePush() {
      if (!auth.currentUser) return;
      clearTimeout(timer);
      timer = setTimeout(() => push().catch((e) => console.warn("Sync failed:", e)), 1500);
    }

    // Returns true if newer data came from the cloud (page should reload)
    async function syncOnStart() {
      if (!auth.currentUser) return false;
      const snap = await F.getDoc(userDoc());
      const localAt = +localStorage.getItem("tod_synced_at") || 0;
      if (snap.exists() && snap.data().updatedAt > localAt) {
        applyData(JSON.parse(snap.data().data));
        localStorage.setItem("tod_synced_at", String(snap.data().updatedAt));
        return true;
      }
      await push(); // first login on this account, or this device is newer
      return false;
    }

    function rememberUser(u) {
      if (u) localStorage.setItem("tod_user", JSON.stringify({ email: u.email }));
      else localStorage.removeItem("tod_user");
    }

    Cloud = {
      ready,
      user: () => auth.currentUser,
      login: (e, p) => A.signInWithEmailAndPassword(auth, e, p),
      signup: (e, p) => A.createUserWithEmailAndPassword(auth, e, p),
      reset: (e) => A.sendPasswordResetEmail(auth, e),
      async logout() {
        await A.signOut(auth);
        rememberUser(null);
        localStorage.removeItem("tod_synced_at");
      },
      // deletes the saved data first, then the account itself
      async deleteAccount() {
        const u = auth.currentUser;
        if (!u) return;
        await F.deleteDoc(userDoc());
        await A.deleteUser(u);
        rememberUser(null);
        localStorage.removeItem("tod_synced_at");
      },
      syncOnStart,
      schedulePush,
      push,
      rememberUser,
    };
  } catch (err) {
    console.warn("Firebase could not load (offline?). Guest mode only.", err);
  }
}

window.Cloud = Cloud;
window.__cloudDone = true;
window.dispatchEvent(new Event("cloud-ready"));
