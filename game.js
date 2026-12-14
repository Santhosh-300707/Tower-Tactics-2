const canvas = document.querySelector("#battlefield");
const context = canvas.getContext("2d");
const mapRenderer = window.TowerTacticsMap.createRenderer("greenridge");
const towerTypeDefinitions = window.TowerTacticsTowerData.types;
const towerSystem = window.TowerTacticsTowers.createTowerSystem();
const placementSystem = window.TowerTacticsPlacement.createPlacementSystem(
  mapRenderer.map,
  mapRenderer.path,
  towerSystem,
  towerTypeDefinitions
);
const introOverlay = document.querySelector("#intro-overlay");
const pauseOverlay = document.querySelector("#pause-overlay");
const startButton = document.querySelector("#start-button");
const gameStartButton = document.querySelector("#game-start-button");
const pauseButton = document.querySelector("#pause-button");
const speedButton = document.querySelector("#speed-button");
const speedLabel = document.querySelector("#speed-label");
const statusLabel = document.querySelector("#status");
const coinsLabel = document.querySelector("#coins");
const livesLabel = document.querySelector("#lives");
const towerInfoName = document.querySelector("#tower-info-name");
const towerInfoStats = document.querySelector("#tower-info-stats");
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
  selectedTowerId: null,
  pointer: null,
  coins: 130,
  lives: 20,
  enemiesToSpawn: 0,
  spawnTimer: 0,
  escapedEnemies: 0,
  defeatedEnemies: 0,
  lastFrameTime: null
};
const enemySystem = window.TowerTacticsEnemies.createEnemySystem(mapRenderer.path, {
  onDefeated: handleEnemyDefeated
});
const combatSystem = window.TowerTacticsCombat.createCombatSystem(towerSystem, enemySystem);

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
  combatSystem.draw(context);
  drawSelectedTower();
  drawPlacementPreview();
}

function drawSelectedTower() {
  if (!gameState.selectedTowerId) return;
  const tower = towerSystem.getTowers().find((item) => item.id === gameState.selectedTowerId);
  if (!tower) return;

  context.beginPath();
  context.arc(tower.position.x, tower.position.y, tower.attackRange, 0, Math.PI * 2);
  context.fillStyle = "rgba(238, 216, 125, .06)";
  context.fill();
  context.strokeStyle = "rgba(238, 216, 125, .72)";
  context.setLineDash([6, 8]);
  context.lineWidth = 2;
  context.stroke();
  context.setLineDash([]);

  context.beginPath();
  context.arc(tower.position.x, tower.position.y, tower.radius + 5, 0, Math.PI * 2);
  context.strokeStyle = "#f0d47a";
  context.lineWidth = 3;
  context.stroke();
}

function drawPlacementPreview() {
  if (!gameState.started || gameState.paused || gameState.finished || !gameState.selectedTower || !gameState.pointer) return;
  const preview = placementSystem.preview(
    gameState.selectedTower,
    gameState.pointer.x,
    gameState.pointer.y,
    gameState.coins
  );
  const definition = towerTypeDefinitions[gameState.selectedTower];
  const color = preview.valid ? "#98df9a" : "#f18474";

  context.save();
  context.beginPath();
  context.arc(preview.position.x, preview.position.y, preview.range, 0, Math.PI * 2);
  context.fillStyle = preview.valid ? "rgba(123, 224, 152, .08)" : "rgba(241, 132, 116, .08)";
  context.fill();
  context.strokeStyle = preview.valid ? "rgba(123, 224, 152, .48)" : "rgba(241, 132, 116, .48)";
  context.setLineDash([7, 9]);
  context.lineWidth = 2;
  context.stroke();
  context.setLineDash([]);
  context.beginPath();
  context.arc(preview.position.x, preview.position.y, definition.placementRadius + 6, 0, Math.PI * 2);
  context.fillStyle = preview.valid ? "rgba(123, 224, 152, .15)" : "rgba(241, 132, 116, .15)";
  context.fill();
  context.strokeStyle = color;
  context.lineWidth = 2;
  context.stroke();
  towerSystem.renderPreview(context, gameState.selectedTower, preview.position.x, preview.position.y, 1, 0.6);
  context.restore();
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

  const escapedThisUpdate = enemySystem.update(scaledDelta);
  gameState.escapedEnemies += escapedThisUpdate;
  combatSystem.update(scaledDelta);
  if (escapedThisUpdate > 0) {
    gameState.lives = Math.max(0, gameState.lives - escapedThisUpdate);
    livesLabel.textContent = String(gameState.lives);
    statusLabel.textContent = `${escapedThisUpdate} ${escapedThisUpdate === 1 ? "ENEMY" : "ENEMIES"} ESCAPED · ${gameState.lives} LIVES REMAINING`;
  }
  if (
    gameState.enemiesToSpawn === 0 &&
    enemySystem.activeCount === 0 &&
    enemySystem.visualEffectCount === 0 &&
    combatSystem.projectileCount === 0 &&
    combatSystem.impactCount === 0
  ) {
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
  gameState.selectedTowerId = null;
  towerButtons.forEach((button) => {
    const selected = button.dataset.tower === selectedType;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  updateTowerInfo(towerTypeDefinitions[selectedType]);
  const towerName = towerTypeDefinitions[selectedType].name.toUpperCase();
  statusLabel.textContent = gameState.started
    ? `${towerName} SELECTED · READY`
    : `${towerName} SELECTED · AWAITING ORDERS`;
  drawBattlefield();
}

function updateTowerInfo(tower) {
  towerInfoName.textContent = tower.name;
  towerInfoStats.textContent =
    `Damage ${tower.damage} · Range ${tower.attackRange} · Attack ${tower.attackSpeed}/s · Level ${tower.upgradeLevel || 1}`;
}

function setSelectedTowerId(towerId) {
  const tower = towerSystem.getTowers().find((item) => item.id === towerId);
  if (!tower) return;

  if (gameState.selectedTowerId === towerId) {
    gameState.selectedTowerId = null;
    gameState.selectedTower = null;
    towerButtons.forEach((button) => {
      button.classList.remove("selected");
      button.setAttribute("aria-pressed", "false");
    });
    towerInfoName.textContent = "No tower selected";
    towerInfoStats.textContent = "Choose a tower to view its stats.";
    statusLabel.textContent = "TOWER DESELECTED · SELECT A TOWER TO BUILD";
  } else {
    gameState.selectedTowerId = tower.id;
    gameState.selectedTower = null;
    towerButtons.forEach((button) => {
      button.classList.remove("selected");
      button.setAttribute("aria-pressed", "false");
    });
    updateTowerInfo(tower);
    statusLabel.textContent = `${tower.name.toUpperCase()} SELECTED · LV ${tower.upgradeLevel}`;
  }
  drawBattlefield();
}

function canvasPosition(event) {
  const bounds = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - bounds.left) * (mapRenderer.map.width / bounds.width),
    y: (event.clientY - bounds.top) * (mapRenderer.map.height / bounds.height)
  };
}

function handleBattlefieldPointerDown(event) {
  if (!gameState.started || gameState.paused || gameState.finished) return;
  if (event.button !== 0 || !event.isPrimary) return;
  event.preventDefault();
  const point = canvasPosition(event);
  gameState.pointer = point;

  const tower = towerSystem.getTowers().find((item) => {
    return Math.hypot(item.position.x - point.x, item.position.y - point.y) <= item.radius + 10;
  });
  if (tower) {
    setSelectedTowerId(tower.id);
    return;
  }
  if (!gameState.selectedTower) {
    statusLabel.textContent = "SELECT A TOWER BEFORE PLACING";
    drawBattlefield();
    return;
  }

  const result = placementSystem.place(gameState.selectedTower, point.x, point.y, gameState.coins);
  if (!result.placed) {
    const messages = {
      "outside-build-zone": "PLACE TOWERS INSIDE A BUILD ZONE",
      "outside-battlefield": "THAT POSITION IS OUTSIDE THE BATTLEFIELD",
      road: "TOWERS CANNOT BLOCK THE ENEMY ROAD",
      occupied: "THAT SPACE IS ALREADY OCCUPIED",
      "insufficient-coins": "NOT ENOUGH COINS FOR THIS TOWER"
    };
    statusLabel.textContent = messages[result.reason] || "CANNOT PLACE TOWER HERE";
    drawBattlefield();
    return;
  }

  gameState.coins -= result.cost;
  coinsLabel.textContent = String(gameState.coins);
  updateTowerInfo(result.tower);
  statusLabel.textContent = `${result.tower.name.toUpperCase()} BUILT · −${result.cost} COINS`;
  drawBattlefield();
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
  combatSystem.clear();
  gameState.started = true;
  gameState.paused = false;
  gameState.finished = false;
  gameState.enemiesToSpawn = ENEMY_COUNT;
  gameState.spawnTimer = 0.25;
  gameState.escapedEnemies = 0;
  gameState.defeatedEnemies = 0;
  gameState.lastFrameTime = null;
  gameState.selectedTowerId = null;
  gameState.pointer = null;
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
  gameState.lives = 20;
  gameState.enemiesToSpawn = 0;
  gameState.spawnTimer = 0;
  gameState.escapedEnemies = 0;
  gameState.defeatedEnemies = 0;
  gameState.lastFrameTime = null;
  gameState.selectedTowerId = null;
  gameState.pointer = null;
  enemySystem.clear();
  combatSystem.clear();
  towerSystem.clear();
  coinsLabel.textContent = String(gameState.coins);
  livesLabel.textContent = String(gameState.lives);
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

canvas.addEventListener("pointermove", (event) => {
  gameState.pointer = canvasPosition(event);
  drawBattlefield();
});
canvas.addEventListener("pointerleave", () => {
  gameState.pointer = null;
  drawBattlefield();
});
canvas.addEventListener("pointerdown", handleBattlefieldPointerDown);
window.addEventListener("resize", drawBattlefield);
initializeTowerPreviews();
drawBattlefield();
