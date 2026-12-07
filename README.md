# 🎲 Truth or Dare

A free party game web app. It runs offline, has no ads, and can be installed on any phone.

## Features
- **Login page** with the animated logo (the "r" in *or* holds up *Dare*), real accounts via Firebase (optional), or guest mode
- **Players:** gender, name and your own icon
- **6 categories:** Chill, Party, Spicy (18+), Couples, 24+ (with an age check)
- **80% of prompts are about the players** (`{player}`, `{girl}`, `{boy}`), 20% general
- **English and German** for everything: buttons and all 201 prompts
- **Rules**
  - 2 truths in a row → the next player has to take a dare (and opens it themselves)
  - Chickening out → a random punishment (pushups, kneeling, standing…)
  - 3 chickens within 10 rounds → OUT (removed from the game)
  - 1 free skip per player per game
  - The group votes 👍/👎 on whether a dare really happened (optional)
- **Who goes next:** in order, or 🍾 **spin the bottle**
- **Rounds:** 15 / 30 / 55, then **awards** (Bravest, Truth lover, Spiciest, Biggest chicken)
- **Continue:** pressing ✕ saves the game; tap ▶ Continue on the menu
- **Your own prompts and punishments**, plus 📤 **share your pack** with a link or QR code
- **Settings:** language, 5 themes, background music (made by the app itself), dance music on dance/sing dares, sound effects, vibration, buttons that open Spotify / YouTube Music / Apple Music

## Run it on your computer
1. Open the folder in **VS Code**
2. Install the **Live Server** extension
3. Right-click `login.html` → **Open with Live Server**

(Opening the files by double-clicking works too, but login, offline mode and share links need Live Server or a real website.)

## Files
| File | What it does |
|---|---|
| `login.html` | Login page + logo animation + Firebase login |
| `index.html` | All game screens |
| `style.css` / `themes.css` | Look, animations, color themes |
| `app.js` | Game logic (rules, spin, vote, skip, awards, share, settings) |
| `prompts.js` | English prompts + punishments, `TARGET_RATIO` (80%) |
| `prompts_de.js` | German prompts |
| `i18n.js` | All button/menu text in EN + DE, settings storage |
| `music.js` | Music + sound effects (Web Audio, no files) |
| `firebase-config.js` | Your Firebase project keys |
| `cloud.js` | Accounts + sync (Firebase Auth + Firestore) |
| `firestore.rules` | Database security rules, paste into the Firebase console |
| `privacy.html` | Privacy policy (EN/DE), fill in your details |
| `qrcode.js` | QR code library (MIT license) |
| `sw.js` | Offline mode (change `CACHE` to a new name after big updates) |

### Easy things to change
- `prompts.js` → `TARGET_RATIO = 0.8`
- `app.js` → `STRIKES_TO_OUT = 3`, `STRIKE_WINDOW = 10`, `SKIPS_PER_GAME = 1`
- `themes.css` → add your own theme colors

---

## 🔐 Accounts (Firebase), already connected
`firebase-config.js` already has the keys for the **truth-or-dare-565fa** project.
Players can **create an account**, **log in**, **reset their password** and **delete their account** (Settings → Account).
With an account, their **own prompts, punishments, player list, settings and saved game sync** to every device (`cloud.js`).

### ⚠️ One step left: security rules (do this before sharing the app)
1. Firebase console → **Firestore Database** → **Rules** tab
2. Delete what's there, paste **everything** from `firestore.rules`, then click **Publish**

These rules make sure every user can only read and change **their own** data.

### See your users
Firebase console → **Authentication → Users**: emails, sign-up date, last login. You can disable, delete or reset accounts there. Passwords are never visible, not even to you.
Saved data: **Firestore Database → Data → users**.

### Test checklist (on your computer with Live Server)
1. Open `login.html` → type an email + password → **Create account** → you land in the game
2. Firebase console → Authentication → Users → your email is listed ✅
3. Add a custom prompt + change the theme → wait 2 seconds → Firestore → Data → `users` → your document has `data` ✅
4. Open the app in a **private/incognito window** → log in → your prompt and theme are there ✅
5. Wrong password → "Wrong email or password" ✅
6. **Forgot password?** → reset email arrives (check spam) ✅
7. Settings → **Delete my account** → the user disappears from Authentication ✅

### Privacy (DSGVO)
`privacy.html` is a privacy policy in English and German. **Fill in the yellow parts (your name, address, contact email) before you share the app publicly.** It's a template, not legal advice.

### When you put it online
Authentication → **Settings → Authorized domains** → add `YOURNAME.github.io`

---

## 🌍 Put it online with GitHub Pages (free)
1. On **github.com** → **New repository** → name it e.g. `truth-or-dare` → **Public** → Create
2. **Add file → Upload files** → drag in **everything inside** this folder (not the folder itself) → **Commit**
3. Repo **Settings → Pages** → *Source*: **Deploy from a branch** → Branch **main**, folder **/ (root)** → **Save**
4. Wait 1–2 minutes. Your app is at **`https://YOURNAME.github.io/truth-or-dare/`**

### Install on a phone
- **Android (Chrome):** open the link → ⋮ menu → **Install app** / **Add to Home screen**
- **iPhone (Safari):** open the link → Share button → **Add to Home Screen**

### Things to test on a real phone
- Sound starts after the first tap (phones block sound before that)
- Vibration works on Android; **iPhones don't allow vibration from web apps**
- Share links + QR codes only work once the app is online
- Spin the bottle, card flip and music feel right on a small screen

### important
 {apiKey: "AIzaSyCVUjtJEf3DebPMvtIKh_Jl9FPf5NaIWUw",
  authDomain: "truth-or-dare-565fa.firebaseapp.com",
  projectId: "truth-or-dare-565fa",
  storageBucket: "truth-or-dare-565fa.firebasestorage.app",
  messagingSenderId: "217891890570",
  appId: "1:217891890570:web:20c47af947465c656d1473",
  measurementId: "G-2XTSX37630"
};