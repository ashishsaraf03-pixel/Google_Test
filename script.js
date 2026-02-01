const BOARD_SIZE = 10;
const MINE_COUNT = 10;

let board = [];
let mines = [];
let revealedCount = 0;
let isGameOver = false;
let timerInterval;
let seconds = 0;

const boardElement = document.getElementById('board');
const mineCountElement = document.getElementById('mine-count');
const timerElement = document.getElementById('timer');
const resetButton = document.getElementById('reset-button');

function initGame() {
    board = [];
    mines = [];
    revealedCount = 0;
    isGameOver = false;
    seconds = 0;
    clearInterval(timerInterval);
    timerElement.textContent = 'Time: 0';
    mineCountElement.textContent = `Mines: ${MINE_COUNT}`;
    resetButton.textContent = '😊';
    boardElement.innerHTML = '';

    // Initialize board array
    for (let r = 0; r < BOARD_SIZE; r++) {
        board[r] = [];
        for (let c = 0; c < BOARD_SIZE; c++) {
            board[r][c] = {
                r,
                c,
                isMine: false,
                isRevealed: false,
                isFlagged: false,
                neighborMines: 0
            };
            const cellElement = document.createElement('div');
            cellElement.classList.add('cell');
            cellElement.dataset.r = r;
            cellElement.dataset.c = c;
            boardElement.appendChild(cellElement);
        }
    }

    // Add event listeners
    const cellElements = document.querySelectorAll('.cell');
    cellElements.forEach(cell => {
        cell.addEventListener('click', handleLeftClick);
        cell.addEventListener('contextmenu', handleRightClick);
    });
}

function handleLeftClick(e) {
    if (isGameOver) return;
    const r = parseInt(e.target.dataset.r);
    const c = parseInt(e.target.dataset.c);
    const cell = board[r][c];

    if (cell.isFlagged || cell.isRevealed) return;

    if (revealedCount === 0) {
        placeMines(r, c);
        calculateNeighborMines();
        startTimer();
    }

    revealCell(r, c);
}

function placeMines(initialR, initialC) {
    let placedMines = 0;
    while (placedMines < MINE_COUNT) {
        const r = Math.floor(Math.random() * BOARD_SIZE);
        const c = Math.floor(Math.random() * BOARD_SIZE);
        // Ensure mine is not on the first clicked cell
        if (!board[r][c].isMine && (r !== initialR || c !== initialC)) {
            board[r][c].isMine = true;
            mines.push(board[r][c]);
            placedMines++;
        }
    }
}

function calculateNeighborMines() {
    for (let r = 0; r < BOARD_SIZE; r++) {
        for (let c = 0; c < BOARD_SIZE; c++) {
            if (!board[r][c].isMine) {
                board[r][c].neighborMines = countNeighborMines(r, c);
            }
        }
    }
}

function handleRightClick(e) {
    e.preventDefault();
    if (isGameOver) return;
    const r = parseInt(e.target.dataset.r);
    const c = parseInt(e.target.dataset.c);
    const cell = board[r][c];

    if (cell.isRevealed) return;

    cell.isFlagged = !cell.isFlagged;
    const cellElement = getCellElement(r, c);
    if (cell.isFlagged) {
        cellElement.classList.add('flagged');
    } else {
        cellElement.classList.remove('flagged');
    }

    updateMineCount();
}

function getCellElement(r, c) {
    return document.querySelector(`.cell[data-r="${r}"][data-c="${c}"]`);
}

function startTimer() {
    timerInterval = setInterval(() => {
        seconds++;
        timerElement.textContent = `Time: ${seconds}`;
    }, 1000);
}

function updateMineCount() {
    const flaggedCount = board.flat().filter(c => c.isFlagged).length;
    mineCountElement.textContent = `Mines: ${MINE_COUNT - flaggedCount}`;
}

function revealCell(r, c) {
    const cell = board[r][c];
    if (cell.isRevealed || cell.isFlagged) return;

    cell.isRevealed = true;
    revealedCount++;
    const cellElement = getCellElement(r, c);
    cellElement.classList.add('revealed');

    if (cell.isMine) {
        gameOver(false);
        return;
    }

    if (cell.neighborMines > 0) {
        cellElement.textContent = cell.neighborMines;
        cellElement.classList.add(`n${cell.neighborMines}`);
    } else {
        // Recursive reveal
        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                const nr = r + dr;
                const nc = c + dc;
                if (nr >= 0 && nr < BOARD_SIZE && nc >= 0 && nc < BOARD_SIZE) {
                    revealCell(nr, nc);
                }
            }
        }
    }

    if (revealedCount === BOARD_SIZE * BOARD_SIZE - MINE_COUNT) {
        gameOver(true);
    }
}

function gameOver(isWin) {
    isGameOver = true;
    clearInterval(timerInterval);
    resetButton.textContent = isWin ? '😎' : '😵';

    if (!isWin) {
        mines.forEach(mine => {
            const mineElement = getCellElement(mine.r, mine.c);
            mineElement.classList.add('mine');
            mineElement.textContent = '💣';
        });
    } else {
        mineCountElement.textContent = 'Mines: 0';
    }
}

function countNeighborMines(r, c) {
    let count = 0;
    for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < BOARD_SIZE && nc >= 0 && nc < BOARD_SIZE) {
                if (board[nr][nc].isMine) count++;
            }
        }
    }
    return count;
}

resetButton.addEventListener('click', initGame);

initGame();
