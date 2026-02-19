const arena = document.getElementById("arena");
const scoreEl = document.getElementById("score");
const fishCountEl = document.getElementById("fish-count");
const mouseCountEl = document.getElementById("mouse-count");
const timeEl = document.getElementById("time-left");
const messageEl = document.getElementById("message");
const startBtn = document.getElementById("start-btn");

const GAME_TIME = 30;
const SPAWN_INTERVAL_MS = 750;
const FISH_POINTS = 10;
const MOUSE_POINTS = 15;

let score = 0;
let fishCaught = 0;
let miceCaught = 0;
let timeLeft = GAME_TIME;
let spawnTimer;
let clockTimer;
let gameRunning = false;

function randomInRange(min, max) {
  return Math.random() * (max - min) + min;
}

function spawnTarget() {
  const target = document.createElement("button");
  const isFish = Math.random() < 0.55;

  target.type = "button";
  target.className = `target ${isFish ? "fish" : "mouse"}`;
  target.textContent = isFish ? "🐟" : "🐭";

  const areaWidth = arena.clientWidth - 48;
  const areaHeight = arena.clientHeight - 48;
  target.style.left = `${randomInRange(0, areaWidth)}px`;
  target.style.top = `${randomInRange(0, areaHeight)}px`;

  target.addEventListener("click", () => {
    if (!gameRunning) {
      return;
    }

    if (isFish) {
      fishCaught += 1;
      score += FISH_POINTS;
    } else {
      miceCaught += 1;
      score += MOUSE_POINTS;
    }

    updateHud();
    target.remove();
  });

  arena.appendChild(target);

  setTimeout(() => {
    target.remove();
  }, randomInRange(1300, 2300));
}

function clearTargets() {
  arena.querySelectorAll(".target").forEach((item) => item.remove());
}

function updateHud() {
  scoreEl.textContent = String(score);
  fishCountEl.textContent = String(fishCaught);
  mouseCountEl.textContent = String(miceCaught);
  timeEl.textContent = String(timeLeft);
}

function endGame() {
  gameRunning = false;
  clearInterval(spawnTimer);
  clearInterval(clockTimer);
  startBtn.disabled = false;

  clearTargets();
  messageEl.textContent = `Time's up! Final score: ${score} (Fish: ${fishCaught}, Mice: ${miceCaught})`;
}

function startGame() {
  score = 0;
  fishCaught = 0;
  miceCaught = 0;
  timeLeft = GAME_TIME;
  gameRunning = true;

  startBtn.disabled = true;
  messageEl.textContent = "Catch everything you can!";
  clearTargets();
  updateHud();

  spawnTarget();
  spawnTimer = setInterval(spawnTarget, SPAWN_INTERVAL_MS);

  clockTimer = setInterval(() => {
    timeLeft -= 1;
    updateHud();

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

startBtn.addEventListener("click", startGame);
updateHud();
