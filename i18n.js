// =====================================================================
// LANGUAGES — add a new language by copying the "en" block.
// {x} in a string gets replaced, e.g. t("ready", { n: 3 })
// The logo "Truth or Dare" stays as the brand name in every language.
// =====================================================================
const STRINGS = {
  en: {
    // home
    continue: "▶ Continue", letsPlay: "Let's Play! 🎉", myPrompts: "✏️ My own prompts", logout: "Log out",
    // players
    whoPlaying: "Who's playing?", girl: "👧 Girl", boy: "👦 Boy", typeName: "Type a name…",
    pickIcon: "Pick your icon", addPlayer: "Add player ➕", addTwo: "Add at least 2 friends 👯",
    ready: "{n} players ready! 🙌", nameTaken: "Name already added!", next: "Next →",
    // categories
    vibe: "Pick a vibe!", howMany: "How many rounds?", useOwn: "Use my own prompts", timer30: "30s timer on dares", play: "Play! 🚀",
    cat_chill: "Chill", catd_chill: "Safe for anyone",
    cat_party: "Party", catd_party: "Loud and silly",
    cat_spicy: "Spicy", catd_spicy: "18+ flirty",
    cat_couples: "Couples", catd_couples: "For two",
    cat_extreme: "24+", catd_extreme: "Extra spicy · age check",
    adultTitle: "24+ only", adultQ: "Is everyone playing 24 or older?",
    adultNote: "Physical dares only happen if the other person says yes.", adultYes: "Yes, we're all 24+", no: "No",
    // game
    round: "Round {r}/{m}", turnSuffix: "'s turn!", streak: "Truths in a row:",
    forced: "😈 2 truths in a row!<br>Your turn is a <b>DARE</b>!",
    truth: "Truth", dare: "Dare", openDare: "Open my Dare 😈", badgeTruth: "TRUTH", badgeDare: "DARE",
    chicken: "🐔 Chicken out", done: "Done! ✓", random: "🎲 Can't decide? Random!", timeUp: "⏰ Time!",
    noPrompts: "No prompts here. Add some of your own!",
    playMusic: "🎵 Play dance music", stopMusic: "⏹ Stop music",
    // custom
    customTitle: "My prompts", customPh: "Write your own… use {player} for a random friend", addIt: "Add it! ✨",
    back: "← Back", nothingYet: "Nothing yet. Write your first one! ✍️",
    // scores + popups
    chickens: "Chickens", rule: "3 🐔 in 10 rounds = OUT", close: "Close", outTag: "💀 OUT",
    punishment: "Punishment!", oneMore: "⚠️ One more chicken and you're OUT!", strikesOf: "{s}/{m} chickens", donePunish: "Done 💪",
    isOut: "{name} is OUT!", outText: "Chickened out {m} times in {w} rounds. Bye bye {icon}", bye: "Bye! 👋",
    wins: "{name} wins!", lastOne: "Last one standing {icon}", gameOver: "Game over!", allChicken: "Everyone chickened out 🐔",
    home: "Back home 🏠", roundsDone: "{n} rounds done!", bravest: "Bravest: {names}", noChickens: "no chickens 💪",
    // settings
    settings: "Settings", language: "Language", theme: "Theme", sound: "Sound", music: "Background music",
    sfx: "Sound effects", vibration: "Vibration", musicApps: "Play from a music app",
    musicAppsNote: "Opens the app with a party playlist. Come back here, the music keeps playing.",
    promptsNote: "",
    th_midnight: "Midnight", th_noir: "Noir", th_aurora: "Aurora", th_candy: "Candy", th_ocean: "Ocean", th_sunset: "Sunset", th_lime: "Lime", th_bubblegum: "Bubblegum",
    // new game features
    orderLabel: "Who goes next?", orderInOrder: "➡️ In order", orderSpin: "🍾 Spin the bottle",
    voteLabel: "Group votes on dares", spinTitle: "Spin the bottle!", spinBtn: "Spin! 🍾",
    voteTitle: "Vote time!", voteQ: "Did {name} really do it?", voteYes: "👍 Yes", voteNo: "👎 No",
    voteNote: "Decide together. No = counts as chickening out.",
    skip: "⏭ Free skip ({n} left)", punishOpt: "🐔 Punishment", tagPunish: "PUNISH",
    awards: "And the awards go to…",
    aw_brave: "🦁 Bravest: {names} ({n}× dare)", aw_chicken: "🐔 Biggest chicken: {names} ({n}× 🐔)",
    aw_truth: "🤫 Truth lover: {names} ({n}× truth)", aw_spicy: "🌶️ Spiciest: {names} ({n}× 🌶️)",
    // share packs
    shareBtn: "📤 Share my pack", shareTitle: "Share your pack", shareText: "Friends scan the QR code or open the link to get your {n} prompts.",
    copyLink: "📋 Copy link", copied: "Copied! ✓", shareNative: "📤 Share",
    shareOffline: "⚠️ Links only work once the app is online (GitHub Pages).", tooBigQR: "Too many prompts for a QR code, use the link.",
    nothingToShare: "Add some prompts first!", importTitle: "Prompt pack!", importQ: "A friend sent you {n} prompts. Add them?",
    importYes: "Add them ✨", imported: "{n} new prompts added!",
    // accounts
    authNotSetup: "Login isn't set up yet. Play as guest for now.", wrongLogin: "Wrong email or password",
    emailUsed: "This email already has an account", weakPass: "Password is too weak", noInternet: "No internet connection",
    resetSent: "Reset email sent. Check your inbox 📬", enterEmailFirst: "Type your email first", creating: "Creating account…",
    loggedInAs: "Logged in as {email}", guestMode: "Playing as guest", account: "Account",
    catLabel: "Category", catAll: "🌈 All", onlyOwn: "Only my own prompts (no built-in ones)",
    saveChanges: "Save changes ✓", cancelEdit: "Cancel", editing: "✏️ Editing…",
    needOwn: "You need at least 1 truth and 1 dare of your own for the vibes you picked. Add some in ✏️ My own prompts.",
    needOwnTitle: "Not enough prompts",
    startNew: "🔄 Start new", startNewQ: "Start a completely new game?",
    startNewNote: "Your saved game and player list will be cleared.", startNewYes: "Yes, start new",
    loginOrSignup: "Log in / Sign up", syncOn: "☁️ Your prompts, players, settings and saved game sync to your account.",
    syncOff: "Log in to keep your prompts and settings on every device.",
    deleteAccount: "🗑 Delete my account", deleteQ: "Really delete your account?",
    deleteNote: "Your account and everything saved in it are deleted for good. This can't be undone.",
    deleteYes: "Yes, delete it", deleted: "Account deleted", tooMany: "Too many tries. Wait a moment and try again.",
    reloginToDelete: "For your safety, log out and log in again, then delete your account.",
    cloudDown: "Can't reach the login server. Check your internet or play as guest.",
    privacy: "Privacy policy", privacyAgree: "By creating an account you accept the privacy policy.",
    // login
    email: "email", password: "password", login: "Log in", loggingIn: "Logging in…", createAccount: "Create account",
    forgot: "Forgot password?", guest: "Play as guest →", badEmail: "Enter a valid email", shortPass: "Password needs 6+ characters",
    loginFailed: "Login failed. Try again.", soonSignup: "Sign up comes with the backend", soonReset: "Reset comes with the backend",
  },

  de: {
    continue: "▶ Weiterspielen", letsPlay: "Los geht's! 🎉", myPrompts: "✏️ Eigene Fragen", logout: "Abmelden",
    whoPlaying: "Wer spielt mit?", girl: "👧 Mädchen", boy: "👦 Junge", typeName: "Name eingeben…",
    pickIcon: "Wähle dein Icon", addPlayer: "Spieler hinzufügen ➕", addTwo: "Mindestens 2 Leute hinzufügen 👯",
    ready: "{n} Spieler bereit! 🙌", nameTaken: "Name gibt es schon!", next: "Weiter →",
    vibe: "Wähle den Vibe!", howMany: "Wie viele Runden?", useOwn: "Eigene Fragen benutzen", timer30: "30s Timer bei Pflicht", play: "Spielen! 🚀",
    cat_chill: "Chill", catd_chill: "Für alle",
    cat_party: "Party", catd_party: "Laut und albern",
    cat_spicy: "Spicy", catd_spicy: "18+ flirty",
    cat_couples: "Paare", catd_couples: "Zu zweit",
    cat_extreme: "24+", catd_extreme: "Extra spicy · Altersabfrage",
    adultTitle: "Nur 24+", adultQ: "Sind alle Spieler 24 oder älter?",
    adultNote: "Körperliche Aufgaben nur, wenn die andere Person Ja sagt.", adultYes: "Ja, alle sind 24+", no: "Nein",
    round: "Runde {r}/{m}", turnSuffix: " ist dran!", streak: "Wahrheiten hintereinander:",
    forced: "😈 2× Wahrheit hintereinander!<br>Jetzt kommt <b>PFLICHT</b>!",
    truth: "Wahrheit", dare: "Pflicht", openDare: "Pflicht öffnen 😈", badgeTruth: "WAHRHEIT", badgeDare: "PFLICHT",
    chicken: "🐔 Kneifen", done: "Geschafft! ✓", random: "🎲 Keine Ahnung? Zufall!", timeUp: "⏰ Zeit um!",
    noPrompts: "Keine Fragen hier. Füge eigene hinzu!",
    playMusic: "🎵 Tanzmusik an", stopMusic: "⏹ Musik aus",
    customTitle: "Eigene Fragen", customPh: "Schreib deine eigene… {player} = zufälliger Freund", addIt: "Hinzufügen! ✨",
    back: "← Zurück", nothingYet: "Noch nichts. Schreib deine erste! ✍️",
    chickens: "Hühner", rule: "3 🐔 in 10 Runden = RAUS", close: "Schließen", outTag: "💀 RAUS",
    punishment: "Strafe!", oneMore: "⚠️ Noch einmal kneifen und du bist RAUS!", strikesOf: "{s}/{m} Hühner", donePunish: "Erledigt 💪",
    isOut: "{name} ist RAUS!", outText: "{m}× gekniffen in {w} Runden. Tschüss {icon}", bye: "Tschüss! 👋",
    wins: "{name} gewinnt!", lastOne: "Als Letzte(r) übrig {icon}", gameOver: "Spiel vorbei!", allChicken: "Alle haben gekniffen 🐔",
    home: "Zum Menü 🏠", roundsDone: "{n} Runden geschafft!", bravest: "Am mutigsten: {names}", noChickens: "kein Huhn 💪",
    settings: "Einstellungen", language: "Sprache", theme: "Design", sound: "Sound", music: "Hintergrundmusik",
    sfx: "Soundeffekte", vibration: "Vibration", musicApps: "Musik aus einer App",
    musicAppsNote: "Öffnet die App mit einer Party-Playlist. Komm zurück, die Musik läuft weiter.",
    promptsNote: "",
    th_midnight: "Mitternacht", th_noir: "Noir", th_aurora: "Aurora", th_candy: "Candy", th_ocean: "Ozean", th_sunset: "Sunset", th_lime: "Limette", th_bubblegum: "Kaugummi",
    orderLabel: "Wer ist als Nächstes dran?", orderInOrder: "➡️ Der Reihe nach", orderSpin: "🍾 Flaschendrehen",
    voteLabel: "Gruppe stimmt über Pflicht ab", spinTitle: "Flaschendrehen!", spinBtn: "Drehen! 🍾",
    voteTitle: "Abstimmung!", voteQ: "Hat {name} es wirklich gemacht?", voteYes: "👍 Ja", voteNo: "👎 Nein",
    voteNote: "Gemeinsam entscheiden. Nein = zählt als Kneifen.",
    skip: "⏭ Gratis überspringen ({n} übrig)", punishOpt: "🐔 Strafe", tagPunish: "STRAFE",
    awards: "Und die Preise gehen an…",
    aw_brave: "🦁 Am mutigsten: {names} ({n}× Pflicht)", aw_chicken: "🐔 Größtes Huhn: {names} ({n}× 🐔)",
    aw_truth: "🤫 Wahrheits-Fan: {names} ({n}× Wahrheit)", aw_spicy: "🌶️ Am heißesten: {names} ({n}× 🌶️)",
    shareBtn: "📤 Mein Paket teilen", shareTitle: "Paket teilen", shareText: "Freunde scannen den QR-Code oder öffnen den Link und bekommen deine {n} Fragen.",
    copyLink: "📋 Link kopieren", copied: "Kopiert! ✓", shareNative: "📤 Teilen",
    shareOffline: "⚠️ Links funktionieren erst, wenn die App online ist (GitHub Pages).", tooBigQR: "Zu viele Fragen für einen QR-Code, nutze den Link.",
    nothingToShare: "Füge zuerst ein paar Fragen hinzu!", importTitle: "Fragen-Paket!", importQ: "Ein Freund hat dir {n} Fragen geschickt. Hinzufügen?",
    importYes: "Hinzufügen ✨", imported: "{n} neue Fragen hinzugefügt!",
    authNotSetup: "Login ist noch nicht eingerichtet. Spiel erstmal als Gast.", wrongLogin: "Falsche E-Mail oder falsches Passwort",
    emailUsed: "Diese E-Mail hat schon ein Konto", weakPass: "Passwort ist zu schwach", noInternet: "Keine Internetverbindung",
    resetSent: "E-Mail zum Zurücksetzen gesendet 📬", enterEmailFirst: "Gib zuerst deine E-Mail ein", creating: "Konto wird erstellt…",
    loggedInAs: "Eingeloggt als {email}", guestMode: "Spielst als Gast", account: "Konto",
    catLabel: "Kategorie", catAll: "🌈 Alle", onlyOwn: "Nur eigene Fragen (keine eingebauten)",
    saveChanges: "Änderungen speichern ✓", cancelEdit: "Abbrechen", editing: "✏️ Bearbeiten…",
    needOwn: "Du brauchst mindestens 1 eigene Wahrheit und 1 eigene Pflicht für die gewählten Vibes. Füge welche unter ✏️ Eigene Fragen hinzu.",
    needOwnTitle: "Zu wenig Fragen",
    startNew: "🔄 Neu starten", startNewQ: "Komplett neues Spiel starten?",
    startNewNote: "Dein Spielstand und die Spielerliste werden gelöscht.", startNewYes: "Ja, neu starten",
    loginOrSignup: "Einloggen / Registrieren", syncOn: "☁️ Deine Fragen, Spieler, Einstellungen und dein Spielstand werden mit deinem Konto synchronisiert.",
    syncOff: "Logg dich ein, um deine Fragen und Einstellungen auf jedem Gerät zu haben.",
    deleteAccount: "🗑 Mein Konto löschen", deleteQ: "Konto wirklich löschen?",
    deleteNote: "Dein Konto und alles darin wird endgültig gelöscht. Das kann man nicht rückgängig machen.",
    deleteYes: "Ja, löschen", deleted: "Konto gelöscht", tooMany: "Zu viele Versuche. Warte kurz und versuch es nochmal.",
    reloginToDelete: "Aus Sicherheitsgründen: ab- und wieder anmelden, dann das Konto löschen.",
    cloudDown: "Login-Server nicht erreichbar. Prüf dein Internet oder spiel als Gast.",
    privacy: "Datenschutz", privacyAgree: "Mit der Registrierung akzeptierst du die Datenschutzerklärung.",
    email: "E-Mail", password: "Passwort", login: "Einloggen", loggingIn: "Einloggen…", createAccount: "Konto erstellen",
    forgot: "Passwort vergessen?", guest: "Als Gast spielen →", badEmail: "Gültige E-Mail eingeben", shortPass: "Passwort braucht 6+ Zeichen",
    loginFailed: "Login fehlgeschlagen. Nochmal versuchen.", soonSignup: "Registrieren kommt mit dem Backend", soonReset: "Zurücksetzen kommt mit dem Backend",
  },
};

const PUNISHMENTS_I18N = {
  de: [
    "Mach 10 Liegestütze 💪", "Mach 20 Kniebeugen 🏋️", "Steh die nächsten 5 Minuten, kein Sitzen 🧍",
    "Knie bis zu deinem nächsten Zug 🧎", "Wandsitzen für 45 Sekunden 🧱", "Halte 45 Sekunden Planke 🫡",
    "Mach 25 Hampelmänner 🤸", "Steh 1 Minute auf einem Bein 🦩", "Halte die Arme 1 Minute ausgestreckt ✈️",
    "Kein Handy bis zu deinem nächsten Zug 📵", "Sprich 2 Runden mit Babystimme 👶",
    "Alle geben dir einen Spitznamen, den du 3 Runden behältst 🏷️",
  ],
};

// ---------- Settings (shared by login + app) ----------
const SETTINGS_KEY = "tod_settings";
const DEFAULT_SETTINGS = { lang: "en", theme: "midnight", music: false, volume: 0.5, sfx: true, vibrate: true };
function loadSettings() {
  try { return { ...DEFAULT_SETTINGS, ...(JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {}) }; }
  catch { return { ...DEFAULT_SETTINGS }; }
}
function saveSettings(s) {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch {}
  if (window.Cloud) window.Cloud.schedulePush();
}
let SETTINGS = loadSettings();

function t(key, vars = {}) {
  const str = (STRINGS[SETTINGS.lang] || STRINGS.en)[key] ?? STRINGS.en[key] ?? key;
  return str.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
}
function punishments() {
  return PUNISHMENTS_I18N[SETTINGS.lang] || PUNISHMENTS;
}

// Split bubble text into letters so each can squish
function splitBubble(el, text) {
  el.textContent = "";
  [...text].forEach((ch, i) => {
    const s = document.createElement("i");
    s.textContent = ch;
    s.style.setProperty("--i", i);
    el.appendChild(s);
  });
}

// Fill every [data-i18n] element with the current language
function applyLang(root = document) {
  document.documentElement.lang = SETTINGS.lang;
  root.querySelectorAll("[data-i18n]").forEach((el) => {
    const txt = t(el.dataset.i18n);
    if (el.hasAttribute("data-bubble")) splitBubble(el, txt);
    else el.textContent = txt;
  });
  root.querySelectorAll("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
  root.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
}

const DARK_THEMES = ["midnight", "noir", "aurora"];
function applyTheme() {
  document.body.dataset.theme = SETTINGS.theme;
  document.body.classList.toggle("mature", DARK_THEMES.includes(SETTINGS.theme));
  const meta = document.querySelector('meta[name="theme-color"]');
  const colors = { midnight: "#120b1f", noir: "#08080b", aurora: "#071a2b",
    candy: "#ff5fbf", ocean: "#2dd4bf", sunset: "#ff4d6d", lime: "#34d399", bubblegum: "#f9a8d4" };
  if (meta) meta.content = colors[SETTINGS.theme] || "#120b1f";
}
