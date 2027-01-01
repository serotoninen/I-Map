// Schach-Trainingsbrett – Spiellogik über die lokale chess.js-Bibliothek.
// Alles läuft clientseitig, es wird keine Netzwerkanfrage gestellt.
import { Chess } from './vendor/chess.js';

const FILES = 'abcdefgh';
const GLYPH = {
  p: '♟', n: '♞', b: '♝', r: '♜', q: '♛', k: '♚'
};
const VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

let chess = new Chess();
let selected = null;      // Currently selected square, e.g. "e2"
let flipped = false;      // Board shown from black's perspective
let lastMove = null;      // Last move {from, to}

const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const moveListEl = document.getElementById('move-list');
const capturedWhiteEl = document.getElementById('captured-white');
const capturedBlackEl = document.getElementById('captured-black');
const materialNoteEl = document.getElementById('material-note');

document.getElementById('btn-new').addEventListener('click', startNewGame);
document.getElementById('btn-flip').addEventListener('click', () => { flipped = !flipped; render(); });
document.getElementById('btn-undo').addEventListener('click', undoMove);

boardEl.addEventListener('click', onSquareClick);

function startNewGame() {
  chess = new Chess();
  selected = null;
  lastMove = null;
  render();
}

function undoMove() {
  if (chess.history().length > 0) {
    chess.undo();
    selected = null;
    render();
  }
}

// ---------- Board rendering ----------

function squareName(row, col) {
  const file = FILES[flipped ? 7 - col : col];
  const rank = flipped ? row + 1 : 8 - row;
  return file + rank;
}

function render() {
  const board = chess.board(); // rows: [0] = rank 8 ... [7] = rank 1, cols: [0] = a
  boardEl.innerHTML = '';

  const legalTargets = selected ? legalTargetSet(selected) : new Set();
  const checkSquare = findCheckSquare();

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const sq = squareName(row, col);
      const piece = board[flipped ? 7 - row : row][flipped ? 7 - col : col];

      const cell = document.createElement('div');
      cell.className = 'square ' + (((row + col) % 2) === 1 ? 'dark' : 'light');
      cell.dataset.square = sq;

      // Coordinate labels: files along the bottom, ranks along the left.
      if (row === 7) {
        const lbl = document.createElement('span');
        lbl.className = 'sq-label file';
        lbl.textContent = FILES[flipped ? 7 - col : col];
        cell.appendChild(lbl);
      }
      if (col === 0) {
        const lbl = document.createElement('span');
        lbl.className = 'sq-label rank';
        lbl.textContent = String(flipped ? row + 1 : 8 - row);
        cell.appendChild(lbl);
      }

      if (lastMove && (lastMove.from === sq || lastMove.to === sq)) cell.classList.add('last-move');
      if (selected === sq) cell.classList.add('selected');
      if (checkSquare === sq) cell.classList.add('check');
      if (legalTargets.has(sq)) {
        const isCapture = legalTargets.get(sq);
        cell.classList.add(isCapture ? 'ring' : 'dot');
      }

      if (piece) {
        const span = document.createElement('span');
        span.className = 'piece ' + (piece.color === 'w' ? 'w' : 'b');
        span.textContent = GLYPH[piece.type];
        span.style.pointerEvents = 'none';
        cell.appendChild(span);
      }

      boardEl.appendChild(cell);
    }
  }

  renderSidePanel();
  renderStatus();
}

// Returns a Map: square -> true (capture) / false (quiet move)
function legalTargetSet(square) {
  const moves = chess.moves({ square, verbose: true });
  const map = new Map();
  for (const m of moves) {
    const isCapture = m.flags.includes('c') || m.flags.includes('e');
    map.set(m.to, isCapture);
  }
  return map;
}

function findCheckSquare() {
  if (!chess.inCheck()) return null;
  const kingColor = chess.turn();
  const board = chess.board();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (piece && piece.type === 'k' && piece.color === kingColor) {
        return FILES[c] + (8 - r);
      }
    }
  }
  return null;
}

// ---------- Interaction ----------

function onSquareClick(event) {
  const cell = event.target.closest('.square');
  if (!cell) return;
  const sq = cell.dataset.square;

  if (chess.isGameOver()) {
    selected = null;
    render();
    return;
  }

  const piece = pieceAt(sq);

  if (selected) {
    // A legal target was clicked -> perform the move.
    if (legalTargetSet(selected).has(sq)) {
      doMove(selected, sq);
      return;
    }
    // Clicked own piece -> reselect; anything else -> deselect.
    if (piece && piece.color === chess.turn()) {
      selected = sq;
    } else {
      selected = null;
    }
  } else if (piece && piece.color === chess.turn()) {
    selected = sq;
  }
  render();
}

function pieceAt(square) {
  const board = chess.board();
  const file = FILES.indexOf(square[0]);
  const rank = parseInt(square[1], 10);
  const row = 8 - rank;
  return board[row][file];
}

function doMove(from, to) {
  const move = { from, to };
  // Pawn reaching the last rank is promoted – standard: queen.
  const piece = pieceAt(from);
  if (piece && piece.type === 'p' && (to[1] === '8' || to[1] === '1')) {
    move.promotion = 'q';
  }
  const result = chess.move(move);
  if (result) {
    lastMove = { from: result.from, to: result.to };
    selected = null;
  }
  render();
}

// ---------- Side panel ----------

function renderSidePanel() {
  const history = chess.history({ verbose: true });

  // Captured pieces, derived from the history.
  const capturedBy = { w: [], b: [] }; // capturedBy[w] = black pieces taken by white
  for (const m of history) {
    if (m.captured) {
      capturedBy[m.color].push(m.captured);
    }
  }
  capturedWhiteEl.innerHTML = capturedBy.w
    .map((t) => `<span class="pb">${GLYPH[t]}</span>`).join('');
  capturedBlackEl.innerHTML = capturedBy.b
    .map((t) => `<span class="pw">${GLYPH[t]}</span>`).join('');

  const sum = (arr) => arr.reduce((acc, t) => acc + VALUE[t], 0);
  const diff = sum(capturedBy.w) - sum(capturedBy.b);
  materialNoteEl.textContent = diff === 0
    ? 'Materialgleichstand.'
    : `Material: ${diff > 0 ? 'Weiß hat +' : 'Schwarz hat +'}${Math.abs(diff)}.`;

  // Move list, two columns per number.
  if (history.length === 0) {
    moveListEl.innerHTML = '<li class="empty">Noch keine Züge gespielt.</li>';
    return;
  }
  const rows = [];
  for (let i = 0; i < history.length; i += 2) {
    const num = i / 2 + 1;
    const w = history[i];
    const b = history[i + 1];
    rows.push(`<li><span class="num">${num}.</span><span>${w.san}</span><span>${b ? b.san : ''}</span></li>`);
  }
  moveListEl.innerHTML = rows.join('');
}

function renderStatus() {
  let text;
  let cls = '';
  const side = chess.turn() === 'w' ? 'Weiß' : 'Schwarz';

  if (chess.isCheckmate()) {
    text = `Schachmatt! ${chess.turn() === 'w' ? 'Schwarz' : 'Weiß'} gewinnt.`;
    cls = 'win';
  } else if (chess.isStalemate()) {
    text = 'Patt – Partie unentschieden.';
    cls = 'warn';
  } else if (chess.isInsufficientMaterial()) {
    text = 'Ungenügendes Material – Unentschieden.';
    cls = 'warn';
  } else if (chess.isThreefoldRepetition()) {
    text = 'Dreifachbelebung – Unentschieden.';
    cls = 'warn';
  } else if (chess.isDrawByFiftyMoves()) {
    text = '50-Züge-Regel – Unentschieden.';
    cls = 'warn';
  } else if (chess.inCheck()) {
    text = `${side} am Zug – Schach!`;
    cls = 'warn';
  } else {
    text = `${side} am Zug`;
  }
  statusEl.textContent = text;
  statusEl.className = 'status ' + cls.trim();
}

render();
