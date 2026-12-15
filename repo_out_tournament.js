/**
 * SA Dart - Schlankes Turnier-Modul (Spaßturnier & PDC-Modus)
 * Formate: Single K.-o., Doppel-K.-o., Jeder gegen jeden
 * Speicher: localStorage ('sa_dart_tournament_v47') | Abhängigkeiten: keine
 */
const SADartTournament = (() => {
  const STORAGE_KEY = 'sa_dart_tournament_v47';

  const defaultState = () => ({
    mode: 'fun', // 'fun' | 'pdc'
    format: 'single_ko', // 'single_ko' | 'double_ko' | 'round_robin'
    x01: 501,
    outRule: 'straight', // 'straight' | 'double'
    distanceLabel: 'Best of 3 Legs',
    pdcType: 'legs', // 'legs' | 'sets'
    players: ['Max', 'Tom', 'Lukas', 'Ben', 'Sven', 'Karo'],
    started: false,
    bracket: null,
    rulesOpen: false
  });

  let state = loadState();
  let containerEl = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return { ...defaultState(), ...JSON.parse(raw) };
    } catch (e) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function nextPowerOfTwo(n) {
    let p = 2;
    while (p < n) p *= 2;
    return p;
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildSingleKO(players) {
    const shuffled = shuffle(players);
    const size = nextPowerOfTwo(shuffled.length);
    const byeCount = size - shuffled.length;

    const slots = [];
    let pIdx = 0;
    let bLeft = byeCount;
    for (let i = 0; i < size / 2; i++) {
      slots.push(shuffled[pIdx++] || null);
      if (bLeft > 0) {
        slots.push('FREILOS');
        bLeft--;
      } else {
        slots.push(shuffled[pIdx++] || 'FREILOS');
      }
    }

    const rounds = [];
    const r1Matches = [];
    for (let i = 0; i < slots.length; i += 2) {
      const p1 = slots[i];
      const p2 = slots[i + 1];
      let winner = null;
      if (p1 === 'FREILOS' && p2 !== 'FREILOS') winner = p2;
      if (p2 === 'FREILOS' && p1 !== 'FREILOS') winner = p1;
      r1Matches.push({ id: `r0_m${i / 2}`, p1, p2, winner, score: winner ? 'Freilos' : '' });
    }
    rounds.push(r1Matches);

    let count = r1Matches.length / 2;
    let rIndex = 1;
    while (count >= 1) {
      const mList = [];
      for (let m = 0; m < count; m++) {
        mList.push({ id: `r${rIndex}_m${m}`, p1: null, p2: null, winner: null, score: '' });
      }
      rounds.push(mList);
      count = count / 2;
      rIndex++;
    }

    const bracket = { type: 'single_ko', rounds };
    propagateSingleKO(bracket);
    return bracket;
  }

  function propagateSingleKO(bracket) {
    const { rounds } = bracket;
    for (let r = 0; r < rounds.length - 1; r++) {
      for (let m = 0; m < rounds[r].length; m++) {
        const match = rounds[r][m];
        const nextMatch = rounds[r + 1][Math.floor(m / 2)];
        const isTop = m % 2 === 0;
        const val = match.winner || null;
        if (isTop) nextMatch.p1 = val;
        else nextMatch.p2 = val;

        if (nextMatch.winner && nextMatch.winner !== nextMatch.p1 && nextMatch.winner !== nextMatch.p2) {
          nextMatch.winner = null;
          nextMatch.score = '';
        }
      }
    }
  }

  function buildDoubleKO(players) {
    const wb = buildSingleKO(players);
    return {
      type: 'double_ko',
      wbRounds: wb.rounds,
      eliminatedOnce: [],
      eliminatedOut: [],
      lbMatches: [],
      grandFinal: { p1: null, p2: null, winner: null, score: '' }
    };
  }

  function syncDoubleKO(bracket) {
    propagateSingleKO({ rounds: bracket.wbRounds });
    const once = [];
    bracket.wbRounds.forEach(round => {
      round.forEach(m => {
        if (m.winner && m.p1 && m.p2 && m.p1 !== 'FREILOS' && m.p2 !== 'FREILOS') {
          const loser = m.winner === m.p1 ? m.p2 : m.p1;
          if (!once.includes(loser) && !bracket.eliminatedOut.includes(loser)) {
            once.push(loser);
          }
        }
      });
    });
    bracket.eliminatedOnce = once;

    const activeInLB = new Set();
    bracket.lbMatches.forEach(m => {
      if (!m.winner) {
        if (m.p1) activeInLB.add(m.p1);
        if (m.p2) activeInLB.add(m.p2);
      }
    });

    const waiting = once.filter(p => !activeInLB.has(p));
    while (waiting.length >= 2) {
      const p1 = waiting.shift();
      const p2 = waiting.shift();
      bracket.lbMatches.push({
        id: `lb_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        p1,
        p2,
        winner: null,
        score: ''
      });
    }

    const wbFinal = bracket.wbRounds[bracket.wbRounds.length - 1][0];
    bracket.grandFinal.p1 = wbFinal ? wbFinal.winner : null;

    const remainingLB = once.filter(p => !bracket.eliminatedOut.includes(p));
    if (wbFinal && wbFinal.winner && remainingLB.length === 1 && waiting.length === 0 && activeInLB.size === 0) {
      bracket.grandFinal.p2 = remainingLB[0];
    } else if (remainingLB.length !== 1) {
      bracket.grandFinal.p2 = null;
      bracket.grandFinal.winner = null;
    }
  }

  function buildRoundRobin(players) {
    const list = shuffle(players);
    const matches = [];
    let id = 1;
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        matches.push({
          id: `rr_${id++}`,
          p1: list[i],
          p2: list[j],
          s1: 0,
          s2: 0,
          winner: null
        });
      }
    }
    return { type: 'round_robin', players: list, matches };
  }

  function startTournament() {
    if (state.players.length < 2) return;
    state.started = true;
    if (state.format === 'single_ko') {
      state.bracket = buildSingleKO(state.players);
    } else if (state.format === 'double_ko') {
      state.bracket = buildDoubleKO(state.players);
    } else {
      state.bracket = buildRoundRobin(state.players);
    }
    saveState();
    render();
  }

  function resetTournament() {
    state.started = false;
    state.bracket = null;
    saveState();
    render();
  }

  function setSingleKOWinner(rIdx, mIdx, player) {
    const m = state.bracket.rounds[rIdx][mIdx];
    if (!m || !player || player === 'FREILOS') return;
    if (!m.p1 || !m.p2) return;
    m.winner = m.winner === player ? null : player;
    propagateSingleKO(state.bracket);
    saveState();
    render();
  }

  function setDoubleKOWinner(zone, rIdx, mIdx, player) {
    if (!player || player === 'FREILOS') return;
    if (zone === 'wb') {
      const m = state.bracket.wbRounds[rIdx][mIdx];
      if (!m.p1 || !m.p2) return;
      m.winner = m.winner === player ? null : player;
    } else if (zone === 'lb') {
      const m = state.bracket.lbMatches[mIdx];
      if (!m || !m.p1 || !m.p2) return;
      if (m.winner === player) {
        const oldLoser = m.winner === m.p1 ? m.p2 : m.p1;
        state.bracket.eliminatedOut = state.bracket.eliminatedOut.filter(p => p !== oldLoser);
        m.winner = null;
      } else {
        m.winner = player;
        const loser = player === m.p1 ? m.p2 : m.p1;
        if (!state.bracket.eliminatedOut.includes(loser)) {
          state.bracket.eliminatedOut.push(loser);
        }
      }
    } else if (zone === 'gf') {
      const gf = state.bracket.grandFinal;
      if (!gf.p1 || !gf.p2) return;
      gf.winner = gf.winner === player ? null : player;
    }
    syncDoubleKO(state.bracket);
    saveState();
    render();
  }

  function setRRWinner(mIdx, player) {
    const m = state.bracket.matches[mIdx];
    if (!m) return;
    if (m.winner === player) {
      m.winner = null;
      m.s1 = 0;
      m.s2 = 0;
    } else {
      m.winner = player;
      m.s1 = player === m.p1 ? 1 : 0;
      m.s2 = player === m.p2 ? 1 : 0;
    }
    saveState();
    render();
  }

  function addPlayer(name) {
    const clean = name.trim();
    if (!clean || state.players.includes(clean) || state.players.length >= 24) return;
    state.players.push(clean);
    saveState();
    render();
  }

  function removePlayer(idx) {
    state.players.splice(idx, 1);
    saveState();
    render();
  }

  function injectStyles() {
    if (document.getElementById('sa-tournament-styles')) return;
    const style = document.createElement('style');
    style.id = 'sa-tournament-styles';
    style.textContent = `
      .sat-wrap { background:#12151c; color:#f4f6f9; padding:12px; border-radius:16px; border:1px solid rgba(255,255,255,0.09); }
      .sat-card { background:#171b24; border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:12px; margin-bottom:12px; }
      .sat-badge { display:inline-block; font-size:11px; font-weight:700; letter-spacing:.5px; padding:3px 8px; border-radius:999px; border:1px solid rgba(224,179,65,0.45); color:#f4d06f; background:rgba(224,179,65,0.12); }
      .sat-sub { font-size:12px; color:#9aa3b2; margin:6px 0 10px; }
      .sat-row { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px; }
      .sat-btn { flex:1; min-width:110px; padding:10px 12px; border-radius:12px; border:1px solid rgba(255,255,255,0.1); background:#202531; color:#f4f6f9; font-weight:600; font-size:13px; cursor:pointer; text-align:center; }
      .sat-btn.active { background:#2563eb; border-color:#3b82f6; color:#fff; }
      .sat-btn.pdc.active { background:#b45309; border-color:#f59e0b; color:#fff; }
      .sat-btn.danger { background:#991b1b; border-color:#dc2626; color:#fff; }
      .sat-btn.success { background:#15803d; border-color:#22c55e; color:#fff; }
      .sat-label { display:block; font-size:11px; text-transform:uppercase; color:#9aa3b2; margin-bottom:4px; letter-spacing:.5px; }
      .sat-select, .sat-input { width:100%; box-sizing:border-box; background:#090b0f; color:#fff; border:1px solid rgba(255,255,255,0.12); border-radius:10px; padding:9px 10px; font-size:14px; }
      .sat-chips { display:flex; flex-wrap:wrap; gap:6px; margin:8px 0; }
      .sat-chip { background:#222836; border:1px solid rgba(255,255,255,0.1); padding:5px 9px; border-radius:8px; font-size:13px; display:inline-flex; align-items:center; gap:6px; }
      .sat-chip button { background:none; border:none; color:#f87171; font-weight:bold; cursor:pointer; padding:0 2px; }
      .sat-bracket { display:flex; gap:12px; overflow-x:auto; padding-bottom:6px; }
      .sat-round { min-width:205px; flex:1; background:#0f1218; border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:8px; }
      .sat-round-title { font-size:13px; font-weight:700; margin:0 0 8px; color:#f4f6f9; }
      .sat-match { background:#191e28; border:1px solid rgba(255,255,255,0.08); border-radius:10px; padding:7px; margin-bottom:8px; }
      .sat-slot { display:flex; justify-content:space-between; align-items:center; padding:7px 9px; border-radius:8px; background:#232936; margin-top:5px; font-size:13px; cursor:pointer; border:1px solid transparent; }
      .sat-slot.win { background:#143622; border-color:#22c55e; color:#86efac; font-weight:700; }
      .sat-slot.bye { color:#888; font-style:italic; cursor:default; }
      .sat-table { width:100%; border-collapse:collapse; font-size:13px; }
      .sat-table th, .sat-table td { text-align:left; padding:7px 6px; border-bottom:1px solid rgba(255,255,255,0.08); }
      .sat-details summary { cursor:pointer; font-weight:600; font-size:13px; color:#e2e8f0; }
      .sat-details p { font-size:12px; color:#9aa3b2; line-height:1.45; margin:6px 0 0; }
    `;
    document.head.appendChild(style);
  }

  function getRoundName(rIdx, totalRounds) {
    const diff = totalRounds - 1 - rIdx;
    if (diff === 0) return 'Finale';
    if (diff === 1) return 'Halbfinale';
    if (diff === 2) return 'Viertelfinale';
    return `Runde ${rIdx + 1}`;
  }

  function renderMatchSlot(name, isWinner, onClickAttr) {
    if (!name) return `<div class="sat-slot bye">Offen</div>`;
    if (name === 'FREILOS') return `<div class="sat-slot bye">Freilos</div>`;
    return `<div class="sat-slot ${isWinner ? 'win' : ''}" ${onClickAttr}>
      <span>${escapeHtml(name)}</span>
      <span>${isWinner ? '✔' : ''}</span>
    </div>`;
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
  }

  function render() {
    if (!containerEl) return;
    const isPDC = state.mode === 'pdc';
    const ruleSummary = isPDC
      ? `PDC-Regelwerk · 501 Double Out · ${state.distanceLabel}`
      : `Spaß · X01 ${state.x01} · ${state.distanceLabel} · ${state.outRule === 'double' ? 'Double Out' : 'Straight Out (Locker)'}`;

    let html = `<div class="sat-wrap">
      <div class="sat-card">
        <span class="sat-badge">SA DART · TURNIER</span>
        <div class="sat-sub">${ruleSummary}</div>
        <div class="sat-row">
          <button class="sat-btn ${!isPDC ? 'active' : ''}" data-action="mode" data-val="fun">Spaßturnier</button>
          <button class="sat-btn pdc ${isPDC ? 'active' : ''}" data-action="mode" data-val="pdc">PDC-Modus (Legs & Sätze)</button>
        </div>
        <div class="sat-row">
          <button class="sat-btn ${state.format === 'single_ko' ? 'active' : ''}" data-action="format" data-val="single_ko">Single K.-o.</button>
          <button class="sat-btn ${state.format === 'double_ko' ? 'active' : ''}" data-action="format" data-val="double_ko">Doppel-K.-o.</button>
          <button class="sat-btn ${state.format === 'round_robin' ? 'active' : ''}" data-action="format" data-val="round_robin">Jeder gegen jeden</button>
        </div>
      </div>`;

    if (!state.started) {
      html += `<div class="sat-card">
        ${!isPDC ? `
          <div style="margin-bottom:10px;">
            <label class="sat-label">X01 Startwert</label>
            <select class="sat-select" data-setting="x01">
              <option value="301" ${state.x01 === 301 ? 'selected' : ''}>301 (Schnell)</option>
              <option value="501" ${state.x01 === 501 ? 'selected' : ''}>501 (Standard)</option>
              <option value="701" ${state.x01 === 701 ? 'selected' : ''}>701 (Lang)</option>
            </select>
          </div>
          <div style="margin-bottom:10px;">
            <label class="sat-label">Ausstieg</label>
            <select class="sat-select" data-setting="outRule">
              <option value="straight" ${state.outRule === 'straight' ? 'selected' : ''}>Straight Out (Locker für alle)</option>
              <option value="double" ${state.outRule === 'double' ? 'selected' : ''}>Double Out</option>
            </select>
          </div>
        ` : `
          <div style="margin-bottom:10px;">
            <label class="sat-label">PDC-Vorgabe (Fest)</label>
            <div style="font-size:13px; color:#fbbf24; padding:6px 0;">501 Double Out · Wechselnder Anwurf pro Leg & Satz</div>
          </div>
        `}
        <div style="margin-bottom:10px;">
          <label class="sat-label">Match-Distanz</label>
          <select class="sat-select" data-setting="distanceLabel">
            ${!isPDC ? `
              <option ${state.distanceLabel === '1 Leg (Sudden Death)' ? 'selected' : ''}>1 Leg (Sudden Death)</option>
              <option ${state.distanceLabel === 'Best of 3 Legs' ? 'selected' : ''}>Best of 3 Legs</option>
              <option ${state.distanceLabel === 'Best of 5 Legs' ? 'selected' : ''}>Best of 5 Legs</option>
            ` : `
              <option ${state.distanceLabel === 'Best of 5 Legs' ? 'selected' : ''}>Best of 5 Legs</option>
              <option ${state.distanceLabel === 'Best of 7 Legs' ? 'selected' : ''}>Best of 7 Legs</option>
              <option ${state.distanceLabel === 'Best of 3 Sets (je Best of 5 Legs)' ? 'selected' : ''}>Best of 3 Sets (je Best of 5 Legs)</option>
              <option ${state.distanceLabel === 'Best of 5 Sets (je Best of 5 Legs)' ? 'selected' : ''}>Best of 5 Sets (je Best of 5 Legs)</option>
            `}
          </select>
        </div>

        <label class="sat-label">Teilnehmer (${state.players.length})</label>
        <div class="sat-chips">
          ${state.players.map((p, idx) => `<span class="sat-chip">#${idx + 1} ${escapeHtml(p)} <button data-remove-player="${idx}" title="Entfernen">×</button></span>`).join('')}
        </div>
        <div class="sat-row" style="margin-top:8px;">
          <input class="sat-input" id="sat-new-player" placeholder="Spielername eingeben..." style="flex:2;" />
          <button class="sat-btn active" id="sat-add-btn" style="flex:1;">+ Dazu</button>
        </div>

        <button class="sat-btn success" data-action="start" style="width:100%; margin-top:8px; font-size:15px;">
          Turnier starten (${state.players.length} Spieler)
        </button>
      </div>`;
    } else {
      html += `<div class="sat-card">
        <div class="sat-row">
          <button class="sat-btn danger" data-action="start">Neu mischen</button>
          <button class="sat-btn" data-action="reset">Einstellungen / Spieler</button>
        </div>
        <div class="sat-sub">Tippe direkt auf den Gewinner einer Paarung, um ihn weiterzurücken.</div>`;

      if (state.bracket.type === 'single_ko') {
        html += `<div class="sat-bracket">`;
        state.bracket.rounds.forEach((round, rIdx) => {
          html += `<div class="sat-round">
            <div class="sat-round-title">${getRoundName(rIdx, state.bracket.rounds.length)}</div>
            ${round.map((m, mIdx) => `<div class="sat-match">
              <div style="font-size:11px; color:#888;">Match ${mIdx + 1}</div>
              ${renderMatchSlot(m.p1, m.winner === m.p1, `data-win-sko="${rIdx}:${mIdx}:p1"`)}
              ${renderMatchSlot(m.p2, m.winner === m.p2, `data-win-sko="${rIdx}:${mIdx}:p2"`)}
            </div>`).join('')}
          </div>`;
        });
        html += `</div>`;
      } else if (state.bracket.type === 'double_ko') {
        html += `<div class="sat-round-title">Gewinner-Runde (Winner Bracket)</div>
        <div class="sat-bracket" style="margin-bottom:12px;">`;
        state.bracket.wbRounds.forEach((round, rIdx) => {
          html += `<div class="sat-round">
            <div class="sat-round-title">${getRoundName(rIdx, state.bracket.wbRounds.length)}</div>
            ${round.map((m, mIdx) => `<div class="sat-match">
              ${renderMatchSlot(m.p1, m.winner === m.p1, `data-win-dko="wb:${rIdx}:${mIdx}:p1"`)}
              ${renderMatchSlot(m.p2, m.winner === m.p2, `data-win-dko="wb:${rIdx}:${mIdx}:p2"`)}
            </div>`).join('')}
          </div>`;
        });
        html += `</div>
        <div class="sat-round-title">Verlierer-Runde (2. Chance) & Finale</div>
        <div class="sat-bracket">
          <div class="sat-round">
            <div class="sat-round-title">Hoffnungsrunde</div>
            ${state.bracket.lbMatches.length === 0 ? `<div class="sat-sub">Wartet auf erste Verlierer...</div>` :
              state.bracket.lbMatches.map((m, mIdx) => `<div class="sat-match">
                ${renderMatchSlot(m.p1, m.winner === m.p1, `data-win-dko="lb:0:${mIdx}:p1"`)}
                ${renderMatchSlot(m.p2, m.winner === m.p2, `data-win-dko="lb:0:${mIdx}:p2"`)}
              </div>`).join('')}
          </div>
          <div class="sat-round">
            <div class="sat-round-title">Großes Finale</div>
            <div class="sat-match">
              ${renderMatchSlot(state.bracket.grandFinal.p1, state.bracket.grandFinal.winner === state.bracket.grandFinal.p1, `data-win-dko="gf:0:0:p1"`)}
              ${renderMatchSlot(state.bracket.grandFinal.p2, state.bracket.grandFinal.winner === state.bracket.grandFinal.p2, `data-win-dko="gf:0:0:p2"`)}
            </div>
          </div>
        </div>`;
      } else if (state.bracket.type === 'round_robin') {
        const stats = {};
        state.bracket.players.forEach(p => { stats[p] = { name: p, played: 0, wins: 0 }; });
        state.bracket.matches.forEach(m => {
          if (m.winner) {
            stats[m.p1].played++;
            stats[m.p2].played++;
            stats[m.winner].wins++;
          }
        });
        const ranking = Object.values(stats).sort((a, b) => b.wins - a.wins || a.played - b.played);

        html += `<div class="sat-round-title">Tabelle</div>
        <table class="sat-table" style="margin-bottom:14px;">
          <thead><tr><th>#</th><th>Spieler</th><th>Spiele</th><th>Siege</th></tr></thead>
          <tbody>
            ${ranking.map((r, i) => `<tr><td>${i + 1}.</td><td><strong>${escapeHtml(r.name)}</strong></td><td>${r.played}</td><td>${r.wins}</td></tr>`).join('')}
          </tbody>
        </table>
        <div class="sat-round-title">Begegnungen (Sieger antippen)</div>
        ${state.bracket.matches.map((m, mIdx) => `<div class="sat-match">
          ${renderMatchSlot(m.p1, m.winner === m.p1, `data-win-rr="${mIdx}:p1"`)}
          ${renderMatchSlot(m.p2, m.winner === m.p2, `data-win-rr="${mIdx}:p2"`)}
        </div>`).join('')}`;
      }
      html += `</div>`;
    }

    html += `<div class="sat-card">
      <details class="sat-details" ${state.rulesOpen ? 'open' : ''}>
        <summary>Regeln & Erklärung (PDC vs. Spaßturnier)</summary>
        <p><strong>Spaßturnier:</strong> Lockere Kneipenrunde mit freiem Startwert (301/501/701). Mit „Straight Out“ reicht jedes beliebige Feld zum Auschecken – ideal, damit niemand ewig am Doppel hängt.</p>
        <p><strong>PDC-Modus:</strong> Offizielles 501 Double Out. Gespielt wird auf Legs (z. B. Best of 5) oder Sätze (Sets). Nach jedem Leg wechselt der Anwurf; vor dem Match wird ausgebullt.</p>
        <p><strong>Freilose & Formate:</strong> Geht die Spielerzahl nicht glatt auf (z. B. 6 Spieler), vergibt das System automatisch Freilose für Runde 1. Im Doppel-K.-o. scheidet man erst nach der zweiten Niederlage aus.</p>
      </details>
    </div></div>`;

    containerEl.innerHTML = html;
    bindEvents();
  }

  function bindEvents() {
    containerEl.querySelectorAll('[data-action]').forEach(btn => {
      btn.onclick = () => {
        const act = btn.dataset.action;
        const val = btn.dataset.val;
        if (act === 'mode') {
          state.mode = val;
          state.distanceLabel = val === 'pdc' ? 'Best of 5 Legs' : 'Best of 3 Legs';
          if (val === 'pdc') { state.x01 = 501; state.outRule = 'double'; }
          saveState(); render();
        } else if (act === 'format') {
          state.format = val;
          if (state.started) startTournament();
          else { saveState(); render(); }
        } else if (act === 'start') {
          startTournament();
        } else if (act === 'reset') {
          resetTournament();
        }
      };
    });

    containerEl.querySelectorAll('[data-setting]').forEach(sel => {
      sel.onchange = () => {
        const key = sel.dataset.setting;
        state[key] = key === 'x01' ? Number(sel.value) : sel.value;
        saveState(); render();
      };
    });

    containerEl.querySelectorAll('[data-remove-player]').forEach(btn => {
      btn.onclick = () => removePlayer(Number(btn.dataset.removePlayer));
    });

    const addBtn = containerEl.querySelector('#sat-add-btn');
    const inp = containerEl.querySelector('#sat-new-player');
    if (addBtn && inp) {
      addBtn.onclick = () => addPlayer(inp.value);
      inp.onkeydown = e => { if (e.key === 'Enter') addPlayer(inp.value); };
    }

    containerEl.querySelectorAll('[data-win-sko]').forEach(el => {
      el.onclick = () => {
        const [r, m, side] = el.dataset.winSko.split(':');
        const match = state.bracket.rounds[Number(r)][Number(m)];
        setSingleKOWinner(Number(r), Number(m), match[side]);
      };
    });

    containerEl.querySelectorAll('[data-win-dko]').forEach(el => {
      el.onclick = () => {
        const [zone, r, m, side] = el.dataset.winDko.split(':');
        let player = null;
        if (zone === 'wb') player = state.bracket.wbRounds[Number(r)][Number(m)][side];
        if (zone === 'lb') player = state.bracket.lbMatches[Number(m)][side];
        if (zone === 'gf') player = state.bracket.grandFinal[side];
        setDoubleKOWinner(zone, Number(r), Number(m), player);
      };
    });

    containerEl.querySelectorAll('[data-win-rr]').forEach(el => {
      el.onclick = () => {
        const [m, side] = el.dataset.winRr.split(':');
        const match = state.bracket.matches[Number(m)];
        setRRWinner(Number(m), match[side]);
      };
    });

    const det = containerEl.querySelector('.sat-details');
    if (det) det.ontoggle = () => { state.rulesOpen = det.open; saveState(); };
  }

  function init(targetId = 'sa-tournament-root') {
    containerEl = typeof targetId === 'string' ? document.getElementById(targetId) : targetId;
    if (!containerEl) return;
    injectStyles();
    render();
  }

  return { init, startTournament, resetTournament };
})();
