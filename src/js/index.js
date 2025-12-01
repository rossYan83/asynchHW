// let count = 0;

// const intervalId = setInterval(() => {
//   count++;
//   alert(`Повідомлення №${count}`);

//   if (count === 5) {
//     clearInterval(intervalId);
//     alert("Інтервал зупинено.");
//   }
// }, 1000);



let growing = true;
let size = 50;

setInterval(() => {
  if (growing) {
    size += 5;
    if (size >= 120) growing = false;
  } else {
    size -= 5;
    if (size <= 50) growing = true;
  }
  const ball = document.querySelector('.ball');
  ball.style.width = size + "px";
  ball.style.height = size + "px";
}, 100);

let score = 0;
let timeLeft = 30;
let gameInterval = null;
let timerInterval = null;
let isGameActive = false



const scoreEl = document.getElementById('score');
const timerEl = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const gameArea = document.getElementById('gameArea');
const gameOver = document.getElementById('gameOver');
const finalScoreEl = document.getElementById('finalScore');

function createBall() {
  const existingBall = document.querySelector('.ball');
  if (existingBall) {
    existingBall.remove();
  }

  const ball = document.createElement('div');
  ball.className = 'ball';

  const maxX = gameArea.clientWidth - 50;
  const maxY = gameArea.clientHeight - 50;

  ball.style.left = Math.random() * maxX + 'px';
  ball.style.top = Math.random() * maxY + 'px';

  ball.addEventListener('click', () => {
    if (!isGameActive) return;
    score++;
    scoreEl.textContent = score;
    createBall();
  });

  gameArea.appendChild(ball);
}


function startGame() {
  score = 0;
  timeLeft = 30;
  isGameActive = true;

  scoreEl.textContent = score;
  timerEl.textContent = timeLeft;
  startBtn.style.display = 'none';
  gameOver.style.display = 'none';

  createBall();
  gameInterval = setInterval(createBall, 1500);

  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  isGameActive = false;
  clearInterval(gameInterval);
  clearInterval(timerInterval);

  const ball = document.querySelector('.ball');
  if (ball) ball.remove();

  finalScoreEl.textContent = score;
  gameOver.style.display = 'block';
  startBtn.style.display = 'inline-block';
}
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);




