const board = document.getElementById("game-board");
const scoreDisplay = document.getElementById("score");
const stepsDisplay = document.getElementById("steps");

const symbols = ['▲', '◆', '●', '■', '✦', '✚', '☀', '☯'];
let cards = [];
let flipped = [];
let lockBoard = false;
let score = 0;
let steps = 0;
let matchedPairs = 0;

function shuffle(array) {
    return array.concat(array).sort(() => 0.5 - Math.random());
}

function startGame() {
    board.innerHTML = "";
    flipped = [];
    lockBoard = false;
    score = 0;
    steps = 0;
    matchedPairs = 0;
    updateDisplay();

    cards = shuffle(symbols);
    cards.forEach((symbol) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.symbol = symbol;
        card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">?</div>
        <div class="card-back">${symbol}</div>
      </div>
    `;
        card.addEventListener("click", () => flipCard(card));
        board.appendChild(card);
    });
}

function flipCard(card) {
    if (lockBoard || card.classList.contains("flipped") || flipped.includes(card)) return;

    card.classList.add("flipped");
    flipped.push(card);

    if (flipped.length === 2) {
        steps++;
        updateDisplay();
        lockBoard = true;
        const [first, second] = flipped;
        const isMatch = first.dataset.symbol === second.dataset.symbol;

        setTimeout(() => {
            if (isMatch) {
                score += 10;
                matchedPairs++;
                checkWin();
            } else {
                first.classList.remove("flipped");
                second.classList.remove("flipped");
            }
            flipped = [];
            lockBoard = false;
            updateDisplay();
        }, 800);
    }
}

function updateDisplay() {
    scoreDisplay.textContent = `Score: ${score}`;
    stepsDisplay.textContent = `Steps: ${steps}`;
}

function checkWin() {
    if (matchedPairs === symbols.length) {
        setTimeout(() => {
            alert(`🎉 You matched all cards in ${steps} steps! Score: ${score}`);
        }, 500);
    }
}

startGame();