export const PLAYER_NAMES = ['Red', 'Blue'];
export const PLAYER_COLORS = ['#ffaabf', '#93ddf9'];

const WIN_LINES = [];
for (let r = 0; r < 4; r++) WIN_LINES.push([r*4, r*4+1, r*4+2, r*4+3]);
for (let c = 0; c < 4; c++) WIN_LINES.push([c, c+4, c+8, c+12]);
WIN_LINES.push([0,5,10,15], [3,6,9,12]);

function freshState() {
  return {
    board: Array(16).fill(null).map(() => []),
    reserve: [
      [[1,2,3,4],[1,2,3,4],[1,2,3,4]],
      [[1,2,3,4],[1,2,3,4],[1,2,3,4]],
    ],
    current: 0,
    selected: null,
    gameOver: false,
    winner: null,
    winLine: null,
  };
}

function topOf(board, i) {
  const s = board[i];
  return s.length ? s[s.length - 1] : null;
}

function canPlace(board, size, cellIdx) {
  const t = topOf(board, cellIdx);
  return !t || size > t.size;
}

function checkWinner(board) {
  for (const line of WIN_LINES) {
    const tops = line.map(i => topOf(board, i));
    if (tops.every(t => t && t.player === tops[0].player))
      return { player: tops[0].player, line };
  }
  return null;
}

function createGame() {
  let s = $state(freshState());

  function newGame() {
    Object.assign(s, freshState());
  }

  function selectReserve(player, stackIdx) {
    if (s.gameOver || player !== s.current) return;
    const stack = s.reserve[player][stackIdx];
    if (!stack.length) return;
    const alreadySelected =
      s.selected?.type === 'reserve' &&
      s.selected.player === player &&
      s.selected.stackIdx === stackIdx;
    s.selected = alreadySelected
      ? null
      : { type: 'reserve', player, stackIdx, piece: { player, size: stack[stack.length - 1] } };
  }

  function clickCell(cellIdx) {
    if (s.gameOver) return;

    if (!s.selected) {
      const t = topOf(s.board, cellIdx);
      if (t && t.player === s.current) {
        s.selected = { type: 'board', boardCell: cellIdx, piece: t };
      }
      return;
    }

    if (s.selected.type === 'board' && s.selected.boardCell === cellIdx) {
      s.selected = null;
      return;
    }

    if (!canPlace(s.board, s.selected.piece.size, cellIdx)) {
      const t = topOf(s.board, cellIdx);
      if (t && t.player === s.current) {
        s.selected = { type: 'board', boardCell: cellIdx, piece: t };
      }
      return;
    }

    const board = s.board.map(stack => [...stack]);
    const reserve = s.reserve.map(p => p.map(stack => [...stack]));

    if (s.selected.type === 'reserve') {
      reserve[s.selected.player][s.selected.stackIdx].pop();
    } else {
      board[s.selected.boardCell].pop();
    }
    board[cellIdx].push(s.selected.piece);

    const win = checkWinner(board);
    if (win) {
      s.board = board;
      s.reserve = reserve;
      s.selected = null;
      s.gameOver = true;
      s.winner = win.player;
      s.winLine = win.line;
    } else {
      s.board = board;
      s.reserve = reserve;
      s.selected = null;
      s.current = 1 - s.current;
    }
  }

  return {
    get board() { return s.board; },
    get reserve() { return s.reserve; },
    get current() { return s.current; },
    get selected() { return s.selected; },
    get gameOver() { return s.gameOver; },
    get winner() { return s.winner; },
    get winLine() { return s.winLine; },
    get validTargets() {
      if (!s.selected) return new Set();
      const targets = new Set();
      for (let i = 0; i < 16; i++) {
        if (canPlace(s.board, s.selected.piece.size, i)) targets.add(i);
      }
      return targets;
    },
    newGame,
    selectReserve,
    clickCell,
  };
}

export const game = createGame();
