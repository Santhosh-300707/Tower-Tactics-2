const canvas = document.querySelector("#battlefield");
const context = canvas.getContext("2d");
const introOverlay = document.querySelector("#intro-overlay");
const pauseOverlay = document.querySelector("#pause-overlay");
const startButton = document.querySelector("#start-button");
const gameStartButton = document.querySelector("#game-start-button");
const pauseButton = document.querySelector("#pause-button");
const speedButton = document.querySelector("#speed-button");
const speedLabel = document.querySelector("#speed-label");
const statusLabel = document.querySelector("#status");
const towerButtons = document.querySelectorAll(".tower-button");

const WIDTH = 1280;
const HEIGHT = 720;
const gameState = {
  started: false,
  paused: false,
  speed: 1,
  selectedTower: "archer"
};
const route = [
  { x: -24, y: 145 },
  { x: 180, y: 145 },
  { x: 180, y: 335 },
  { x: 405, y: 335 },
  { x: 405, y: 165 },
  { x: 640, y: 165 },
  { x: 640, y: 475 },
  { x: 870, y: 475 },
  { x: 870, y: 285 },
  { x: 1068, y: 285 }
];

function randomGenerator(seed) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function distanceFromRoute(x, y) {
  let minimum = Infinity;
  for (let index = 0; index < route.length - 1; index += 1) {
    const start = route[index];
    const end = route[index + 1];
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const progress = Math.max(0, Math.min(1, ((x - start.x) * dx + (y - start.y) * dy) / (dx * dx + dy * dy)));
    minimum = Math.min(minimum, Math.hypot(x - start.x - progress * dx, y - start.y - progress * dy));
  }
  return minimum;
}

function drawTerrain() {
  const gradient = context.createLinearGradient(0, 0, 0, HEIGHT);
  gradient.addColorStop(0, "#729b5b");
  gradient.addColorStop(1, "#557b4d");
  context.fillStyle = gradient;
  context.fillRect(0, 0, WIDTH, HEIGHT);

  context.fillStyle = "rgba(231, 236, 167, .07)";
  for (let x = 0; x < WIDTH; x += 48) {
    for (let y = 0; y < HEIGHT; y += 48) {
      context.beginPath();
      context.arc(x + 24, y + 24, 1, 0, Math.PI * 2);
      context.fill();
    }
  }

  const random = randomGenerator(77);
  for (let i = 0; i < 170; i += 1) {
    const x = 12 + random() * (WIDTH - 24);
    const y = 12 + random() * (HEIGHT - 24);
    if (distanceFromRoute(x, y) < 52) continue;
    context.fillStyle = random() > .5 ? "rgba(35, 76, 49, .24)" : "rgba(208, 221, 133, .2)";
    context.beginPath();
    context.ellipse(x, y, 3 + random() * 5, 2 + random() * 3, -.45, 0, Math.PI * 2);
    context.fill();
  }
}

function drawRoute() {
  context.lineCap = "round";
  context.lineJoin = "round";
  context.beginPath();
  route.forEach(({ x, y }, index) => {
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  });
  context.strokeStyle = "rgba(42, 52, 40, .25)";
  context.lineWidth = 78;
  context.stroke();

  context.beginPath();
  route.forEach(({ x, y }, index) => {
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  });
  context.strokeStyle = "#b89a68";
  context.lineWidth = 66;
  context.stroke();

  context.beginPath();
  route.forEach(({ x, y }, index) => {
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  });
  context.strokeStyle = "#d0b782";
  context.lineWidth = 57;
  context.stroke();
  context.setLineDash([6, 12]);
  context.strokeStyle = "rgba(91, 72, 47, .28)";
  context.lineWidth = 2;
  context.stroke();
  context.setLineDash([]);

  context.fillStyle = "#e5d6a5";
  context.font = "700 13px Consolas, monospace";
  context.textAlign = "center";
  context.fillText("ENEMY ROUTE", 92, 87);
  context.fillStyle = "#39463b";
  context.fillRect(6, 97, 24, 12);
  context.fillRect(6, 181, 24, 12);
}

function drawBase() {
  context.save();
  context.translate(1110, 285);
  context.fillStyle = "rgba(26, 47, 36, .3)";
  context.beginPath();
  context.ellipse(0, 22, 47, 31, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#79684f";
  context.fillRect(-36, -22, 72, 48);
  context.fillStyle = "#d0b782";
  context.fillRect(-30, -17, 60, 42);
  context.fillStyle = "#8c5a45";
  context.beginPath();
  context.moveTo(-40, -17);
  context.lineTo(0, -44);
  context.lineTo(40, -17);
  context.closePath();
  context.fill();
  context.fillStyle = "#d8bf8d";
  context.fillRect(-9, 0, 18, 25);
  context.fillStyle = "#43584a";
  context.fillRect(-25, -5, 11, 11);
  context.fillRect(14, -5, 11, 11);
  context.fillStyle = "#f0e2bd";
  context.font = "700 12px Consolas, monospace";
  context.textAlign = "center";
  context.fillText("BASE", 0, 50);
  context.restore();
}

function drawMapFrame() {
  context.strokeStyle = "rgba(237, 232, 183, .5)";
  context.lineWidth = 1;
  for (let x = 18; x < WIDTH; x += 80) {
    context.beginPath();
    context.moveTo(x, 12);
    context.lineTo(x + 9, 12);
    context.moveTo(x, HEIGHT - 12);
    context.lineTo(x + 9, HEIGHT - 12);
    context.stroke();
  }
  context.strokeStyle = "rgba(34, 57, 42, .5)";
  context.lineWidth = 2;
  context.strokeRect(13, 13, WIDTH - 26, HEIGHT - 26);
}

function drawBattlefield() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const backingWidth = Math.round(WIDTH * pixelRatio);
  const backingHeight = Math.round(HEIGHT * pixelRatio);
  if (canvas.width !== backingWidth || canvas.height !== backingHeight) {
    canvas.width = backingWidth;
    canvas.height = backingHeight;
  }

  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  drawTerrain();
  drawRoute();
  drawBase();
  drawMapFrame();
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
