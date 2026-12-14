let levelConfiguration = window.TowerTacticsLevels.levels[0];
const TOTAL_LEVELS = window.TowerTacticsLevels.totalLevels;
const levels = window.TowerTacticsLevels.levels;
const levelProgression = window.TowerTacticsProgression.createProgressionManager(TOTAL_LEVELS);
const canvas = document.querySelector("#battlefield");
const context = canvas.getContext("2d");
let mapRenderer = window.TowerTacticsMap.createRenderer(levelConfiguration.mapId);
let environmentSystem = window.TowerTacticsEnvironment.createEnvironmentSystem(mapRenderer.map);
const towerTypeDefinitions = window.TowerTacticsTowerData.types;
const towerSystem = window.TowerTacticsTowers.createTowerSystem();
let placementSystem = window.TowerTacticsPlacement.createPlacementSystem(
  mapRenderer.map,
  mapRenderer.path,
  towerSystem,
  towerTypeDefinitions
);
const introOverlay = document.querySelector("#intro-overlay");
const pauseOverlay = document.querySelector("#pause-overlay");
const levelCompleteOverlay = document.querySelector("#level-complete-overlay");
const startButton = document.querySelector("#start-button");
const gameStartButton = document.querySelector("#game-start-button");
const pauseButton = document.querySelector("#pause-button");
const speedButton = document.querySelector("#speed-button");
const nextLevelButton = document.querySelector("#next-level-button");
const replayLevelButton = document.querySelector("#replay-level-button");
const mainMenuButton = document.querySelector("#main-menu-button");
const soundToggleButton = document.querySelector("#sound-toggle-button");
const soundToggleLabel = document.querySelector("#sound-toggle-label");
const speedLabel = document.querySelector("#speed-label");
const statusLabel = document.querySelector("#status");
const coinsLabel = document.querySelector("#coins");
const scoreLabel = document.querySelector("#score");
const levelLabel = document.querySelector("#level");
const levelNameLabel = document.querySelector("#level-name");
const levelNote = document.querySelector("#level-note");
const levelCompleteTitle = document.querySelector("#level-complete-title");
const levelCompleteDescription = document.querySelector("#level-complete-description");
const levelCompleteCard = document.querySelector(".level-complete-card");
const completionMark = document.querySelector("#completion-mark");
const level5Status = document.querySelector("#level-5-status");
const bossHealthPanel = document.querySelector("#boss-health-panel");
const bossHealthName = document.querySelector("#boss-health-name");
const bossHealthValue = document.querySelector("#boss-health-value");
const bossHealthTrack = document.querySelector("#boss-health-track");
const bossHealthProgress = document.querySelector("#boss-health-progress");
const livesLabel = document.querySelector("#lives");
const rewardNotifications = document.querySelector("#reward-notifications");
const mapNameLabel = document.querySelector("#map-name");
const levelCompleteScore = document.querySelector("#level-complete-score");
const levelCompleteCoins = document.querySelector("#level-complete-coins");
const levelCompleteWaves = document.querySelector("#level-complete-waves");
const levelCompleteDefeated = document.querySelector("#level-complete-defeated");
const waveLabel = document.querySelector("#wave");
const waveMessageLabel = document.querySelector("#wave-message");
const waveRemainingLabel = document.querySelector("#wave-remaining");
const waveProgress = document.querySelector("#wave-progress");
const waveProgressTrack = document.querySelector(".wave-progress-track");
const waveButton = document.querySelector("#wave-button");
const waveButtonLabel = document.querySelector("#wave-button-label");
const towerInfoName = document.querySelector("#tower-info-name");
const towerInfoStats = document.querySelector("#tower-info-stats");
const towerUpgradeButton = document.querySelector("#tower-upgrade-button");
const towerButtons = document.querySelectorAll(".tower-button");
const levelSelectButtons = document.querySelectorAll("[data-level-select]");

const gameState = {
  started: false,
  paused: false,
  finished: false,
  speed: 1,
  selectedTower: "archer",
  selectedTowerId: null,
  pointer: null,
  coins: levelConfiguration.startingCoins,
  coinsEarned: 0,
  score: 0,
  level: levelConfiguration.number,
  lives: levelConfiguration.startingLives,
  escapedEnemies: 0,
  defeatedEnemies: 0,
  completedWaves: 0,
  finalBossDefeated: false,
  lastFrameTime: null
};
const rewardPulseTimers = new WeakMap();
const rewardPulseTimerIds = new Set();
const rewardNotificationTimers = new Set();
let enemySystem;
let combatSystem;
let waveSystem;
let animationFrameId = null;
let lastAmbientFrameTime = 0;
const audioSystem = window.TowerTacticsAudio.createAudioSystem();
const rewardSystem = window.TowerTacticsRewards.createRewardSystem({
  initialCoins: gameState.coins,
  onChange: handleRewardChange,
  onNotification: showRewardNotification
});

function replayBalancePulse(element, className) {
  const classes = ["coin-gain", "coin-spend", "score-gain"];
  element.classList.remove(...classes);
  void element.offsetWidth;
  element.classList.add(className);
  const previousTimer = rewardPulseTimers.get(element);
  if (previousTimer !== undefined) {
    window.clearTimeout(previousTimer);
    rewardPulseTimerIds.delete(previousTimer);
  }
  const timer = window.setTimeout(() => {
    if (rewardPulseTimers.get(element) === timer) {
      element.classList.remove(className);
      rewardPulseTimers.delete(element);
    }
    rewardPulseTimerIds.delete(timer);
  }, 550);
  rewardPulseTimers.set(element, timer);
  rewardPulseTimerIds.add(timer);
}

function clearRewardPulses() {
  for (const timer of rewardPulseTimerIds) window.clearTimeout(timer);
  rewardPulseTimerIds.clear();
  [coinsLabel, scoreLabel].forEach((element) => {
    element.classList.remove("coin-gain", "coin-spend", "score-gain");
    rewardPulseTimers.delete(element);
  });
}

function handleRewardChange(balances, change) {
  gameState.coins = balances.coins;
  gameState.score = balances.score;
  coinsLabel.textContent = String(balances.coins);
  scoreLabel.textContent = String(balances.score);
  if (change.reason === "reset") {
    gameState.coinsEarned = 0;
    return;
  }
  if (change.coinDelta > 0) gameState.coinsEarned += change.coinDelta;
  if (change.coinDelta > 0) replayBalancePulse(coinsLabel, "coin-gain");
  else if (change.coinDelta < 0) replayBalancePulse(coinsLabel, "coin-spend");
  if (change.scoreDelta > 0) replayBalancePulse(scoreLabel, "score-gain");
  const selectedTower = gameState.selectedTowerId
    ? towerSystem.getTowers().find((tower) => tower.id === gameState.selectedTowerId)
    : null;
  updateUpgradeButton(selectedTower);
}

function updateUpgradeButton(tower) {
  const isSelected = tower && tower.id === gameState.selectedTowerId;
  const quote = isSelected ? towerSystem.getUpgradeQuote(tower.id) : null;
  if (!quote) {
    towerUpgradeButton.textContent = isSelected
      ? "MAX LEVEL"
      : "UPGRADE · SELECT A TOWER";
    towerUpgradeButton.setAttribute("aria-label", towerUpgradeButton.textContent);
    towerUpgradeButton.disabled = true;
    return;
  }

  towerUpgradeButton.textContent = `UPGRADE · ${quote.cost}`;
  towerUpgradeButton.setAttribute(
    "aria-label",
    `Upgrade ${tower.name} to level ${quote.nextLevel} for ${quote.cost} coins`
  );
  towerUpgradeButton.disabled = gameState.coins < quote.cost || gameState.finished;
}

function updateSoundButton() {
  const muted = audioSystem.muted;
  soundToggleButton.disabled = !audioSystem.supported;
  soundToggleButton.setAttribute("aria-pressed", String(!muted));
  soundToggleButton.setAttribute("aria-label", muted ? "Enable game sound" : "Mute game sound");
  soundToggleLabel.textContent = audioSystem.supported
    ? muted ? "SOUND OFF" : "SOUND ON"
    : "SOUND N/A";
}

function updateLevelDisplay() {
  const label = `${gameState.level} / ${TOTAL_LEVELS}`;
  if (levelLabel.textContent !== label) levelLabel.textContent = label;
  levelNameLabel.textContent = levelConfiguration.name.toUpperCase();
  mapNameLabel.textContent = `${mapRenderer.map.name.toUpperCase()} · SECTOR 01`;
  levelNote.textContent = `LEVEL ${gameState.level} · ${levelConfiguration.name.toUpperCase()} · ${levelConfiguration.difficulty.toUpperCase()}`;
  levelCompleteTitle.textContent = `LEVEL ${gameState.level} COMPLETED`;
  levelCompleteDescription.textContent = `${levelConfiguration.name.toUpperCase()} IS SECURE`;
  levelCompleteCard.classList.remove("game-victory");
  levelCompleteCard.classList.remove("game-over");
  completionMark.textContent = "✦";
  replayLevelButton.textContent = `REPLAY LEVEL ${gameState.level}`;
  canvas.setAttribute("aria-label", `${levelConfiguration.name} battlefield with a winding road, tower placement zones, entrance, and base`);
  document.title = `G0077: Tower Tactics - Level ${gameState.level}: ${levelConfiguration.name}`;
}

function updateLevelSelection() {
  levelSelectButtons.forEach((button) => {
    const levelNumber = Number(button.dataset.levelSelect);
    const configuration = levels.find((level) => level.number === levelNumber);
    const unlocked = levelProgression.isUnlocked(levelNumber);
    button.disabled = !configuration || !unlocked;
    button.classList.toggle("selected", gameState.level === levelNumber);
    button.setAttribute("aria-pressed", String(gameState.level === levelNumber));
    button.querySelector("strong").textContent = `LEVEL ${levelNumber}`;
    button.querySelector("small").textContent = configuration
      ? `${configuration.name.toUpperCase()} · ${configuration.difficulty.toUpperCase()}`
      : unlocked ? "UNLOCKED · COMING SOON" : "LOCKED";
  });

  level5Status.textContent = levelProgression.isCompleted(5)
    ? "ALL FIVE KINGDOMS SECURED · GAME VICTORY"
    : levelProgression.isUnlocked(5)
      ? "LEVEL 5 · FINAL KINGDOM"
      : "LEVEL 5 · LOCKED UNTIL LEVEL 4 IS COMPLETE";
}

function updateCompletionActions() {
  const nextLevelNumber = gameState.level + 1;
  const nextLevelConfiguration = levels.find((level) => level.number === nextLevelNumber);
  const unlocked = levelProgression.isUnlocked(nextLevelNumber);
  nextLevelButton.hidden = !unlocked;
  nextLevelButton.disabled = !unlocked || !nextLevelConfiguration;
  nextLevelButton.textContent = nextLevelConfiguration
    ? `PLAY LEVEL ${nextLevelNumber}`
    : `LEVEL ${nextLevelNumber} UNLOCKED · COMING SOON`;
  replayLevelButton.textContent = `REPLAY LEVEL ${gameState.level}`;
  updateLevelSelection();
}

function completedWaveCount() {
  const progress = waveSystem.getProgress(enemySystem.activeCount);
  return Math.min(gameState.completedWaves, progress.totalWaves);
}

function updateCompletionResults() {
  levelCompleteScore.textContent = gameState.score.toLocaleString();
  levelCompleteCoins.textContent = gameState.coinsEarned.toLocaleString();
  levelCompleteWaves.textContent = `${completedWaveCount()} / ${levelConfiguration.waves.length}`;
  levelCompleteDefeated.textContent = gameState.defeatedEnemies.toLocaleString();
}

function setGameplayControlsDisabled(disabled) {
  towerButtons.forEach((button) => {
    button.disabled = disabled;
  });
  speedButton.disabled = disabled;
  if (disabled) {
    towerUpgradeButton.disabled = true;
    return;
  }

  const selectedTower = gameState.selectedTowerId
    ? towerSystem.getTowers().find((tower) => tower.id === gameState.selectedTowerId)
    : null;
  updateUpgradeButton(selectedTower);
}

function showTerminalScreen(gameOver, title, description) {
  if (gameState.finished) return;

  gameState.finished = true;
  gameState.paused = true;
  towerUpgradeButton.disabled = true;
  pauseButton.disabled = true;
  pauseOverlay.classList.add("is-hidden");
  setGameplayControlsDisabled(true);
  updateWaveDisplay();
  clearRewardPulses();
  clearRewardNotifications();
  audioSystem.play(gameOver ? "defeat" : "victory");

  levelCompleteTitle.textContent = title;
  levelCompleteDescription.textContent = description;
  completionMark.textContent = gameOver ? "!" : "✦";
  levelCompleteCard.classList.toggle("game-over", gameOver);
  levelCompleteCard.classList.toggle("game-victory", !gameOver && gameState.level === TOTAL_LEVELS);
  if (gameOver) nextLevelButton.hidden = true;
  replayLevelButton.textContent = gameOver
    ? `RETRY LEVEL ${gameState.level}`
    : `REPLAY LEVEL ${gameState.level}`;
  statusLabel.textContent = gameOver ? "GAME OVER · RETRY OR RETURN TO THE MAIN MENU" : title;
  waveMessageLabel.textContent = gameOver ? "DEFENSES OVERWHELMED" : "ALL WAVES CLEARED";
  updateCompletionResults();
  levelCompleteOverlay.classList.remove("is-hidden");

  const initialAction = gameOver
    ? replayLevelButton
    : nextLevelButton.hidden ? replayLevelButton : nextLevelButton;
  initialAction.focus();
}

function selectLevel(levelNumber) {
  if (!levelProgression.isUnlocked(levelNumber)) {
    showGameWarning(`LEVEL ${levelNumber} IS LOCKED`);
    return;
  }

  const configuration = levels.find((level) => level.number === levelNumber);
  if (!configuration) {
    showGameWarning(`LEVEL ${levelNumber} IS NOT AVAILABLE YET`);
    return;
  }

  levelConfiguration = configuration;
  mapRenderer = window.TowerTacticsMap.createRenderer(levelConfiguration.mapId);
  environmentSystem = window.TowerTacticsEnvironment.createEnvironmentSystem(mapRenderer.map);
  placementSystem = window.TowerTacticsPlacement.createPlacementSystem(
    mapRenderer.map,
    mapRenderer.path,
    towerSystem,
    towerTypeDefinitions
  );
  gameState.level = levelConfiguration.number;
  createLevelSystems();
  updateLevelDisplay();
  resetGame();
}

function showRewardNotification(notification) {
  const toast = document.createElement("div");
  toast.className = `reward-toast reward-toast-${notification.type}`;
  const title = document.createElement("strong");
  title.textContent = notification.title;
  const message = document.createElement("span");
  message.textContent = notification.message;
  toast.append(title, message);

  while (rewardNotifications.children.length >= 3) {
    rewardNotifications.firstElementChild.remove();
  }
  rewardNotifications.append(toast);
  const timer = window.setTimeout(() => {
    toast.remove();
    rewardNotificationTimers.delete(timer);
  }, 2800);
  rewardNotificationTimers.add(timer);
}

function showGameWarning(message) {
  statusLabel.textContent = message;
  showRewardNotification({ title: "WARNING", message, type: "warning" });
}

function createLevelSystems() {
  enemySystem = window.TowerTacticsEnemies.createEnemySystem(mapRenderer.path, {
    onDefeated: handleEnemyDefeated
  });
  combatSystem = window.TowerTacticsCombat.createCombatSystem(towerSystem, enemySystem);
  waveSystem = window.TowerTacticsWaves.createWaveSystem(enemySystem, {
    onWaveStarted(wave) {
      audioSystem.play("wave");
      const enemyTotal = wave.groups.reduce((total, group) => total + group.count, 0);
      const bossGroup = wave.groups.find((group) => group.type === "boss" || group.type === "volcanoBoss");
      const bossName = levelConfiguration.bossName || "Boss";
      statusLabel.textContent = `WAVE ${wave.number} STARTED · ${enemyTotal} ENEMIES`;
      waveMessageLabel.textContent = `WAVE ${wave.number} IN PROGRESS`;
      showRewardNotification({
        title: bossGroup
          ? `${bossName.toUpperCase()} APPROACHING`
          : `WAVE ${wave.number} STARTED`,
        message: bossGroup
          ? bossGroup.type === "volcanoBoss"
            ? `THE ${bossName.toUpperCase()} HAS ERUPTED`
            : `THE ${bossName.toUpperCase()} HAS AWAKENED`
          : `${enemyTotal} ENEMIES ENTERING THE FIELD`,
        type: "started"
      });
      updateWaveDisplay();
    },
    onWaveCompleted(wave, nextWaveNumber) {
      gameState.completedWaves = wave.number;
      audioSystem.play("reward");
      rewardSystem.awardWave(wave.number);
      showRewardNotification({
        title: `WAVE ${wave.number} COMPLETED`,
        message: `WAVE ${nextWaveNumber} STARTS IN 5 SECONDS`,
        type: "wave"
      });
      statusLabel.textContent = `WAVE ${wave.number} CLEARED · PREPARING WAVE ${nextWaveNumber}`;
      waveMessageLabel.textContent = `WAVE ${wave.number} CLEARED · NEXT WAVE IN 5S`;
      updateWaveDisplay();
    },
    onCountdown(seconds) {
      const nextWaveNumber = waveSystem.getProgress(enemySystem.activeCount).nextWaveNumber;
      waveMessageLabel.textContent = seconds > 0
        ? `WAVE ${nextWaveNumber} STARTS IN ${seconds}S`
        : `WAVE ${nextWaveNumber} STARTING`;
      updateWaveDisplay();
    },
    onAllWavesCompleted(wave) {
      if (gameState.level === TOTAL_LEVELS && !gameState.finalBossDefeated) {
        showRewardNotification({
          title: "THE VOLCANO KING ESCAPED",
          message: "REPLAY THE FINAL LEVEL TO SAVE THE KINGDOM",
          type: "warning"
        });
        statusLabel.textContent = "FINAL BOSS ESCAPED · THE KINGDOM REMAINS IN DANGER";
        waveMessageLabel.textContent = "FINAL BOSS ESCAPED · REPLAY LEVEL 5";
        updateWaveDisplay();
        return;
      }

      rewardSystem.awardWave(wave.number);
      gameState.completedWaves = wave.number;
      audioSystem.play("reward");
      showRewardNotification({
        title: `WAVE ${wave.number} COMPLETED`,
        message: "ALL WAVES CLEARED",
        type: "wave"
      });
      const progression = levelProgression.completeLevel(gameState.level);
      rewardSystem.awardLevel(gameState.level);
      if (progression.newlyUnlocked) {
        showRewardNotification({
          title: `LEVEL ${progression.unlockedLevel} UNLOCKED`,
          message: "NEW BATTLEFIELD AVAILABLE",
          type: "level"
        });
      }
      updateCompletionActions();
      if (gameState.level === TOTAL_LEVELS) {
        rewardSystem.awardGameVictory();
        levelCompleteTitle.textContent = "GAME VICTORY!";
        levelCompleteDescription.textContent = "VOLCANO KING DEFEATED · ALL FIVE KINGDOMS SECURED";
        levelCompleteCard.classList.add("game-victory");
        showRewardNotification({
          title: "THE KINGDOMS ARE SAVED",
          message: "YOU CONQUERED ALL FIVE LEVELS",
          type: "level"
        });
      }
      statusLabel.textContent = gameState.level === TOTAL_LEVELS
        ? "GAME VICTORY · ALL FIVE KINGDOMS SECURED"
        : `LEVEL ${gameState.level} COMPLETED · ${levelConfiguration.name.toUpperCase()}`;
      waveMessageLabel.textContent = "ALL WAVES CLEARED";
      updateWaveDisplay();
    }
  }, levelConfiguration.waves);
}

function clearRewardNotifications() {
  for (const timer of rewardNotificationTimers) window.clearTimeout(timer);
  rewardNotificationTimers.clear();
  rewardNotifications.replaceChildren();
}

function updateWaveDisplay() {
  const progress = waveSystem.getProgress(enemySystem.activeCount);
  const progressValue = Math.min(progress.cleared, progress.total);
  const waveText = `${progress.waveNumber} / ${progress.totalWaves}`;
  const remainingText = `${progress.remaining} ${progress.remaining === 1 ? "ENEMY" : "ENEMIES"} REMAINING`;
  const progressWidth = progress.total === 0 ? "0%" : `${(progressValue / progress.total) * 100}%`;
  if (waveLabel.textContent !== waveText) waveLabel.textContent = waveText;
  if (waveRemainingLabel.textContent !== remainingText) waveRemainingLabel.textContent = remainingText;
  if (waveProgress.style.width !== progressWidth) waveProgress.style.width = progressWidth;

  const progressMaximum = String(progress.total || 1);
  const progressCurrent = String(progressValue);
  if (waveProgressTrack.getAttribute("aria-valuemax") !== progressMaximum) {
    waveProgressTrack.setAttribute("aria-valuemax", progressMaximum);
  }
  if (waveProgressTrack.getAttribute("aria-valuenow") !== progressCurrent) {
    waveProgressTrack.setAttribute("aria-valuenow", progressCurrent);
  }

  const canStart = gameState.started && !gameState.paused && (progress.phase === "ready" || progress.phase === "countdown");
  const shouldDisableWaveButton = !canStart;
  if (waveButton.disabled !== shouldDisableWaveButton) waveButton.disabled = shouldDisableWaveButton;
  let buttonText;
  if (progress.phase === "countdown") buttonText = `START WAVE ${progress.nextWaveNumber}`;
  else if (progress.phase === "spawning" || progress.phase === "active") buttonText = `WAVE ${progress.waveNumber} ACTIVE`;
  else if (progress.phase === "complete") buttonText = "WAVES COMPLETE";
  else buttonText = progress.waveNumber === 0 ? "START WAVE" : `START WAVE ${progress.waveNumber + 1}`;
  if (waveButtonLabel.textContent !== buttonText) waveButtonLabel.textContent = buttonText;
}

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
  mapRenderer.drawAnimation(context, performance.now() / 1000);
  environmentSystem.draw(context);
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
  if (!gameState.started || gameState.paused || gameState.finished) return;
  const scaledDelta = deltaSeconds * gameState.speed;
  towerSystem.update(scaledDelta);

  const escapedThisUpdate = enemySystem.update(scaledDelta);
  gameState.escapedEnemies += escapedThisUpdate;
  if (escapedThisUpdate > 0) {
    gameState.lives = Math.max(0, gameState.lives - escapedThisUpdate);
    livesLabel.textContent = String(gameState.lives);
    statusLabel.textContent = `${escapedThisUpdate} ${escapedThisUpdate === 1 ? "ENEMY" : "ENEMIES"} ESCAPED · ${gameState.lives} LIVES REMAINING`;
    if (gameState.lives === 0) {
      showTerminalScreen(true, "GAME OVER", "YOUR BASE HAS FALLEN · RETRY TO DEFEND THE KINGDOM");
      return;
    }
  }

  combatSystem.update(scaledDelta);
  waveSystem.update(scaledDelta, enemySystem.activeCount);
  updateBossHealthDisplay();
  updateWaveDisplay();
  if (
    waveSystem.phase === "complete" &&
    enemySystem.activeCount === 0 &&
    enemySystem.visualEffectCount === 0 &&
    combatSystem.projectileCount === 0 &&
    combatSystem.impactCount === 0
  ) {
    const gameVictory = gameState.level === TOTAL_LEVELS && gameState.finalBossDefeated;
    if (gameState.level === TOTAL_LEVELS && !gameVictory) {
      showTerminalScreen(true, "THE VOLCANO KING ESCAPED", "THE FINAL BOSS SURVIVED · RETRY TO SAVE THE KINGDOMS");
      return;
    }
    showTerminalScreen(
      false,
      gameVictory ? "GAME VICTORY!" : `LEVEL ${gameState.level} COMPLETED`,
      gameVictory
        ? "VOLCANO KING DEFEATED · ALL FIVE KINGDOMS SECURED"
        : `${levelConfiguration.name.toUpperCase()} IS SECURE`
    );
  }
}

function updateBossHealthDisplay() {
  const boss = enemySystem.getBossStatus();
  const visible = (gameState.level === 4 || gameState.level === 5) && boss !== null;
  bossHealthPanel.classList.toggle("is-hidden", !visible);
  bossHealthPanel.classList.toggle("boss-health-volcano", gameState.level === 5);
  if (!visible) return;

  const bossName = levelConfiguration.bossName || "Boss";
  const currentHealth = Math.ceil(boss.health);
  const maximumHealth = Math.ceil(boss.maxHealth);
  const percentage = Math.max(0, Math.min(100, (boss.health / boss.maxHealth) * 100));
  bossHealthName.textContent = bossName.toUpperCase();
  bossHealthValue.textContent = currentHealth.toLocaleString();
  bossHealthProgress.style.width = `${percentage}%`;
  bossHealthTrack.setAttribute("aria-label", `${bossName} health`);
  bossHealthTrack.setAttribute("aria-valuemax", String(maximumHealth));
  bossHealthTrack.setAttribute("aria-valuenow", String(currentHealth));
}

function requestGameAnimationFrame() {
  if (animationFrameId !== null) return;
  animationFrameId = window.requestAnimationFrame((timestamp) => {
    animationFrameId = null;
    animate(timestamp);
  });
}

function animate(timestamp) {
  const gameIsActive = gameState.started && !gameState.paused && !gameState.finished;
  if (!gameIsActive && timestamp - lastAmbientFrameTime < 1000 / 30) {
    requestGameAnimationFrame();
    return;
  }
  if (!gameIsActive) lastAmbientFrameTime = timestamp;

  const elapsed = gameState.lastFrameTime === null ? 0 : (timestamp - gameState.lastFrameTime) / 1000;
  const deltaSeconds = Math.min(Math.max(elapsed, 0), 0.05);
  gameState.lastFrameTime = timestamp;
  environmentSystem.update(deltaSeconds);
  updateBattle(deltaSeconds);
  drawBattlefield();
  if (
    (gameState.started && !gameState.finished) ||
    environmentSystem.particleCount > 0
  ) {
    requestGameAnimationFrame();
  }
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
  updateUpgradeButton(tower);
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
    updateUpgradeButton(null);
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

function upgradeSelectedTower() {
  if (!gameState.selectedTowerId) {
    showGameWarning("SELECT A BUILT TOWER BEFORE UPGRADING");
    return;
  }

  const quote = towerSystem.getUpgradeQuote(gameState.selectedTowerId);
  if (!quote) {
    showGameWarning("THIS TOWER IS ALREADY AT MAX LEVEL");
    return;
  }
  if (gameState.coins < quote.cost) {
    showGameWarning(`UPGRADE REQUIRES ${quote.cost} COINS`);
    return;
  }

  const upgradedTower = towerSystem.upgrade(gameState.selectedTowerId);
  if (!upgradedTower) {
    throw new Error("The selected tower could not be upgraded.");
  }
  if (!rewardSystem.spendCoins(quote.cost, "tower-upgrade")) {
    throw new Error("A tower upgrade completed without enough coins to pay for it.");
  }
  audioSystem.play("upgrade");
  updateTowerInfo(upgradedTower);
  statusLabel.textContent = `${upgradedTower.name.toUpperCase()} UPGRADED · LEVEL ${upgradedTower.upgradeLevel}`;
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
    showGameWarning("SELECT A TOWER BEFORE PLACING");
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
    showGameWarning(messages[result.reason] || "CANNOT PLACE TOWER HERE");
    drawBattlefield();
    return;
  }

  if (!rewardSystem.spendCoins(result.cost)) {
    throw new Error("Tower placement succeeded without enough coins to complete the purchase.");
  }
  audioSystem.play("place");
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
  const reward = rewardSystem.awardEnemy(enemy);
  if (!reward.awarded) return;
  gameState.defeatedEnemies += 1;
  if (enemy.type === "volcanoBoss") gameState.finalBossDefeated = true;
  statusLabel.textContent = enemy.type === "volcanoBoss"
    ? `VOLCANO KING DEFEATED · +${reward.coins} COINS · +${reward.score} SCORE`
    : enemy.type === "boss"
      ? `FROST KING DEFEATED · +${reward.coins} COINS · +${reward.score} SCORE`
      : `${enemy.type.toUpperCase()} DEFEATED · +${reward.coins} COINS · +${reward.score} SCORE`;
}

function startGame() {
  if (gameState.started) return;
  enemySystem.clear();
  updateBossHealthDisplay();
  combatSystem.clear();
  waveSystem.reset();
  clearRewardNotifications();
  gameState.started = true;
  audioSystem.play("start");
  gameState.paused = false;
  gameState.finished = false;
  gameState.escapedEnemies = 0;
  gameState.defeatedEnemies = 0;
  gameState.completedWaves = 0;
  gameState.finalBossDefeated = false;
  gameState.lastFrameTime = null;
  gameState.selectedTowerId = null;
  gameState.pointer = null;
  introOverlay.classList.add("is-hidden");
  pauseOverlay.classList.add("is-hidden");
  levelCompleteOverlay.classList.add("is-hidden");
  nextLevelButton.hidden = true;
  pauseButton.disabled = false;
  pauseButton.children[0].textContent = "Ⅱ";
  pauseButton.children[1].textContent = "PAUSE";
  gameStartButton.children[0].textContent = "↻";
  gameStartButton.children[1].textContent = "RESTART";
  updateLevelDisplay();
  waveMessageLabel.textContent = "PREPARE YOUR DEFENSES";
  statusLabel.textContent = "DEFENSES READY · START WAVE 1 WHEN PREPARED";
  updateWaveDisplay();
  requestGameAnimationFrame();
}

function resetGame() {
  gameState.started = false;
  gameState.paused = false;
  gameState.finished = false;
  gameState.speed = 1;
  gameState.lives = levelConfiguration.startingLives;
  gameState.level = levelConfiguration.number;
  gameState.escapedEnemies = 0;
  gameState.defeatedEnemies = 0;
  gameState.completedWaves = 0;
  gameState.finalBossDefeated = false;
  gameState.lastFrameTime = null;
  gameState.selectedTowerId = null;
  gameState.pointer = null;
  enemySystem.clear();
  updateBossHealthDisplay();
  combatSystem.clear();
  towerSystem.clear();
  waveSystem.reset();
  clearRewardPulses();
  clearRewardNotifications();
  rewardSystem.reset(levelConfiguration.startingCoins);
  updateLevelDisplay();
  livesLabel.textContent = String(gameState.lives);
  gameStartButton.children[0].textContent = "▶";
  gameStartButton.children[1].textContent = "START GAME";
  pauseButton.children[0].textContent = "Ⅱ";
  pauseButton.children[1].textContent = "PAUSE";
  pauseButton.disabled = true;
  speedLabel.textContent = "1× SPEED";
  speedButton.setAttribute("aria-label", "Game speed: 1x");
  pauseOverlay.classList.add("is-hidden");
  levelCompleteOverlay.classList.add("is-hidden");
  nextLevelButton.hidden = true;
  introOverlay.classList.remove("is-hidden");
  updateTowerSelection("archer");
  setGameplayControlsDisabled(false);
  waveMessageLabel.textContent = "PREPARE YOUR DEFENSES";
  updateWaveDisplay();
  updateLevelSelection();
  statusLabel.textContent = `${levelConfiguration.name.toUpperCase()} · AWAITING ORDERS`;
  drawBattlefield();
  if (mapRenderer.map.biome === "volcanic") requestGameAnimationFrame();
}

function restartCurrentLevel() {
  resetGame();
  startGame();
}

function returnToMainMenu() {
  resetGame();
}

function togglePause() {
  if (!gameState.started || gameState.finished) return;
  gameState.paused = !gameState.paused;
  audioSystem.play(gameState.paused ? "pause" : "resume");
  pauseOverlay.classList.toggle("is-hidden", !gameState.paused);
  pauseButton.children[0].textContent = gameState.paused ? "▶" : "Ⅱ";
  pauseButton.children[1].textContent = gameState.paused ? "RESUME" : "PAUSE";
  statusLabel.textContent = gameState.paused
    ? "FIELD PAUSED · DEFENSES ON HOLD"
    : `FIELD ACTIVE · LEVEL ${gameState.level} · ${levelConfiguration.name.toUpperCase()}`;
  updateWaveDisplay();
}

function toggleSpeed() {
  gameState.speed = gameState.speed === 1 ? 2 : 1;
  speedLabel.textContent = `${gameState.speed}× SPEED`;
  speedButton.setAttribute("aria-label", `Game speed: ${gameState.speed}x`);
  statusLabel.textContent = `GAME SPEED SET TO ${gameState.speed}×`;
}

async function toggleSound() {
  try {
    const available = await audioSystem.setMuted(!audioSystem.muted);
    if (!available) {
      showGameWarning("AUDIO IS NOT SUPPORTED IN THIS BROWSER");
      return;
    }
    updateSoundButton();
  } catch (error) {
    updateSoundButton();
    showGameWarning("SOUND COULD NOT BE STARTED");
    console.error("Could not initialize game audio.", error);
  }
}

startButton.addEventListener("click", startGame);
gameStartButton.addEventListener("click", () => {
  if (gameState.started) restartCurrentLevel();
  else startGame();
});
replayLevelButton.addEventListener("click", restartCurrentLevel);
mainMenuButton.addEventListener("click", returnToMainMenu);
nextLevelButton.addEventListener("click", () => {
  if (!nextLevelButton.disabled) selectLevel(gameState.level + 1);
});
pauseButton.addEventListener("click", togglePause);
speedButton.addEventListener("click", toggleSpeed);
soundToggleButton.addEventListener("click", toggleSound);
waveButton.addEventListener("click", () => {
  if (!gameState.started || gameState.paused || gameState.finished) return;
  if (waveSystem.startNextWave()) updateWaveDisplay();
});
towerButtons.forEach((button) => {
  button.addEventListener("click", () => updateTowerSelection(button.dataset.tower));
});
towerUpgradeButton.addEventListener("click", upgradeSelectedTower);
levelSelectButtons.forEach((button) => {
  button.addEventListener("click", () => selectLevel(Number(button.dataset.levelSelect)));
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
createLevelSystems();
updateLevelDisplay();
updateLevelSelection();
updateSoundButton();
updateWaveDisplay();
coinsLabel.textContent = String(gameState.coins);
scoreLabel.textContent = String(gameState.score);
livesLabel.textContent = String(gameState.lives);
drawBattlefield();
requestGameAnimationFrame();
