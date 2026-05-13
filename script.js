const leftGrid = document.getElementById('left');
const rightGrid = document.getElementById('right');

let leftWidth = 50;
let rightWidth = 50;

let gameOver = false;

document.addEventListener('keydown', (e) => {

    // Prevent holding key spam
    if (e.repeat) return;

    if (gameOver && (e.key === 'y' || e.key === 'Y')) {
        resetGame();
        return;
    }

    if (gameOver) return;

    if (e.key === 'w' || e.key === 'W') {

        if (leftWidth < 100 && rightWidth > 0) {
            leftWidth += 1;
            rightWidth -= 1;
        }
    }

    if (e.key === 'ArrowUp') {

        if (rightWidth < 100 && leftWidth > 0) {
            rightWidth += 1;
            leftWidth -= 1;
        }
    }

    updateGrid();

    if (leftWidth === 100) {
        showWinner('LEFT PLAYER WINS 🏆');
    }

    if (rightWidth === 100) {
        showWinner('RIGHT PLAYER WINS 🏆');
    }
});

function updateGrid() {
    leftGrid.style.width = leftWidth + '%';
    rightGrid.style.width = rightWidth + '%';
}

function showWinner(message) {

    gameOver = true;

    document.body.innerHTML = `
        <div style="
            width:100vw;
            height:100vh;
            display:flex;
            flex-direction:column;
            justify-content:center;
            align-items:center;
            background:rgb(35, 33, 33);
            color:white;
            font-family:Arial;
        ">
            <h1>${message}</h1>
            <p>Do you want to try again? (y)</p>
        </div>
    `;
}

function resetGame() {

    leftWidth = 50;
    rightWidth = 50;
    gameOver = false;

    location.reload();
}