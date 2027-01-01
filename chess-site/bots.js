// Bote für das Schach-Trainingsbrett.
// Engine: Stockfish.js (nmrugg/stockfish.js, GPLv3) in einem Web Worker – läuft lokal.
// Elo-Stufen werden über UCI_LimitStrength / UCI_Elo begrenzt; die Verhaltensweisen
// werden durch Nachbereitung der Top-Züge mit chess.js entschieden.
import { Chess } from './vendor/chess.js';

const VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

export const BEHAVIORS = ['aggressiv', 'defensiv', 'ausgeglichen', 'chaotisch'];
export const ELO_LEVELS = [500, 800, 1000, 1300];

// Shallow search depths – leistungsschonend, genug für die jeweiligen Elo-Stufen.
const ELO_DEPTH = { 500: 2, 800: 3, 1000: 4, 1300: 5 };

export function randomBehavior() {
  return BEHAVIORS[Math.floor(Math.random() * BEHAVIORS.length)];
}

// ---------------------------------------------------------------- Worker-Management
let worker = null;
let engineReady = false;
let infoLines = [];
let bestMoveResolve = null;
let workerFactory = () => new Worker(new URL('./vendor/stockfish.js', import.meta.url));

/** Nur für Tests: Worker-Factory ersetzen. */
export function __setWorkerFactory(fn) {
  workerFactory = fn;
}

function ensureWorker() {
  if (worker) return worker;
  worker = workerFactory();
  worker.onmessage = (e) => {
    const line = String(e.data ?? '');
    if (line.startsWith('info')) {
      infoLines.push(line);
      return;
    }
    if (line === 'uciok') {
      engineReady = true;
      return;
    }
    if (line.startsWith('bestmove')) {
      const m = /bestmove (\S+)/.exec(line);
      const resolve = bestMoveResolve;
      bestMoveResolve = null;
      if (resolve) resolve(m ? m[1] : null);
    }
  };
  return worker;
}

function send(cmd) {
  if (worker) worker.postMessage(cmd);
}

async function waitReady(timeoutMs = 15000) {
  if (engineReady) return;
  const start = Date.now();
  while (!engineReady) {
    if (Date.now() - start > timeoutMs) throw new Error('Engine-Timeout');
    await new Promise((r) => setTimeout(r, 50));
  }
}

// UCI-Info-Zeilen der aktuellen Suche parsen -> Top-Züge mit Bewertung.
function parseCandidates() {
  const byPv = new Map();
  for (const line of infoLines) {
    const mp = /multipv (\d+)/.exec(line);
    const pv = / pv ([a-h][1-8][a-h][1-8][qrbn]?)/.exec(line);
    const sc = /score (cp|mate) (-?\d+)/.exec(line);
    if (!mp || !pv) continue;
    const idx = parseInt(mp[1], 10);
    const uci = pv[1];
    if (!byPv.has(idx)) {
      byPv.set(idx, { uci, score: sc ? parseInt(sc[2], 10) : 0 });
    }
  }
  return [...byPv.entries()].sort((a, b) => a[0] - b[0]).map(([, v]) => v);
}

function opponentBestCapture(ch) {
  let best = 0;
  for (const om of ch.moves({ verbose: true })) {
    if (om.captured) best = Math.max(best, VALUE[om.captured] ?? 1);
  }
  return best;
}

// Einzelnen Kandidaten-Zug nachbereiten: Schenkt er? Schlägt er? Ist er sicher?
function analyze(fen, uci) {
  try {
    const ch = new Chess(fen);
    const mv = ch.move(uci);
    if (!mv) return null;
    const gain = mv.captured ? (VALUE[mv.captured] ?? 1) : 0;
    return {
      uci,
      check: ch.inCheck(),
      capture: !!mv.captured,
      safety: gain - opponentBestCapture(ch),
    };
  } catch {
    return null;
  }
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Wählt aus den Engine-Kandidaten den Zug gemäß Verhaltensstil.
 * Offen für Tests – reine Funktion, kein Worker nötig.
 */
export function chooseMove(fen, candidates, behavior, legalUci, elo) {
  const analyzed = [];
  for (const c of candidates) {
    const a = analyze(fen, c.uci);
    if (a) analyzed.push({ ...a, score: c.score });
  }
  const top = analyzed.slice(0, 3);
  const roll = Math.random();

  // Elo 500: fast wahllos; Elo 800: gelegentliche Zufallszüge.
  if (elo <= 500 && (behavior === 'chaotisch' || roll < 0.6)) {
    return pickRandom(legalUci);
  }
  if (elo <= 800 && behavior !== 'chaotisch' && roll < 0.25 && top.length > 1) {
    return pickRandom(top.map((t) => t.uci));
  }

  if (behavior === 'chaotisch') {
    // Zunächst meist wahllos aus allen legalen Zügen, gelegentlich ein Top-Zug.
    if (Math.random() < 0.6) return pickRandom(legalUci);
    return top.length ? pickRandom(top.map((t) => t.uci)) : pickRandom(legalUci);
  }
  if (behavior === 'aggressiv') {
    // Angriff priorisieren: Schach + Schlag, dann Sicherheit, dann Bewertung.
    const scored = analyzed.map((a) => ({ ...a, atk: (a.check ? 3 : 0) + (a.capture ? 1 : 0) }));
    scored.sort((a, b) => b.atk - a.atk || b.safety - a.safety);
    return scored[0].uci;
  }
  if (behavior === 'defensiv') {
    // Material halten: höchste Sicherheitsbilanz, dann Bewertung.
    const sorted = [...analyzed].sort((a, b) => b.safety - a.safety || b.score - a.score);
    return sorted[0].uci;
  }
  // ausgeglichen: beste Engine-Bewertung.
  const best = [...analyzed].sort((a, b) => b.score - a.score);
  return best[0] ? best[0].uci : legalUci[0] ?? null;
}

/**
 * Berechnet den Zug des Bots für die gegebene FEN.
 * Wählt Engine-Top-Züge, zieht den gewählten Elo-Stufe und Verhaltensstil ab.
 */
export async function getBotMove(fen, opts = {}) {
  const elo = opts.elo ?? 1000;
  const behavior = opts.behavior ?? 'ausgeglichen';

  const legalUci = new Chess(fen)
    .moves({ verbose: true })
    .map((m) => m.from + m.to + (m.promotion ? m.promotion : ''));

  const w = ensureWorker();
  await waitReady();

  infoLines = [];
  send('uci');
  send('setoption name UCI_LimitStrength value true');
  send(`setoption name UCI_Elo value ${elo}`);
  send('setoption name MultiPV value 5');
  send('ucinewgame');
  send('isready');
  send(`position fen ${fen}`);
  send(`go depth ${ELO_DEPTH[elo] ?? 4}`);

  const best = await Promise.race([
    new Promise((resolve) => {
      bestMoveResolve = resolve;
    }),
    new Promise((_, reject) => setTimeout(() => reject(new Error('Bot-Timeout')), 15000)),
  ]).catch(() => null);

  const candidates = parseCandidates();
  if (!candidates.length) return pickRandom(legalUci);

  return chooseMove(fen, candidates, behavior, legalUci, elo) ?? best ?? pickRandom(legalUci);
}
