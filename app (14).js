"use strict";

(() => {
  const STORAGE_KEY = "sachsen_anhalt_dart_state_v53";
  const APP_VERSION = "V53";

  const CHECKOUTS = {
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
    148: "T20 · T20 · D14",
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
    135: "T20 · T17 · D12",
    134: "T20 · T14 · D16",
    133: "T20 · T19 · D8",
    132: "Bull · Bull · D16",
    131: "T20 · T13 · D16",
    130: "T20 · T20 · D5",
    129: "T19 · T16 · D12",
    128: "T18 · T14 · D16",
    127: "T20 · T17 · D8",
    126: "T19 · 19 · Bull / T19 · T19 · D6",
    125: "Bull · T15 · D15 / 25 · T20 · D20",
    124: "T20 · T16 · D8",
    123: "T19 · T16 · D9",
    122: "T18 · T18 · D7",
    121: "T20 · 11 · Bull / T17 · T10 · D20",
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
    109: "T20 · 9 · D20",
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
    79: "T13 · D20",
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

  const BOGEY_NUMBERS = new Set([169, 168, 166, 165, 163, 162, 159]);

  function isCheckoutPossible(score, outMode = "double") {
    if (score < 2 || score > 170) return false;
    if (outMode === "single" && score <= 60) return true;
    return Boolean(CHECKOUTS[score]);
  }

  function getSpokenCheckoutTip(score, outMode = "double") {
    if (!isCheckoutPossible(score, outMode)) return "";
    return "Checkout möglich.";
  }

  function getCheckoutTip(score, outMode = "double") {
    if (score === 0) return "Leg beendet!";
    if (score < 2) return "Kein Finish möglich (Rest unter 2).";
    if (score > 170) {
      return `PDC-Checkout-Tipps starten ab 170 Rest (aktuell ${score} – weiter auf 170 herunterspielen).`;
    }
    if (outMode === "single" && score <= 60) {
      return `PDC-Checkout ab 170: Direkt auf ${score} (Single möglich)`;
    }
    if (CHECKOUTS[score]) {
      return `PDC-Checkout (${score}): ${CHECKOUTS[score]}`;
    }
    if (BOGEY_NUMBERS.has(score)) {
      return `Bogey-Zahl (${score}) – kein direkter Checkout; z. B. 20 auf Rest ${score - 20} stellen`;
    }
    return `Kein 3-Dart-Finish auf ${score} – auf Checkout-Zahl (≤ 170) stellen`;
  }

  const CRICKET_TARGETS = [20, 19, 18, 17, 16, 15, 25];

  const CLOCK_12_3_6_9 = {
    20: "12h",
    6: "3h",
    3: "6h",
    11: "9h"
  };

  const DURST_ACTION_NUMBERS = new Set([1, 13, 17, 7, 11]);
  const DARTBOARD_CLOCKWISE = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];

  const ACTION_MEANINGS = {
    "Schwache Hand": "Schwache Hand: In der nächsten Runde mit der schwachen Hand werfen.",
    "Ein Schritt Abstand": "Ein Schritt Abstand: In der nächsten Runde einen Schritt Abstand halten.",
    "Abstand": "Abstand: Der nächste Spieler muss einen Schritt Abstand halten.",
    "Schnapsrunde für alle": "Schnapsrunde für alle: Alle Spieler machen eine Schnapsrunde."
  };

  const state = {
    page: "home",
    mode: "x01",
    players: ["Spieler 1", "Spieler 2"],
    profiles: ["Spieler 1", "Spieler 2"],
    tournaments: [],
    history: [],
    settings: {
      voicePlayer: true,
      voiceScore: true,
      voiceResults: true,
      voiceSpeed: 1,
      confirmEnd: true,
      keepScreenOn: false
    },
    selectedMult: 1,
    boardView: "svg",
    turnTimer: null,
    game: null,
    deferredPrompt: null
  };

  function clearTurnTimer() {
    if (state.turnTimer) {
      clearTimeout(state.turnTimer);
      state.turnTimer = null;
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.profiles) && parsed.profiles.length) state.profiles = parsed.profiles;
      if (Array.isArray(parsed.players) && parsed.players.length) state.players = parsed.players;
      if (Array.isArray(parsed.tournaments)) state.tournaments = parsed.tournaments;
      if (Array.isArray(parsed.history)) state.history = parsed.history;
      if (parsed.settings && typeof parsed.settings === "object") {
        state.settings = { ...state.settings, ...parsed.settings };
      }
    } catch (_) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        profiles: state.profiles,
        players: state.players,
        tournaments: state.tournaments,
        history: state.history,
        settings: state.settings
      }));
    } catch (_) {}
  }

  let wakeLockSentinel = null;
  async function updateWakeLock(notifyUser = false) {
    try {
      if (state.settings.keepScreenOn && "wakeLock" in navigator && document.visibilityState === "visible") {
        if (!wakeLockSentinel) {
          wakeLockSentinel = await navigator.wakeLock.request("screen");
          wakeLockSentinel.addEventListener("release", () => {
            wakeLockSentinel = null;
          });
          if (notifyUser) showToast("Bildschirm bleibt aktiv.");
        }
      } else if (!state.settings.keepScreenOn && wakeLockSentinel) {
        await wakeLockSentinel.release();
        wakeLockSentinel = null;
        if (notifyUser) showToast("Bildschirm-Sperre wieder normal.");
      } else if (state.settings.keepScreenOn && !("wakeLock" in navigator) && notifyUser) {
        showToast("Bildschirm aktiv halten aktiviert.");
      }
    } catch (_) {
      if (state.settings.keepScreenOn && notifyUser) {
        showToast("Bildschirm aktiv halten aktiviert.");
      }
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && state.settings.keepScreenOn) {
      updateWakeLock(false);
    }
  });

  document.addEventListener("pointerdown", () => {
    if (state.settings.keepScreenOn && !wakeLockSentinel && document.visibilityState === "visible") {
      updateWakeLock(false);
    }
  }, { passive: true });

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 3500);
  }

  function pickGermanVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("de")) || null;
  }

  function speak(text, category = "score", opts = {}) {
    if (!("speechSynthesis" in window) || !text) return;
    if (category === "player" && !state.settings.voicePlayer) return;
    if (category === "score" && !state.settings.voiceScore) return;
    if (category === "results" && !state.settings.voiceResults) return;
    try {
      if (!opts.append) {
        window.speechSynthesis.cancel();
      }
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "de-DE";
      const voice = pickGermanVoice();
      if (voice) utter.voice = voice;
      utter.rate = Number(state.settings.voiceSpeed) || 1;
      utter.pitch = 1;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  }

  function updateVoiceSpeedButtonLabel() {
    const btn = document.getElementById("voice-speed-toggle-btn");
    if (!btn) return;
    const speed = Number(state.settings.voiceSpeed) || 1;
    btn.textContent = speed > 1 ? `Stimme: Schneller (${speed.toFixed(1)}x)` : "Stimme: Normal";
  }

  function formatHitLabel(hit) {
    if (!hit) return "Daneben";
    if (hit.type === "miss") return "Daneben";
    if (hit.type === "bull") return "Bull";
    if (hit.type === "outer-bull") return hit.isDurstJoker ? "Grünes Bull (Joker)" : "25";
    if (hit.type === "action") return `${hit.actionField} (+1)`;
    if (hit.mult === 3) return `Triple ${hit.base}`;
    if (hit.mult === 2) return `Doppel ${hit.base}`;
    return `${hit.base}`;
  }

  function formatSpokenHit(hit) {
    if (!hit) return "Daneben";
    if (hit.type === "miss") return "Daneben";
    if (hit.type === "bull") return "Bullseye";
    if (hit.type === "outer-bull") return hit.isDurstJoker ? "Grünes Bull, Joker" : "25";
    if (hit.type === "action") return `${hit.actionField}, ein Punkt und Glücksrad`;
    if (hit.mult === 3) return `Triple ${hit.base}`;
    if (hit.mult === 2) return `Doppel ${hit.base}`;
    return `${hit.base}`;
  }

  function setMultiplier(mult) {
    state.selectedMult = mult;
    document.querySelectorAll(".mult-btn").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.mult) === mult);
    });
  }

  function showPage(pageId) {
    clearTurnTimer();
    state.page = pageId;
    document.querySelectorAll(".page").forEach((p) => {
      p.classList.toggle("active", p.dataset.page === pageId);
    });
    if (pageId === "players") renderProfiles();
    if (pageId === "stats") renderStats();
    if (pageId === "tournament") {
      if (typeof SADartTournament !== "undefined" && typeof SADartTournament.init === "function") {
        SADartTournament.init("sa-tournament-root");
      }
    }
    if (pageId === "settings") syncSettingsUI();
  }

  function openSetup(mode) {
    state.mode = mode;
    const titles = {
      x01: "X01 einrichten",
      cricket: "Cricket einrichten",
      highscore: "Highscore einrichten",
      around: "Around the Clock einrichten",
      training: "Training einrichten",
      durst: "Dart & Durst einrichten"
    };
    document.getElementById("setup-title").textContent = titles[mode] || "Neues Dartspiel";
    document.getElementById("x01-options").hidden = mode !== "x01";
    document.getElementById("training-options").hidden = mode !== "training";
    document.getElementById("general-options").hidden = mode === "x01";
    document.getElementById("durst-options").hidden = mode !== "durst";
    document.getElementById("setup-player-hint").textContent = mode === "durst" ? "(2–12 Spieler)" : "(mind. 1 Spieler)";
    renderSetupPlayers();
    showPage("setup");
  }

  function renderSetupPlayers() {
    const wrap = document.getElementById("setup-player-list");
    wrap.innerHTML = "";
    state.players.forEach((name, idx) => {
      const row = document.createElement("div");
      row.className = "player-chip";
      const span = document.createElement("span");
      span.textContent = name;

      const actions = document.createElement("div");
      actions.className = "player-chip-actions";

      const upBtn = document.createElement("button");
      upBtn.type = "button";
      upBtn.className = "move-player-btn";
      upBtn.textContent = "↑";
      upBtn.title = "Spieler nach oben tauschen";
      upBtn.disabled = idx === 0;
      upBtn.onclick = () => {
        if (idx <= 0) return;
        const tmp = state.players[idx - 1];
        state.players[idx - 1] = state.players[idx];
        state.players[idx] = tmp;
        saveState();
        renderSetupPlayers();
      };

      const downBtn = document.createElement("button");
      downBtn.type = "button";
      downBtn.className = "move-player-btn";
      downBtn.textContent = "↓";
      downBtn.title = "Spieler nach unten tauschen";
      downBtn.disabled = idx === state.players.length - 1;
      downBtn.onclick = () => {
        if (idx >= state.players.length - 1) return;
        const tmp = state.players[idx + 1];
        state.players[idx + 1] = state.players[idx];
        state.players[idx] = tmp;
        saveState();
        renderSetupPlayers();
      };

      const del = document.createElement("button");
      del.type = "button";
      del.textContent = "Entfernen";
      del.onclick = () => {
        if (state.players.length <= 1) {
          showToast("Mindestens ein Spieler ist nötig.");
          return;
        }
        state.players.splice(idx, 1);
        saveState();
        renderSetupPlayers();
      };

      actions.appendChild(upBtn);
      actions.appendChild(downBtn);
      actions.appendChild(del);
      row.appendChild(span);
      row.appendChild(actions);
      wrap.appendChild(row);
    });
  }

  function addSetupPlayer() {
    const input = document.getElementById("quick-player-name");
    const name = (input.value || "").trim();
    if (!name) return;
    if (state.mode === "durst" && state.players.length >= 12) {
      showToast("Bei Dart & Durst sind maximal 12 Spieler möglich.");
      return;
    }
    state.players.push(name);
    if (!state.profiles.includes(name)) state.profiles.push(name);
    input.value = "";
    saveState();
    renderSetupPlayers();
  }

  function buildTurnStartSpeech(game, player) {
    if (!game || !player) return "";
    const isSoloTraining = game.mode === "training" && game.players.length === 1;
    const parts = [];
    if (!isSoloTraining) {
      parts.push(`${player.name} ist dran.`);
    }
    if (game.mode === "x01" && isCheckoutPossible(player.score, game.x01Out)) {
      parts.push("Checkout möglich.");
    }
    return parts.join(" ");
  }

  function pickStartingPlayerIndex(playersList, useRandom) {
    if (!useRandom || !Array.isArray(playersList) || playersList.length <= 1) return 0;
    return Math.floor(Math.random() * playersList.length);
  }

  function startGameWithConfig(cfg) {
    clearTurnTimer();
    setMultiplier(1);
    const mode = "x01";
    const matchPlayers = Array.isArray(cfg.players) && cfg.players.length >= 2
      ? cfg.players.slice(0, 2)
      : state.players.slice(0, 2);

    const x01Start = Number(cfg.x01Start) || 501;
    const x01In = cfg.x01In || "single";
    const x01Out = cfg.x01Out || "double";
    const useLegsSets = Boolean(cfg.useLegsSets);
    const legsToWin = Number(cfg.legsToWin) || 3;
    const setsToWin = Number(cfg.setsToWin) || 1;

    const playersState = matchPlayers.map((name) => ({
      name,
      score: x01Start,
      started: x01In === "single",
      legs: 0,
      sets: 0,
      pendingPenalty: null,
      activePenalty: null,
      cricketMarks: { 15: 0, 16: 0, 17: 0, 18: 0, 19: 0, 20: 0, 25: 0 },
      aroundTarget: 1,
      trainingHits: 0,
      trainingDarts: 0
    }));

    state.game = {
      mode,
      x01Start,
      x01In,
      x01Out,
      useLegsSets,
      legsToWin,
      setsToWin,
      trainingDrill: "target20",
      legNumber: 1,
      setNumber: 1,
      matchStarterIndex: 0,
      legStarterIndex: 0,
      setStarterIndex: 0,
      roundLimit: null,
      round: 1,
      playerIndex: 0,
      players: playersState,
      darts: [],
      turnStartScore: playersState[0].score,
      turnStartStarted: playersState[0].started,
      wheelUnlocked: false,
      wheelSpun: false,
      jokerActive: false,
      jokerChosenAction: null,
      history: [],
      message: cfg.label ? `Turnier-Match: ${cfg.label}` : ""
    };

    const outLabel = x01Out === "double" ? "Double Out" : x01Out === "master" ? "Master Out" : "Single Out";
    const formatSuffix = useLegsSets ? ` · FT ${legsToWin} Legs / ${setsToWin} Sätze` : "";
    document.getElementById("game-mode-label").textContent = `${x01Start} · ${outLabel}${formatSuffix}`;
    document.getElementById("durst-wheel-panel").hidden = true;
    document.getElementById("joker-choice-box").hidden = true;
    document.getElementById("cricket-panel").hidden = true;
    document.getElementById("around-panel").hidden = true;
    document.getElementById("training-panel").hidden = true;
    document.getElementById("checkout-panel").hidden = false;

    state.boardView = "svg";
    updateVoiceSpeedButtonLabel();
    renderDartboard();
    renderGame();
    showPage("game");
    const startSpeech = buildTurnStartSpeech(state.game, playersState[0]);
    if (startSpeech) speak(startSpeech, "player");
  }

  window.SADartStartTournamentMatch = function (cfg) {
    if (!cfg) return;
    startGameWithConfig(cfg);
  };

  function startGame() {
    clearTurnTimer();
    setMultiplier(1);
    const mode = state.mode;
    if (mode === "durst" && (state.players.length < 2 || state.players.length > 12)) {
      showToast("Bitte 2 bis 12 Spieler für Dart & Durst wählen.");
      return;
    }

    const x01Start = Number(document.getElementById("x01-start").value) || 501;
    const x01In = document.getElementById("x01-in").value || "single";
    const x01Out = document.getElementById("x01-out").value || "double";
    const useLegsSets = mode === "x01" && Boolean(document.getElementById("x01-use-legs-sets")?.checked);
    const legsToWin = Number(document.getElementById("x01-legs-to-win")?.value) || 3;
    const setsToWin = Number(document.getElementById("x01-sets-to-win")?.value) || 1;
    const roundLimit = Number(document.getElementById("round-limit").value) || 10;
    const trainingDrill = document.getElementById("training-drill")?.value || "target20";
    const useRandomStarter = Boolean(document.getElementById("random-starter-toggle")?.checked);

    const playersState = state.players.map((name) => ({
      name,
      score: mode === "x01" ? x01Start : 0,
      started: mode !== "x01" || x01In === "single",
      legs: 0,
      sets: 0,
      pendingPenalty: null,
      activePenalty: null,
      cricketMarks: { 15: 0, 16: 0, 17: 0, 18: 0, 19: 0, 20: 0, 25: 0 },
      aroundTarget: 1,
      trainingHits: 0,
      trainingDarts: 0
    }));

    const starterIdx = pickStartingPlayerIndex(playersState, useRandomStarter);
    const starterPlayer = playersState[starterIdx];
    const startMsg = useRandomStarter && playersState.length > 1
      ? (playersState.length === 2
        ? `Münzwurf: ${starterPlayer.name} beginnt!`
        : `Zufallswahl: ${starterPlayer.name} beginnt!`)
      : "";

    state.game = {
      mode,
      x01Start,
      x01In,
      x01Out,
      useLegsSets,
      legsToWin,
      setsToWin,
      trainingDrill,
      legNumber: 1,
      setNumber: 1,
      matchStarterIndex: starterIdx,
      legStarterIndex: starterIdx,
      setStarterIndex: starterIdx,
      roundLimit: mode === "x01" ? null : roundLimit,
      round: 1,
      playerIndex: starterIdx,
      players: playersState,
      darts: [],
      turnStartScore: starterPlayer.score,
      turnStartStarted: starterPlayer.started,
      wheelUnlocked: false,
      wheelSpun: false,
      jokerActive: false,
      jokerChosenAction: null,
      history: [],
      message: startMsg
    };

    const drillNames = {
      target20: "Ziel 20",
      doubles: "Doppel-Training",
      bull: "Bull-Training"
    };

    const outLabel = x01Out === "double" ? "Double Out" : x01Out === "master" ? "Master Out" : "Single Out";
    const formatSuffix = useLegsSets ? ` · FT ${legsToWin} Legs / ${setsToWin} Sätze` : "";
    const modeLabel = mode === "x01"
      ? `${x01Start} · ${outLabel}${formatSuffix}`
      : mode === "durst"
      ? `Dart & Durst · ${roundLimit} Runden`
      : mode === "around"
      ? `Around the Clock · ${roundLimit} Runden`
      : mode === "cricket"
      ? `Cricket · ${roundLimit} Runden`
      : mode === "training"
      ? `Training (${drillNames[trainingDrill] || "Ziel 20"}) · ${roundLimit} Runden`
      : `${mode.toUpperCase()} · ${roundLimit} Runden`;

    document.getElementById("game-mode-label").textContent = modeLabel;
    document.getElementById("durst-wheel-panel").hidden = mode !== "durst";
    document.getElementById("joker-choice-box").hidden = true;
    document.getElementById("cricket-panel").hidden = mode !== "cricket";
    document.getElementById("around-panel").hidden = mode !== "around";
    document.getElementById("training-panel").hidden = mode !== "training";
    document.getElementById("checkout-panel").hidden = mode !== "x01";

    state.boardView = "svg";
    updateVoiceSpeedButtonLabel();
    renderDartboard();
    renderGame();
    showPage("game");
    const firstPlayer = playersState[starterIdx];
    const startSpeech = buildTurnStartSpeech(state.game, firstPlayer);
    if (startSpeech) {
      const prefixSpeech = startMsg ? `${startMsg} ` : "";
      speak(`${prefixSpeech}${startSpeech}`, "player");
    }
  }

  function renderSvgDartboard(isDurst) {
    const container = document.getElementById("svg-dartboard");
    if (!container) return;

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "-206 -206 412 412");

    const outerRing = document.createElementNS(svgNS, "circle");
    outerRing.setAttribute("cx", "0");
    outerRing.setAttribute("cy", "0");
    outerRing.setAttribute("r", "202");
    outerRing.setAttribute("fill", "#0b0e13");
    outerRing.setAttribute("stroke", "#e0b341");
    outerRing.setAttribute("stroke-width", "3");
    svg.appendChild(outerRing);

    // Fingerfreundliche Zielgrößen: Doppel & Triple spürbar breiter (21 Einheiten) bei klar treffbaren Singles
    const R_OUTER_DOUBLE = 186;
    const R_INNER_DOUBLE = 165;
    const R_OUTER_TRIPLE = 126;
    const R_INNER_TRIPLE = 105;
    const R_OUTER_BULL = 35;
    const R_INNER_BULL = 15;
    const R_NUMBERS = 195;

    function sectorPath(rIn, rOut, a1Deg, a2Deg) {
      const a1 = (a1Deg * Math.PI) / 180;
      const a2 = (a2Deg * Math.PI) / 180;
      const x1 = rOut * Math.cos(a1);
      const y1 = rOut * Math.sin(a1);
      const x2 = rOut * Math.cos(a2);
      const y2 = rOut * Math.sin(a2);
      const x3 = rIn * Math.cos(a2);
      const y3 = rIn * Math.sin(a2);
      const x4 = rIn * Math.cos(a1);
      const y4 = rIn * Math.sin(a1);
      return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${rOut} ${rOut} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} L ${x3.toFixed(2)} ${y3.toFixed(2)} A ${rIn} ${rIn} 0 0 0 ${x4.toFixed(2)} ${y4.toFixed(2)} Z`;
    }

    DARTBOARD_CLOCKWISE.forEach((num, idx) => {
      const centerDeg = -90 + idx * 18;
      const a1 = centerDeg - 9;
      const a2 = centerDeg + 9;
      const isEven = idx % 2 === 0;
      const isAction = isDurst && DURST_ACTION_NUMBERS.has(num);

      const singleFill = isAction
        ? "#e0b341"
        : isEven
        ? "#161b22"
        : "#f4efe2";
      const ringFill = isAction
        ? "#d99b26"
        : isEven
        ? "#d64545"
        : "#2fa866";

      const zones = [
        { rIn: R_INNER_DOUBLE, rOut: R_OUTER_DOUBLE, mult: 2, fill: ringFill },
        { rIn: R_OUTER_TRIPLE, rOut: R_INNER_DOUBLE, mult: 1, fill: singleFill },
        { rIn: R_INNER_TRIPLE, rOut: R_OUTER_TRIPLE, mult: 3, fill: ringFill },
        { rIn: R_OUTER_BULL, rOut: R_INNER_TRIPLE, mult: 1, fill: singleFill }
      ];

      zones.forEach((z) => {
        const path = document.createElementNS(svgNS, "path");
        path.setAttribute("d", sectorPath(z.rIn, z.rOut, a1, a2));
        path.setAttribute("fill", z.fill);
        path.setAttribute("stroke", "#6e7685");
        path.setAttribute("stroke-width", "1");
        path.setAttribute("class", "board-seg");
        path.addEventListener("click", () => {
          registerHit({
            type: isAction ? "action" : "number",
            base: num,
            mult: z.mult,
            points: isAction ? 1 : num * z.mult,
            isDurstAction: isAction,
            actionField: isAction ? `Aktionsfeld ${num}` : null
          });
        });
        svg.appendChild(path);
      });

      const rad = (centerDeg * Math.PI) / 180;
      const tx = R_NUMBERS * Math.cos(rad);
      const ty = R_NUMBERS * Math.sin(rad);
      const label = document.createElementNS(svgNS, "text");
      label.setAttribute("x", tx.toFixed(1));
      label.setAttribute("y", ty.toFixed(1));
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("dominant-baseline", "central");
      label.setAttribute("fill", isAction ? "#f4d06f" : "#f3f5f8");
      label.setAttribute("font-size", "16");
      label.setAttribute("font-weight", "800");
      label.setAttribute("pointer-events", "none");
      label.textContent = String(num);
      svg.appendChild(label);
    });

    // Grünes Single-Bull (25 Punkte, im Durst-Modus zusätzlich Joker)
    const outerBull = document.createElementNS(svgNS, "circle");
    outerBull.setAttribute("cx", "0");
    outerBull.setAttribute("cy", "0");
    outerBull.setAttribute("r", String(R_OUTER_BULL));
    outerBull.setAttribute("fill", "#2fa866");
    outerBull.setAttribute("stroke", "#d0d7de");
    outerBull.setAttribute("stroke-width", "1.4");
    outerBull.setAttribute("class", "board-seg");
    outerBull.addEventListener("click", () => {
      registerHit({
        type: "outer-bull",
        base: 25,
        mult: 1,
        points: 25,
        isDurstJoker: isDurst
      });
    });
    svg.appendChild(outerBull);

    // Rotes Voll-Bull (50 Punkte in allen Modi)
    const innerBull = document.createElementNS(svgNS, "circle");
    innerBull.setAttribute("cx", "0");
    innerBull.setAttribute("cy", "0");
    innerBull.setAttribute("r", String(R_INNER_BULL));
    innerBull.setAttribute("fill", "#d64545");
    innerBull.setAttribute("stroke", "#d0d7de");
    innerBull.setAttribute("stroke-width", "1.4");
    innerBull.setAttribute("class", "board-seg");
    innerBull.addEventListener("click", () => {
      registerHit({
        type: "bull",
        base: 50,
        mult: 1,
        points: 50
      });
    });
    svg.appendChild(innerBull);

    container.innerHTML = "";
    container.appendChild(svg);
  }

  function updateBoardView() {
    const svgWrap = document.getElementById("svg-dartboard-wrap");
    const gridWrap = document.getElementById("grid-dartboard-wrap");
    const svgBtn = document.getElementById("view-svg-board-btn");
    const gridBtn = document.getElementById("view-grid-board-btn");
    const isSvg = state.boardView === "svg";
    if (svgWrap) svgWrap.hidden = !isSvg;
    if (gridWrap) gridWrap.hidden = isSvg;
    if (svgBtn) svgBtn.classList.toggle("active", isSvg);
    if (gridBtn) gridBtn.classList.toggle("active", !isSvg);
  }

  function renderDartboard() {
    const board = document.getElementById("dartboard");
    const legend = document.getElementById("dartboard-legend");
    board.innerHTML = "";
    board.className = "dartboard-wheel-grid";

    const isDurst = Boolean(state.game && state.game.mode === "durst");
    legend.textContent = isDurst
      ? "Gold = Aktionsfelder (+1 & Glücksrad): 1, 13, 17, 7, 11 · Grünes Bull (25) = 25 Pkt. + Joker · Rotes Bull = 50 Pkt."
      : "Große Single-Felder · Tippe auf Single, Doppel, Triple, 25 oder Bull";

    renderSvgDartboard(isDurst);
    updateBoardView();

    DARTBOARD_CLOCKWISE.forEach((n, idx) => {
      const btn = document.createElement("button");
      const isAction = isDurst && DURST_ACTION_NUMBERS.has(n);
      const clockTag = isDurst ? (CLOCK_12_3_6_9[n] || "") : "";
      btn.type = "button";
      btn.className = `board-btn${idx === 0 ? " top-field" : ""}${isAction ? " action-field" : ""}`;
      btn.textContent = clockTag ? `${n} (${clockTag})` : String(n);
      btn.onclick = () => {
        const mult = state.selectedMult || 1;
        registerHit({
          type: isAction ? "action" : "number",
          base: n,
          mult,
          points: isAction ? 1 : n * mult,
          isDurstAction: isAction,
          actionField: isAction ? `Aktionsfeld ${n}` : null
        });
      };
      board.appendChild(btn);
    });

    const b25 = document.createElement("button");
    b25.type = "button";
    b25.className = `board-btn bull${isDurst ? " action-field" : ""}`;
    b25.textContent = isDurst ? "25 (Grünes Bull · Joker)" : "25";
    b25.onclick = () => registerHit({
      type: "outer-bull",
      base: 25,
      mult: 1,
      points: 25,
      isDurstJoker: isDurst
    });
    board.appendChild(b25);

    const b50 = document.createElement("button");
    b50.type = "button";
    b50.className = "board-btn bull";
    b50.textContent = "BULL (50)";
    b50.onclick = () => registerHit({ type: "bull", base: 50, mult: 1, points: 50 });
    board.appendChild(b50);
  }

  function isCricketClosedForAll(game, target) {
    return game.players.every((pl) => (pl.cricketMarks[target] || 0) >= 3);
  }

  function hasClosedAllCricket(player) {
    return CRICKET_TARGETS.every((t) => (player.cricketMarks[t] || 0) >= 3);
  }

  function registerHit(hit) {
    const g = state.game;
    if (!g || g.darts.length >= 3) return;

    const p = g.players[g.playerIndex];
    hit._prevScore = p.score;
    hit._prevAround = p.aroundTarget;
    hit._prevCricketMarks = { ...p.cricketMarks };
    hit._prevTrainingHits = p.trainingHits;
    hit._prevTrainingDarts = p.trainingDarts;
    hit.effectivePoints = 0;

    let msg = "";
    let speechText = formatSpokenHit(hit);
    let endLeg = false;
    let finishWinner = "";
    let finishSummary = "";

    if (g.mode === "x01") {
      if (g.darts.length === 0) {
        g.turnStartScore = p.score;
        g.turnStartStarted = p.started;
      }
      hit._prevStarted = p.started;

      if (!p.started) {
        const validIn =
          g.x01In === "single" ||
          (g.x01In === "double" && (hit.mult === 2 || hit.type === "bull")) ||
          (g.x01In === "master" && (hit.mult >= 2 || hit.type === "bull"));
        if (!validIn) {
          msg = `${g.x01In.toUpperCase()} In erforderlich – noch kein Start.`;
          hit.effectivePoints = 0;
        } else {
          p.started = true;
          hit.effectivePoints = hit.points;
        }
      } else {
        hit.effectivePoints = hit.points;
      }

      if (p.started) {
        const nextScore = p.score - hit.effectivePoints;
        const validOut =
          g.x01Out === "single" ||
          (g.x01Out === "double" && (hit.mult === 2 || hit.type === "bull")) ||
          (g.x01Out === "master" && (hit.mult >= 2 || hit.type === "bull"));

        if (
          nextScore < 0 ||
          (nextScore === 0 && !validOut) ||
          ((g.x01Out === "double" || g.x01Out === "master") && nextScore === 1)
        ) {
          p.score = g.turnStartScore;
          p.started = g.turnStartStarted;
          g.darts.forEach((d) => {
            d.effectivePoints = 0;
          });
          hit.effectivePoints = 0;
          g.darts.push(hit);
          g.message = `Überworfen! Rest bleibt bei ${p.score}.`;
          speak(`${speechText}. Überworfen.`, "score");
          renderGame();
          clearTurnTimer();
          state.turnTimer = setTimeout(() => {
            state.turnTimer = null;
            nextTurn(true, { announceNextPlayer: true });
          }, 2000);
          return;
        }

        p.score = nextScore;
        if (p.score === 0 && validOut) {
          if (g.mode === "x01" && g.useLegsSets) {
            p.legs += 1;
            if (p.legs >= g.legsToWin) {
              p.sets += 1;
              g.players.forEach((pl) => { pl.legs = 0; });
              if (p.sets >= g.setsToWin) {
                endLeg = true;
                finishWinner = p.name;
                finishSummary = `${p.name} gewinnt das Match (${p.sets} Sätze).`;
              } else {
                g.setNumber += 1;
                g.legNumber += 1;
                g.round = 1;
                g.darts = [];
                g.players.forEach((pl) => {
                  pl.score = g.x01Start;
                  pl.started = g.x01In === "single";
                  pl.pendingPenalty = null;
                  pl.activePenalty = null;
                });
                g.setStarterIndex = (g.setStarterIndex + 1) % g.players.length;
                g.legStarterIndex = g.setStarterIndex;
                g.playerIndex = g.legStarterIndex;
                const nextP = g.players[g.playerIndex];
                g.turnStartScore = nextP.score;
                g.turnStartStarted = nextP.started;
                g.message = `Satz an ${p.name}! Neuer Satz ${g.setNumber} (PDC-Rhythmus) – ${nextP.name} beginnt.`;
                speak(`${p.name} gewinnt den Satz. ${nextP.name} beginnt.`, "player", { append: true });
                renderGame();
                return;
              }
            } else {
              g.legNumber += 1;
              g.round = 1;
              g.darts = [];
              g.players.forEach((pl) => {
                pl.score = g.x01Start;
                pl.started = g.x01In === "single";
                pl.pendingPenalty = null;
                pl.activePenalty = null;
              });
              g.legStarterIndex = (g.legStarterIndex + 1) % g.players.length;
              g.playerIndex = g.legStarterIndex;
              const nextP = g.players[g.playerIndex];
              g.turnStartScore = nextP.score;
              g.turnStartStarted = nextP.started;
              g.message = `Leg an ${p.name} (${p.legs}/${g.legsToWin})! Nächstes Leg (PDC-Rhythmus) – ${nextP.name} beginnt.`;
              speak(`${p.name} gewinnt das Leg. ${nextP.name} beginnt.`, "player", { append: true });
              renderGame();
              return;
            }
          } else {
            endLeg = true;
            finishWinner = p.name;
            finishSummary = `${p.name} gewinnt das Leg.`;
          }
        }
      }
    } else if (g.mode === "cricket") {
      const target = hit.type === "bull" || hit.type === "outer-bull" ? 25 : hit.base;
      if (hit.type !== "miss" && CRICKET_TARGETS.includes(target)) {
        const addMarks = hit.type === "bull" ? 2 : hit.type === "outer-bull" ? 1 : hit.mult;
        const prevMarks = p.cricketMarks[target] || 0;
        const newMarks = Math.min(3, prevMarks + addMarks);
        const overflowMarks = Math.max(0, prevMarks + addMarks - 3);
        p.cricketMarks[target] = newMarks;

        let scoredPts = 0;
        if (newMarks >= 3 && overflowMarks > 0 && !isCricketClosedForAll(g, target)) {
          const unitVal = target === 25 ? 25 : target;
          scoredPts = overflowMarks * unitVal;
          p.score += scoredPts;
        }
        hit.effectivePoints = scoredPts;
        const labelTarget = target === 25 ? "Bull" : String(target);
        msg = scoredPts > 0
          ? `${p.name}: ${formatHitLabel(hit)} (+${scoredPts} Punkte auf ${labelTarget})`
          : `${p.name}: ${formatHitLabel(hit)} (${newMarks}/3 auf ${labelTarget})`;

        const maxOpponentScore = Math.max(
          0,
          ...g.players.filter((_, idx) => idx !== g.playerIndex).map((op) => op.score)
        );
        if (hasClosedAllCricket(p) && p.score >= maxOpponentScore) {
          endLeg = true;
          finishWinner = p.name;
          finishSummary = `${p.name} gewinnt Cricket.`;
        }
      } else {
        msg = `${p.name}: ${formatHitLabel(hit)} (kein Cricket-Feld)`;
      }
    } else if (g.mode === "around") {
      const targetNum = p.aroundTarget;
      const isBullTarget = targetNum === 21;
      const hitMatches = isBullTarget
        ? (hit.type === "bull" || hit.type === "outer-bull")
        : (hit.type === "number" && hit.base === targetNum);

      if (hitMatches) {
        if (isBullTarget) {
          p.score = 21;
          hit.effectivePoints = 1;
          msg = `${p.name} trifft Bull und beendet Around the Clock!`;
          endLeg = true;
          finishWinner = p.name;
          finishSummary = `${p.name} gewinnt Around the Clock.`;
        } else {
          p.aroundTarget = targetNum + 1;
          p.score = targetNum;
          hit.effectivePoints = 1;
          const nextLabel = p.aroundTarget === 21 ? "Bull" : String(p.aroundTarget);
          msg = `${p.name} trifft ${targetNum}! Nächstes Ziel: ${nextLabel}.`;
        }
      } else {
        const currentLabel = isBullTarget ? "Bull" : String(targetNum);
        msg = `${p.name}: ${formatHitLabel(hit)} – Ziel bleibt ${currentLabel}.`;
      }
    } else if (g.mode === "training") {
      p.trainingDarts += 1;
      let hitTarget = false;
      let drillPts = 0;

      if (g.trainingDrill === "doubles") {
        hitTarget = hit.mult === 2 || hit.type === "bull";
        drillPts = hitTarget ? (hit.type === "bull" ? 50 : hit.base * 2) : 0;
      } else if (g.trainingDrill === "bull") {
        hitTarget = hit.type === "bull" || hit.type === "outer-bull";
        drillPts = hitTarget ? hit.points : 0;
      } else {
        // target20: gezielt auf die 20 trainieren
        hitTarget = hit.type !== "miss" && hit.base === 20;
        drillPts = hitTarget ? hit.points : 0;
      }

      if (hitTarget) {
        p.trainingHits += 1;
        p.score += drillPts;
        hit.effectivePoints = drillPts;
      }

      const rate = p.trainingDarts > 0 ? Math.round((p.trainingHits / p.trainingDarts) * 100) : 0;
      msg = hitTarget
        ? `Treffer! ${formatHitLabel(hit)} (+${drillPts} Pkt.) · Quote: ${p.trainingHits}/${p.trainingDarts} (${rate}%)`
        : `Kein Trainingsziel (${formatHitLabel(hit)}) · Quote: ${p.trainingHits}/${p.trainingDarts} (${rate}%)`;
    } else if (g.mode === "durst") {
      hit.effectivePoints = hit.points;
      p.score += hit.effectivePoints;
      if (hit.type === "outer-bull" || hit.isDurstJoker) {
        // Grünes Single-Bull = 25 Punkte + Joker-Auswahl
        g.jokerActive = true;
        g.jokerChosenAction = null;
        g.wheelUnlocked = true;
        g.wheelSpun = true;
        animateWheelToAngle(0);
        const wheelPanel = document.getElementById("durst-wheel-panel");
        if (wheelPanel && !wheelPanel.hidden) {
          wheelPanel.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        const nextIdx = (g.playerIndex + 1) % g.players.length;
        const nextName = g.players[nextIdx].name;
        const jokerBox = document.getElementById("joker-choice-box");
        const statusEl = document.getElementById("wheel-status-text");
        const meaningEl = document.getElementById("wheel-meaning-text");
        if (jokerBox) jokerBox.hidden = false;
        document.querySelectorAll(".joker-option-btn").forEach((b) => b.classList.remove("active"));
        if (statusEl) {
          statusEl.textContent = `Grünes Bull (25 Pkt.) & Joker! Wähle für ${nextName} (Schwache Hand / Ein Schritt Abstand) oder Schnapsrunde für alle.`;
        }
        if (meaningEl) {
          meaningEl.textContent = `Schwache Hand oder Ein Schritt Abstand gilt für ${nextName}, Schnapsrunde für alle gilt für alle Mitspieler.`;
        }
        msg = `Grünes Bull (+25 Pkt.) · Joker! Wähle Schwache Hand, Abstand oder Schnapsrunde für alle.`;
        speechText = `25, Joker! Wähle eine Aktion für ${nextName} oder Schnapsrunde für alle.`;
        showToast("Grünes Bull (25 Pkt.): Joker-Aktion wählen.");
      } else if (hit.type === "bull") {
        // Rotes Voll-Bull = 50 Punkte wie im normalen Spielverlauf
        msg = `${p.name}: Voll-Bull (+50 Punkte)`;
        speechText = "50";
      } else if (hit.isDurstAction) {
        g.jokerActive = false;
        g.jokerChosenAction = null;
        g.wheelUnlocked = true;
        g.wheelSpun = false;
        const wheelOutcome = spinDurstWheel({ automatic: true });
        const wheelPanel = document.getElementById("durst-wheel-panel");
        if (wheelPanel && !wheelPanel.hidden) {
          wheelPanel.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        msg = `${hit.actionField} getroffen (ein Punkt und Glücksrad) · ${wheelOutcome || ""}.`;
        speechText = `${hit.actionField}, ein Punkt und Glücksrad. ${wheelOutcome || ""}.`;
      }
    } else {
      hit.effectivePoints = hit.points;
      p.score += hit.effectivePoints;
    }

    g.darts.push(hit);
    const completedThree = g.darts.length >= 3;
    const visitSum = g.darts.reduce((acc, d) => acc + (d.effectivePoints || 0), 0);

    g.message = msg || `${p.name}: ${formatHitLabel(hit)}`;
    speak(speechText, "score");

    if (endLeg) {
      g.message = `${g.message} · Aufnahme: ${visitSum}`;
      renderGame();
      finishMatch(finishWinner, finishSummary);
      return;
    }

    if (completedThree) {
      g.message = `${g.message} · Aufnahme: ${visitSum}`;
      renderGame();
      clearTurnTimer();
      state.turnTimer = setTimeout(() => {
        state.turnTimer = null;
        if (state.game && state.game.darts.length >= 3) {
          nextTurn(false, { announceNextPlayer: true, appendSpeech: true });
        }
      }, 2000);
      return;
    }

    renderGame();
  }

  function restoreDartSnapshot(last, player) {
    if (!last || !player) return;
    if (last._prevScore !== undefined) player.score = last._prevScore;
    if (last._prevStarted !== undefined) player.started = last._prevStarted;
    if (last._prevAround !== undefined) player.aroundTarget = last._prevAround;
    if (last._prevCricketMarks) player.cricketMarks = { ...last._prevCricketMarks };
    if (last._prevTrainingHits !== undefined) player.trainingHits = last._prevTrainingHits;
    if (last._prevTrainingDarts !== undefined) player.trainingDarts = last._prevTrainingDarts;
  }

  function undoLastDart() {
    clearTurnTimer();
    const g = state.game;
    if (!g) return;

    if (g.darts.length > 0) {
      const last = g.darts.pop();
      const p = g.players[g.playerIndex];
      restoreDartSnapshot(last, p);
      g.message = `${p.name}: Letzten Wurf zurückgenommen.`;
      renderGame();
      return;
    }

    if (g.history.length > 0) {
      const prevTurn = g.history.shift();
      const prevIdx = g.players.findIndex((pl) => pl.name === prevTurn.player);
      if (prevIdx !== -1) {
        if (prevIdx > g.playerIndex) {
          g.round = Math.max(1, g.round - 1);
        }
        g.playerIndex = prevIdx;
        const targetPlayer = g.players[prevIdx];
        if (Array.isArray(prevTurn._rawDarts) && prevTurn._rawDarts.length > 0) {
          const keptDarts = prevTurn._rawDarts.slice(0, -1);
          const removedDart = prevTurn._rawDarts[prevTurn._rawDarts.length - 1];
          if (keptDarts.length > 0) {
            const lastKept = keptDarts[keptDarts.length - 1];
            targetPlayer.score = lastKept._prevScore - (lastKept.effectivePoints || 0);
            targetPlayer.started = lastKept._prevStarted !== undefined ? lastKept._prevStarted : targetPlayer.started;
            targetPlayer.aroundTarget = lastKept._prevAround !== undefined ? lastKept._prevAround : targetPlayer.aroundTarget;
            if (lastKept._prevCricketMarks) targetPlayer.cricketMarks = { ...lastKept._prevCricketMarks };
          } else {
            restoreDartSnapshot(removedDart, targetPlayer);
          }
          g.darts = keptDarts;
          g.turnStartScore = targetPlayer.score;
          g.turnStartStarted = targetPlayer.started;
          g.message = `${targetPlayer.name}: 3. Wurf zurückgenommen, jetzt korrigieren.`;
          renderGame();
          return;
        }
      }
    }
  }

  function nextTurn(forcedBust = false, opts = {}) {
    clearTurnTimer();
    const g = state.game;
    if (!g) return;
    const p = g.players[g.playerIndex];
    const announceNextPlayer = opts.announceNextPlayer !== false;

    const visitPts = g.darts.reduce((acc, d) => acc + (d.effectivePoints || 0), 0);
    g.history.unshift({
      round: g.round,
      player: p.name,
      darts: g.darts.map(formatHitLabel),
      _rawDarts: g.darts.map((d) => ({ ...d, _prevCricketMarks: d._prevCricketMarks ? { ...d._prevCricketMarks } : undefined })),
      total: visitPts,
      bust: forcedBust
    });

    if (g.mode === "durst" && [22, 111, 222].includes(p.score)) {
      g.message = `Schnapszahl ${p.score} für ${p.name}!`;
      showToast(`Schnapszahl ${p.score} für ${p.name}!`);
    }

    // Auflagen des beendeten Zuges verfallen beim Spieler, der gerade geworfen hat
    p.activePenalty = null;

    g.darts = [];
    g.wheelUnlocked = false;
    g.wheelSpun = false;
    g.jokerActive = false;
    g.jokerChosenAction = null;
    document.getElementById("joker-choice-box").hidden = true;

    if (g.playerIndex + 1 < g.players.length) {
      g.playerIndex += 1;
    } else {
      g.playerIndex = 0;
      if (g.roundLimit && g.round >= g.roundLimit) {
        const sorted = [...g.players].sort((a, b) => b.score - a.score);
        const isSoloTrainingEnd = g.mode === "training" && g.players.length === 1;
        const endSummary = isSoloTrainingEnd
          ? "Trainingssatz beendet."
          : `${sorted[0].name} gewinnt nach ${g.roundLimit} Runden.`;
        finishMatch(sorted[0].name, endSummary);
        return;
      }
      g.round += 1;
    }

    const nextP = g.players[g.playerIndex];
    if (nextP.pendingPenalty) {
      nextP.activePenalty = nextP.pendingPenalty;
      nextP.pendingPenalty = null;
    } else {
      nextP.activePenalty = null;
    }
    g.turnStartScore = nextP.score;
    g.turnStartStarted = nextP.started;
    const isSoloTraining = g.mode === "training" && g.players.length === 1;
    g.message = isSoloTraining
      ? `Runde ${g.round}${g.roundLimit ? ` / ${g.roundLimit}` : ""}`
      : `${nextP.name} ist dran.`;
    if (announceNextPlayer) {
      const turnSpeech = buildTurnStartSpeech(g, nextP);
      if (turnSpeech) {
        speak(turnSpeech, "player", { append: Boolean(opts.appendSpeech) });
      }
    }
    renderGame();
  }

  function applyJokerAction(actionLabel) {
    const g = state.game;
    if (!g || g.mode !== "durst") return;
    const nextIdx = (g.playerIndex + 1) % g.players.length;
    const nextPlayer = g.players[nextIdx];

    g.jokerChosenAction = actionLabel;
    document.querySelectorAll(".joker-option-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.jokerAction === actionLabel);
    });

    const meaning = ACTION_MEANINGS[actionLabel] || actionLabel;
    const statusEl = document.getElementById("wheel-status-text");
    const meaningEl = document.getElementById("wheel-meaning-text");

    if (actionLabel === "Schnapsrunde für alle") {
      g.players.forEach((pl, idx) => {
        if (idx !== g.playerIndex) {
          pl.pendingPenalty = "Schnapsrunde für alle";
        }
      });
      if (statusEl) {
        statusEl.textContent = "Joker: Schnapsrunde für alle Spieler festgelegt.";
      }
      if (meaningEl) {
        meaningEl.textContent = meaning;
      }
      g.message = "Joker: Schnapsrunde für alle.";
      showToast("Joker: Schnapsrunde für alle!");
    } else if (nextPlayer) {
      nextPlayer.pendingPenalty = actionLabel;
      if (statusEl) {
        statusEl.textContent = `Joker für ${nextPlayer.name} festgelegt: ${actionLabel}`;
      }
      if (meaningEl) {
        meaningEl.textContent = meaning;
      }
      g.message = `Joker: ${nextPlayer.name} bekommt „${actionLabel}“.`;
      showToast(`${nextPlayer.name}: ${meaning}`);
    }
    renderGame();
  }

  function animateWheelToAngle(targetMod, extraSpins = 2) {
    const wheel = document.getElementById("durst-wheel");
    if (!wheel) return;
    const prevDeg = Number(wheel.dataset.deg || 0);
    const normalizedTarget = ((targetMod % 360) + 360) % 360;
    const currentMod = ((prevDeg % 360) + 360) % 360;
    const delta = ((normalizedTarget - currentMod) + 360) % 360;
    const nextDeg = prevDeg + extraSpins * 360 + delta;
    wheel.dataset.deg = String(nextDeg);
    wheel.style.transform = `rotate(${nextDeg}deg)`;
  }

  function spinDurstWheel(opts = {}) {
    const g = state.game;
    if (!g || g.mode !== "durst") return null;
    if (!opts.automatic && !g.wheelUnlocked) {
      return null;
    }
    if (!opts.automatic && g.wheelSpun) {
      return null;
    }
    const p = g.players[g.playerIndex];
    const nextIdx = (g.playerIndex + 1) % g.players.length;
    const nextPlayer = g.players[nextIdx];
    const options = ["Schwache Hand", "Ein Schritt Abstand", "Schnapsrunde für alle"];
    const choice = options[Math.floor(Math.random() * options.length)];
    g.wheelSpun = true;

    if (choice === "Schnapsrunde für alle") {
      g.players.forEach((pl, idx) => {
        if (idx !== g.playerIndex) {
          pl.pendingPenalty = "Schnapsrunde für alle";
        }
      });
    } else if (nextPlayer) {
      nextPlayer.pendingPenalty = choice;
    }

    const targetMod = choice === "Schnapsrunde für alle" ? 0 : choice === "Ein Schritt Abstand" ? 120 : 240;
    animateWheelToAngle(targetMod, 2);

    const jokerBox = document.getElementById("joker-choice-box");
    const statusEl = document.getElementById("wheel-status-text");
    const meaningEl = document.getElementById("wheel-meaning-text");
    if (jokerBox && !g.jokerActive) jokerBox.hidden = true;

    const meaning = ACTION_MEANINGS[choice] || choice;
    if (statusEl) {
      statusEl.textContent = choice === "Schnapsrunde für alle"
        ? `Ausgelost: Schnapsrunde für alle`
        : `Ausgelost für ${nextPlayer ? nextPlayer.name : p.name}: ${choice}`;
    }
    if (meaningEl) {
      meaningEl.textContent = meaning;
    }
    showToast(`${p.name}: ${meaning}`);
    return choice;
  }

  function finishMatch(winnerName, summaryText) {
    clearTurnTimer();
    const g = state.game;
    const standings = [...g.players].sort((a, b) =>
      g.mode === "x01" ? a.score - b.score : b.score - a.score
    );

    state.history.unshift({
      date: new Date().toLocaleString("de-DE"),
      mode: g.mode,
      winner: winnerName,
      summary: summaryText,
      standings: standings.map((s) => `${s.name}: ${s.score}`)
    });
    saveState();

    document.getElementById("winner-display").textContent = winnerName;
    const list = document.getElementById("result-list");
    list.innerHTML = "";
    standings.forEach((s, i) => {
      const row = document.createElement("div");
      row.className = "score-row";
      row.innerHTML = `<span>#${i + 1} ${s.name}</span><strong>${s.score}</strong>`;
      list.appendChild(row);
    });

    const appliedToTournament = (
      typeof SADartTournament !== "undefined" &&
      typeof SADartTournament.consumePendingMatchResult === "function" &&
      SADartTournament.consumePendingMatchResult(winnerName)
    );

    const playAgainBtn = document.getElementById("play-again");
    if (playAgainBtn) {
      playAgainBtn.textContent = appliedToTournament ? "Zurück zum Turnier" : "Neues Spiel";
      playAgainBtn.dataset.tournamentReturn = appliedToTournament ? "1" : "0";
    }

    speak(appliedToTournament ? `${summaryText} Ergebnis ins Turnier übernommen.` : summaryText, "results");
    state.game = null;
    if (appliedToTournament) {
      showToast("Sieger ins Turnier übernommen.");
      showPage("tournament");
    } else {
      showPage("result");
    }
  }

  function renderCricketBoard(game) {
    const container = document.getElementById("cricket-board");
    if (!container) return;
    const symbols = { 0: "·", 1: "/", 2: "X", 3: "⊗" };

    let html = `<table class="cricket-table"><thead><tr><th>Feld</th>`;
    game.players.forEach((pl) => {
      html += `<th>${pl.name}</th>`;
    });
    html += `</tr></thead><tbody>`;

    CRICKET_TARGETS.forEach((t) => {
      const closedAll = isCricketClosedForAll(game, t);
      html += `<tr><td class="${closedAll ? "cricket-closed" : ""}">${t === 25 ? "BULL" : t}</td>`;
      game.players.forEach((pl) => {
        const m = Math.min(3, pl.cricketMarks[t] || 0);
        html += `<td class="${m >= 3 ? "cricket-closed" : ""}">${symbols[m]}</td>`;
      });
      html += `</tr>`;
    });

    html += `</tbody></table>`;
    container.innerHTML = html;
  }

  function renderGame() {
    const g = state.game;
    if (!g) return;
    const p = g.players[g.playerIndex];

    document.getElementById("current-player").textContent = p.name;
    if (g.mode === "around") {
      const targetLabel = p.aroundTarget === 21 ? "Bull" : String(p.aroundTarget);
      document.getElementById("remaining-score").textContent = `Ziel ${targetLabel}`;
      document.getElementById("remaining-label").textContent = "1–20 + Bull";
    } else if (g.mode === "training") {
      const rate = p.trainingDarts > 0 ? Math.round((p.trainingHits / p.trainingDarts) * 100) : 0;
      document.getElementById("remaining-score").textContent = `${p.score}`;
      document.getElementById("remaining-label").textContent = `Treffer ${p.trainingHits}/${p.trainingDarts} (${rate}%)`;
    } else {
      document.getElementById("remaining-score").textContent = String(p.score);
      if (g.mode === "x01") {
        const canFinish = isCheckoutPossible(p.score, g.x01Out);
        document.getElementById("remaining-label").textContent = canFinish ? "Rest · Finish möglich" : "Rest";
      } else {
        document.getElementById("remaining-label").textContent = "Punkte";
      }
    }

    document.getElementById("game-round").textContent = String(g.round);
    document.getElementById("game-round-max").textContent = g.roundLimit ? ` / ${g.roundLimit}` : "";
    const legsSetsBadge = document.getElementById("game-legs-sets-info");
    if (legsSetsBadge) {
      if (g.mode === "x01" && g.useLegsSets) {
        legsSetsBadge.hidden = false;
        legsSetsBadge.textContent = `Satz ${g.setNumber}/${g.setsToWin} · Leg ${g.legNumber} (FT ${g.legsToWin})`;
      } else {
        legsSetsBadge.hidden = true;
        legsSetsBadge.textContent = "";
      }
    }

    const pen = document.getElementById("active-penalty-banner");
    if (p.activePenalty) {
      pen.hidden = false;
      const meaning = ACTION_MEANINGS[p.activePenalty];
      pen.textContent = meaning ? `Aktive Aktion diese Runde: ${meaning}` : `Aktive Aktion diese Runde: ${p.activePenalty}`;
    } else {
      pen.hidden = true;
      pen.textContent = "";
    }

    const slots = document.querySelectorAll("#dart-slots .dart-slot");
    let visitSum = 0;
    for (let i = 0; i < 3; i++) {
      const slot = slots[i];
      if (!slot) continue;
      const labelEl = slot.querySelector(".dart-slot-label");
      const valueEl = slot.querySelector(".dart-slot-value");
      if (labelEl) labelEl.textContent = `Dart ${i + 1}`;
      if (g.darts[i]) {
        visitSum += g.darts[i].effectivePoints || 0;
        const isMiss = g.darts[i].type === "miss" || (g.darts[i].effectivePoints || 0) === 0;
        slot.dataset.state = isMiss ? "miss" : "hit";
        if (valueEl) {
          valueEl.textContent = formatHitLabel(g.darts[i]);
        } else {
          slot.textContent = `Dart ${i + 1}: ${formatHitLabel(g.darts[i])}`;
        }
      } else {
        slot.dataset.state = i === g.darts.length ? "active" : "empty";
        if (valueEl) {
          valueEl.textContent = "–";
        } else {
          slot.textContent = `Dart ${i + 1}: –`;
        }
      }
    }
    document.getElementById("visit-total").textContent = String(visitSum);

    if (g.mode === "cricket") {
      renderCricketBoard(g);
    }

    if (g.mode === "around") {
      const aroundEl = document.getElementById("around-status");
      const targetLabel = p.aroundTarget === 21 ? "Bull" : String(p.aroundTarget);
      if (aroundEl) {
        aroundEl.textContent = `${p.name} sucht aktuell ${targetLabel} (Reihenfolge: 1 bis 20, danach Bull).`;
      }
    }

    if (g.mode === "training") {
      const trainEl = document.getElementById("training-status");
      const rate = p.trainingDarts > 0 ? Math.round((p.trainingHits / p.trainingDarts) * 100) : 0;
      const drillText = g.trainingDrill === "doubles"
        ? "Aufgabe: Doppel-Felder (oder Bull) treffen"
        : g.trainingDrill === "bull"
        ? "Aufgabe: 25 (Grünes Bull) und Voll-Bull treffen"
        : "Aufgabe: Gezielt auf die 20 werfen";
      if (trainEl) {
        trainEl.textContent = `${drillText} · ${p.name}: ${p.trainingHits} Treffer bei ${p.trainingDarts} Darts (${rate}%) · ${p.score} Punkte.`;
      }
    }

    const checkoutEl = document.getElementById("checkout-suggestion");
    if (g.mode === "x01" && checkoutEl) {
      checkoutEl.textContent = getCheckoutTip(p.score, g.x01Out);
    }

    document.getElementById("game-message").textContent = g.message || "";

    const sb = document.getElementById("scoreboard-list");
    sb.innerHTML = "";
    g.players.forEach((pl, idx) => {
      const row = document.createElement("div");
      row.className = "score-row";
      const marker = idx === g.playerIndex ? " ▶ " : "";
      const legSetTag = (g.mode === "x01" && g.useLegsSets)
        ? ` <small class="muted">(Sätze: ${pl.sets} · Legs: ${pl.legs})</small>`
        : "";
      const detail = g.mode === "around"
        ? `Ziel ${pl.aroundTarget === 21 ? "Bull" : pl.aroundTarget}`
        : g.mode === "training"
        ? `${pl.score} Pkt. (${pl.trainingHits}/${pl.trainingDarts})`
        : `${pl.score}`;
      row.innerHTML = `<span>${marker}${pl.name}${legSetTag}</span><strong>${detail}</strong>`;
      sb.appendChild(row);
    });

    const hist = document.getElementById("game-history");
    hist.innerHTML = "";
    g.history.slice(0, 6).forEach((h) => {
      const item = document.createElement("div");
      item.className = "history-item";
      item.textContent = `R${h.round} · ${h.player}: ${h.darts.join(", ") || "–"} (${h.total})`;
      hist.appendChild(item);
    });
  }

  function renderProfiles() {
    const wrap = document.getElementById("player-profiles");
    wrap.innerHTML = "";
    state.profiles.forEach((name, idx) => {
      const row = document.createElement("div");
      row.className = "profile-row";
      const span = document.createElement("span");
      span.textContent = name;
      const useBtn = document.createElement("button");
      useBtn.type = "button";
      useBtn.textContent = state.players.includes(name) ? "Aktiv" : "Zum Spiel hinzufügen";
      useBtn.onclick = () => {
        if (!state.players.includes(name)) {
          state.players.push(name);
          saveState();
          renderProfiles();
          showToast(`${name} hinzugefügt.`);
        }
      };
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.textContent = "Löschen";
      delBtn.onclick = () => {
        state.profiles.splice(idx, 1);
        saveState();
        renderProfiles();
      };
      row.appendChild(span);
      row.appendChild(useBtn);
      row.appendChild(delBtn);
      wrap.appendChild(row);
    });
  }

  function renderStats() {
    const statsBox = document.getElementById("statistics-content");
    const histBox = document.getElementById("game-history-list");
    statsBox.innerHTML = `<p>Gespielte Partien: <strong>${state.history.length}</strong></p>`;
    histBox.innerHTML = "";
    if (!state.history.length) {
      histBox.innerHTML = `<p class="muted">Noch keine abgeschlossenen Spiele gespeichert.</p>`;
      return;
    }
    state.history.slice(0, 15).forEach((entry) => {
      const div = document.createElement("div");
      div.className = "history-item";
      div.textContent = `${entry.date} · ${entry.mode.toUpperCase()} · Sieger: ${entry.winner}`;
      histBox.appendChild(div);
    });
  }

  function syncSettingsUI() {
    document.getElementById("voice-player").checked = state.settings.voicePlayer;
    document.getElementById("voice-score").checked = state.settings.voiceScore;
    document.getElementById("voice-results").checked = state.settings.voiceResults;
    document.getElementById("voice-speed").value = String(state.settings.voiceSpeed);
    document.getElementById("confirm-end").checked = state.settings.confirmEnd;
    document.getElementById("keep-screen-on").checked = state.settings.keepScreenOn;
  }

  function bindEvents() {
    document.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.mode === "tournament") {
          showPage("tournament");
          return;
        }
        openSetup(btn.dataset.mode);
      });
    });

    document.querySelectorAll("[data-page-target]").forEach((btn) => {
      btn.addEventListener("click", () => showPage(btn.dataset.pageTarget));
    });

    document.querySelectorAll(".mult-btn").forEach((btn) => {
      btn.addEventListener("click", () => setMultiplier(Number(btn.dataset.mult)));
    });

    document.getElementById("view-svg-board-btn").addEventListener("click", () => {
      state.boardView = "svg";
      updateBoardView();
    });

    document.getElementById("view-grid-board-btn").addEventListener("click", () => {
      state.boardView = "grid";
      updateBoardView();
    });

    document.getElementById("quick-add-player").addEventListener("click", addSetupPlayer);
    const quickPlayerInput = document.getElementById("quick-player-name");
    if (quickPlayerInput) {
      quickPlayerInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          addSetupPlayer();
        }
      });
    }
    const legsSetsToggle = document.getElementById("x01-use-legs-sets");
    const legsSetsControls = document.getElementById("x01-legs-sets-controls");
    if (legsSetsToggle && legsSetsControls) {
      legsSetsToggle.addEventListener("change", () => {
        legsSetsControls.hidden = !legsSetsToggle.checked;
      });
    }
    document.getElementById("start-game").addEventListener("click", startGame);
    document.getElementById("undo-dart").addEventListener("click", undoLastDart);
    document.getElementById("miss-dart").addEventListener("click", () =>
      registerHit({ type: "miss", base: 0, mult: 1, points: 0 })
    );
    document.querySelectorAll(".joker-option-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyJokerAction(btn.dataset.jokerAction));
    });

    document.getElementById("leave-game").addEventListener("click", () => {
      clearTurnTimer();
      if (typeof SADartTournament !== "undefined" && typeof SADartTournament.clearPendingMatch === "function") {
        SADartTournament.clearPendingMatch();
      }
      state.game = null;
      showPage("home");
    });

    document.getElementById("finish-game").addEventListener("click", () => {
      if (!state.game) return;
      if (state.settings.confirmEnd && !window.confirm("Aktuelles Spiel wirklich beenden?")) return;
      const sorted = [...state.game.players].sort((a, b) =>
        state.game.mode === "x01" ? a.score - b.score : b.score - a.score
      );
      finishMatch(sorted[0].name, `Spiel vorzeitig beendet – ${sorted[0].name} vorn.`);
    });

    document.getElementById("play-again").addEventListener("click", (e) => {
      if (e.currentTarget && e.currentTarget.dataset.tournamentReturn === "1") {
        showPage("tournament");
        return;
      }
      openSetup(state.mode);
    });

    document.getElementById("voice-speed-toggle-btn").addEventListener("click", () => {
      const current = Number(state.settings.voiceSpeed) || 1;
      state.settings.voiceSpeed = current > 1 ? 1 : 1.2;
      saveState();
      updateVoiceSpeedButtonLabel();
      const speedEl = document.getElementById("voice-speed");
      if (speedEl) speedEl.value = String(state.settings.voiceSpeed);
      speak(
        state.settings.voiceSpeed > 1 ? "Stimme etwas schneller." : "Stimme normal.",
        "score"
      );
    });

    document.getElementById("create-player").addEventListener("click", () => {
      const input = document.getElementById("profile-name");
      const name = (input.value || "").trim();
      if (!name) return;
      if (!state.profiles.includes(name)) state.profiles.push(name);
      if (!state.players.includes(name)) state.players.push(name);
      input.value = "";
      saveState();
      renderProfiles();
      showToast(`${name} angelegt.`);
    });

    ["voice-player", "voice-score", "voice-results", "voice-speed", "confirm-end", "keep-screen-on"].forEach((id) => {
      document.getElementById(id).addEventListener("change", (e) => {
        const el = e.target;
        if (id === "voice-player") state.settings.voicePlayer = el.checked;
        if (id === "voice-score") state.settings.voiceScore = el.checked;
        if (id === "voice-results") state.settings.voiceResults = el.checked;
        if (id === "voice-speed") {
          state.settings.voiceSpeed = Number(el.value);
          updateVoiceSpeedButtonLabel();
        }
        if (id === "confirm-end") state.settings.confirmEnd = el.checked;
        if (id === "keep-screen-on") {
          state.settings.keepScreenOn = el.checked;
          updateWakeLock(true);
        }
        saveState();
      });
    });

    document.getElementById("voice-test").addEventListener("click", () => {
      speak("Sachsen-Anhalt Dart, Sprachausgabe bereit.", "score");
    });

    document.getElementById("export-data").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify({
        profiles: state.profiles,
        players: state.players,
        tournaments: state.tournaments,
        history: state.history,
        settings: state.settings
      }, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "sachsen-anhalt-dart-backup.json";
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById("import-file").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result || "{}"));
          if (Array.isArray(data.profiles)) state.profiles = data.profiles;
          if (Array.isArray(data.players)) state.players = data.players;
          if (Array.isArray(data.tournaments)) state.tournaments = data.tournaments;
          if (Array.isArray(data.history)) state.history = data.history;
          if (data.settings) state.settings = { ...state.settings, ...data.settings };
          saveState();
          showToast("Sicherung importiert.");
        } catch (_) {
          showToast("Ungültige Sicherungsdatei.");
        }
      };
      reader.readAsText(file);
    });

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      state.deferredPrompt = e;
      const btn = document.getElementById("install-button");
      if (btn) btn.hidden = false;
    });

    document.getElementById("install-button").addEventListener("click", async () => {
      if (!state.deferredPrompt) return;
      state.deferredPrompt.prompt();
      await state.deferredPrompt.userChoice;
      state.deferredPrompt = null;
      document.getElementById("install-button").hidden = true;
    });
  }

  function registerSW() {
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js?v52").catch(() => {});
      });
    }
  }

  loadState();
  bindEvents();
  registerSW();
})();
