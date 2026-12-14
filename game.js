const canvas = document.querySelector("#battlefield");
const context = canvas.getContext("2d");
const mapRenderer = window.TowerTacticsMap.createRenderer(context, "greenridge");
const introOverlay = document.querySelector("#intro-overlay");
const pauseOverlay = document.querySelector("#pause-overlay");
const startButton = document.querySelector("#start-button");
const gameStartButton = document.querySelector("#game-start-button");
const pauseButton = document.querySelector("#pause-button");
const speedButton = document.querySelector("#speed-button");
const speedLabel = document.querySelector("#speed-label");
const statusLabel = document.querySelector("#status");
const towerButtons = document.querySelectorAll(".tower-button");

const gameState = {
  started: false,
  paused: false,
  speed: 1,
  selectedTower: "archer"
};

function drawBattlefield() {
  const { width, height } = mapRenderer.map;
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const backingWidth = Math.round(width * pixelRatio);
  const backingHeight = Math.round(height * pixelRatio);
  if (canvas.width !== backingWidth || canvas.height !== backingHeight) {
    canvas.width = backingWidth;
    canvas.height = backingHeight;
  }

  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  mapRenderer.draw();
}

function updateTowerSelection(selectedType) {
  gameState.selectedTower = selectedType;
  towerButtons.forEach((button) => {
    const selected = button.dataset.tower === selectedType;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  const towerName = selectedType === "archer" ? "ARCHER" : "CANNON";
  statusLabel.textContent = gameState.started
    ? `${towerName} SELECTED · READY`
    : `${towerName} SELECTED · AWAITING ORDERS`;
}

function startGame() {
  gameState.started = true;
  gameState.paused = false;
  introOverlay.classList.add("is-hidden");
  pauseOverlay.classList.add("is-hidden");
  pauseButton.disabled = false;
  pauseButton.children[0].textContent = "Ⅱ";
  pauseButton.children[1].textContent = "PAUSE";
  gameStartButton.children[0].textContent = "↻";
  gameStartButton.children[1].textContent = "RESTART";
  statusLabel.textContent = "FIELD ACTIVE · LEVEL 1 / 5";
}

function resetGame() {
  gameState.started = false;
  gameState.paused = false;
  gameState.speed = 1;
  gameStartButton.children[0].textContent = "▶";
  gameStartButton.children[1].textContent = "START GAME";
  pauseButton.children[0].textContent = "Ⅱ";
  pauseButton.children[1].textContent = "PAUSE";
  pauseButton.disabled = true;
  speedLabel.textContent = "1× SPEED";
  speedButton.setAttribute("aria-label", "Game speed: 1x");
  pauseOverlay.classList.add("is-hidden");
  introOverlay.classList.remove("is-hidden");
  updateTowerSelection("archer");
  statusLabel.textContent = "OUTPOST SECURE · AWAITING ORDERS";
}

function togglePause() {
  if (!gameState.started) return;
  gameState.paused = !gameState.paused;
  pauseOverlay.classList.toggle("is-hidden", !gameState.paused);
  pauseButton.children[0].textContent = gameState.paused ? "▶" : "Ⅱ";
  pauseButton.children[1].textContent = gameState.paused ? "RESUME" : "PAUSE";
  statusLabel.textContent = gameState.paused
    ? "FIELD PAUSED · DEFENSES ON HOLD"
    : "FIELD ACTIVE · LEVEL 1 / 5";
}

function toggleSpeed() {
  gameState.speed = gameState.speed === 1 ? 2 : 1;
  speedLabel.textContent = `${gameState.speed}× SPEED`;
  speedButton.setAttribute("aria-label", `Game speed: ${gameState.speed}x`);
  statusLabel.textContent = `GAME SPEED SET TO ${gameState.speed}×`;
}

startButton.addEventListener("click", startGame);
gameStartButton.addEventListener("click", () => {
  if (gameState.started) resetGame();
  else startGame();
});
pauseButton.addEventListener("click", togglePause);
speedButton.addEventListener("click", toggleSpeed);
towerButtons.forEach((button) => {
  button.addEventListener("click", () => updateTowerSelection(button.dataset.tower));
});

window.addEventListener("resize", drawBattlefield);
drawBattlefield();
