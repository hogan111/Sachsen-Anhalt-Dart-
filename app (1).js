const STORAGE_KEY = "sachsen_anhalt_dart_v2";
const MAX_STORED_GAMES = 200;

const DARTBOARD_NUMBERS = [
  20, 1, 18, 4, 13, 6, 10, 15, 2, 17,
  3, 19, 7, 16, 8, 11, 14, 9, 12, 5
];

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
  durst: { title: "Dart & Durst", description: "Double or Triple" }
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
  showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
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

function showPage(pageName) {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.toggle("active", page.dataset.page === pageName);
  });
  if (pageName === "setup") renderSetup();
  if (pageName === "game") renderGame();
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
  document.getElementById("x01-options").hidden = mode !== "x01";
  document.getElementById("general-options").hidden = !["highscore", "around", "training"].includes(mode);
  document.getElementById("durst-options").hidden = mode !== "durst";

  document.getElementById("x01-start").value = String(state.setup.x01Start);
  document.getElementById("x01-in").value = state.setup.x01In;
  document.getElementById("x01-out").value = state.setup.x01Out;
  document.getElementById("round-limit").value = String(state.setup.roundLimit);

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
  state.setup.selectedPlayerIds.push(player.id);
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

  if (!players.length) {
    return showToast("Bitte mindestens einen Spieler auswählen.");
  }

  const x01Start = Number(document.getElementById("x01-start")?.value || state.setup.x01Start || 501);
  const x01In = document.getElementById("x01-in")?.value || state.setup.x01In || "single";
  const x01Out = document.getElementById("x01-out")?.value || state.setup.x01Out || "double";
  const roundLimit = mode === "durst"
    ? 10
    : Number(document.getElementById("round-limit")?.value || state.setup.roundLimit || 10);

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
    currentPlayerIndex: 0,
    currentDarts: [],
    history: [],
    players: players.map((p) => ({
      id: p.id,
      name: p.name,
      score: mode === "x01" ? x01Start : 0,
      opened: mode === "x01" ? x01In === "single" : true,
      clockTarget: 1,
      cricketMarks: { 15: 0, 16: 0, 17: 0, 18: 0, 19: 0, 20: 0, 25: 0 },
      dartsThrown: 0,
      pointsScored: 0,
      finished: false
    }))
  };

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

function buildDartboardSVG() {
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

  const parts = [
    `<svg viewBox="0 0 400 400" width="100%" height="100%" role="img" aria-label="Dartscheibe">`,
    `<circle cx="${cx}" cy="${cy}" r="198" fill="#090c10" stroke="#e5a920" stroke-width="2.5" />`
  ];

  DARTBOARD_NUMBERS.forEach((num, idx) => {
    const start = idx * 18 - 9;
    const end = start + 18;
    const even = idx % 2 === 0;
    const singleFill = even ? "#141820" : "#e8e3d5";
    const ringFill = even ? "#d93829" : "#1d8f4e";

    parts.push(
      `<path class="dart-segment" d="${wedgePath(rOuterTriple, rInnerDouble, start, end)}" fill="${singleFill}" stroke="#2b3342" stroke-width="1" data-base="${num}" data-mult="1" data-label="${num}" />`,
      `<path class="dart-segment" d="${wedgePath(rInnerBull, rOuterTriple, start, end)}" fill="${singleFill}" stroke="#2b3342" stroke-width="1" data-base="${num}" data-mult="1" data-label="${num}" />`,
      `<path class="dart-segment" d="${wedgePath(rInnerDouble, rOuterDouble, start, end)}" fill="${ringFill}" stroke="#2b3342" stroke-width="1" data-base="${num}" data-mult="2" data-label="D${num}" />`,
      `<path class="dart-segment" d="${wedgePath(rInnerTriple, rOuterTriple, start, end)}" fill="${ringFill}" stroke="#2b3342" stroke-width="1" data-base="${num}" data-mult="3" data-label="T${num}" />`
    );

    const [lx, ly] = polar(rLabel, idx * 18);
    parts.push(
      `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="#f5c431" font-size="14" font-weight="800" text-anchor="middle" dominant-baseline="central" pointer-events="none">${num}</text>`
    );
  });

  parts.push(
    `<circle class="dart-segment" cx="${cx}" cy="${cy}" r="${rOuterBull}" fill="#1d8f4e" stroke="#2b3342" stroke-width="1.2" data-base="25" data-mult="1" data-label="25" />`,
    `<circle class="dart-segment" cx="${cx}" cy="${cy}" r="${rInnerBull}" fill="#d93829" stroke="#f5c431" stroke-width="1.2" data-base="25" data-mult="2" data-label="Bull" />`,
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
  const points = dart.base * dart.mult;
  const entry = { ...dart, points };

  game.currentDarts.push(entry);
  player.dartsThrown += 1;

  let bust = false;
  let won = false;

  if (game.mode === "x01") {
    if (!player.opened) {
      const okOpen =
        (game.x01In === "single" && points > 0) ||
        (game.x01In === "double" && dart.mult === 2) ||
        (game.x01In === "master" && dart.mult >= 2);
      if (okOpen) {
        player.opened = true;
      } else {
        entry.note = "Kein In";
      }
    }

    if (player.opened) {
      const nextScore = player.score - points;
      const validFinish =
        nextScore === 0 &&
        (game.x01Out === "single" ||
          (game.x01Out === "double" && dart.mult === 2) ||
          (game.x01Out === "master" && dart.mult >= 2));

      if (nextScore < 0 || nextScore === 1 || (nextScore === 0 && !validFinish)) {
        bust = true;
        const visitSum = game.currentDarts.reduce((acc, d) => acc + d.points, 0);
        player.score += visitSum;
        player.pointsScored = Math.max(0, player.pointsScored - visitSum);
        setMessage(`Überworfen (Bust)! ${player.name} bleibt auf ${player.score}.`);
        speak("Überworfen", "score");
      } else {
        player.score = nextScore;
        player.pointsScored += points;
        if (nextScore === 0 && validFinish) {
          won = true;
          player.finished = true;
        }
      }
    }
  } else if (game.mode === "durst") {
    const counts = dart.mult >= 2;
    const validPts = counts ? points : 0;
    entry.points = validPts;
    player.score += validPts;
    player.pointsScored += validPts;
    if (!counts) {
      entry.note = "Zählt nicht (Double/Triple nötig)";
    }
  } else if (game.mode === "cricket") {
    if (player.cricketMarks[dart.base] !== undefined) {
      const prev = player.cricketMarks[dart.base];
      const added = Math.min(dart.mult, Math.max(0, 3 - prev));
      const extra = Math.max(0, dart.mult - added);
      player.cricketMarks[dart.base] = Math.min(3, prev + dart.mult);
      if (extra > 0) {
        player.score += dart.base * extra;
        player.pointsScored += dart.base * extra;
      }
    }
  } else if (game.mode === "around") {
    if (dart.base === player.clockTarget) {
      player.clockTarget += 1;
      player.score += 1;
      player.pointsScored += points;
      if (player.clockTarget > 20) {
        won = true;
        player.finished = true;
      }
    }
  } else {
    player.score += points;
    player.pointsScored += points;
  }

  speak(`${dart.label} – ${entry.points}`, "score");
  saveState();
  renderGame();

  if (won) {
    finishGame(player);
    return;
  }

  if (bust || game.currentDarts.length >= 3) {
    autoAdvanceTimer = setTimeout(() => {
      autoAdvanceTimer = null;
      advanceTurn();
    }, 320);
  }
}

function advanceTurn() {
  const game = state.activeGame;
  if (!game) return;

  const player = game.players[game.currentPlayerIndex];
  const visitTotal = game.currentDarts.reduce((s, d) => s + d.points, 0);

  if (game.currentDarts.length > 0) {
    game.history.unshift({
      round: game.round,
      playerName: player.name,
      darts: game.currentDarts.map((d) => d.label).join(", "),
      total: visitTotal
    });
    if (game.history.length > 50) game.history.pop();
  }

  game.currentDarts = [];

  if (game.currentPlayerIndex + 1 < game.players.length) {
    game.currentPlayerIndex += 1;
  } else {
    game.currentPlayerIndex = 0;
    game.round += 1;
  }

  const maxRounds = game.mode === "x01" ? Infinity : game.roundLimit;
  if (game.round > maxRounds) {
    saveState();
    finishGame();
    return;
  }

  saveState();
  renderGame();
  const nextPlayer = game.players[game.currentPlayerIndex];
  speak(`${nextPlayer.name} ist am Wurf.`, "player");
}

function undoLastDart() {
  clearAutoAdvance();
  const game = state.activeGame;
  if (!game || !game.currentDarts.length) return;
  const last = game.currentDarts.pop();
  const player = game.players[game.currentPlayerIndex];
  player.dartsThrown = Math.max(0, player.dartsThrown - 1);
  if (game.mode === "x01") {
    player.score += last.points;
    player.pointsScored = Math.max(0, player.pointsScored - last.points);
  } else if (game.mode !== "around") {
    player.score = Math.max(0, player.score - last.points);
    player.pointsScored = Math.max(0, player.pointsScored - last.points);
  }
  saveState();
  renderGame();
  showToast("Letzten Wurf zurückgenommen.");
}

function undoVisit() {
  clearAutoAdvance();
  const game = state.activeGame;
  if (!game || !game.currentDarts.length) return;
  while (game.currentDarts.length) {
    const last = game.currentDarts.pop();
    const player = game.players[game.currentPlayerIndex];
    player.dartsThrown = Math.max(0, player.dartsThrown - 1);
    if (game.mode === "x01") {
      player.score += last.points;
      player.pointsScored = Math.max(0, player.pointsScored - last.points);
    } else if (game.mode !== "around") {
      player.score = Math.max(0, player.score - last.points);
      player.pointsScored = Math.max(0, player.pointsScored - last.points);
    }
  }
  saveState();
  renderGame();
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

  document.getElementById("game-mode-label").textContent =
    game.mode === "x01"
      ? `${game.x01Start} · ${game.x01Out === "double" ? "Double Out" : game.x01Out === "master" ? "Master Out" : "Single Out"}`
      : modeInfo.title;

  document.getElementById("current-player").textContent = player.name;
  document.getElementById("remaining-score").textContent = String(player.score);
  document.getElementById("remaining-label").textContent =
    game.mode === "x01" ? "Rest" : game.mode === "around" ? `Ziel: ${Math.min(20, player.clockTarget)}` : "Punkte";
  document.getElementById("game-round").textContent = String(game.round);

  const slotsEl = document.getElementById("dart-slots");
  slotsEl.innerHTML = [0, 1, 2]
    .map((i) => {
      const d = game.currentDarts[i];
      if (!d) return `<div class="dart-slot">Dart ${i + 1}: –</div>`;
      return `<div class="dart-slot filled">Dart ${i + 1}: ${d.label} (${d.points})</div>`;
    })
    .join("");

  const visitSum = game.currentDarts.reduce((acc, d) => acc + d.points, 0);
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
    .map(
      (p, idx) => `
      <div class="scoreboard-row ${idx === game.currentPlayerIndex ? "active" : ""}">
        <span>${escapeHtml(p.name)}</span>
        <strong>${game.mode === "x01" ? `${p.score} Rest` : `${p.score} Pkt`}</strong>
      </div>
    `
    )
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
  document.getElementById("undo-dart")?.addEventListener("click", undoLastDart);
  document.getElementById("undo-visit")?.addEventListener("click", undoVisit);
  document.getElementById("miss-dart")?.addEventListener("click", () =>
    handleDartThrow({ base: 0, mult: 0, label: "Pappe" })
  );
  document.getElementById("finish-visit")?.addEventListener("click", () => {
    clearAutoAdvance();
    advanceTurn();
  });

  document.getElementById("leave-game")?.addEventListener("click", () => {
    clearAutoAdvance();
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
    speak("Sachsen-Anhalt Dart ist startklar.", "score");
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
  buildDartboardSVG();
  bindEvents();
  syncSettingsUI();
  updateWakeLock();
  if (state.activeGame) {
    showPage("game");
  }
});
