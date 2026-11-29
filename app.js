"use strict";

(() => {
  const STORAGE_KEY = "sachsen_anhalt_dart_state_v1";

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
    141: "T20 · T19 · D12",
    140: "T20 · T20 · D20",
    130: "T20 · T20 · D5",
    120: "T20 · 20 · D20",
    110: "T20 · 18 · D16",
    100: "T20 · D20",
    90: "T18 · D18",
    80: "T20 · D10",
    70: "T18 · D8",
    60: "20 · D20",
    50: "Bull",
    40: "D20",
    36: "D18",
    32: "D16",
    24: "D12",
    20: "D10",
    16: "D8",
    12: "D6",
    8: "D4",
    4: "D2",
    2: "D1"
  };

  const state = {
    page: "home",
    mode: "x01",
    players: ["Spieler 1", "Spieler 2"],
    profiles: ["Spieler 1", "Spieler 2"],
    tournaments: [],
    history: [],
    settings: {
      speechStyle: "standard",
      voicePlayer: true,
      voiceScore: true,
      voiceResults: true,
      voiceSpeed: 1,
      confirmEnd: true,
      keepScreenOn: false
    },
    game: null,
    deferredPrompt: null
  };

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

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2200);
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

  function formatHitLabel(hit) {
    const isColloquial = state.settings.speechStyle === "colloquial" && state.game && state.game.mode !== "durst";
    if (!hit) return "Daneben";
    if (hit.type === "miss") return isColloquial ? "Luftloch" : "Daneben";
    if (hit.type === "bull") return isColloquial ? "Doktor Bullseye" : "Bullseye (50)";
    if (hit.type === "outer-bull") return isColloquial ? "Single Bull" : "25";
    const prefix = hit.mult === 3 ? (isColloquial ? "Triple-Pappe " : "T") : hit.mult === 2 ? (isColloquial ? "Doppel-Pappe " : "D") : "";
    return `${prefix}${hit.base}`;
  }

  function showPage(pageId) {
    state.page = pageId;
    document.querySelectorAll(".page").forEach((p) => {
      p.classList.toggle("active", p.dataset.page === pageId);
    });
    if (pageId === "players") renderProfiles();
    if (pageId === "stats") renderStats();
    if (pageId === "tournament") renderTournaments();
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
      row.appendChild(span);
      row.appendChild(del);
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

  function startGame() {
    const mode = state.mode;
    if (mode === "durst" && (state.players.length < 2 || state.players.length > 12)) {
      showToast("Bitte 2 bis 12 Spieler für Dart & Durst wählen.");
      return;
    }

    const x01Start = Number(document.getElementById("x01-start").value) || 501;
    const x01In = document.getElementById("x01-in").value || "single";
    const x01Out = document.getElementById("x01-out").value || "double";
    const roundLimit = Number(document.getElementById("round-limit").value) || 10;

    const playersState = state.players.map((name) => ({
      name,
      score: mode === "x01" ? x01Start : 0,
      started: mode !== "x01" || x01In === "single",
      pendingPenalty: null,
      activePenalty: null,
      cricketMarks: { 15: 0, 16: 0, 17: 0, 18: 0, 19: 0, 20: 0, 25: 0 },
      aroundTarget: 1
    }));

    state.game = {
      mode,
      x01Start,
      x01In,
      x01Out,
      roundLimit: mode === "x01" ? null : roundLimit,
      round: 1,
      playerIndex: 0,
      players: playersState,
      darts: [],
      wheelUnlocked: false,
      wheelSpun: false,
      history: [],
      message: ""
    };

    const modeLabel = mode === "x01"
      ? `${x01Start} · ${x01Out.toUpperCase()} Out`
      : mode === "durst"
      ? `Dart & Durst · ${roundLimit} Runden`
      : `${mode.toUpperCase()} · ${roundLimit} Runden`;
    document.getElementById("game-mode-label").textContent = modeLabel;
    document.getElementById("durst-wheel-panel").hidden = mode !== "durst";
    document.getElementById("checkout-panel").hidden = mode !== "x01";

    renderDartboard();
    renderGame();
    showPage("game");
    speak(`${playersState[0].name} ist am Wurf.`, "player");
  }

  function renderDartboard() {
    const board = document.getElementById("dartboard");
    const legend = document.getElementById("dartboard-legend");
    board.innerHTML = "";
    board.className = "dartboard-grid";

    if (state.game && state.game.mode === "durst") {
      legend.textContent = "Zahlenfelder + Aktionsfelder (A1–A5: +1 & Glücksrad)";
    } else {
      legend.textContent = "Single · Double (D) · Triple (T) · 25 · Bull";
    }

    for (let n = 1; n <= 20; n++) {
      const sBtn = document.createElement("button");
      sBtn.type = "button";
      sBtn.className = "board-btn";
      sBtn.textContent = String(n);
      sBtn.onclick = () => registerHit({ type: "number", base: n, mult: 1, points: n });
      board.appendChild(sBtn);
    }

    for (let n = 1; n <= 20; n++) {
      const dBtn = document.createElement("button");
      dBtn.type = "button";
      dBtn.className = "board-btn double";
      dBtn.textContent = `D${n}`;
      dBtn.onclick = () => registerHit({ type: "number", base: n, mult: 2, points: n * 2 });
      board.appendChild(dBtn);
    }

    for (let n = 1; n <= 20; n++) {
      const tBtn = document.createElement("button");
      tBtn.type = "button";
      tBtn.className = "board-btn triple";
      tBtn.textContent = `T${n}`;
      tBtn.onclick = () => registerHit({ type: "number", base: n, mult: 3, points: n * 3 });
      board.appendChild(tBtn);
    }

    const b25 = document.createElement("button");
    b25.type = "button";
    b25.className = "board-btn bull";
    b25.textContent = "25";
    b25.onclick = () => registerHit({ type: "outer-bull", base: 25, mult: 1, points: 25 });
    board.appendChild(b25);

    const b50 = document.createElement("button");
    b50.type = "button";
    b50.className = "board-btn bull";
    b50.textContent = "BULL";
    b50.onclick = () => registerHit({ type: "bull", base: 50, mult: 1, points: 50 });
    board.appendChild(b50);

    if (state.game && state.game.mode === "durst") {
      for (let i = 1; i <= 5; i++) {
        const aBtn = document.createElement("button");
        aBtn.type = "button";
        aBtn.className = "board-btn action-field";
        aBtn.textContent = `A${i} (+1)`;
        aBtn.onclick = () => registerHit({ type: "action", base: 1, mult: 1, points: 1, actionField: `A${i}` });
        board.appendChild(aBtn);
      }
    }
  }

  function registerHit(hit) {
    const g = state.game;
    if (!g) return;
    if (g.darts.length >= 3) {
      showToast("Bereits 3 Darts geworfen. Klicke auf 'Nächster Spieler'.");
      return;
    }

    const p = g.players[g.playerIndex];
    let msg = "";

    if (g.mode === "x01") {
      if (!p.started) {
        const validIn =
          g.x01In === "single" ||
          (g.x01In === "double" && (hit.mult === 2 || hit.type === "bull")) ||
          (g.x01In === "master" && (hit.mult >= 2 || hit.type === "bull"));
        if (!validIn) {
          msg = `Noch nicht gestartet (${g.x01In.toUpperCase()} In erforderlich).`;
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

        if (nextScore < 0 || (nextScore === 0 && !validOut) || (g.x01Out === "double" && nextScore === 1)) {
          p.score = hit._prevScore !== undefined ? hit._prevScore : p.score;
          g.darts.push(hit);
          g.message = "Überworfen! Aufnahme beendet.";
          renderGame();
          setTimeout(() => nextTurn(true), 600);
          return;
        }

        hit._prevScore = p.score;
        p.score = nextScore;

        if (p.score === 0 && validOut) {
          g.darts.push(hit);
          finishMatch(p.name, `${p.name} gewinnt das Leg!`);
          return;
        }
      }
    } else if (g.mode === "durst") {
      hit.effectivePoints = hit.points;
      p.score += hit.effectivePoints;
      if (hit.type === "action") {
        g.wheelUnlocked = true;
        g.wheelSpun = false;
        msg = `${hit.actionField} getroffen: +1 Punkt & Glücksrad freigeschaltet!`;
      }
    } else if (g.mode === "around") {
      if (hit.type === "number" && hit.base === p.aroundTarget) {
        p.score += 1;
        p.aroundTarget = p.aroundTarget >= 20 ? 20 : p.aroundTarget + 1;
        msg = `Treffer auf ${hit.base}! Nächstes Ziel: ${p.aroundTarget}.`;
        if (hit.base === 20) {
          g.darts.push(hit);
          finishMatch(p.name, `${p.name} hat Around the Clock beendet!`);
          return;
        }
      } else {
        msg = `Ziel ist aktuell ${p.aroundTarget}.`;
      }
      hit.effectivePoints = hit.points;
    } else if (g.mode === "cricket") {
      const target = hit.type === "bull" || hit.type === "outer-bull" ? 25 : hit.base;
      if ([15, 16, 17, 18, 19, 20, 25].includes(target)) {
        const addMarks = hit.type === "bull" ? 2 : hit.mult;
        p.cricketMarks[target] = (p.cricketMarks[target] || 0) + addMarks;
        p.score += hit.points;
      }
      hit.effectivePoints = hit.points;
    } else {
      hit.effectivePoints = hit.points;
      p.score += hit.effectivePoints;
    }

    g.darts.push(hit);
    g.message = msg || `${p.name}: ${formatHitLabel(hit)}`;
    speak(formatHitLabel(hit), "score");
    renderGame();
  }

  function undoLastDart() {
    const g = state.game;
    if (!g || !g.darts.length) return;
    const last = g.darts.pop();
    const p = g.players[g.playerIndex];
    if (g.mode === "x01" && last._prevScore !== undefined) {
      p.score = last._prevScore;
    } else if (g.mode !== "around") {
      p.score = Math.max(0, p.score - (last.effectivePoints || 0));
    }
    g.message = "Letzter Wurf zurückgenommen.";
    renderGame();
  }

  function undoVisit() {
    const g = state.game;
    if (!g || !g.darts.length) return;
    while (g.darts.length) undoLastDart();
    g.message = "Aktuelle Aufnahme zurückgesetzt.";
    renderGame();
  }

  function nextTurn(forcedBust = false) {
    const g = state.game;
    if (!g) return;
    const p = g.players[g.playerIndex];

    const visitPts = g.darts.reduce((acc, d) => acc + (d.effectivePoints || 0), 0);
    g.history.unshift({
      round: g.round,
      player: p.name,
      darts: g.darts.map(formatHitLabel),
      total: visitPts,
      bust: forcedBust
    });

    if (g.mode === "durst" && [22, 111, 222].includes(p.score)) {
      g.message = `Schnapszahl ${p.score} für ${p.name}!`;
      showToast(`Schnapszahl ${p.score} für ${p.name}!`);
    }

    if (p.pendingPenalty) {
      p.activePenalty = p.pendingPenalty;
      p.pendingPenalty = null;
    } else {
      p.activePenalty = null;
    }

    g.darts = [];
    g.wheelUnlocked = false;
    g.wheelSpun = false;

    if (g.playerIndex + 1 < g.players.length) {
      g.playerIndex += 1;
    } else {
      g.playerIndex = 0;
      if (g.roundLimit && g.round >= g.roundLimit) {
        const sorted = [...g.players].sort((a, b) => b.score - a.score);
        finishMatch(sorted[0].name, `${sorted[0].name} gewinnt nach ${g.roundLimit} Runden!`);
        return;
      }
      g.round += 1;
    }

    const nextP = g.players[g.playerIndex];
    speak(`${nextP.name} ist am Wurf.`, "player");
    renderGame();
  }

  function spinDurstWheel() {
    const g = state.game;
    if (!g || g.mode !== "durst") return;
    if (!g.wheelUnlocked) {
      showToast("Triff zuerst ein Aktionsfeld (A1–A5).");
      return;
    }
    if (g.wheelSpun) {
      showToast("Für diesen Zug wurde das Glücksrad bereits gedreht.");
      return;
    }
    const p = g.players[g.playerIndex];
    const options = ["Schwache Hand", "Ein Schritt Abstand"];
    const choice = options[Math.floor(Math.random() * options.length)];
    p.pendingPenalty = choice;
    g.wheelSpun = true;

    const wheel = document.getElementById("durst-wheel");
    const deg = choice === "Schwache Hand" ? 90 : 270;
    wheel.style.transform = `rotate(${deg}deg)`;

    document.getElementById("wheel-status-text").textContent =
      `Ausgelost für ${p.name} (nächste Runde): ${choice}!`;
    showToast(`Nächste Runde für ${p.name}: ${choice}`);
  }

  function finishMatch(winnerName, summaryText) {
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

    speak(summaryText, "results");
    state.game = null;
    showPage("result");
  }

  function renderGame() {
    const g = state.game;
    if (!g) return;
    const p = g.players[g.playerIndex];

    document.getElementById("current-player").textContent = p.name;
    document.getElementById("remaining-score").textContent = String(p.score);
    document.getElementById("remaining-label").textContent = g.mode === "x01" ? "Rest" : "Punkte";
    document.getElementById("game-round").textContent = String(g.round);
    document.getElementById("game-round-max").textContent = g.roundLimit ? ` / ${g.roundLimit}` : "";

    const pen = document.getElementById("active-penalty-banner");
    if (p.activePenalty) {
      pen.hidden = false;
      pen.textContent = `Aktive Aktion diese Runde: ${p.activePenalty}`;
    } else {
      pen.hidden = true;
      pen.textContent = "";
    }

    const slots = document.querySelectorAll("#dart-slots .dart-slot");
    let visitSum = 0;
    for (let i = 0; i < 3; i++) {
      if (g.darts[i]) {
        visitSum += g.darts[i].effectivePoints || 0;
        slots[i].textContent = `Dart ${i + 1}: ${formatHitLabel(g.darts[i])}`;
      } else {
        slots[i].textContent = `Dart ${i + 1}: –`;
      }
    }
    document.getElementById("visit-total").textContent = String(visitSum);

    const checkoutEl = document.getElementById("checkout-suggestion");
    if (g.mode === "x01" && checkoutEl) {
      checkoutEl.textContent = CHECKOUTS[p.score] || (p.score <= 170 ? "Kein Standard-Checkout hinterlegt" : "Noch kein Finishbereich");
    }

    document.getElementById("game-message").textContent = g.message || "";

    const sb = document.getElementById("scoreboard-list");
    sb.innerHTML = "";
    g.players.forEach((pl, idx) => {
      const row = document.createElement("div");
      row.className = "score-row";
      const marker = idx === g.playerIndex ? " ▶ " : "";
      row.innerHTML = `<span>${marker}${pl.name}</span><strong>${pl.score}</strong>`;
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

  function renderTournaments() {
    const box = document.getElementById("tournament-content");
    box.innerHTML = "";
    if (!state.tournaments.length) {
      box.innerHTML = `<p class="muted">Noch keine Turniere angelegt.</p>`;
      return;
    }
    state.tournaments.forEach((t) => {
      const div = document.createElement("div");
      div.className = "history-item";
      div.textContent = `${t.name} (${t.format === "ko" ? "K.-o.-System" : "Jeder gegen jeden"})`;
      box.appendChild(div);
    });
  }

  function syncSettingsUI() {
    document.getElementById("speech-style").value = state.settings.speechStyle;
    document.getElementById("voice-player").checked = state.settings.voicePlayer;
    document.getElementById("voice-score").checked = state.settings.voiceScore;
    document.getElementById("voice-results").checked = state.settings.voiceResults;
    document.getElementById("voice-speed").value = String(state.settings.voiceSpeed);
    document.getElementById("confirm-end").checked = state.settings.confirmEnd;
    document.getElementById("keep-screen-on").checked = state.settings.keepScreenOn;
  }

  function bindEvents() {
    document.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => openSetup(btn.dataset.mode));
    });

    document.querySelectorAll("[data-page-target]").forEach((btn) => {
      btn.addEventListener("click", () => showPage(btn.dataset.pageTarget));
    });

    document.getElementById("quick-add-player").addEventListener("click", addSetupPlayer);
    document.getElementById("start-game").addEventListener("click", startGame);
    document.getElementById("undo-dart").addEventListener("click", undoLastDart);
    document.getElementById("undo-visit").addEventListener("click", undoVisit);
    document.getElementById("miss-dart").addEventListener("click", () =>
      registerHit({ type: "miss", base: 0, mult: 1, points: 0 })
    );
    document.getElementById("finish-visit").addEventListener("click", () => nextTurn(false));
    document.getElementById("spin-wheel-btn").addEventListener("click", spinDurstWheel);

    document.getElementById("leave-game").addEventListener("click", () => {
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

    document.getElementById("play-again").addEventListener("click", () => openSetup(state.mode));

    document.getElementById("language-toggle-btn").addEventListener("click", () => {
      state.settings.speechStyle = state.settings.speechStyle === "standard" ? "colloquial" : "standard";
      document.getElementById("language-toggle-btn").textContent =
        `Sprache: ${state.settings.speechStyle === "standard" ? "Standard" : "Umgang"}`;
      saveState();
      renderGame();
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

    document.getElementById("create-tournament").addEventListener("click", () => {
      const nameInput = document.getElementById("tournament-name");
      const name = (nameInput.value || "").trim();
      const format = document.getElementById("tournament-format").value;
      if (!name) return;
      state.tournaments.push({ name, format });
      nameInput.value = "";
      saveState();
      renderTournaments();
      showToast("Turnier erstellt.");
    });

    ["speech-style", "voice-player", "voice-score", "voice-results", "voice-speed", "confirm-end", "keep-screen-on"].forEach((id) => {
      document.getElementById(id).addEventListener("change", (e) => {
        const el = e.target;
        if (id === "speech-style") state.settings.speechStyle = el.value;
        if (id === "voice-player") state.settings.voicePlayer = el.checked;
        if (id === "voice-score") state.settings.voiceScore = el.checked;
        if (id === "voice-results") state.settings.voiceResults = el.checked;
        if (id === "voice-speed") state.settings.voiceSpeed = Number(el.value);
        if (id === "confirm-end") state.settings.confirmEnd = el.checked;
        if (id === "keep-screen-on") state.settings.keepScreenOn = el.checked;
        saveState();
      });
    });

    document.getElementById("voice-test").addEventListener("click", () => {
      speak("Sachsen-Anhalt Dart Sprachausgabe bereit.", "score");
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
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      });
    }
  }

  loadState();
  bindEvents();
  registerSW();
})();
