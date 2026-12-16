(function () {
  'use strict';

  const STORAGE_KEY = 'sa_dart_tournament_v53';
  const PENDING_MATCH_KEY = 'sa_dart_tournament_active_match_v53';

  const FORMATS = {
    single_ko: 'Single K.-o.',
    double_ko: 'Doppel-K.-o.',
    round_robin: 'Jeder gegen jeden'
  };

  const MODES = {
    fun: 'Spaßturnier',
    pdc: 'PDC-Modus (Legs & Sätze)'
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function clearPendingMatch() {
    try {
      localStorage.removeItem(PENDING_MATCH_KEY);
    } catch (e) {}
  }

  function getTournamentChampion(st) {
    if (!st || !st.started || !st.bracket) return null;
    const br = st.bracket;
    if (br.type === 'single_ko' && br.rounds && br.rounds.length) {
      const finalRound = br.rounds[br.rounds.length - 1];
      const finalMatch = finalRound && finalRound.matches && finalRound.matches[0];
      return finalMatch && finalMatch.winner ? finalMatch.winner : null;
    }
    if (br.type === 'double_ko' && br.grandFinal && br.grandFinal.winner) {
      return br.grandFinal.winner;
    }
    if (br.type === 'round_robin' && br.rounds && br.rounds.length) {
      const allDone = br.rounds.every((rd) => rd.matches.every((m) => Boolean(m.winner)));
      if (allDone) {
        const standings = computeRoundRobinStandings(st.players, br);
        return standings && standings[0] ? standings[0].player : null;
      }
    }
    return null;
  }

  function uid() {
    return 't_' + Math.random().toString(36).slice(2, 9) + '_' + Date.now().toString(36);
  }

  function defaultState() {
    return {
      mode: 'fun',
      format: 'single_ko',
      funStartScore: 501,
      funOutRule: 'straight', // 'straight' | 'double'
      pdcFormat: 'bo5_legs', // 'bo5_legs' | 'bo7_legs' | 'bo3_sets' | 'bo5_sets'
      legDistance: 'bo3', // for fun: 'bo1' | 'bo3' | 'bo5'
      players: ['Max', 'Tom', 'Lukas', 'Ben', 'Sven', 'Karo'],
      started: false,
      bracket: null,
      standings: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed || {});
    } catch (e) {
      return defaultState();
    }
  }

  function saveState(st) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  function nextPowerOfTwo(n) {
    let p = 1;
    while (p < n) p *= 2;
    return p;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function createSingleKOMatches(players) {
    const seeded = shuffleArray(players);
    const size = Math.max(2, nextPowerOfTwo(seeded.length));
    const slots = new Array(size).fill(null);
    for (let i = 0; i < seeded.length; i++) {
      slots[i] = seeded[i];
    }

    const rounds = [];
    let currentCount = size / 2;
    let roundNum = 1;
    let matchCounter = 1;

    while (currentCount >= 1) {
      const matches = [];
      for (let i = 0; i < currentCount; i++) {
        const p1 = roundNum === 1 ? slots[i * 2] : null;
        const p2 = roundNum === 1 ? slots[i * 2 + 1] : null;
        const isBye = roundNum === 1 && ((p1 && !p2) || (!p1 && p2));
        const winner = isBye ? (p1 || p2) : null;

        matches.push({
          id: 'sko_r' + roundNum + '_m' + (matchCounter++),
          round: roundNum,
          matchIndex: i,
          p1: p1,
          p2: p2,
          winner: winner,
          loser: null,
          isBye: isBye,
          nextMatchId: null,
          nextSlot: null
        });
      }
      rounds.push({
        round: roundNum,
        title: currentCount === 1 ? 'Finale' : currentCount === 2 ? 'Halbfinale' : 'Runde ' + roundNum,
        matches: matches
      });
      currentCount = Math.floor(currentCount / 2);
      roundNum++;
    }

    for (let r = 0; r < rounds.length - 1; r++) {
      const currMatches = rounds[r].matches;
      const nextMatches = rounds[r + 1].matches;
      for (let m = 0; m < currMatches.length; m++) {
        const targetMatch = nextMatches[Math.floor(m / 2)];
        currMatches[m].nextMatchId = targetMatch.id;
        currMatches[m].nextSlot = (m % 2 === 0) ? 'p1' : 'p2';
      }
    }

    for (let m = 0; m < rounds[0].matches.length; m++) {
      const match = rounds[0].matches[m];
      if (match.isBye && match.winner && match.nextMatchId) {
        const nextM = findMatchById({ rounds }, match.nextMatchId);
        if (nextM) {
          nextM[match.nextSlot] = match.winner;
        }
      }
    }

    return { type: 'single_ko', rounds: rounds };
  }

  function createDoubleKOMatches(players) {
    const seeded = shuffleArray(players);
    const size = Math.max(2, nextPowerOfTwo(seeded.length));
    const slots = new Array(size).fill(null);
    for (let i = 0; i < seeded.length; i++) {
      slots[i] = seeded[i];
    }

    const wbRounds = [];
    let count = size / 2;
    let rNum = 1;
    let mId = 1;

    while (count >= 1) {
      const matches = [];
      for (let i = 0; i < count; i++) {
        const p1 = rNum === 1 ? slots[i * 2] : null;
        const p2 = rNum === 1 ? slots[i * 2 + 1] : null;
        const isBye = rNum === 1 && ((p1 && !p2) || (!p1 && p2));
        matches.push({
          id: 'dk_wb_r' + rNum + '_m' + (mId++),
          bracket: 'WB',
          round: rNum,
          matchIndex: i,
          p1: p1,
          p2: p2,
          winner: isBye ? (p1 || p2) : null,
          loser: null,
          isBye: isBye,
          nextWinMatchId: null,
          nextWinSlot: null,
          nextLoseMatchId: null,
          nextLoseSlot: null
        });
      }
      wbRounds.push({
        round: rNum,
        title: count === 1 ? 'Winners-Finale' : 'Winners Runde ' + rNum,
        matches: matches
      });
      count = Math.floor(count / 2);
      rNum++;
    }

    for (let r = 0; r < wbRounds.length - 1; r++) {
      for (let m = 0; m < wbRounds[r].matches.length; m++) {
        const target = wbRounds[r + 1].matches[Math.floor(m / 2)];
        wbRounds[r].matches[m].nextWinMatchId = target.id;
        wbRounds[r].matches[m].nextWinSlot = (m % 2 === 0) ? 'p1' : 'p2';
      }
    }

    const lbRounds = [];
    const wbCount = wbRounds.length;
    let lbRoundIndex = 1;

    for (let r = 0; r < wbCount; r++) {
      const sourceMatches = wbRounds[r].matches;
      const dropCount = Math.max(1, Math.floor(sourceMatches.length / 2));

      const m1List = [];
      for (let i = 0; i < dropCount; i++) {
        m1List.push({
          id: 'dk_lb_r' + lbRoundIndex + '_m' + (mId++),
          bracket: 'LB',
          round: lbRoundIndex,
          matchIndex: i,
          p1: null,
          p2: null,
          winner: null,
          loser: null,
          isBye: false,
          nextWinMatchId: null,
          nextWinSlot: null
        });
      }
      lbRounds.push({
        round: lbRoundIndex,
        title: 'Losers Runde ' + lbRoundIndex,
        matches: m1List
      });

      for (let i = 0; i < sourceMatches.length; i++) {
        const targetLb = m1List[i % m1List.length];
        sourceMatches[i].nextLoseMatchId = targetLb.id;
        sourceMatches[i].nextLoseSlot = (i % 2 === 0) ? 'p1' : 'p2';
      }
      lbRoundIndex++;

      if (dropCount > 1) {
        const m2List = [];
        const nextCount = Math.max(1, Math.floor(dropCount / 2));
        for (let i = 0; i < nextCount; i++) {
          m2List.push({
            id: 'dk_lb_r' + lbRoundIndex + '_m' + (mId++),
            bracket: 'LB',
            round: lbRoundIndex,
            matchIndex: i,
            p1: null,
            p2: null,
            winner: null,
            loser: null,
            isBye: false,
            nextWinMatchId: null,
            nextWinSlot: null
          });
        }
        for (let i = 0; i < m1List.length; i++) {
          const targetM2 = m2List[Math.floor(i / 2)] || m2List[0];
          m1List[i].nextWinMatchId = targetM2.id;
          m1List[i].nextWinSlot = (i % 2 === 0) ? 'p1' : 'p2';
        }
        lbRounds.push({
          round: lbRoundIndex,
          title: nextCount === 1 ? 'Losers-Finale' : 'Losers Runde ' + lbRoundIndex,
          matches: m2List
        });
        lbRoundIndex++;
      }
    }

    for (let r = 0; r < lbRounds.length - 1; r++) {
      const curr = lbRounds[r].matches;
      const nxt = lbRounds[r + 1].matches;
      for (let i = 0; i < curr.length; i++) {
        if (!curr[i].nextWinMatchId) {
          const target = nxt[Math.floor(i / 2)] || nxt[0];
          curr[i].nextWinMatchId = target.id;
          curr[i].nextWinSlot = (i % 2 === 0) ? 'p1' : 'p2';
        }
      }
    }

    const grandFinal = {
      id: 'dk_gf_1',
      bracket: 'GF',
      round: 1,
      matchIndex: 0,
      title: 'Grand Final',
      p1: null,
      p2: null,
      winner: null,
      loser: null,
      isBye: false
    };

    const lastWb = wbRounds[wbRounds.length - 1].matches[0];
    lastWb.nextWinMatchId = grandFinal.id;
    lastWb.nextWinSlot = 'p1';

    const lastLb = lbRounds[lbRounds.length - 1].matches[0];
    lastLb.nextWinMatchId = grandFinal.id;
    lastLb.nextWinSlot = 'p2';

    const allMatches = [];
    wbRounds.forEach((rd) => rd.matches.forEach((m) => allMatches.push(m)));
    lbRounds.forEach((rd) => rd.matches.forEach((m) => allMatches.push(m)));
    allMatches.push(grandFinal);

    allMatches.forEach((m) => {
      if (m.isBye && m.winner && m.nextWinMatchId) {
        const tgt = allMatches.find((x) => x.id === m.nextWinMatchId);
        if (tgt) tgt[m.nextWinSlot] = m.winner;
      }
    });

    return {
      type: 'double_ko',
      wbRounds: wbRounds,
      lbRounds: lbRounds,
      grandFinal: grandFinal,
      allMatches: allMatches
    };
  }

  function createRoundRobinMatches(players) {
    const list = players.slice();
    if (list.length % 2 === 1) {
      list.push(null); // Freilos-Platzhalter
    }
    const numRounds = list.length - 1;
    const half = list.length / 2;
    const rounds = [];
    let mId = 1;

    const rotating = list.slice(1);
    const fixed = list[0];

    for (let r = 0; r < numRounds; r++) {
      const roundArr = [fixed].concat(rotating);
      const matches = [];
      for (let i = 0; i < half; i++) {
        const p1 = roundArr[i];
        const p2 = roundArr[roundArr.length - 1 - i];
        if (p1 && p2) {
          matches.push({
            id: 'rr_r' + (r + 1) + '_m' + (mId++),
            round: r + 1,
            p1: p1,
            p2: p2,
            winner: null
          });
        }
      }
      rounds.push({
        round: r + 1,
        title: 'Spieltag ' + (r + 1),
        matches: matches
      });
      rotating.unshift(rotating.pop());
    }

    return { type: 'round_robin', rounds: rounds };
  }

  function findMatchById(bracket, matchId) {
    if (!bracket) return null;
    if (bracket.allMatches) {
      return bracket.allMatches.find((m) => m.id === matchId) || null;
    }
    if (bracket.rounds) {
      for (let r = 0; r < bracket.rounds.length; r++) {
        const found = bracket.rounds[r].matches.find((m) => m.id === matchId);
        if (found) return found;
      }
    }
    return null;
  }

  function computeRoundRobinStandings(players, bracket) {
    const table = {};
    players.forEach((p) => {
      table[p] = { player: p, played: 0, wins: 0, losses: 0, points: 0 };
    });

    if (bracket && bracket.rounds) {
      bracket.rounds.forEach((rd) => {
        rd.matches.forEach((m) => {
          if (!m.winner) return;
          const loser = m.winner === m.p1 ? m.p2 : m.p1;
          if (table[m.winner]) {
            table[m.winner].played += 1;
            table[m.winner].wins += 1;
            table[m.winner].points += 2;
          }
          if (loser && table[loser]) {
            table[loser].played += 1;
            table[loser].losses += 1;
          }
        });
      });
    }

    return Object.values(table).sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      if (b.wins !== a.wins) return b.wins - a.wins;
      return a.player.localeCompare(b.player, 'de');
    });
  }

  function setMatchWinner(st, matchId, winnerName) {
    if (!st.bracket || !winnerName) return;
    const match = findMatchById(st.bracket, matchId);
    if (!match) return;
    if (match.winner === winnerName) {
      match.winner = null;
      match.loser = null;
      st._lastNotice = 'Sieger für ' + winnerName + ' zurückgenommen – Match wieder offen.';
      saveState(st);
      return;
    }
    st._lastNotice = '';

    match.winner = winnerName;
    match.loser = (match.p1 === winnerName) ? match.p2 : match.p1;

    if (st.bracket.type === 'single_ko') {
      if (match.nextMatchId) {
        const nextM = findMatchById(st.bracket, match.nextMatchId);
        if (nextM) {
          nextM[match.nextSlot] = winnerName;
        }
      }
    } else if (st.bracket.type === 'double_ko') {
      if (match.nextWinMatchId) {
        const winTgt = findMatchById(st.bracket, match.nextWinMatchId);
        if (winTgt) {
          winTgt[match.nextWinSlot] = winnerName;
        }
      }
      if (match.nextLoseMatchId && match.loser) {
        const loseTgt = findMatchById(st.bracket, match.nextLoseMatchId);
        if (loseTgt) {
          loseTgt[match.nextLoseSlot] = match.loser;
        }
      }
    } else if (st.bracket.type === 'round_robin') {
      st.standings = computeRoundRobinStandings(st.players, st.bracket);
    }

    saveState(st);
  }

  function buildMatchLaunchConfig(st, match) {
    const players = [match.p1, match.p2];
    if (st.mode === 'pdc') {
      let useLegsSets = false;
      let legsToWin = 3;
      let setsToWin = 1;
      let label = 'PDC 501 Double Out';

      if (st.pdcFormat === 'bo5_legs') {
        useLegsSets = true;
        legsToWin = 3;
        setsToWin = 1;
        label = 'PDC · Best of 5 Legs (First to 3)';
      } else if (st.pdcFormat === 'bo7_legs') {
        useLegsSets = true;
        legsToWin = 4;
        setsToWin = 1;
        label = 'PDC · Best of 7 Legs (First to 4)';
      } else if (st.pdcFormat === 'bo3_sets') {
        useLegsSets = true;
        legsToWin = 3;
        setsToWin = 2;
        label = 'PDC · Best of 3 Sets (First to 2 Sets)';
      } else if (st.pdcFormat === 'bo5_sets') {
        useLegsSets = true;
        legsToWin = 3;
        setsToWin = 3;
        label = 'PDC · Best of 5 Sets (First to 3 Sets)';
      }

      return {
        matchId: match.id,
        players: players,
        x01Start: 501,
        x01In: 'single',
        x01Out: 'double',
        useLegsSets: useLegsSets,
        legsToWin: legsToWin,
        setsToWin: setsToWin,
        label: label
      };
    }

    // Spaßturnier
    const startScore = Number(st.funStartScore) || 501;
    const outRule = st.funOutRule === 'double' ? 'double' : 'single';
    let useLegsSets = false;
    let legsToWin = 1;
    let setsToWin = 1;
    let distLabel = '1 Leg';

    if (st.legDistance === 'bo3') {
      useLegsSets = true;
      legsToWin = 2;
      setsToWin = 1;
      distLabel = 'Best of 3 Legs (First to 2)';
    } else if (st.legDistance === 'bo5') {
      useLegsSets = true;
      legsToWin = 3;
      setsToWin = 1;
      distLabel = 'Best of 5 Legs (First to 3)';
    }

    return {
      matchId: match.id,
      players: players,
      x01Start: startScore,
      x01In: 'single',
      x01Out: outRule,
      useLegsSets: useLegsSets,
      legsToWin: legsToWin,
      setsToWin: setsToWin,
      label: 'Spaßturnier · ' + startScore + ' ' + (outRule === 'double' ? 'Double Out' : 'Straight Out') + ' · ' + distLabel
    };
  }

  function launchMatchOnBoard(st, matchId) {
    const match = findMatchById(st.bracket, matchId);
    if (!match || !match.p1 || !match.p2 || match.winner) return;

    const config = buildMatchLaunchConfig(st, match);
    try {
      localStorage.setItem(PENDING_MATCH_KEY, JSON.stringify(config));
    } catch (e) {}

    if (typeof window.SADartStartTournamentMatch === 'function') {
      window.SADartStartTournamentMatch(config);
    }
  }

  function consumePendingMatchResult(winnerName) {
    try {
      const raw = localStorage.getItem(PENDING_MATCH_KEY);
      if (!raw) return false;
      localStorage.removeItem(PENDING_MATCH_KEY);
      const pending = JSON.parse(raw);
      if (!pending || !pending.matchId || !winnerName) return false;

      const st = loadState();
      if (!st.started || !st.bracket) return false;

      const match = findMatchById(st.bracket, pending.matchId);
      if (!match) return false;

      const validWinner = (winnerName === match.p1 || winnerName === match.p2)
        ? winnerName
        : match.p1;

      if (match.winner !== validWinner) {
        setMatchWinner(st, match.id, validWinner);
      } else {
        saveState(st);
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function startTournament(st) {
    const cleanPlayers = st.players
      .map((p) => String(p || '').trim())
      .filter(Boolean);
    if (cleanPlayers.length < 2) {
      alert('Bitte mindestens 2 Spieler für ein Turnier angeben.');
      return;
    }
    st.players = cleanPlayers;
    st.started = true;

    if (st.format === 'single_ko') {
      st.bracket = createSingleKOMatches(cleanPlayers);
      st.standings = [];
    } else if (st.format === 'double_ko') {
      st.bracket = createDoubleKOMatches(cleanPlayers);
      st.standings = [];
    } else {
      st.bracket = createRoundRobinMatches(cleanPlayers);
      st.standings = computeRoundRobinStandings(cleanPlayers, st.bracket);
    }
    saveState(st);
  }

  function resetTournament(st) {
    st.started = false;
    st.bracket = null;
    st.standings = [];
    try {
      localStorage.removeItem(PENDING_MATCH_KEY);
    } catch (e) {}
    saveState(st);
  }

  function getRulesSummary(st) {
    if (st.mode === 'pdc') {
      const map = {
        bo5_legs: 'Best of 5 Legs',
        bo7_legs: 'Best of 7 Legs',
        bo3_sets: 'Best of 3 Sets',
        bo5_sets: 'Best of 5 Sets'
      };
      return 'PDC-Regelwerk · 501 Double Out · ' + (map[st.pdcFormat] || 'Best of 5 Legs');
    }
    const outTxt = st.funOutRule === 'double' ? 'Double Out' : 'Straight Out (Locker)';
    const distTxt = st.legDistance === 'bo5' ? 'Best of 5 Legs' : st.legDistance === 'bo3' ? 'Best of 3 Legs' : '1 Leg';
    return 'Spaß · X01 ' + st.funStartScore + ' · ' + distTxt + ' · ' + outTxt;
  }

  function injectStyles() {
    if (document.getElementById('sa-tournament-styles')) return;
    const style = document.createElement('style');
    style.id = 'sa-tournament-styles';
    style.textContent = `
      .sa-t-wrap { max-width: 920px; margin: 0 auto; padding: 12px; font-family: inherit; color: #f1f5f9; }
      .sa-t-card { background: #151922; border: 1px solid #262d3d; border-radius: 14px; padding: 16px; margin-bottom: 14px; box-shadow: 0 6px 20px rgba(0,0,0,0.25); }
      .sa-t-badge { display: inline-block; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(245, 158, 11, 0.16); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.35); margin-bottom: 8px; }
      .sa-t-title { font-size: 20px; font-weight: 700; margin: 0 0 4px 0; }
      .sa-t-sub { font-size: 13px; color: #94a3b8; margin: 0 0 14px 0; }
      .sa-t-grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; margin-bottom: 12px; }
      .sa-t-btn { cursor: pointer; border: 1px solid #2e374b; background: #1e2433; color: #f8fafc; padding: 11px 14px; border-radius: 10px; font-size: 14px; font-weight: 600; transition: all 0.15s ease; text-align: center; }
      .sa-t-btn:hover { background: #273044; border-color: #475569; }
      .sa-t-btn.active { background: #2563eb; border-color: #3b82f6; color: #ffffff; }
      .sa-t-btn.mode-pdc.active { background: #d97706; border-color: #f59e0b; color: #ffffff; }
      .sa-t-btn.primary { background: #16a34a; border-color: #22c55e; color: #ffffff; width: 100%; padding: 13px; font-size: 15px; }
      .sa-t-btn.primary:hover { background: #15803d; }
      .sa-t-btn.play-match-btn { width: 100%; margin-top: 8px; padding: 8px 10px; font-size: 12px; background: rgba(37, 99, 235, 0.22); border-color: #3b82f6; color: #dbeafe; }
      .sa-t-btn.play-match-btn:hover { background: rgba(37, 99, 235, 0.38); }
      .sa-t-btn.danger { background: rgba(220, 38, 38, 0.16); border-color: rgba(248, 113, 113, 0.4); color: #fca5a5; }
      .sa-t-label { display: block; font-size: 12px; font-weight: 600; color: #cbd5e1; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.04em; }
      .sa-t-select, .sa-t-input { width: 100%; box-sizing: border-box; background: #0f131a; color: #f8fafc; border: 1px solid #2e374b; border-radius: 10px; padding: 10px 12px; font-size: 14px; }
      .sa-t-players-list { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
      .sa-t-chip { display: inline-flex; align-items: center; gap: 8px; background: #1e2433; border: 1px solid #334155; padding: 6px 10px; border-radius: 999px; font-size: 13px; }
      .sa-t-chip button { background: none; border: none; color: #94a3b8; cursor: pointer; font-size: 15px; line-height: 1; padding: 0 2px; }
      .sa-t-chip button:hover { color: #f87171; }
      .sa-t-add-row { display: flex; gap: 8px; margin-top: 10px; }
      .sa-t-bracket-scroll { display: flex; gap: 14px; overflow-x: auto; padding-bottom: 10px; }
      .sa-t-round { min-width: 225px; flex: 0 0 225px; background: #10141d; border: 1px solid #222938; border-radius: 12px; padding: 10px; }
      .sa-t-round-title { font-size: 13px; font-weight: 700; color: #93c5fd; margin-bottom: 10px; text-align: center; }
      .sa-t-match { background: #181e2b; border: 1px solid #2a3346; border-radius: 10px; padding: 8px; margin-bottom: 10px; }
      .sa-t-match-head { font-size: 11px; color: #64748b; margin-bottom: 6px; display: flex; justify-content: space-between; }
      .sa-t-slot { display: flex; justify-content: space-between; align-items: center; padding: 7px 9px; margin-bottom: 5px; border-radius: 7px; background: #11151f; border: 1px solid #252e40; font-size: 13px; cursor: pointer; }
      .sa-t-slot:last-child { margin-bottom: 0; }
      .sa-t-slot.winner { background: rgba(22, 163, 74, 0.22); border-color: #22c55e; color: #bbf7d0; font-weight: 700; }
      .sa-t-slot.empty { color: #64748b; cursor: default; font-style: italic; }
      .sa-t-table { width: 100%; border-collapse: collapse; font-size: 13px; }
      .sa-t-table th, .sa-t-table td { padding: 9px 8px; border-bottom: 1px solid #232a3b; text-align: left; }
      .sa-t-table th { color: #94a3b8; font-size: 11px; text-transform: uppercase; }
      .sa-t-help { font-size: 13px; color: #cbd5e1; line-height: 1.5; }
      .sa-t-help p { margin: 6px 0; }
      .sa-t-section-label { font-size: 12px; font-weight: 700; color: #fbbf24; margin: 12px 0 6px 0; text-transform: uppercase; letter-spacing: 0.04em; }
    `;
    document.head.appendChild(style);
  }

  function renderMatchCard(st, m, idx) {
    const p1Class = 'sa-t-slot' + (!m.p1 ? ' empty' : (m.winner === m.p1 ? ' winner' : ''));
    const p2Class = 'sa-t-slot' + (!m.p2 ? ' empty' : (m.winner === m.p2 ? ' winner' : ''));
    const canPlay = Boolean(m.p1 && m.p2 && !m.isBye && !m.winner);

    let html = '<div class="sa-t-match">';
    html += '<div class="sa-t-match-head"><span>Match ' + (idx + 1) + '</span><span>' + (m.isBye ? 'Freilos' : (m.winner ? 'Beendet' : 'Offen')) + '</span></div>';
    html += '<div class="' + p1Class + '" data-match-id="' + m.id + '" data-player="' + escapeHtml(m.p1 || '') + '"><span>' + escapeHtml(m.p1 || 'Offen') + '</span><span>' + (m.winner === m.p1 ? '✓' : '') + '</span></div>';
    html += '<div class="' + p2Class + '" data-match-id="' + m.id + '" data-player="' + escapeHtml(m.p2 || '') + '"><span>' + escapeHtml(m.p2 || (m.isBye ? 'Freilos' : 'Offen')) + '</span><span>' + (m.winner === m.p2 ? '✓' : '') + '</span></div>';
    if (canPlay) {
      html += '<button type="button" class="sa-t-btn play-match-btn" data-play-match="' + m.id + '">🎯 Match spielen (auf Scheibe)</button>';
    }
    html += '</div>';
    return html;
  }

  function renderSetup(st) {
    let html = '';
    html += '<div class="sa-t-card">';
    html += '<span class="sa-t-badge">SA Dart · Turnier</span>';
    html += '<div class="sa-t-title">' + getRulesSummary(st) + '</div>';
    html += '<div class="sa-t-grid-2" style="margin-top:12px;">';
    html += '<button type="button" class="sa-t-btn ' + (st.mode === 'fun' ? 'active' : '') + '" data-action="set-mode" data-val="fun">Spaßturnier</button>';
    html += '<button type="button" class="sa-t-btn mode-pdc ' + (st.mode === 'pdc' ? 'active' : '') + '" data-action="set-mode" data-val="pdc">PDC-Modus (Legs &amp; Sätze)</button>';
    html += '</div>';
    html += '<div class="sa-t-grid-2">';
    html += '<button type="button" class="sa-t-btn ' + (st.format === 'single_ko' ? 'active' : '') + '" data-action="set-format" data-val="single_ko">Single K.-o.</button>';
    html += '<button type="button" class="sa-t-btn ' + (st.format === 'double_ko' ? 'active' : '') + '" data-action="set-format" data-val="double_ko">Doppel-K.-o.</button>';
    html += '</div>';
    html += '<button type="button" class="sa-t-btn ' + (st.format === 'round_robin' ? 'active' : '') + '" style="width:100%;" data-action="set-format" data-val="round_robin">Jeder gegen jeden</button>';
    html += '</div>';

    html += '<div class="sa-t-card">';
    if (st.mode === 'fun') {
      html += '<label class="sa-t-label" for="sa-t-fun-start">X01 Startwert</label>';
      html += '<select id="sa-t-fun-start" class="sa-t-select" data-action="change-fun-start">';
      [301, 501, 701].forEach((val) => {
        html += '<option value="' + val + '" ' + (Number(st.funStartScore) === val ? 'selected' : '') + '>' + val + ' (' + (val === 501 ? 'Standard' : 'Spaß') + ')</option>';
      });
      html += '</select>';

      html += '<label class="sa-t-label" style="margin-top:12px;" for="sa-t-fun-out">Ausstieg</label>';
      html += '<select id="sa-t-fun-out" class="sa-t-select" data-action="change-fun-out">';
      html += '<option value="straight" ' + (st.funOutRule === 'straight' ? 'selected' : '') + '>Straight Out (Locker für alle)</option>';
      html += '<option value="double" ' + (st.funOutRule === 'double' ? 'selected' : '') + '>Double Out</option>';
      html += '</select>';

      html += '<label class="sa-t-label" style="margin-top:12px;" for="sa-t-leg-dist">Match-Distanz</label>';
      html += '<select id="sa-t-leg-dist" class="sa-t-select" data-action="change-leg-dist">';
      html += '<option value="bo1" ' + (st.legDistance === 'bo1' ? 'selected' : '') + '>1 Leg (Schnell)</option>';
      html += '<option value="bo3" ' + (st.legDistance === 'bo3' ? 'selected' : '') + '>Best of 3 Legs</option>';
      html += '<option value="bo5" ' + (st.legDistance === 'bo5' ? 'selected' : '') + '>Best of 5 Legs</option>';
      html += '</select>';
    } else {
      html += '<label class="sa-t-label" for="sa-t-pdc-format">PDC Match-Format (501 Double Out)</label>';
      html += '<select id="sa-t-pdc-format" class="sa-t-select" data-action="change-pdc-format">';
      html += '<option value="bo5_legs" ' + (st.pdcFormat === 'bo5_legs' ? 'selected' : '') + '>Best of 5 Legs (First to 3)</option>';
      html += '<option value="bo7_legs" ' + (st.pdcFormat === 'bo7_legs' ? 'selected' : '') + '>Best of 7 Legs (First to 4)</option>';
      html += '<option value="bo3_sets" ' + (st.pdcFormat === 'bo3_sets' ? 'selected' : '') + '>Best of 3 Sets (First to 2 Sets)</option>';
      html += '<option value="bo5_sets" ' + (st.pdcFormat === 'bo5_sets' ? 'selected' : '') + '>Best of 5 Sets (First to 3 Sets)</option>';
      html += '</select>';
    }

    html += '<label class="sa-t-label" style="margin-top:14px;">Teilnehmer (' + st.players.length + ')</label>';
    html += '<div class="sa-t-players-list">';
    st.players.forEach((p, idx) => {
      html += '<span class="sa-t-chip">#' + (idx + 1) + ' ' + p + ' <button type="button" data-action="remove-player" data-idx="' + idx + '" title="Entfernen">×</button></span>';
    });
    html += '</div>';

    html += '<div class="sa-t-add-row">';
    html += '<input type="text" id="sa-t-new-player" class="sa-t-input" placeholder="Spielername eingeben..." />';
    html += '<button type="button" class="sa-t-btn active" data-action="add-player">+ Dazu</button>';
    html += '</div>';
    html += '</div>';

    html += '<button type="button" class="sa-t-btn primary" data-action="start-tournament">Turnier starten (' + st.players.length + ' Spieler)</button>';
    return html;
  }

  function renderActiveTournament(st) {
    const champion = getTournamentChampion(st);
    let html = '';
    if (champion) {
      html += '<div class="sa-t-card" style="border-color:#22c55e; background:rgba(22,163,74,0.12);">';
      html += '<span class="sa-t-badge" style="background:rgba(34,197,94,0.2); color:#86efac; border-color:rgba(34,197,94,0.45);">Turnier beendet</span>';
      html += '<div class="sa-t-title">🏆 Turniersieger: ' + escapeHtml(champion) + '</div>';
      html += '<div class="sa-t-sub" style="margin-bottom:0;">Alle entscheidenden Paarungen sind abgeschlossen.</div>';
      html += '</div>';
    }
    if (st._lastNotice) {
      html += '<div class="sa-t-card" style="border-color:#f59e0b; background:rgba(245,158,11,0.12); padding:10px 14px;">';
      html += '<div style="font-size:13px; color:#fde68a;">' + escapeHtml(st._lastNotice) + '</div>';
      html += '</div>';
    }
    html += '<div class="sa-t-card">';
    html += '<span class="sa-t-badge">' + MODES[st.mode] + ' · ' + FORMATS[st.format] + '</span>';
    html += '<div class="sa-t-title">' + getRulesSummary(st) + '</div>';
    html += '<div class="sa-t-grid-2" style="margin-top:12px; margin-bottom:0;">';
    html += '<button type="button" class="sa-t-btn danger" data-action="reshuffle">Neu mischen</button>';
    html += '<button type="button" class="sa-t-btn" data-action="back-to-setup">Einstellungen / Spieler</button>';
    html += '</div>';
    html += '</div>';

    const br = st.bracket;

    if (br && br.type === 'single_ko') {
      html += '<div class="sa-t-card">';
      html += '<div class="sa-t-sub">Starte ein Match direkt auf der Dartscheibe oder tippe auf den Gewinner einer Paarung, um ihn weiterzurücken.</div>';
      html += '<div class="sa-t-bracket-scroll">';
      br.rounds.forEach((rd) => {
        html += '<div class="sa-t-round"><div class="sa-t-round-title">' + rd.title + '</div>';
        rd.matches.forEach((m, idx) => {
          html += renderMatchCard(st, m, idx);
        });
        html += '</div>';
      });
      html += '</div></div>';
    } else if (br && br.type === 'double_ko') {
      html += '<div class="sa-t-card">';
      html += '<div class="sa-t-sub">Winners Bracket, Losers Bracket &amp; Grand Final — starte Matches auf der Scheibe oder tippe Gewinner direkt an.</div>';
      html += '<div class="sa-t-section-label">Winners Bracket</div>';
      html += '<div class="sa-t-bracket-scroll">';
      br.wbRounds.forEach((rd) => {
        html += '<div class="sa-t-round"><div class="sa-t-round-title">' + rd.title + '</div>';
        rd.matches.forEach((m, idx) => {
          html += renderMatchCard(st, m, idx);
        });
        html += '</div>';
      });
      html += '</div>';

      html += '<div class="sa-t-section-label">Losers Bracket</div>';
      html += '<div class="sa-t-bracket-scroll">';
      br.lbRounds.forEach((rd) => {
        html += '<div class="sa-t-round"><div class="sa-t-round-title">' + rd.title + '</div>';
        rd.matches.forEach((m, idx) => {
          html += renderMatchCard(st, m, idx);
        });
        html += '</div>';
      });
      html += '</div>';

      html += '<div class="sa-t-section-label">Grand Final</div>';
      html += '<div style="max-width:260px;">' + renderMatchCard(st, br.grandFinal, 0) + '</div>';
      html += '</div>';
    } else if (br && br.type === 'round_robin') {
      const standings = computeRoundRobinStandings(st.players, br);
      html += '<div class="sa-t-card">';
      html += '<div class="sa-t-title" style="font-size:16px; margin-bottom:10px;">Tabelle (Jeder gegen jeden)</div>';
      html += '<table class="sa-t-table"><thead><tr><th>#</th><th>Spieler</th><th>Sp</th><th>S</th><th>N</th><th>Pkt</th></tr></thead><tbody>';
      standings.forEach((row, i) => {
        html += '<tr><td>' + (i + 1) + '</td><td><strong>' + row.player + '</strong></td><td>' + row.played + '</td><td>' + row.wins + '</td><td>' + row.losses + '</td><td><strong>' + row.points + '</strong></td></tr>';
      });
      html += '</tbody></table></div>';

      html += '<div class="sa-t-card">';
      html += '<div class="sa-t-title" style="font-size:16px; margin-bottom:10px;">Spieltage</div>';
      html += '<div class="sa-t-bracket-scroll">';
      br.rounds.forEach((rd) => {
        html += '<div class="sa-t-round"><div class="sa-t-round-title">' + rd.title + '</div>';
        rd.matches.forEach((m, idx) => {
          html += renderMatchCard(st, m, idx);
        });
        html += '</div>';
      });
      html += '</div></div>';
    }

    return html;
  }

  function renderRulesBox() {
    return `
      <details class="sa-t-card">
        <summary style="cursor:pointer; font-weight:700; font-size:14px;">▾ Regeln &amp; Erklärung (PDC vs. Spaßturnier)</summary>
        <div class="sa-t-help" style="margin-top:10px;">
          <p><strong>Spaßturnier:</strong> Lockere Kneipenrunde mit freiem Startwert (301/501/701). Mit „Straight Out“ reicht jedes beliebige Feld zum Auschecken — ideal, damit niemand ewig am Doppel hängt.</p>
          <p><strong>PDC-Modus:</strong> Offizielles 501 Double Out. Gespielt wird auf Legs (z. B. Best of 5) oder Sätze (Sets). Nach jedem Leg wechselt der Anwurf; vor dem Match wird ausgebullt.</p>
          <p><strong>Direkt auf der Scheibe spielen:</strong> Über <em>Match spielen (auf Scheibe)</em> startet das Match direkt im Spielmodus mit den gewählten Regeln und trägt den Sieger nach Spielende automatisch im Turnierbaum ein.</p>
        </div>
      </details>
    `;
  }

  function mount(container, st) {
    injectStyles();
    container.innerHTML = '<div class="sa-t-wrap">' + (st.started ? renderActiveTournament(st) : renderSetup(st)) + renderRulesBox() + '</div>';

    container.querySelectorAll('[data-action="set-mode"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        st.mode = btn.getAttribute('data-val');
        saveState(st);
        mount(container, st);
      });
    });

    container.querySelectorAll('[data-action="set-format"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        st.format = btn.getAttribute('data-val');
        saveState(st);
        mount(container, st);
      });
    });

    const funStartSel = container.querySelector('[data-action="change-fun-start"]');
    if (funStartSel) {
      funStartSel.addEventListener('change', (e) => {
        st.funStartScore = Number(e.target.value) || 501;
        saveState(st);
        mount(container, st);
      });
    }

    const funOutSel = container.querySelector('[data-action="change-fun-out"]');
    if (funOutSel) {
      funOutSel.addEventListener('change', (e) => {
        st.funOutRule = e.target.value === 'double' ? 'double' : 'straight';
        saveState(st);
        mount(container, st);
      });
    }

    const legDistSel = container.querySelector('[data-action="change-leg-dist"]');
    if (legDistSel) {
      legDistSel.addEventListener('change', (e) => {
        st.legDistance = e.target.value;
        saveState(st);
        mount(container, st);
      });
    }

    const pdcFmtSel = container.querySelector('[data-action="change-pdc-format"]');
    if (pdcFmtSel) {
      pdcFmtSel.addEventListener('change', (e) => {
        st.pdcFormat = e.target.value;
        saveState(st);
        mount(container, st);
      });
    }

    const addBtn = container.querySelector('[data-action="add-player"]');
    const inputEl = container.querySelector('#sa-t-new-player');
    const doAdd = () => {
      if (!inputEl) return;
      const val = inputEl.value.trim();
      if (!val) return;
      st.players.push(val);
      saveState(st);
      mount(container, st);
    };
    if (addBtn) addBtn.addEventListener('click', doAdd);
    if (inputEl) {
      inputEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          doAdd();
        }
      });
    }

    container.querySelectorAll('[data-action="remove-player"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-idx'));
        st.players.splice(idx, 1);
        saveState(st);
        mount(container, st);
      });
    });

    const startBtn = container.querySelector('[data-action="start-tournament"]');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        startTournament(st);
        mount(container, st);
      });
    }

    const reshuffleBtn = container.querySelector('[data-action="reshuffle"]');
    if (reshuffleBtn) {
      reshuffleBtn.addEventListener('click', () => {
        startTournament(st);
        mount(container, st);
      });
    }

    const backBtn = container.querySelector('[data-action="back-to-setup"]');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        resetTournament(st);
        mount(container, st);
      });
    }

    container.querySelectorAll('[data-play-match]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const mId = btn.getAttribute('data-play-match');
        launchMatchOnBoard(st, mId);
      });
    });

    container.querySelectorAll('.sa-t-slot[data-match-id]').forEach((slotEl) => {
      slotEl.addEventListener('click', () => {
        const mId = slotEl.getAttribute('data-match-id');
        const player = slotEl.getAttribute('data-player');
        if (!player) return;
        setMatchWinner(st, mId, player);
        mount(container, st);
      });
    });
  }

  function init(targetId) {
    const container = typeof targetId === 'string'
      ? document.getElementById(targetId)
      : targetId;
    if (!container) return;
    const st = loadState();
    mount(container, st);
  }

  window.SADartTournament = {
    init: init,
    consumePendingMatchResult: consumePendingMatchResult,
    clearPendingMatch: clearPendingMatch,
    version: 'V53'
  };
})();
