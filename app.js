const STORAGE_KEY = "sachsen_anhalt_dart_v3";
const MAX_STORED_GAMES = 200;

const DARTBOARD_NUMBERS = [
  20, 1, 18, 4, 13, 6, 10, 15, 2, 17,
  3, 19, 7, 16, 8, 11, 14, 9, 12, 5
];

// Aktionsfelder für Dart & Durst (weiße/helle Single-Segmente im Partyspiel)
const DURST_ACTION_NUMBERS = new Set([1, 4, 6, 15, 17, 19, 16, 11, 9, 5]);
const SCHNAPSZAHLEN = new Set([22, 111, 222]);

const PDC_CHECKOUTS = {
  170: "T20 · T20 · Bull",
  167: "T20 · T19 · Bull",
  164: "T20 · T18 · Bull",
  161: "T20 · T17 · Bull",
  160: "T20 · T20 · D20",
  158: "T20 · T20 · D19",
  157: "T20 · T19 · D20",
  156: "T20 · T20 · D18",
  155: "T20 · T19 · D19",
  154: "T20 · T18 · D20",
  153: "T20 · T19 · D18",
  152: "T20 · T20 · D16",
  151: "T20 · T17 · D20",
  150: "T20 · T18 · D18",
  149: "T20 · T19 · D16",
  148: "T20 · T16 · D20",
  147: "T20 · T17 · D18",
  146: "T20 · T18 · D16",
  145: "T20 · T15 · D20",
  144: "T20 · T20 · D12",
  143: "T20 · T17 · D16",
  142: "T20 · T14 · D20",
  141: "T20 · T19 · D12",
  140: "T20 · T20 · D10",
  139: "T19 · T14 · D20",
  138: "T20 · T18 · D12",
  137: "T20 · T19 · D10",
  136: "T20 · T20 · D8",
  135: "Bull · T20 · D20",
  134: "T20 · T14 · D16",
  133: "T20 · T19 · D8",
  132: "Bull · Bull · D16",
  131: "T20 · T13 · D16",
  130: "T20 · T18 · D8",
  129: "T19 · T16 · D12",
  128: "T18 · T14 · D16",
  127: "T20 · T17 · D8",
  126: "T19 · T19 · D6",
  125: "Bull · T15 · D15",
  124: "T20 · D16 · D16",
  123: "T19 · T16 · D9",
  122: "T18 · T18 · D7",
  121: "T20 · T11 · D14",
  120: "T20 · 20 · D20",
  119: "T19 · T12 · D13",
  118: "T20 · 18 · D20",
  117: "T20 · 17 · D20",
  116: "T20 · 16 · D20",
  115: "T20 · 15 · D20",
  114: "T20 · 14 · D20",
  113: "T20 · 13 · D20",
  112: "T20 · 12 · D20",
  111: "T20 · 19 · D16",
  110: "T20 · 18 · D16",
  109: "T20 · 17 · D16",
  108: "T20 · 16 · D16",
  107: "T19 · 18 · D16",
  106: "T20 · 14 · D16",
  105: "T20 · 13 · D16",
  104: "T18 · 18 · D16",
  103: "T20 · 3 · D20",
  102: "T20 · 10 · D16",
  101: "T20 · 9 · D16",
  100: "T20 · D20",
  99: "T19 · 10 · D16",
  98: "T20 · D19",
  97: "T19 · D20",
  96: "T20 · D18",
  95: "T19 · D19",
  94: "T18 · D20",
  93: "T19 · D18",
  92: "T20 · D16",
  91: "T17 · D20",
  90: "T18 · D18",
  89: "T19 · D16",
  88: "T20 · D14",
  87: "T17 · D18",
  86: "T18 · D16",
  85: "T15 · D20",
  84: "T20 · D12",
  83: "T17 · D16",
  82: "Bull · D16",
  81: "T19 · D12",
  80: "T20 · D10",
  79: "T19 · D11",
  78: "T18 · D12",
  77: "T19 · D10",
  76: "T20 · D8",
  75: "T17 · D12",
  74: "T14 · D16",
  73: "T19 · D8",
  72: "T16 · D12",
  71: "T13 · D16",
  70: "T18 · D8",
  69: "T19 · D6",
  68: "T20 · D4",
  67: "T17 · D8",
  66: "T10 · D18",
  65: "25 · D20",
  64: "T16 · D8",
  63: "T13 · D12",
  62: "T10 · D16",
  61: "25 · D18",
  60: "20 · D20",
  59: "19 · D20",
  58: "18 · D20",
  57: "17 · D20",
  56: "16 · D20",
  55: "15 · D20",
  54: "14 · D20",
  53: "13 · D20",
  52: "12 · D20",
  51: "11 · D20",
  50: "Bull",
  49: "17 · D16",
  48: "16 · D16",
  47: "15 · D16",
  46: "14 · D16",
  45: "13 · D16",
  44: "12 · D16",
  43: "11 · D16",
  42: "10 · D16",
  41: "9 · D16",
  40: "D20",
  39: "7 · D16",
  38: "D19",
  37: "5 · D16",
  36: "D18",
  35: "3 · D16",
  34: "D17",
  33: "1 · D16",
  32: "D16",
  31: "15 · D8",
  30: "D15",
  29: "13 · D8",
  28: "D14",
  27: "11 · D8",
  26: "D13",
  25: "9 · D8",
  24: "D12",
  23: "7 · D8",
  22: "D11",
  21: "5 · D8",
  20: "D10",
  19: "3 · D8",
  18: "D9",
  17: "1 · D8",
  16: "D8",
  15: "7 · D4",
  14: "D7",
  13: "5 · D4",
  12: "D6",
  11: "3 · D4",
  10: "D5",
  9: "1 · D4",
  8: "D4",
  7: "3 · D2",
  6: "D3",
  5: "1 · D2",
  4: "D2",
  3: "1 · D1",
  2: "D1"
};

const MODE_INFO = {
  x01: { title: "X01", description: "301 · 501 · 701 · 901 · 1001" },
  cricket: { title: "Cricket", description: "15–20 & Bull schließen" },
  highscore: { title: "Highscore", description: "Höchste Punktzahl" },
  around: { title: "Around the Clock", description: "Von 1 bis 20" },
  training: { title: "Training", description: "Gezielt besser werden" },
  durst: { title: "Dart & Durst", description: "Partyspiel · Glücksrad & Schnapszahlen" }
};

function createDefaultState() {
  return {
    players: [
      { id: "p1", name: "Spieler 1", createdAt: new Date().toISOString() },
      { id: "p2", name: "Spieler 2", createdAt: new Date().toISOString() }
    ],
    setup: {
      mode: "x01",
      selectedPlayerIds: ["p1", "p2"],
      x01Start: 501,
      x01In: "single",
      x01Out: "double",
      roundLimit: 10
    },
    settings: {
      speechStyle: "standard",
      voicePlayer: true,
      voiceScore: true,
      voiceResults: true,
      voiceSpeed: 1,
      confirmEnd: true,
      keepScreenOn: false
    },
    gameHistory: [],
    tournaments: [],
    activeTournamentId: null,
    activeGame: null
  };
}

let state = loadState();
let deferredInstallPrompt = null;
let wakeLockSentinel = null;
let autoAdvanceTimer = null;
let currentWheelRotation = 0;

function loadState() {
  const fallback = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      ...fallback,
      ...parsed,
      players: Array.isArray(parsed.players) && parsed.players.length
        ? parsed.players
        : fallback.players,
      setup: { ...fallback.setup, ...(parsed.setup || {}) },
      settings: { ...fallback.settings, ...(parsed.settings || {}) },
      gameHistory: Array.isArray(parsed.gameHistory) ? parsed.gameHistory : [],
      tournaments: Array.isArray(parsed.tournaments) ? parsed.tournaments : [],
      activeGame: parsed.activeGame || null
    };
  } catch (err) {
    console.warn("Spielstand konnte nicht geladen werden:", err);
    return fallback;
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn("Spielstand konnte nicht gespeichert werden:", err);
  }
}

function clearAutoAdvance() {
  if (autoAdvanceTimer) {
    clearTimeout(autoAdvanceTimer);
    autoAdvanceTimer = null;
  }
}

function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2800);
}

function speak(text, category = "score") {
  if (!("speechSynthesis" in window)) return;
  if (category === "player" && !state.settings.voicePlayer) return;
  if (category === "score" && !state.settings.voiceScore) return;
  if (category === "results" && !state.settings.voiceResults) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "de-DE";
    utter.rate = Number(state.settings.voiceSpeed) || 1;
    window.speechSynthesis.speak(utter);
  } catch (_) {}
}

function getEffectiveSpeechStyle(game = state.activeGame) {
  if (game && game.mode === "durst") {
    return game.durstSpeechOverride || "standard";
  }
  return state.settings.speechStyle || "standard";
}

function formatDartCallout(dart, game) {
  const style = getEffectiveSpeechStyle(game);
  if (style === "colloquial") {
    if (dart.mult === 0 || dart.base === 0) return "Pappe";
    if (dart.base === 25 && dart.mult === 2) return "Doktor Bullseye";
    if (dart.base === 1 && dart.mult === 1) return "verflixte Eins";
  }
  if (dart.mult === 0 || dart.base === 0) return "Daneben";
  if (dart.base === 25 && dart.mult === 2) return "Bullseye";
  if (dart.base === 25 && dart.mult === 1) return "Single Bull";
  return `${dart.label} – ${dart.appliedPoints ?? dart.points}`;
}

function checkHausmeister(darts, game) {
  if (getEffectiveSpeechStyle(game) !== "colloquial") return false;
  if (!Array.isArray(darts) || darts.length !== 3) return false;
  const seq = darts.map((d) => `${d.mult}:${d.base}`).join(",");
  return seq === "1:5,1:1,1:20";
}

function applyThemeForContext(mode) {
  const isParty = mode === "durst";
  document.body.classList.toggle("party-mode", isParty);
  buildDartboardSVG(isParty);
}

function showPage(pageName) {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.toggle("active", page.dataset.page === pageName);
  });

  if (pageName === "setup") {
    applyThemeForContext(state.setup.mode);
    renderSetup();
  } else if (pageName === "game") {
    applyThemeForContext(state.activeGame?.mode || "x01");
    renderGame();
  } else {
    applyThemeForContext("standard");
  }

  if (pageName === "players") renderPlayerProfiles();
  if (pageName === "stats") renderStatistics();
  if (pageName === "tournament") renderTournamentPage();
  if (pageName === "settings") syncSettingsUI();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openSetup(mode) {
  state.setup.mode = MODE_INFO[mode] ? mode : "x01";
  if (!state.setup.selectedPlayerIds.length && state.players.length) {
    state.setup.selectedPlayerIds = state.players.slice(0, 2).map((p) => p.id);
  }
  saveState();
  showPage("setup");
}

function renderSetup() {
  const mode = state.setup.mode || "x01";
  const info = MODE_INFO[mode] || MODE_INFO.x01;
  document.getElementById("setup-title").textContent = `${info.title} einrichten`;
  document.getElementById("setup-player-hint").textContent =
    mode === "durst" ? "(2–12 Einzelspieler)" : "";

  document.getElementById("x01-options").hidden = mode !== "x01";
  document.getElementById("general-options").hidden =
    !["highscore", "around", "training", "durst"].includes(mode);
  document.getElementById("durst-options").hidden = mode !== "durst";

  document.getElementById("x01-start").value = String(state.setup.x01Start);
  document.getElementById("x01-in").value = state.setup.x01In;
  document.getElementById("x01-out").value = state.setup.x01Out;
  document.getElementById("round-limit").value = String(state.setup.roundLimit || 10);

  const list = document.getElementById("setup-player-list");
  list.innerHTML = "";
  state.players.forEach((player) => {
    const row = document.createElement("div");
    row.className = "setup-player";
    const checked = state.setup.selectedPlayerIds.includes(player.id);
    row.innerHTML = `
      <label style="margin:0;flex:1;display:flex;align-items:center;cursor:pointer;">
        <input type="checkbox" ${checked ? "checked" : ""} data-player-id="${player.id}">
        <span>${escapeHtml(player.name)}</span>
      </label>
    `;
    row.querySelector("input").addEventListener("change", (e) => {
      if (e.target.checked) {
        if (mode === "durst" && state.setup.selectedPlayerIds.length >= 12) {
          e.target.checked = false;
          showToast("Bei Dart & Durst sind maximal 12 Spieler möglich.");
          return;
        }
        if (!state.setup.selectedPlayerIds.includes(player.id)) {
          state.setup.selectedPlayerIds.push(player.id);
        }
      } else {
        state.setup.selectedPlayerIds = state.setup.selectedPlayerIds.filter((id) => id !== player.id);
      }
      saveState();
    });
    list.appendChild(row);
  });
}

function quickAddPlayer() {
  const input = document.getElementById("quick-player-name");
  const name = input.value.trim();
  if (!name) return showToast("Bitte einen Namen eingeben.");
  const player = { id: "p_" + Date.now(), name, createdAt: new Date().toISOString() };
  state.players.push(player);
  if (state.setup.mode !== "durst" || state.setup.selectedPlayerIds.length < 12) {
    state.setup.selectedPlayerIds.push(player.id);
  }
  input.value = "";
  saveState();
  renderSetup();
  showToast(`${name} hinzugefügt.`);
}

function startGame() {
  clearAutoAdvance();
  const mode = state.setup.mode || "x01";
  const selectedIds = state.setup.selectedPlayerIds;
  const players = selectedIds
    .map((id) => state.players.find((p) => p.id === id))
    .filter(Boolean);

  if (mode === "durst") {
    if (players.length < 2 || players.length > 12) {
      return showToast("Für Dart & Durst bitte 2 bis 12 Spieler auswählen.");
    }
  } else if (!players.length) {
    return showToast("Bitte mindestens einen Spieler auswählen.");
  }

  const x01Start = Number(document.getElementById("x01-start")?.value || state.setup.x01Start || 501);
  const x01In = document.getElementById("x01-in")?.value || state.setup.x01In || "single";
  const x01Out = document.getElementById("x01-out")?.value || state.setup.x01Out || "double";
  const roundLimit = Number(document.getElementById("round-limit")?.value || state.setup.roundLimit || 10);

  state.setup.x01Start = x01Start;
  state.setup.x01In = x01In;
  state.setup.x01Out = x01Out;
  state.setup.roundLimit = roundLimit;

  state.activeGame = {
    id: "g_" + Date.now(),
    startedAt: new Date().toISOString(),
    mode,
    x01Start,
    x01In,
    x01Out,
    roundLimit,
    round: 1,
    suddenDeath: false,
    contenderIds: null,
    currentPlayerIndex: 0,
    currentDarts: [],
    history: [],
    durstSpeechOverride: "standard",
    wheelState: {
      available: false,
      spunThisTurn: false,
      lastResult: null
    },
    players: players.map((p) => ({
      id: p.id,
      name: p.name,
      score: mode === "x01" ? x01Start : 0,
      opened: mode === "x01" ? x01In === "single" : true,
      clockTarget: 1,
      cricketMarks: { 15: 0, 16: 0, 17: 0, 18: 0, 19: 0, 20: 0, 25: 0 },
      dartsThrown: 0,
      pointsScored: 0,
      finished: false,
      activeAction: null,
      nextRoundAction: null
    }))
  };

  setMessage("");
  saveState();
  showPage("game");
  speak(`${players[0].name} beginnt.`, "player");
}

function getCheckoutSuggestion(score) {
  const n = Number(score);
  if (!Number.isInteger(n) || n < 2 || n > 170) {
    return "Kein Checkout möglich.";
  }
  return PDC_CHECKOUTS[n] || "Kein Checkout möglich (Bogey-Zahl).";
}

function buildDartboardSVG(isParty = false) {
  const container = document.getElementById("dartboard");
  if (!container) return;

  const cx = 200;
  const cy = 200;
  const rOuterDouble = 170;
  const rInnerDouble = 154;
  const rOuterTriple = 107;
  const rInnerTriple = 91;
  const rOuterBull = 32;
  const rInnerBull = 14;
  const rLabel = 186;

  function polar(r, angleDeg) {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  }

  function wedgePath(rIn, rOut, startDeg, endDeg) {
    const [x1, y1] = polar(rOut, startDeg);
    const [x2, y2] = polar(rOut, endDeg);
    const [x3, y3] = polar(rIn, endDeg);
    const [x4, y4] = polar(rIn, startDeg);
    return [
      `M ${x1.toFixed(2)} ${y1.toFixed(2)}`,
      `A ${rOut} ${rOut} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`,
      `L ${x3.toFixed(2)} ${y3.toFixed(2)}`,
      `A ${rIn} ${rIn} 0 0 0 ${x4.toFixed(2)} ${y4.toFixed(2)}`,
      "Z"
    ].join(" ");
  }

  const outerStroke = isParty ? "#ff6b2b" : "#e5a920";
  const boardBg = isParty ? "#130d18" : "#090c10";
  const labelColor = isParty ? "#ff9d42" : "#f5c431";

  const parts = [
    `<svg viewBox="0 0 400 400" width="100%" height="100%" role="img" aria-label="Dartscheibe">`,
    `<circle cx="${cx}" cy="${cy}" r="198" fill="${boardBg}" stroke="${outerStroke}" stroke-width="3" />`
  ];

  DARTBOARD_NUMBERS.forEach((num, idx) => {
    const start = idx * 18 - 9;
    const end = start + 18;
    const even = idx % 2 === 0;
    const isAction = isParty && DURST_ACTION_NUMBERS.has(num);

    const singleFill = isParty
      ? (isAction ? "#ffffff" : "#241934")
      : (even ? "#141820" : "#e8e3d5");

    const ringFill = isParty
      ? (even ? "#ff5722" : "#00bcd4")
      : (even ? "#d93829" : "#1d8f4e");

    const singleLabel = isAction ? `Aktion (${num})` : `${num}`;

    parts.push(
      `<path class="dart-segment" d="${wedgePath(rOuterTriple, rInnerDouble, start, end)}" fill="${singleFill}" stroke="#2b3342" stroke-width="1" data-base="${num}" data-mult="1" data-action="${isAction ? "1" : "0"}" data-label="${singleLabel}" />`,
      `<path class="dart-segment" d="${wedgePath(rInnerBull, rOuterTriple, start, end)}" fill="${singleFill}" stroke="#2b3342" stroke-width="1" data-base="${num}" data-mult="1" data-action="${isAction ? "1" : "0"}" data-label="${singleLabel}" />`,
      `<path class="dart-segment" d="${wedgePath(rInnerDouble, rOuterDouble, start, end)}" fill="${ringFill}" stroke="#2b3342" stroke-width="1" data-base="${num}" data-mult="2" data-action="0" data-label="D${num}" />`,
      `<path class="dart-segment" d="${wedgePath(rInnerTriple, rOuterTriple, start, end)}" fill="${ringFill}" stroke="#2b3342" stroke-width="1" data-base="${num}" data-mult="3" data-action="0" data-label="T${num}" />`
    );

    const [lx, ly] = polar(rLabel, idx * 18);
    parts.push(
      `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="${labelColor}" font-size="14" font-weight="800" text-anchor="middle" dominant-baseline="central" pointer-events="none">${num}</text>`
    );
  });

  const outerBullFill = isParty ? "#00bcd4" : "#1d8f4e";
  const innerBullFill = isParty ? "#ff5722" : "#d93829";

  parts.push(
    `<circle class="dart-segment" cx="${cx}" cy="${cy}" r="${rOuterBull}" fill="${outerBullFill}" stroke="#2b3342" stroke-width="1.2" data-base="25" data-mult="1" data-action="0" data-label="25" />`,
    `<circle class="dart-segment" cx="${cx}" cy="${cy}" r="${rInnerBull}" fill="${innerBullFill}" stroke="#f5c431" stroke-width="1.2" data-base="25" data-mult="2" data-action="0" data-label="Bull" />`,
    `</svg>`
  );

  container.innerHTML = parts.join("");

  container.querySelectorAll(".dart-segment").forEach((seg) => {
    seg.addEventListener("click", () => {
      seg.classList.remove("hit-flash");
      void seg.offsetWidth;
      seg.classList.add("hit-flash");
      handleDartThrow({
        base: Number(seg.dataset.base),
        mult: Number(seg.dataset.mult),
        isAction: seg.dataset.action === "1",
        label: seg.dataset.label
      });
    });
  });
}

function handleDartThrow(dart) {
  const game = state.activeGame;
  if (!game || autoAdvanceTimer) return;
  if (game.currentDarts.length >= 3) return;

  const player = game.players[game.currentPlayerIndex];
  const rawPoints = dart.base * dart.mult;
  const entry = {
    ...dart,
    points: rawPoints,
    appliedPoints: 0,
    prevScore: player.score,
    prevOpened: player.opened,
    prevClockTarget: player.clockTarget,
    prevCricketMarks: { ...player.cricketMarks },
    triggeredAction: false
  };

  player.dartsThrown += 1;

  let bust = false;
  let won = false;

  if (game.mode === "x01") {
    if (!player.opened) {
      const okOpen =
        (game.x01In === "single" && rawPoints > 0) ||
        (game.x01In === "double" && dart.mult === 2) ||
        (game.x01In === "master" && dart.mult >= 2);
      if (okOpen) {
        player.opened = true;
      } else {
        entry.note = "Kein In";
      }
    }

    if (player.opened) {
      const nextScore = player.score - rawPoints;
      const validFinish =
        nextScore === 0 &&
        (game.x01Out === "single" ||
          (game.x01Out === "double" && dart.mult === 2) ||
          (game.x01Out === "master" && dart.mult >= 2));

      if (nextScore < 0 || nextScore === 1 || (nextScore === 0 && !validFinish)) {
        bust = true;
        const firstDartPrevScore = game.currentDarts.length
          ? game.currentDarts[0].prevScore
          : player.score;
        const rolledBack = player.score - firstDartPrevScore;
        player.score = firstDartPrevScore;
        player.pointsScored = Math.max(0, player.pointsScored + rolledBack);
        setMessage(`Überworfen (Bust)! ${player.name} bleibt auf ${player.score}.`);
        speak("Überworfen", "score");
      } else {
        player.score = nextScore;
        player.pointsScored += rawPoints;
        entry.appliedPoints = rawPoints;
        if (nextScore === 0 && validFinish) {
          won = true;
          player.finished = true;
        }
      }
    }
  } else if (game.mode === "durst") {
    let earned = 0;
    if (dart.mult === 0 || dart.base === 0) {
      earned = 0;
    } else if (dart.base === 25 && dart.mult === 2) {
      earned = 25;
    } else if (dart.base === 25 && dart.mult === 1) {
      earned = 0;
      entry.note = "Grüner Bullring (0 Pkt)";
    } else if (dart.isAction && dart.mult === 1) {
      earned = 1;
      entry.triggeredAction = true;
      if (!game.wheelState.spunThisTurn) {
        game.wheelState.available = true;
      }
    } else {
      earned = rawPoints;
    }

    entry.points = earned;
    entry.appliedPoints = earned;
    player.score += earned;
    player.pointsScored += earned;

    if (entry.triggeredAction) {
      setMessage(`${player.name} trifft ein Aktionsfeld (+1 Pkt)! Glücksrad drehen für deine nächste Runde.`);
    }
  } else if (game.mode === "cricket") {
    if (player.cricketMarks[dart.base] !== undefined) {
      const prev = player.cricketMarks[dart.base];
      const added = Math.min(dart.mult, Math.max(0, 3 - prev));
      const extra = Math.max(0, dart.mult - added);
      player.cricketMarks[dart.base] = Math.min(3, prev + dart.mult);
      if (extra > 0) {
        const pts = dart.base * extra;
        player.score += pts;
        player.pointsScored += pts;
        entry.appliedPoints = pts;
      }
    }
  } else if (game.mode === "around") {
    if (dart.base === player.clockTarget) {
      player.clockTarget += 1;
      player.score += 1;
      player.pointsScored += rawPoints;
      entry.appliedPoints = 1;
      if (player.clockTarget > 20) {
        won = true;
        player.finished = true;
      }
    }
  } else {
    player.score += rawPoints;
    player.pointsScored += rawPoints;
    entry.appliedPoints = rawPoints;
  }

  game.currentDarts.push(entry);

  if (!bust) {
    if (checkHausmeister(game.currentDarts, game)) {
      setMessage("Hausmeister! 5 – 1 – 20 getroffen!");
      speak("Hausmeister!", "score");
    } else {
      speak(formatDartCallout(entry, game), "score");
    }
  }

  // Bei Dart & Durst nach allen 3 Würfen Schnapszahlen (22, 111, 222) prüfen
  let waitingForWheel = false;
  if (game.mode === "durst" && game.currentDarts.length === 3) {
    if (SCHNAPSZAHLEN.has(player.score)) {
      const msg = `SCHNAPSZAHL ${player.score}! ${player.name} hat genau ${player.score} Punkte erreicht!`;
      setMessage(msg);
      showToast(msg);
      speak(`Schnapszahl ${player.score}!`, "results");
    }
    if (game.wheelState.available && !game.wheelState.spunThisTurn) {
      waitingForWheel = true;
      showToast("Aktionsfeld getroffen! Bitte erst das Glücksrad drehen.");
    }
  }

  saveState();
  renderGame();

  if (won) {
    finishGame(player);
    return;
  }

  if ((bust || game.currentDarts.length >= 3) && !waitingForWheel) {
    autoAdvanceTimer = setTimeout(() => {
      autoAdvanceTimer = null;
      advanceTurn();
    }, 450);
  }
}

function spinDurstWheel() {
  const game = state.activeGame;
  if (!game || game.mode !== "durst") return;
  if (!game.wheelState.available || game.wheelState.spunThisTurn) {
    return showToast("Kein offenes Aktionsfeld in diesem Zug.");
  }

  const player = game.players[game.currentPlayerIndex];
  const actions = ["Schwache Hand", "Ein Schritt Abstand"];
  const chosen = actions[Math.floor(Math.random() * actions.length)];

  // Animation drehen: linke Hälfte = Schwache Hand, rechte Hälfte = Ein Schritt Abstand
  const targetOffset = chosen === "Schwache Hand" ? 90 : 270;
  currentWheelRotation += 720 + targetOffset - (currentWheelRotation % 360);

  const wheelEl = document.getElementById("durst-wheel");
  if (wheelEl) {
    wheelEl.style.transform = `rotate(${currentWheelRotation}deg)`;
  }

  game.wheelState.spunThisTurn = true;
  game.wheelState.lastResult = chosen;
  player.nextRoundAction = chosen;

  const msg = `Glücksrad: ${chosen}! Gilt für ${player.name} in der eigenen nächsten Runde.`;
  setMessage(msg);
  showToast(msg);
  speak(`${chosen} in deiner nächsten Runde.`, "score");

  saveState();
  renderGame();

  if (game.currentDarts.length >= 3 && !autoAdvanceTimer) {
    autoAdvanceTimer = setTimeout(() => {
      autoAdvanceTimer = null;
      advanceTurn();
    }, 1350);
  }
}

function advanceTurn() {
  const game = state.activeGame;
  if (!game) return;

  if (
    game.mode === "durst" &&
    game.wheelState.available &&
    !game.wheelState.spunThisTurn
  ) {
    showToast("Bitte zuerst das Glücksrad für das Aktionsfeld drehen!");
    return;
  }

  const player = game.players[game.currentPlayerIndex];
  const visitTotal = game.currentDarts.reduce(
    (s, d) => s + (d.appliedPoints ?? d.points ?? 0),
    0
  );

  if (game.currentDarts.length > 0) {
    game.history.unshift({
      round: game.round,
      playerName: player.name,
      darts: game.currentDarts.map((d) => d.label).join(", "),
      total: visitTotal
    });
    if (game.history.length > 50) game.history.pop();
  }

  // Aktuelle Runde des Spielers ist beendet -> vorherige aktive Aktion verbraucht
  player.activeAction = null;
  game.currentDarts = [];
  game.wheelState = { available: false, spunThisTurn: false, lastResult: null };

  // Nächsten aktiven Spieler bestimmen (bei Stechen nur die Gleichstand-Kandidaten)
  let nextIdx = game.currentPlayerIndex + 1;
  let wrapped = false;

  while (true) {
    if (nextIdx >= game.players.length) {
      nextIdx = 0;
      wrapped = true;
    }
    const candidate = game.players[nextIdx];
    if (!game.contenderIds || game.contenderIds.includes(candidate.id)) {
      break;
    }
    nextIdx += 1;
  }

  game.currentPlayerIndex = nextIdx;
  if (wrapped) {
    game.round += 1;
  }

  const maxRounds = game.mode === "x01" ? Infinity : game.roundLimit;
  if (!game.suddenDeath && game.round > maxRounds) {
    // Bei Dart & Durst Gleichstand auf Platz 1 prüfen -> Entscheidungsrunde
    if (game.mode === "durst") {
      const topScore = Math.max(...game.players.map((p) => p.score));
      const leaders = game.players.filter((p) => p.score === topScore);
      if (leaders.length > 1) {
        game.suddenDeath = true;
        game.contenderIds = leaders.map((p) => p.id);
        game.currentPlayerIndex = game.players.findIndex((p) => p.id === leaders[0].id);
        const startPlayer = game.players[game.currentPlayerIndex];
        if (startPlayer.nextRoundAction) {
          startPlayer.activeAction = startPlayer.nextRoundAction;
          startPlayer.nextRoundAction = null;
        }
        const tieMsg = `Gleichstand auf Platz 1 (${topScore} Pkt)! Entscheidungsrunde zwischen ${leaders.map((l) => l.name).join(" & ")}!`;
        setMessage(tieMsg);
        showToast(tieMsg);
        saveState();
        renderGame();
        speak(`Gleichstand! Entscheidungsrunde. ${startPlayer.name} ist dran.`, "player");
        return;
      }
    }
    saveState();
    finishGame();
    return;
  }

  if (game.suddenDeath && wrapped) {
    const contenders = game.players.filter((p) => game.contenderIds.includes(p.id));
    const topScore = Math.max(...contenders.map((p) => p.score));
    const leaders = contenders.filter((p) => p.score === topScore);
    if (leaders.length === 1) {
      saveState();
      finishGame(leaders[0]);
      return;
    }
    game.contenderIds = leaders.map((p) => p.id);
  }

  const nextPlayer = game.players[game.currentPlayerIndex];
  if (nextPlayer.nextRoundAction) {
    nextPlayer.activeAction = nextPlayer.nextRoundAction;
    nextPlayer.nextRoundAction = null;
  }

  saveState();
  renderGame();

  if (nextPlayer.activeAction) {
    speak(`${nextPlayer.name} ist am Wurf. Achtung: ${nextPlayer.activeAction}!`, "player");
  } else {
    speak(`${nextPlayer.name} ist am Wurf.`, "player");
  }
}

function undoLastDart() {
  clearAutoAdvance();
  const game = state.activeGame;
  if (!game || !game.currentDarts.length) return;

  const last = game.currentDarts.pop();
  const player = game.players[game.currentPlayerIndex];

  player.dartsThrown = Math.max(0, player.dartsThrown - 1);
  player.score = last.prevScore;
  player.opened = last.prevOpened;
  player.clockTarget = last.prevClockTarget;
  player.cricketMarks = { ...last.prevCricketMarks };
  player.pointsScored = Math.max(0, player.pointsScored - (last.appliedPoints ?? 0));

  if (game.mode === "durst") {
    const stillHasAction = game.currentDarts.some((d) => d.triggeredAction);
    if (!stillHasAction) {
      game.wheelState = { available: false, spunThisTurn: false, lastResult: null };
      player.nextRoundAction = null;
    }
  }

  setMessage("");
  saveState();
  renderGame();
  showToast("Letzten Wurf zurückgenommen.");
}

function undoVisit() {
  clearAutoAdvance();
  const game = state.activeGame;
  if (!game || !game.currentDarts.length) return;
  while (game.currentDarts.length) {
    undoLastDart();
  }
  showToast("Runde zurückgesetzt.");
}

function finishGame(explicitWinner = null) {
  clearAutoAdvance();
  const game = state.activeGame;
  if (!game) return;

  const sorted = [...game.players].sort((a, b) => {
    if (game.mode === "x01") {
      if (a.finished && !b.finished) return -1;
      if (!a.finished && b.finished) return 1;
      return a.score - b.score;
    }
    return b.score - a.score;
  });

  const winner = explicitWinner || sorted[0];

  state.gameHistory.unshift({
    id: game.id,
    date: new Date().toISOString(),
    mode: game.mode,
    winnerId: winner?.id || null,
    winnerName: winner?.name || "Unentschieden",
    players: game.players.map((p) => ({
      id: p.id,
      name: p.name,
      score: p.score,
      dartsThrown: p.dartsThrown,
      pointsScored: p.pointsScored
    }))
  });

  if (state.gameHistory.length > MAX_STORED_GAMES) {
    state.gameHistory.length = MAX_STORED_GAMES;
  }

  state.activeGame = null;
  applyThemeForContext("standard");
  saveState();

  document.getElementById("result-title").textContent =
    `${MODE_INFO[game.mode]?.title || game.mode.toUpperCase()} – Ergebnis`;
  document.getElementById("winner-display").textContent =
    winner ? winner.name : "Kein Sieger";

  const list = document.getElementById("result-list");
  list.innerHTML = sorted
    .map(
      (p, idx) => `
      <div class="scoreboard-row ${idx === 0 ? "active" : ""}">
        <span>#${idx + 1} · ${escapeHtml(p.name)}</span>
        <strong>${game.mode === "x01" ? `${p.score} Rest` : `${p.score} Pkt`}</strong>
      </div>
    `
    )
    .join("");

  showPage("result");
  if (winner) speak(`Sieger ist ${winner.name}.`, "results");
}

function renderGame() {
  const game = state.activeGame;
  if (!game) return;

  const player = game.players[game.currentPlayerIndex];
  const modeInfo = MODE_INFO[game.mode] || { title: game.mode };
  const effectiveStyle = getEffectiveSpeechStyle(game);

  document.getElementById("game-mode-label").textContent =
    game.mode === "x01"
      ? `${game.x01Start} · ${game.x01Out === "double" ? "Double Out" : game.x01Out === "master" ? "Master Out" : "Single Out"}`
      : modeInfo.title;

  const langBtn = document.getElementById("language-toggle-btn");
  if (langBtn) {
    langBtn.textContent =
      effectiveStyle === "colloquial" ? "Sprache: Umgangssprache" : "Sprache: Standard";
    langBtn.classList.toggle("colloquial", effectiveStyle === "colloquial");
  }

  const missBtn = document.getElementById("miss-dart");
  if (missBtn) {
    missBtn.textContent = effectiveStyle === "colloquial" ? "Pappe!" : "Daneben";
  }

  document.getElementById("current-player").textContent = player.name;

  const penaltyBanner = document.getElementById("active-penalty-banner");
  if (penaltyBanner) {
    if (game.mode === "durst" && player.activeAction) {
      penaltyBanner.hidden = false;
      penaltyBanner.textContent = `Pflicht-Aktion diese Runde: ${player.activeAction}`;
    } else {
      penaltyBanner.hidden = true;
    }
  }

  document.getElementById("remaining-score").textContent = String(player.score);
  document.getElementById("remaining-label").textContent =
    game.mode === "x01"
      ? "Rest"
      : game.mode === "around"
        ? `Ziel: ${Math.min(20, player.clockTarget)}`
        : "Punkte";

  document.getElementById("game-round").textContent = game.suddenDeath
    ? "Stechen"
    : String(game.round);
  document.getElementById("game-round-max").textContent =
    game.mode === "x01" || game.suddenDeath ? "" : ` / ${game.roundLimit}`;

  // Glücksrad-Panel nur im Dart-&-Durst-Modus zeigen
  const wheelPanel = document.getElementById("durst-wheel-panel");
  if (wheelPanel) {
    wheelPanel.hidden = game.mode !== "durst";
    if (game.mode === "durst") {
      const spinBtn = document.getElementById("spin-wheel-btn");
      const statusText = document.getElementById("wheel-status-text");
      if (spinBtn) {
        spinBtn.disabled = !game.wheelState.available || game.wheelState.spunThisTurn;
      }
      if (statusText) {
        if (game.wheelState.spunThisTurn && game.wheelState.lastResult) {
          statusText.textContent = `Ergebnis: ${game.wheelState.lastResult} (für ${player.name} in der nächsten Runde)`;
        } else if (game.wheelState.available) {
          statusText.textContent = "Aktionsfeld getroffen! Jetzt auf „Glücksrad drehen“ tippen.";
        } else {
          statusText.textContent = "Weiße Aktionsfelder (+1 Pkt) schalten das Glücksrad frei.";
        }
      }
    }
  }

  const legendEl = document.getElementById("dartboard-legend");
  if (legendEl) {
    legendEl.textContent =
      game.mode === "durst" ? "Weiß = Aktionsfeld (+1 Pkt & Glücksrad)" : "";
  }

  const slotsEl = document.getElementById("dart-slots");
  slotsEl.innerHTML = [0, 1, 2]
    .map((i) => {
      const d = game.currentDarts[i];
      if (!d) return `<div class="dart-slot">Dart ${i + 1}: –</div>`;
      const pts = d.appliedPoints ?? d.points ?? 0;
      return `<div class="dart-slot filled">Dart ${i + 1}: ${escapeHtml(d.label)} (${pts})</div>`;
    })
    .join("");

  const visitSum = game.currentDarts.reduce(
    (acc, d) => acc + (d.appliedPoints ?? d.points ?? 0),
    0
  );
  document.getElementById("visit-total").textContent = String(visitSum);

  const checkoutPanel = document.getElementById("checkout-panel");
  const checkoutText = document.getElementById("checkout-suggestion");
  if (game.mode === "x01" && player.score <= 170 && player.score >= 2) {
    checkoutPanel.hidden = false;
    checkoutText.textContent = getCheckoutSuggestion(player.score);
  } else {
    checkoutPanel.hidden = true;
  }

  document.getElementById("scoreboard-list").innerHTML = game.players
    .map((p, idx) => {
      const pendingBadge =
        game.mode === "durst" && (p.activeAction || p.nextRoundAction)
          ? `<span class="badge-next-action">${escapeHtml(p.activeAction || `Nächste: ${p.nextRoundAction}`)}</span>`
          : "";
      return `
        <div class="scoreboard-row ${idx === game.currentPlayerIndex ? "active" : ""}">
          <span>${escapeHtml(p.name)}${pendingBadge}</span>
          <strong>${game.mode === "x01" ? `${p.score} Rest` : `${p.score} Pkt`}</strong>
        </div>
      `;
    })
    .join("");

  document.getElementById("game-history").innerHTML = game.history.length
    ? game.history
        .map(
          (h) => `
        <div class="history-row">
          <span>R${h.round} · <strong>${escapeHtml(h.playerName)}</strong> (${escapeHtml(h.darts)})</span>
          <strong>${h.total}</strong>
        </div>
      `
        )
        .join("")
    : `<p class="muted">Noch keine Runden abgeschlossen.</p>`;
}

function setMessage(msg) {
  const el = document.getElementById("game-message");
  if (el) el.textContent = msg;
}

function renderPlayerProfiles() {
  const container = document.getElementById("player-profiles");
  if (!container) return;
  container.innerHTML = state.players
    .map(
      (p) => `
      <div class="player-card">
        <strong>${escapeHtml(p.name)}</strong>
      </div>
    `
    )
    .join("");
}

function renderStatistics() {
  const container = document.getElementById("statistics-content");
  const historyList = document.getElementById("game-history-list");
  if (!container || !historyList) return;

  const totalGames = state.gameHistory.length;
  const totalDarts = state.gameHistory.reduce(
    (s, g) => s + g.players.reduce((ps, p) => ps + (p.dartsThrown || 0), 0),
    0
  );

  container.innerHTML = `
    <div class="stat-grid">
      <div class="stat-card"><strong>${totalGames}</strong><span>Spiele</span></div>
      <div class="stat-card"><strong>${totalDarts}</strong><span>Geworfene Darts</span></div>
    </div>
  `;

  historyList.innerHTML = totalGames
    ? state.gameHistory
        .slice(0, 20)
        .map(
          (g) => `
        <div class="history-card">
          <strong>${escapeHtml(MODE_INFO[g.mode]?.title || g.mode)}</strong>
          <div class="muted">Sieger: ${escapeHtml(g.winnerName)} · ${new Date(g.date).toLocaleDateString("de-DE")}</div>
        </div>
      `
        )
        .join("")
    : `<p class="muted">Noch keine abgeschlossenen Spiele vorhanden.</p>`;
}

function renderTournamentPage() {
  const el = document.getElementById("tournament-content");
  if (!el) return;
  if (!state.tournaments.length) {
    el.innerHTML = `<p class="muted">Noch kein Turnier angelegt.</p>`;
    return;
  }
  el.innerHTML = state.tournaments
    .map(
      (t) => `
      <div class="tournament-card">
        <strong>${escapeHtml(t.name)}</strong>
        <div class="muted">${t.format === "ko" ? "K.-o.-System" : "Jeder gegen jeden"}</div>
      </div>
    `
    )
    .join("");
}

function syncSettingsUI() {
  const speechSel = document.getElementById("speech-style");
  if (speechSel) speechSel.value = state.settings.speechStyle || "standard";
  document.getElementById("voice-player").checked = Boolean(state.settings.voicePlayer);
  document.getElementById("voice-score").checked = Boolean(state.settings.voiceScore);
  document.getElementById("voice-results").checked = Boolean(state.settings.voiceResults);
  document.getElementById("voice-speed").value = String(state.settings.voiceSpeed || 1);
  document.getElementById("confirm-end").checked = Boolean(state.settings.confirmEnd);
  document.getElementById("keep-screen-on").checked = Boolean(state.settings.keepScreenOn);
}

async function updateWakeLock() {
  if (state.settings.keepScreenOn && "wakeLock" in navigator) {
    try {
      wakeLockSentinel = await navigator.wakeLock.request("screen");
    } catch (_) {}
  } else if (wakeLockSentinel) {
    try {
      await wakeLockSentinel.release();
    } catch (_) {}
    wakeLockSentinel = null;
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function bindEvents() {
  document.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => openSetup(btn.dataset.mode));
  });

  document.querySelectorAll("[data-page-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      clearAutoAdvance();
      showPage(btn.dataset.pageTarget);
    });
  });

  document.getElementById("quick-add-player")?.addEventListener("click", quickAddPlayer);
  document.getElementById("quick-player-name")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") quickAddPlayer();
  });

  document.getElementById("start-game")?.addEventListener("click", startGame);
  document.getElementById("spin-wheel-btn")?.addEventListener("click", spinDurstWheel);
  document.getElementById("undo-dart")?.addEventListener("click", undoLastDart);
  document.getElementById("undo-visit")?.addEventListener("click", undoVisit);

  document.getElementById("miss-dart")?.addEventListener("click", () => {
    const label = getEffectiveSpeechStyle() === "colloquial" ? "Pappe" : "Daneben";
    handleDartThrow({ base: 0, mult: 0, isAction: false, label });
  });

  document.getElementById("language-toggle-btn")?.addEventListener("click", () => {
    const game = state.activeGame;
    if (game && game.mode === "durst") {
      game.durstSpeechOverride =
        game.durstSpeechOverride === "colloquial" ? "standard" : "colloquial";
      saveState();
      renderGame();
      showToast(
        game.durstSpeechOverride === "colloquial"
          ? "Dart & Durst: Umgangssprache aktiviert."
          : "Dart & Durst: Standardsprache aktiv."
      );
      return;
    }
    state.settings.speechStyle =
      state.settings.speechStyle === "colloquial" ? "standard" : "colloquial";
    saveState();
    syncSettingsUI();
    renderGame();
    showToast(
      state.settings.speechStyle === "colloquial"
        ? "Umgangssprache aktiviert."
        : "Standardsprache aktiviert."
    );
  });

  document.getElementById("finish-visit")?.addEventListener("click", () => {
    clearAutoAdvance();
    advanceTurn();
  });

  document.getElementById("leave-game")?.addEventListener("click", () => {
    clearAutoAdvance();
    applyThemeForContext("standard");
    showPage("home");
  });

  document.getElementById("finish-game")?.addEventListener("click", () => {
    if (state.settings.confirmEnd && !confirm("Spiel wirklich beenden?")) return;
    finishGame();
  });

  document.getElementById("play-again")?.addEventListener("click", () => {
    showPage("setup");
  });

  document.getElementById("create-player")?.addEventListener("click", () => {
    const input = document.getElementById("profile-name");
    const name = input.value.trim();
    if (!name) return showToast("Bitte Namen eingeben.");
    state.players.push({ id: "p_" + Date.now(), name, createdAt: new Date().toISOString() });
    input.value = "";
    saveState();
    renderPlayerProfiles();
    showToast(`${name} angelegt.`);
  });

  document.getElementById("create-tournament")?.addEventListener("click", () => {
    const nameInput = document.getElementById("tournament-name");
    const formatSel = document.getElementById("tournament-format");
    const name = nameInput.value.trim();
    if (!name) return showToast("Bitte Turniernamen eingeben.");
    state.tournaments.unshift({
      id: "t_" + Date.now(),
      name,
      format: formatSel.value,
      createdAt: new Date().toISOString()
    });
    nameInput.value = "";
    saveState();
    renderTournamentPage();
    showToast("Turnier erstellt.");
  });

  document.getElementById("speech-style")?.addEventListener("change", (e) => {
    state.settings.speechStyle = e.target.value;
    saveState();
  });

  ["voice-player", "voice-score", "voice-results", "confirm-end", "keep-screen-on"].forEach((id) => {
    document.getElementById(id)?.addEventListener("change", (e) => {
      const map = {
        "voice-player": "voicePlayer",
        "voice-score": "voiceScore",
        "voice-results": "voiceResults",
        "confirm-end": "confirmEnd",
        "keep-screen-on": "keepScreenOn"
      };
      state.settings[map[id]] = e.target.checked;
      saveState();
      if (id === "keep-screen-on") updateWakeLock();
    });
  });

  document.getElementById("voice-speed")?.addEventListener("input", (e) => {
    state.settings.voiceSpeed = Number(e.target.value);
    saveState();
  });

  document.getElementById("voice-test")?.addEventListener("click", () => {
    const sample =
      state.settings.speechStyle === "colloquial"
        ? "Doktor Bullseye! Kein Pappe-Wurf heute."
        : "Sachsen-Anhalt Dart ist startklar.";
    speak(sample, "score");
  });

  document.getElementById("export-data")?.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sachsen-anhalt-dart-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("import-file")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        state = { ...createDefaultState(), ...imported };
        saveState();
        showToast("Sicherung importiert.");
        showPage("home");
      } catch (_) {
        showToast("Ungültige Sicherungsdatei.");
      }
    };
    reader.readAsText(file);
  });

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById("install-button");
    if (btn) btn.hidden = false;
  });

  document.getElementById("install-button")?.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    document.getElementById("install-button").hidden = true;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  buildDartboardSVG(state.activeGame?.mode === "durst");
  bindEvents();
  syncSettingsUI();
  updateWakeLock();
  if (state.activeGame) {
    showPage("game");
  }
});
