let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = '🤖';
let gameActive = true;

const winningConditions = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6],
];

function makeMove(index) {
  if (board[index] !== '' || !gameActive) return;

  board[index] = currentPlayer;
  document.getElementById(`cell-${index}`).textContent = currentPlayer;

  checkForWinner();

  if (gameActive) {
    currentPlayer = currentPlayer === '🤖' ? '💀' : '🤖';
    document.getElementById('status').textContent =
      `Player ${currentPlayer}'s Turn`;
  }
}

function checkForWinner() {
  for (let [a,b,c] of winningConditions) {
    if (board[a] && board[a] === board[b] && board[b] === board[c]) {
      document.getElementById('status').textContent =
        `Player ${currentPlayer} Wins! 🎉`;
      gameActive = false;
      highlightWinningCells(a,b,c);
      return;
    }
  }

  if (!board.includes('')) {
    document.getElementById('status').textContent = `It's a Draw 🤝`;
    gameActive = false;
  }
}

function highlightWinningCells(a,b,c) {
  document.getElementById(`cell-${a}`).classList.add('winning');
  document.getElementById(`cell-${b}`).classList.add('winning');
  document.getElementById(`cell-${c}`).classList.add('winning');
}

function resetGame() {
  board = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = '🤖';
  gameActive = true;

  document.getElementById('status').textContent =
    `Player ${currentPlayer}'s Turn`;

  document.querySelectorAll('.cell').forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('winning');
  });
}


