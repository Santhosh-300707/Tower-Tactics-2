const canvas = document.querySelector("#battlefield");
const context = canvas.getContext("2d");
const mapRenderer = window.TowerTacticsMap.createRenderer("greenridge");
const towerTypeDefinitions = window.TowerTacticsTowerData.types;
const towerSystem = window.TowerTacticsTowers.createTowerSystem();
const introOverlay = document.querySelector("#intro-overlay");
const pauseOverlay = document.querySelector("#pause-overlay");
const startButton = document.querySelector("#start-button");
const gameStartButton = document.querySelector("#game-start-button");
const pauseButton = document.querySelector("#pause-button");
const speedButton = document.querySelector("#speed-button");
const speedLabel = document.querySelector("#speed-label");
const statusLabel = document.querySelector("#status");
const coinsLabel = document.querySelector("#coins");
const towerButtons = document.querySelectorAll(".tower-button");

const enemyTypeOrder = ["basic", "fast", "basic", "heavy", "fast", "basic", "heavy", "basic"];
const ENEMY_COUNT = enemyTypeOrder.length;
const SPAWN_INTERVAL = 1.35;
const gameState = {
  started: false,
  paused: false,
  finished: false,
  speed: 1,
  selectedTower: "archer",
  coins: 130,
  enemiesToSpawn: 0,
  spawnTimer: 0,
  escapedEnemies: 0,
  defeatedEnemies: 0,
  lastFrameTime: null
};
const enemySystem = window.TowerTacticsEnemies.createEnemySystem(mapRenderer.path, {
  onDefeated: handleEnemyDefeated
});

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
  context.clearRect(0, 0, width, height);
  mapRenderer.draw(context);
  enemySystem.draw(context);
  towerSystem.render(context);
}

function updateBattle(deltaSeconds) {
  if (!gameState.started || gameState.paused) return;
  const scaledDelta = deltaSeconds * gameState.speed;
  towerSystem.update(scaledDelta);

  if (gameState.enemiesToSpawn > 0) {
    gameState.spawnTimer -= scaledDelta;
    if (gameState.spawnTimer <= 0) {
      const enemyIndex = ENEMY_COUNT - gameState.enemiesToSpawn;
      const enemyType = enemyTypeOrder[enemyIndex];
      enemySystem.spawn(enemyType);
      gameState.enemiesToSpawn -= 1;
      gameState.spawnTimer = SPAWN_INTERVAL;
      statusLabel.textContent = `${enemyType.toUpperCase()} INBOUND · ${enemySystem.activeCount} ON ROAD`;
    }
  }

  gameState.escapedEnemies += enemySystem.update(scaledDelta);
  if (gameState.enemiesToSpawn === 0 && enemySystem.activeCount === 0) {
    statusLabel.textContent = `PATH CLEAR · ${gameState.escapedEnemies} ESCAPED · ${gameState.defeatedEnemies} DEFEATED`;
    gameState.finished = true;
    pauseButton.disabled = true;
  }
}

function animate(timestamp) {
  const elapsed = gameState.lastFrameTime === null ? 0 : (timestamp - gameState.lastFrameTime) / 1000;
  const deltaSeconds = Math.min(Math.max(elapsed, 0), 0.05);
  gameState.lastFrameTime = timestamp;
  updateBattle(deltaSeconds);
  drawBattlefield();
  if (gameState.started && !gameState.finished) requestAnimationFrame(animate);
}

function updateTowerSelection(selectedType) {
  gameState.selectedTower = selectedType;
  towerButtons.forEach((button) => {
    const selected = button.dataset.tower === selectedType;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  const towerName = towerTypeDefinitions[selectedType].name.toUpperCase();
  statusLabel.textContent = gameState.started
    ? `${towerName} SELECTED · READY`
    : `${towerName} SELECTED · AWAITING ORDERS`;
}

function initializeTowerPreviews() {
  towerButtons.forEach((button) => {
    const type = button.dataset.tower;
    const definition = towerTypeDefinitions[type];
    const preview = button.querySelector(".tower-preview");
    const previewContext = preview.getContext("2d");
    if (!previewContext) throw new Error(`Could not create the ${definition.name} preview canvas.`);

    button.querySelector("[data-tower-name]").textContent = definition.name;
    button.querySelector("[data-tower-cost]").textContent = String(definition.cost);
    towerSystem.renderPreview(previewContext, type, preview.width / 2, preview.height / 2, 0.72);
  });
}

function handleEnemyDefeated(enemy) {
  gameState.coins += enemy.reward;
  gameState.defeatedEnemies += 1;
  coinsLabel.textContent = String(gameState.coins);
  statusLabel.textContent = `${enemy.type.toUpperCase()} DEFEATED · +${enemy.reward} COINS`;
}

function startGame() {
  if (gameState.started) return;
  enemySystem.clear();
  gameState.started = true;
  gameState.paused = false;
  gameState.finished = false;
  gameState.enemiesToSpawn = ENEMY_COUNT;
  gameState.spawnTimer = 0.25;
  gameState.escapedEnemies = 0;
  gameState.defeatedEnemies = 0;
  gameState.lastFrameTime = null;
  introOverlay.classList.add("is-hidden");
  pauseOverlay.classList.add("is-hidden");
  pauseButton.disabled = false;
  pauseButton.children[0].textContent = "Ⅱ";
  pauseButton.children[1].textContent = "PAUSE";
  gameStartButton.children[0].textContent = "↻";
  gameStartButton.children[1].textContent = "RESTART";
  statusLabel.textContent = "FIELD ACTIVE · LEVEL 1 / 5";
  requestAnimationFrame(animate);
}

function resetGame() {
  gameState.started = false;
  gameState.paused = false;
  gameState.finished = false;
  gameState.speed = 1;
  gameState.coins = 130;
  gameState.enemiesToSpawn = 0;
  gameState.spawnTimer = 0;
  gameState.escapedEnemies = 0;
  gameState.defeatedEnemies = 0;
  gameState.lastFrameTime = null;
  enemySystem.clear();
  towerSystem.clear();
  coinsLabel.textContent = String(gameState.coins);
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
  drawBattlefield();
}

function togglePause() {
  if (!gameState.started || gameState.finished) return;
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
initializeTowerPreviews();
drawBattlefield();
