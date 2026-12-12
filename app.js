// ---------- Storage helpers (localStorage can fail in private mode) ----------
const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
    if (window.Cloud) window.Cloud.schedulePush(); // sync to your account (if logged in)
  },
};

// ---------- State ----------
const state = {
  players: store.get("tod_players2", []), // [{name, gender, icon}]
  categories: new Set(store.get("tod_categories", ["chill"])),
  custom: store.get("tod_custom", []), // [{type, text}]
  strikes: {}, // name -> [round numbers when they chickened out]
  out: [],
  turn: 0,
  round: 1,
  decks: { truth: [], dare: [] },
  timerId: null,
  truthStreak: 0, // RULE: 2 truths in a row -> next player must take a dare
  order: "order",  // "order" or "spin" (spin the bottle)
  vote: true,      // group votes if a dare was really done
  turnCount: 0,    // turns played (used for rounds in spin mode)
  skips: {},       // name -> free skips left
  stats: {},       // name -> { truths, dares, chickens, spicy }
  lastCard: null,  // { type, cat }
};
const SKIPS_PER_GAME = 1;

const $ = (sel) => document.querySelector(sel);
const CAT_COLORS = { chill: "#4ee6b0", party: "#ffd93d", spicy: "#ff4d6d", couples: "#ff9ecf", extreme: "#c084fc" };

// ---------- Language, theme, bubble letters ----------
applyTheme();
applyLang();
document.querySelectorAll("[data-bubble]:not([data-i18n])").forEach((el) => splitBubble(el, el.textContent));

// vibration respects the setting
function buzz(pattern) {
  if (SETTINGS.vibrate && "vibrate" in navigator) navigator.vibrate(pattern);
}
// first tap anywhere unlocks audio (browser rule) and starts music if it's on
document.addEventListener("pointerdown", () => {
  Sound.unlock();
  if (SETTINGS.music && !Sound.mode) Sound.startMusic("chill");
}, { once: true });
// little pop sound on every button
document.addEventListener("click", (e) => { if (e.target.closest("button, .btn")) Sound.sfx("pop"); });

// tap any bubble letter to squish it
document.addEventListener("pointerdown", (e) => {
  const l = e.target.closest(".bubble i");
  if (!l) return;
  l.classList.remove("poke"); void l.offsetWidth; l.classList.add("poke");
  setTimeout(() => l.classList.remove("poke"), 650);
});

// ---------- Avatars: gender + chosen icon ----------
const ICONS = {
  girl: ["👩", "👧", "👸", "💁‍♀️", "🧚‍♀️", "👩‍🎤", "🦄", "🐱", "🌸", "🦋", "🍓", "💅", "👑", "🐰"],
  boy:  ["👨", "👦", "🤴", "💁‍♂️", "🧙‍♂️", "👨‍🎤", "🦁", "🐶", "⚡", "🦖", "🍕", "😎", "🏀", "🐻"],
};
const GENDER_COLOR = { girl: "#ff9ecf", boy: "#38bdf8" };
function setAvatar(el, p) {
  el.textContent = p.icon;
  el.style.setProperty("--bg", GENDER_COLOR[p.gender] || "#ffd93d");
  const g = document.createElement("span");
  g.className = "g " + p.gender;
  g.textContent = p.gender === "girl" ? "♀" : "♂";
  el.appendChild(g);
}

// ---------- Navigation ----------
function show(name) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  $(`#screen-${name}`).classList.add("active");
  if (name === "home") updateHomeButtons();
  if (name === "players") renderPlayers();
  if (name === "categories") renderCategories();
  if (name === "custom") { stopEdit(); renderCustom(); }
  if (name === "settings") renderSettings();
}
document.querySelectorAll("[data-go]").forEach((b) =>
  b.addEventListener("click", () => show(b.dataset.go))
);

// ---------- Players ----------
function renderPlayers() {
  const list = $("#player-list");
  list.innerHTML = "";
  state.players.forEach((p, i) => {
    const name = p.name;
    const li = document.createElement("li");
    li.style.animationDelay = i * 50 + "ms";
    const av = document.createElement("div");
    av.className = "avatar";
    setAvatar(av, p);
    const label = document.createElement("span");
    label.className = "name";
    label.textContent = name;
    const x = document.createElement("button");
    x.className = "x";
    x.textContent = "×";
    x.setAttribute("aria-label", `Remove ${name}`);
    x.onclick = () => { state.players.splice(i, 1); savePlayers(); renderPlayers(); };
    li.append(av, label, x);
    list.appendChild(li);
  });
  const ok = state.players.length >= 2;
  $("#to-categories").disabled = !ok;
  $("#player-hint").textContent = ok ? t("ready", { n: state.players.length }) : t("addTwo");
}
function savePlayers() { store.set("tod_players2", state.players); }

// Player form: gender -> name -> icon
const form = { gender: "girl", icon: ICONS.girl[0] };
function renderIconPicker() {
  const box = $("#icon-picker");
  box.innerHTML = "";
  ICONS[form.gender].forEach((ic) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = ic;
    b.className = ic === form.icon ? "on" : "";
    b.onclick = () => { form.icon = ic; renderIconPicker(); };
    box.appendChild(b);
  });
  const prev = $("#icon-preview");
  prev.innerHTML = "";
  setAvatar(prev, form);
  prev.classList.remove("squish"); void prev.offsetWidth; prev.classList.add("squish");
}
document.querySelectorAll('input[name="gender"]').forEach((r) =>
  r.addEventListener("change", () => {
    form.gender = r.value;
    form.icon = ICONS[form.gender][0];
    renderIconPicker();
  })
);
renderIconPicker();

$("#player-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("#player-input");
  const name = input.value.trim();
  if (!name) { input.focus(); return; }
  if (state.players.some((p) => p.name.toLowerCase() === name.toLowerCase())) {
    input.value = ""; input.placeholder = t("nameTaken"); return;
  }
  state.players.push({ name, gender: form.gender, icon: form.icon });
  savePlayers();
  renderPlayers();
  input.value = "";
  input.placeholder = t("typeName");
  input.focus();
});
$("#only-custom").addEventListener("change", (e) => { if (e.target.checked) $("#include-custom").checked = true; });
$("#include-custom").addEventListener("change", (e) => { if (!e.target.checked) $("#only-custom").checked = false; });
$("#to-categories").addEventListener("click", () => show("categories"));

// ---------- Categories ----------
function renderCategories() {
  const grid = $("#category-grid");
  grid.innerHTML = "";
  CATEGORIES.forEach((c, i) => {
    const btn = document.createElement("button");
    btn.className = "cat" + (c.adult ? " adult" : "") + (state.categories.has(c.id) ? " selected" : "");
    btn.style.setProperty("--cc", CAT_COLORS[c.id] || "#ffd93d");
    btn.style.animationDelay = i * 80 + "ms";
    btn.innerHTML = `<span class="emoji">${c.emoji}</span><span class="name">${t("cat_" + c.id)}</span><span class="desc">${t("catd_" + c.id)}</span>`;
    const toggle = () => {
      state.categories.has(c.id) ? state.categories.delete(c.id) : state.categories.add(c.id);
      store.set("tod_categories", [...state.categories]);
      btn.classList.toggle("selected");
      $("#start-game").disabled = state.categories.size === 0;
    };
    btn.onclick = () => {
      // 24+ needs a quick age check before turning it on
      if (c.adult && !state.categories.has(c.id)) {
        popup({
          icon: "🥵", color: "#c084fc",
          title: t("adultTitle"),
          text: t("adultQ"),
          note: t("adultNote"),
          button: t("adultYes"),
          cancel: t("no"),
          onClose: toggle,
        });
      } else toggle();
    };
    grid.appendChild(btn);
  });
  $("#start-game").disabled = state.categories.size === 0;
}

// ---------- Deck building (shuffle, no repeats until deck is empty) ----------
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
// Decks: one shuffled pile per type (truth/dare) and kind (targeted/general)
// your own prompts of one type that fit the chosen vibes ("all" fits every vibe)
function customFor(type) {
  return state.custom.filter((p) => p.type === type && (!p.cat || p.cat === "all" || state.categories.has(p.cat)));
}
function promptSet() {
  return SETTINGS.lang === "de" && typeof PROMPTS_DE !== "undefined" ? PROMPTS_DE : PROMPTS;
}
function buildDeck(type, kind) {
  const pool = [];
  const set = promptSet();
  if (!state.onlyCustom) {
    state.categories.forEach((id) => (set[id] || PROMPTS[id])[kind][type].forEach((text) => pool.push({ text, cat: id })));
  }
  if ($("#include-custom").checked || state.onlyCustom) {
    customFor(type)
      .filter((p) => isTargeted(p.text) === (kind === "targeted"))
      .forEach((p) => pool.push({ text: p.text, cat: p.cat && p.cat !== "all" ? p.cat : "custom" }));
  }
  return shuffle(pool);
}
function freshDecks() {
  return {
    truth: { targeted: buildDeck("truth", "targeted"), general: buildDeck("truth", "general") },
    dare:  { targeted: buildDeck("dare", "targeted"),  general: buildDeck("dare", "general") },
  };
}
// 80% targeted at the players, 20% general
function draw(type) {
  const first = Math.random() < TARGET_RATIO ? "targeted" : "general";
  const second = first === "targeted" ? "general" : "targeted";
  for (const kind of [first, second]) {
    if (state.decks[type][kind].length === 0) state.decks[type][kind] = buildDeck(type, kind);
    const p = state.decks[type][kind].pop();
    if (p) return p;
  }
  return { text: t("noPrompts"), cat: "none" };
}
// {player} = another player, {girl} / {boy} = another player of that gender.
// Tries not to use the same person twice in one prompt.
const isFaith = (p) => /^fa[iy]th\b/i.test((p.name || "").trim());
function fillPlaceholders(text) {
  const current = state.players[state.turn];
  const others = state.players.filter((p) => p !== current);
  const used = new Set();
  const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
  // when another girl is playing, Faith is named in about 50% of her prompts
  let boost = current && current.gender === "girl" && !isFaith(current);
  const choose = (list) => {
    if (boost) {
      const f = list.find(isFaith);
      if (f && !used.has(f)) {
        boost = false; // only once per prompt
        const k = list.length;
        const chance = k > 2 ? (0.5 - 1 / k) / (1 - 1 / k) : 0; // extra chance on top of normal luck = ~50% total
        if (Math.random() < chance) { used.add(f); return f.name; }
      }
    }
    const fresh = list.filter((p) => !used.has(p));
    const pool = fresh.length ? fresh : list.length ? list : others;
    const p = rand(pool);
    used.add(p);
    return p.name;
  };
  return text.replace(/\{(player|girl|boy)\}/g, (_, k) =>
    choose(k === "player" ? others : others.filter((p) => p.gender === k))
  );
}

// ---------- Rules ----------
const STRIKES_TO_OUT = 3;   // chicken out 3 times...
const STRIKE_WINDOW = 10;   // ...within 10 rounds = OUT
function recentStrikes(name) {
  return (state.strikes[name] || []).filter((r) => r > state.round - STRIKE_WINDOW).length;
}

// ---------- Game ----------
$("#start-game").addEventListener("click", () => {
  state.onlyCustom = $("#only-custom").checked;
  if (state.onlyCustom && (!customFor("truth").length || !customFor("dare").length)) {
    return popup({ icon: "✏️", title: t("needOwnTitle"), text: t("needOwn"), button: t("close") });
  }
  state.maxRounds = +document.querySelector('input[name="rounds"]:checked').value;
  state.decks = freshDecks();
  state.turn = 0;
  state.round = 1;
  state.strikes = Object.fromEntries(state.players.map((p) => [p.name, []]));
  state.out = [];
  state.truthStreak = 0;
  state.turnCount = 0;
  state.order = document.querySelector('input[name="order"]:checked').value;
  state.vote = $("#use-vote").checked;
  state.skips = Object.fromEntries(state.players.map((p) => [p.name, SKIPS_PER_GAME]));
  state.stats = Object.fromEntries(state.players.map((p) => [p.name, { truths: 0, dares: 0, chickens: 0, spicy: 0 }]));
  show("game");
  state.order === "spin" ? showSpin() : resetTurn();
});

function resetTurn() {
  stopTimer();
  $("#music-btn").classList.add("hidden");
  stopPartyMusic();
  $("#card").classList.remove("flipped");
  $("#after").classList.add("hidden");
  $("#skip-btn").classList.add("hidden");
  const p = state.players[state.turn];
  $("#current-player").textContent = p.name;
  const av = $("#turn-avatar");
  av.innerHTML = "";
  setAvatar(av, p);
  $("#round-label").textContent = t("round", { r: state.round, m: state.maxRounds });
  saveGame();
  document.querySelectorAll("#streak .dot").forEach((d, i) => d.classList.toggle("on", i < state.truthStreak));
  const s = recentStrikes(p.name);
  $("#strikes").textContent = s ? `🐔 ${s}/${STRIKES_TO_OUT}` : "";
  $("#strikes").classList.toggle("hidden", !s);

  // RULE: after 2 truths in a row, this player must take a dare (they open it themselves)
  const forced = state.truthStreak >= 2;
  $("#forced").classList.toggle("hidden", !forced);
  $("#streak").classList.toggle("hidden", forced);
  $("#choose").classList.remove("hidden");
  $("#pick-truth").classList.toggle("hidden", forced);
  $("#pick-dare").textContent = forced ? t("openDare") : t("dare");
  $("#random-pick").classList.toggle("hidden", forced);
}

function pick(type) {
  state.truthStreak = type === "truth" ? state.truthStreak + 1 : 0;
  $("#forced").classList.add("hidden");
  showCard(type);
}
function showCard(type) {
  stopTimer();
  const card = draw(type);
  state.lastCard = { type, cat: card.cat };
  const text = fillPlaceholders(card.text);
  const back = $(".back");
  back.classList.toggle("dare", type === "dare");
  back.classList.toggle("truth", type === "truth");
  $("#card-type").textContent = type === "truth" ? t("badgeTruth") : t("badgeDare");
  $("#card-text").textContent = text;
  $("#card").classList.add("flipped");
  $("#choose").classList.add("hidden");
  $("#random-pick").classList.add("hidden");
  $("#after").classList.remove("hidden");
  buzz(40);
  Sound.sfx("flip");
  // dance / sing prompt? offer music
  $("#music-btn").classList.toggle("hidden", !/danc|sing|song|serenade|rap|tanz|music|musik/i.test(text));
  if (type === "dare" && $("#use-timer").checked) startTimer(30);
  else $("#timer").classList.add("hidden");
  // free skip (once per game)
  const left = state.skips[state.players[state.turn].name] || 0;
  $("#skip-btn").textContent = t("skip", { n: left });
  $("#skip-btn").classList.toggle("hidden", left <= 0);
}
$("#skip-btn").addEventListener("click", () => {
  const name = state.players[state.turn].name;
  if (!state.skips[name]) return;
  state.skips[name]--;
  const card = $("#card");
  card.classList.remove("flipped");
  setTimeout(() => showCard(state.lastCard.type), 350);
});

function nextPlayer() {
  state.turnCount++;
  if (state.order === "spin") {
    state.round = Math.floor(state.turnCount / state.players.length) + 1;
    if (state.round > state.maxRounds) return endGame();
    return showSpin();
  }
  state.turn = (state.turn + 1) % state.players.length;
  if (state.turn === 0) state.round++;
  if (state.round > state.maxRounds) return endGame();
  resetTurn();
}

$("#pick-truth").addEventListener("click", () => pick("truth"));
$("#pick-dare").addEventListener("click", () => pick("dare"));
$("#random-pick").addEventListener("click", () => {
  const card = $("#card");
  card.classList.add("shake");
  setTimeout(() => { card.classList.remove("shake"); pick(Math.random() < 0.5 ? "truth" : "dare"); }, 500);
});
$("#done").addEventListener("click", () => {
  stopTimer();
  const p = state.players[state.turn];
  // VOTE: on dares the group decides if it really happened
  if (state.vote && state.lastCard && state.lastCard.type === "dare") {
    popup({
      icon: "🗳️", color: "var(--truth)",
      title: t("voteTitle"),
      text: t("voteQ", { name: p.name }),
      note: t("voteNote"),
      button: t("voteYes"),
      cancel: t("voteNo"), cancelButton: true,
      onClose: completeTurn,
      onCancel: chickenOut,
    });
  } else completeTurn();
});
function completeTurn() {
  const st = state.stats[state.players[state.turn].name];
  if (st && state.lastCard) {
    state.lastCard.type === "truth" ? st.truths++ : st.dares++;
    if (["spicy", "extreme"].includes(state.lastCard.cat)) st.spicy++;
  }
  confetti();
  Sound.sfx("win");
  nextPlayer();
}
$("#quit").addEventListener("click", () => { stopTimer(); saveGame(); show("home"); });

// ---------- Chicken out: punishment or OUT ----------
$("#chicken").addEventListener("click", () => chickenOut());
function chickenOut() {
  stopTimer();
  chickenRun();
  Sound.sfx("cluck");
  buzz([60, 40, 60]);
  const p = state.players[state.turn];
  state.strikes[p.name].push(state.round);
  if (state.stats[p.name]) state.stats[p.name].chickens++;
  const strikes = recentStrikes(p.name);

  if (strikes >= STRIKES_TO_OUT) {
    popup({
      icon: "💀", color: "var(--dare)",
      title: t("isOut", { name: p.name }),
      text: t("outText", { m: STRIKES_TO_OUT, w: STRIKE_WINDOW, icon: p.icon }),
      button: t("bye"),
      onClose: () => eliminate(p),
    });
    return;
  }
  const left = STRIKES_TO_OUT - strikes;
  popup({
    icon: "🐔", color: "var(--yellow)",
    title: t("punishment"),
    text: nextPunishment(),
    note: left === 1 ? t("oneMore") : t("strikesOf", { s: strikes, m: STRIKES_TO_OUT }),
    button: t("donePunish"),
    onClose: nextPlayer,
  });
}

// Punishments come from a shuffled pile, so no repeats until all were used
// (built-in ones in the current language + your own custom punishments)
let punishDeck = [];
function nextPunishment() {
  if (!punishDeck.length) {
    const own = $("#include-custom").checked ? state.custom.filter((p) => p.type === "punish").map((p) => p.text) : [];
    punishDeck = shuffle([...punishments(), ...own]);
  }
  return punishDeck.pop();
}

// Remove a player from the game AND from the saved player list
function eliminate(p) {
  const i = state.players.indexOf(p);
  state.players.splice(i, 1);
  state.out.push(p);
  delete state.strikes[p.name];
  savePlayers();

  if (state.players.length < 2) {
    const winner = state.players[0];
    popup({
      icon: "🏆", color: "var(--mint)",
      title: winner ? t("wins", { name: winner.name }) : t("gameOver"),
      text: winner ? t("lastOne", { icon: winner.icon }) : t("allChicken"),
      note: awardsText(),
      button: t("home"),
      onClose: () => { confetti(); clearGame(); show("home"); },
    });
    return;
  }
  if (state.order === "spin") {
    state.turnCount++;
    state.round = Math.floor(state.turnCount / state.players.length) + 1;
    if (state.round > state.maxRounds) return endGame();
    return showSpin();
  }
  // the next player slides into the removed player's spot
  if (i >= state.players.length) { state.turn = 0; state.round++; }
  else state.turn = i;
  if (state.round > state.maxRounds) return endGame();
  resetTurn();
}

// ---------- End of game (all rounds played) ----------
function endGame() {
  stopTimer();
  clearGame();
  popup({
    icon: "🏁", color: "var(--mint)",
    title: t("roundsDone", { n: state.maxRounds }),
    text: t("awards"),
    note: awardsText(),
    button: t("home"),
    onClose: () => { confetti(); show("home"); },
  });
}

// ---------- Awards ----------
function awardsText() {
  const all = [...state.players, ...state.out];
  const top = (key) => {
    const max = Math.max(0, ...all.map((p) => (state.stats[p.name] || {})[key] || 0));
    if (!max) return null;
    return { n: max, names: all.filter((p) => (state.stats[p.name] || {})[key] === max).map((p) => `${p.icon} ${p.name}`).join(", ") };
  };
  return [["dares", "aw_brave"], ["truths", "aw_truth"], ["spicy", "aw_spicy"], ["chickens", "aw_chicken"]]
    .map(([key, label]) => { const w = top(key); return w && t(label, w); })
    .filter(Boolean)
    .join("\n");
}

// ---------- Save / continue a game (so pressing ✕ by mistake is OK) ----------
function saveGame() {
  store.set("tod_game", {
    players: state.players, turn: state.turn, round: state.round, maxRounds: state.maxRounds,
    strikes: state.strikes, out: state.out, truthStreak: state.truthStreak,
    categories: [...state.categories], useCustom: $("#include-custom").checked, timer: $("#use-timer").checked,
    order: state.order, vote: state.vote, turnCount: state.turnCount, skips: state.skips, stats: state.stats,
    onlyCustom: !!state.onlyCustom,
  });
}
function clearGame() { store.set("tod_game", null); }

$("#continue-game").addEventListener("click", () => {
  const g = store.get("tod_game", null);
  if (!g) return show("home");
  Object.assign(state, {
    players: g.players, turn: g.turn, round: g.round, maxRounds: g.maxRounds,
    strikes: g.strikes, out: g.out, truthStreak: g.truthStreak, categories: new Set(g.categories),
    order: g.order || "order", vote: g.vote ?? true, turnCount: g.turnCount || 0,
    skips: g.skips || {}, stats: g.stats || {}, onlyCustom: !!g.onlyCustom,
  });
  $("#include-custom").checked = g.useCustom;
  $("#only-custom").checked = !!g.onlyCustom;
  $("#use-timer").checked = g.timer;
  state.decks = freshDecks();
  show("game");
  resetTurn();
});
$("#new-game").addEventListener("click", () => show("players"));
// Continue + Start new only show when a game is saved
function updateHomeButtons() {
  const saved = !!store.get("tod_game", null);
  $("#continue-game").classList.toggle("hidden", !saved);
  $("#fresh-game").classList.toggle("hidden", !saved);
}
updateHomeButtons();
// Start new: clear the saved game AND the player list, start from scratch
$("#fresh-game").addEventListener("click", () => {
  popup({
    icon: "🔄", title: t("startNewQ"), text: t("startNewNote"),
    button: t("startNewYes"), cancel: t("no"),
    onClose: () => {
      clearGame();
      state.players = [];
      savePlayers();
      show("players");
    },
  });
});

// ---------- Popup ----------
function popup({ icon, title, text, note = "", button, onClose, color, cancel, cancelButton, onCancel }) {
  const c = $("#popup-cancel");
  c.textContent = cancel || "";
  c.classList.toggle("hidden", !cancel);
  c.className = (cancelButton ? "btn dare" : "link") + (cancel ? "" : " hidden");
  c.onclick = () => { $("#popup").classList.add("hidden"); onCancel && onCancel(); };
  $("#popup-icon").textContent = icon;
  $("#popup-title").textContent = title;
  $("#popup-text").textContent = text;
  $("#popup-note").textContent = note;
  $("#popup-note").classList.toggle("hidden", !note);
  $("#popup .modal-box").style.background = color || "var(--yellow)";
  const btn = $("#popup-btn");
  btn.textContent = button;
  btn.onclick = () => { $("#popup").classList.add("hidden"); onClose && onClose(); };
  $("#popup").classList.remove("hidden");
}

// ---------- Timer ----------
function startTimer(sec) {
  const el = $("#timer");
  el.classList.remove("hidden", "low");
  el.textContent = sec;
  state.timerId = setInterval(() => {
    sec--;
    el.textContent = sec > 0 ? sec : t("timeUp");
    el.classList.toggle("low", sec <= 5);
    if (sec <= 0) { stopTimer(); buzz([100, 50, 100]); Sound.sfx("bad"); }
  }, 1000);
}
function stopTimer() { clearInterval(state.timerId); state.timerId = null; }

// ---------- Effects ----------
function confetti() {
  const fx = $("#fx");
  const colors = ["#ffd93d", "#4ee6b0", "#38bdf8", "#ff4d6d", "#ff9ecf", "#b69cff"];
  for (let i = 0; i < 50; i++) {
    const c = document.createElement("span");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "%";
    c.style.background = colors[i % colors.length];
    c.style.setProperty("--dx", (Math.random() - 0.5) * 200 + "px");
    c.style.setProperty("--rot", Math.random() * 720 + "deg");
    c.style.setProperty("--t", 1.2 + Math.random() * 1.2 + "s");
    c.style.animationDelay = Math.random() * 0.3 + "s";
    fx.appendChild(c);
    setTimeout(() => c.remove(), 3000);
  }
}
function chickenRun() {
  const c = document.createElement("span");
  c.className = "chicken";
  c.textContent = "🐔";
  $("#fx").appendChild(c);
  setTimeout(() => c.remove(), 1700);
}

// ---------- Scoreboard: chicken strikes (last 10 rounds) ----------
$("#show-scores").addEventListener("click", () => {
  const list = $("#score-list");
  list.innerHTML = "";
  state.players
    .map((p) => [p, recentStrikes(p.name)])
    .sort((a, b) => b[1] - a[1])
    .forEach(([p, n]) => {
      const li = document.createElement("li");
      li.textContent = `${p.icon} ${p.name}`;
      const s = document.createElement("strong");
      s.textContent = "🐔".repeat(n) + "⚪".repeat(STRIKES_TO_OUT - n);
      li.appendChild(s);
      list.appendChild(li);
    });
  state.out.forEach((p) => {
    const li = document.createElement("li");
    li.className = "out";
    li.textContent = `${p.icon} ${p.name}`;
    const s = document.createElement("strong");
    s.textContent = t("outTag");
    li.appendChild(s);
    list.appendChild(li);
  });
  $("#scores").classList.remove("hidden");
});
$("#close-scores").addEventListener("click", () => $("#scores").classList.add("hidden"));

// ---------- Custom prompts ----------
let editIndex = -1;   // which prompt is being edited (-1 = adding a new one)
let pickCat = "all";  // category chosen in the form

function renderCatPick() {
  const box = $("#cat-pick");
  box.innerHTML = "";
  [{ id: "all", label: t("catAll") }, ...CATEGORIES.map((c) => ({ id: c.id, label: `${c.emoji} ${t("cat_" + c.id)}` }))]
    .forEach(({ id, label }) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.className = id === pickCat ? "on" : "";
      if (id !== "all") b.style.setProperty("--cc", CAT_COLORS[id]);
      b.onclick = () => { pickCat = id; renderCatPick(); };
      box.appendChild(b);
    });
  // punishments don't need a category
  const type = document.querySelector('input[name="ctype"]:checked').value;
  $("#cat-pick-wrap").classList.toggle("hidden", type === "punish");
}
document.querySelectorAll('input[name="ctype"]').forEach((r) => r.addEventListener("change", renderCatPick));

function catLabel(id) {
  if (!id || id === "all") return "🌈";
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.emoji : "";
}

function renderCustom() {
  renderCatPick();
  const list = $("#custom-list");
  list.innerHTML = "";
  if (!state.custom.length) {
    list.innerHTML = `<li>${t("nothingYet")}</li>`;
    return;
  }
  state.custom.forEach((p, i) => {
    const li = document.createElement("li");
    if (i === editIndex) li.classList.add("editing");
    const span = document.createElement("span");
    const tag = { truth: t("badgeTruth"), dare: t("badgeDare"), punish: t("tagPunish") }[p.type];
    span.innerHTML = `<span class="tag ${p.type}">${tag}</span>` + (p.type !== "punish" ? `<span class="cat-tag">${catLabel(p.cat)}</span>` : "");
    span.append(p.text);
    const btns = document.createElement("div");
    btns.className = "item-btns";
    const ed = document.createElement("button");
    ed.textContent = "✏️";
    ed.setAttribute("aria-label", "Edit");
    ed.onclick = () => startEdit(i);
    const x = document.createElement("button");
    x.textContent = "🗑";
    x.setAttribute("aria-label", "Delete");
    x.onclick = () => {
      state.custom.splice(i, 1);
      if (editIndex === i) stopEdit(); else if (editIndex > i) editIndex--;
      store.set("tod_custom", state.custom);
      renderCustom();
    };
    btns.append(ed, x);
    li.append(span, btns);
    list.appendChild(li);
  });
}

function startEdit(i) {
  const p = state.custom[i];
  editIndex = i;
  document.querySelector(`input[name="ctype"][value="${p.type}"]`).checked = true;
  $("#custom-text").value = p.text;
  pickCat = p.cat || "all";
  $("#custom-submit").textContent = t("saveChanges");
  $("#custom-cancel").classList.remove("hidden");
  $("#custom-form").classList.add("is-editing");
  renderCustom();
  $("#custom-form").scrollIntoView({ behavior: "smooth", block: "start" });
  $("#custom-text").focus();
}
function stopEdit() {
  editIndex = -1;
  $("#custom-text").value = "";
  $("#custom-submit").textContent = t("addIt");
  $("#custom-cancel").classList.add("hidden");
  $("#custom-form").classList.remove("is-editing");
}
$("#custom-cancel").addEventListener("click", () => { stopEdit(); renderCustom(); });

$("#custom-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = $("#custom-text").value.trim();
  if (!text) return;
  const type = document.querySelector('input[name="ctype"]:checked').value;
  const item = { type, text, cat: type === "punish" ? "all" : pickCat };
  if (editIndex >= 0) state.custom[editIndex] = item;
  else state.custom.unshift(item);
  store.set("tod_custom", state.custom);
  stopEdit();
  renderCustom();
});

// ---------- Dance music button (shows on dance/sing prompts) ----------
let partyTimeout = null;
function stopPartyMusic() {
  clearTimeout(partyTimeout);
  $("#music-btn").classList.remove("playing");
  $("#music-btn").textContent = t("playMusic");
  if (Sound.mode === "party") SETTINGS.music ? Sound.startMusic("chill") : Sound.stopMusic();
}
$("#music-btn").addEventListener("click", () => {
  if (Sound.mode === "party") return stopPartyMusic();
  Sound.startMusic("party");
  $("#music-btn").classList.add("playing");
  $("#music-btn").textContent = t("stopMusic");
  partyTimeout = setTimeout(stopPartyMusic, 60000); // auto stop after 1 min
});

// ---------- Settings screen ----------
const THEMES = {
  midnight: ["#120b1f", "#3a1238"], noir: ["#08080b", "#2b0b14"], aurora: ["#071a2b", "#1d1040"],
  candy: ["#7b6cf6", "#ff5fbf"], ocean: ["#4f8cff", "#2dd4bf"], sunset: ["#ff8a3d", "#ff4d6d"],
  lime: ["#34d399", "#facc15"], bubblegum: ["#93c5fd", "#f9a8d4"],
};
function updateSettings(change) {
  Object.assign(SETTINGS, change);
  saveSettings(SETTINGS);
}
function renderSettings() {
  const user = window.Cloud && window.Cloud.user();
  const email = user ? user.email : (store.get("tod_user", null) || {}).email;
  $("#account-text").textContent = email ? t("loggedInAs", { email }) : t("guestMode");
  $("#sync-text").textContent = user ? t("syncOn") : email ? "" : t("syncOff");
  $("#acc-login").classList.toggle("hidden", !!email);
  $("#acc-logout").classList.toggle("hidden", !email);
  $("#acc-delete").classList.toggle("hidden", !user);
  document.querySelector(`input[name="lang"][value="${SETTINGS.lang}"]`).checked = true;
  $("#set-music").checked = SETTINGS.music;
  $("#set-volume").value = SETTINGS.volume;
  $("#set-sfx").checked = SETTINGS.sfx;
  $("#set-vibrate").checked = SETTINGS.vibrate;
  const list = $("#theme-list");
  list.innerHTML = "";
  Object.entries(THEMES).forEach(([id, [a, b]]) => {
    const btn = document.createElement("button");
    btn.style.setProperty("--a", a);
    btn.style.setProperty("--b", b);
    btn.className = SETTINGS.theme === id ? "on" : "";
    btn.textContent = t("th_" + id);
    btn.onclick = () => { updateSettings({ theme: id }); applyTheme(); renderSettings(); };
    list.appendChild(btn);
  });
}
document.querySelectorAll('input[name="lang"]').forEach((r) =>
  r.addEventListener("change", () => {
    updateSettings({ lang: r.value });
    applyLang();
    if (state.maxRounds) state.decks = freshDecks();
    punishDeck = [];
    renderSettings();
  })
);
$("#set-music").addEventListener("change", (e) => {
  updateSettings({ music: e.target.checked });
  e.target.checked ? Sound.startMusic("chill") : Sound.stopMusic();
});
$("#set-volume").addEventListener("input", (e) => {
  updateSettings({ volume: +e.target.value });
  Sound.unlock();
  Sound.setVolume(+e.target.value);
});
$("#set-sfx").addEventListener("change", (e) => updateSettings({ sfx: e.target.checked }));
$("#set-vibrate").addEventListener("change", (e) => { updateSettings({ vibrate: e.target.checked }); buzz(50); });

// ---------- Spin the bottle ----------
let bottleAngle = 0;
function showSpin() {
  stopTimer();
  const ring = $("#ring");
  ring.querySelectorAll(".seat").forEach((s) => s.remove());
  const n = state.players.length;
  state.players.forEach((p, k) => {
    const a = (-90 + (k * 360) / n) * (Math.PI / 180);
    const seat = document.createElement("div");
    seat.className = "seat";
    seat.style.left = 50 + 42 * Math.cos(a) + "%";
    seat.style.top = 50 + 42 * Math.sin(a) + "%";
    const av = document.createElement("div");
    av.className = "avatar";
    setAvatar(av, p);
    const name = document.createElement("span");
    name.textContent = p.name;
    seat.append(av, name);
    ring.appendChild(seat);
  });
  $("#spin-btn").disabled = false;
  $("#round-label").textContent = t("round", { r: state.round, m: state.maxRounds });
  $("#spin").classList.remove("hidden");
}
function spinBottle() {
  if ($("#spin-btn").disabled) return;
  $("#spin-btn").disabled = true;
  const n = state.players.length;
  // pick someone, but not the same person twice in a row
  let k;
  do { k = Math.floor(Math.random() * n); } while (n > 1 && state.turnCount > 0 && k === state.turn);
  const target = (k * 360) / n;
  const current = ((bottleAngle % 360) + 360) % 360;
  bottleAngle += 360 * 4 + ((target - current + 360) % 360);
  const bottle = $("#bottle");
  bottle.style.transform = `translate(-50%, -50%) rotate(${bottleAngle}deg)`;
  Sound.sfx("flip");
  buzz(30);
  setTimeout(() => {
    const seat = $("#ring").querySelectorAll(".seat")[k];
    seat.classList.add("picked");
    Sound.sfx("win");
    buzz([40, 30, 40]);
    setTimeout(() => {
      $("#spin").classList.add("hidden");
      state.turn = k;
      resetTurn();
    }, 700);
  }, 1900);
}
$("#spin-btn").addEventListener("click", spinBottle);
$("#bottle").addEventListener("click", spinBottle);

// ---------- Share prompt packs (link + QR code) ----------
const TYPE_CODE = { truth: 0, dare: 1, punish: 2 };
const CODE_TYPE = ["truth", "dare", "punish"];
function encodePack(list) {
  const json = JSON.stringify(list.map((p) => (p.cat && p.cat !== "all" ? [TYPE_CODE[p.type], p.text, p.cat] : [TYPE_CODE[p.type], p.text])));
  return btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function decodePack(code) {
  const b64 = code.replace(/-/g, "+").replace(/_/g, "/");
  const arr = JSON.parse(decodeURIComponent(escape(atob(b64))));
  return arr
    .filter((x) => Array.isArray(x) && CODE_TYPE[x[0]] && typeof x[1] === "string")
    .map(([c, text, cat]) => ({ type: CODE_TYPE[c], text: text.slice(0, 200), cat: CATEGORIES.some((x) => x.id === cat) ? cat : "all" }));
}
function packUrl() {
  const base = location.href.split("#")[0].replace(/[^/]*$/, "");
  return base + "index.html#pack=" + encodePack(state.custom);
}
$("#share-btn").addEventListener("click", () => {
  if (!state.custom.length) {
    return popup({ icon: "✏️", title: t("shareTitle"), text: t("nothingToShare"), button: t("close") });
  }
  const url = packUrl();
  $("#share-text").textContent = t("shareText", { n: state.custom.length });
  $("#share-link").value = url;
  const notes = [];
  try {
    const q = qrcode(0, "L");
    q.addData(url);
    q.make();
    $("#qr").innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
    $("#qr").classList.remove("hidden");
  } catch {
    $("#qr").classList.add("hidden");
    notes.push(t("tooBigQR"));
  }
  if (location.protocol === "file:") notes.push(t("shareOffline"));
  $("#share-note").textContent = notes.join(" ");
  $("#native-share").classList.toggle("hidden", !navigator.share);
  $("#copy-link").textContent = t("copyLink");
  $("#share").classList.remove("hidden");
});
$("#copy-link").addEventListener("click", async () => {
  const url = $("#share-link").value;
  try { await navigator.clipboard.writeText(url); }
  catch { $("#share-link").select(); document.execCommand("copy"); }
  $("#copy-link").textContent = t("copied");
});
$("#native-share").addEventListener("click", () => {
  navigator.share({ title: "Truth or Dare", text: t("shareText", { n: state.custom.length }), url: $("#share-link").value }).catch(() => {});
});
$("#close-share").addEventListener("click", () => $("#share").classList.add("hidden"));

// Opened a shared link? -> offer to import the pack
function importPack() {
  const m = location.hash.match(/^#pack=(.+)$/);
  if (!m) return;
  history.replaceState(null, "", location.href.split("#")[0]);
  let pack;
  try { pack = decodePack(m[1]); } catch { return; }
  const fresh = pack.filter((p) => !state.custom.some((c) => c.type === p.type && c.text === p.text));
  if (!fresh.length) return;
  popup({
    icon: "🎁", color: "var(--mint)",
    title: t("importTitle"),
    text: t("importQ", { n: fresh.length }),
    button: t("importYes"),
    cancel: t("no"),
    onClose: () => {
      state.custom = [...fresh, ...state.custom];
      store.set("tod_custom", state.custom);
      confetti();
      show("custom");
    },
  });
}
importPack();
addEventListener("hashchange", importPack); // link opened while the app is already open

// ---------- Account: sync + delete ----------
function onCloud(cb) {
  if (window.__cloudDone) cb(window.Cloud);
  else addEventListener("cloud-ready", () => cb(window.Cloud), { once: true });
}
onCloud(async (Cloud) => {
  if (!Cloud) return;
  const user = await Cloud.ready;
  Cloud.rememberUser(user);
  if ($("#screen-settings").classList.contains("active")) renderSettings();
  if (!user) return;
  try {
    const changed = await Cloud.syncOnStart();
    // newer data came from another device: reload once to show it
    if (changed && !sessionStorage.getItem("tod_reloaded")) {
      sessionStorage.setItem("tod_reloaded", "1");
      location.reload();
    }
  } catch (e) {
    console.warn("Sync failed:", e);
  }
});

$("#acc-delete").addEventListener("click", () => {
  popup({
    icon: "🗑️", color: "var(--dare)",
    title: t("deleteAccount"),
    text: t("deleteQ"),
    note: t("deleteNote"),
    button: t("deleteYes"),
    cancel: t("no"),
    onClose: async () => {
      try {
        await window.Cloud.deleteAccount();
        popup({ icon: "👋", title: t("deleted"), text: "", button: t("close"), onClose: () => (location.href = "login.html") });
      } catch (err) {
        const relogin = String(err && err.code).includes("requires-recent-login");
        popup({ icon: "🔐", title: t("deleteAccount"), text: relogin ? t("reloginToDelete") : t("loginFailed"), button: t("close") });
      }
    },
  });
});

// ---------- PWA: offline support (only works when served over http/https) ----------
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
