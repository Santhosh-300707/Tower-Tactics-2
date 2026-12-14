(function (global) {
  "use strict";

  const waveConfigurations = Object.freeze([
    Object.freeze({
      number: 1,
      groups: Object.freeze([
        Object.freeze({ type: "basic", count: 5, spawnInterval: 1.1, healthMultiplier: 1, speedMultiplier: 1 })
      ])
    }),
    Object.freeze({
      number: 2,
      groups: Object.freeze([
        Object.freeze({ type: "basic", count: 4, spawnInterval: 0.95, healthMultiplier: 1.12, speedMultiplier: 1.04 }),
        Object.freeze({ type: "fast", count: 2, spawnInterval: 0.82, healthMultiplier: 1.08, speedMultiplier: 1.12 })
      ])
    }),
    Object.freeze({
      number: 3,
      groups: Object.freeze([
        Object.freeze({ type: "basic", count: 4, spawnInterval: 0.86, healthMultiplier: 1.24, speedMultiplier: 1.08 }),
        Object.freeze({ type: "fast", count: 4, spawnInterval: 0.74, healthMultiplier: 1.16, speedMultiplier: 1.18 })
      ])
    }),
    Object.freeze({
      number: 4,
      groups: Object.freeze([
        Object.freeze({ type: "basic", count: 3, spawnInterval: 0.82, healthMultiplier: 1.34, speedMultiplier: 1.1 }),
        Object.freeze({ type: "fast", count: 4, spawnInterval: 0.7, healthMultiplier: 1.28, speedMultiplier: 1.22 }),
        Object.freeze({ type: "heavy", count: 1, spawnInterval: 1.15, healthMultiplier: 1.2, speedMultiplier: 0.96 })
      ])
    }),
    Object.freeze({
      number: 5,
      groups: Object.freeze([
        Object.freeze({ type: "fast", count: 6, spawnInterval: 0.64, healthMultiplier: 1.45, speedMultiplier: 1.28 }),
        Object.freeze({ type: "heavy", count: 3, spawnInterval: 1.05, healthMultiplier: 1.42, speedMultiplier: 1.06 }),
        Object.freeze({ type: "basic", count: 4, spawnInterval: 0.72, healthMultiplier: 1.52, speedMultiplier: 1.14 })
      ])
    })
  ]);
  const NEXT_WAVE_COUNTDOWN = 5;

  function createWaveSystem(enemySystem, hooks, configurations) {
    if (!enemySystem || typeof enemySystem.spawn !== "function") {
      throw new TypeError("Wave management requires an enemy system that can spawn enemies.");
    }

    const waves = configurations || waveConfigurations;
    if (!Array.isArray(waves) || waves.length === 0) {
      throw new TypeError("Wave management requires at least one wave configuration.");
    }

    const callbacks = hooks || {};
    for (const callbackName of ["onWaveStarted", "onWaveCompleted", "onCountdown", "onAllWavesCompleted"]) {
      if (callbacks[callbackName] !== undefined && typeof callbacks[callbackName] !== "function") {
        throw new TypeError(`${callbackName} must be a function.`);
      }
    }

    let waveIndex = -1;
    let phase = "ready";
    let groupIndex = 0;
    let spawnedInGroup = 0;
    let pendingCount = 0;
    let spawnTimer = 0;
    let countdownRemaining = 0;

    function currentWave() {
      return waveIndex < 0 ? null : waves[waveIndex];
    }

    function totalForWave(wave) {
      return wave.groups.reduce((total, group) => total + group.count, 0);
    }

    function beginNextWave() {
      if (phase !== "ready" && phase !== "countdown") return false;
      const nextIndex = waveIndex + 1;
      if (nextIndex >= waves.length) {
        phase = "complete";
        return false;
      }

      waveIndex = nextIndex;
      phase = "spawning";
      groupIndex = 0;
      spawnedInGroup = 0;
      pendingCount = totalForWave(currentWave());
      spawnTimer = 0;
      countdownRemaining = 0;
      if (callbacks.onWaveStarted) callbacks.onWaveStarted(currentWave());
      return true;
    }

    function advanceSpawnQueue(deltaSeconds) {
      let timeRemaining = deltaSeconds;
      let spawnedCount = 0;
      while (phase === "spawning") {
        const wave = currentWave();
        if (groupIndex >= wave.groups.length) {
          phase = "active";
          break;
        }

        const group = wave.groups[groupIndex];
        if (spawnedInGroup >= group.count) {
          groupIndex += 1;
          spawnedInGroup = 0;
          spawnTimer = 0;
          continue;
        }

        if (spawnTimer > timeRemaining) {
          spawnTimer -= timeRemaining;
          break;
        }

        timeRemaining -= spawnTimer;
        enemySystem.spawn(group.type, {
          healthMultiplier: group.healthMultiplier,
          speedMultiplier: group.speedMultiplier
        });
        spawnedCount += 1;
        spawnedInGroup += 1;
        pendingCount -= 1;
        spawnTimer = group.spawnInterval;
        if (timeRemaining <= 0) break;
      }
      return spawnedCount;
    }

    function startNextPhase(activeEnemyCount) {
      if (activeEnemyCount > 0) return;
      const wave = currentWave();
      const nextWaveNumber = waveIndex + 2;
      if (waveIndex === waves.length - 1) {
        phase = "complete";
        if (callbacks.onAllWavesCompleted) callbacks.onAllWavesCompleted(wave);
        return;
      }

      phase = "countdown";
      countdownRemaining = NEXT_WAVE_COUNTDOWN;
      if (callbacks.onWaveCompleted) callbacks.onWaveCompleted(wave, nextWaveNumber);
      if (callbacks.onCountdown) callbacks.onCountdown(NEXT_WAVE_COUNTDOWN);
    }

    function update(deltaSeconds, activeEnemyCount) {
      if (!Number.isFinite(deltaSeconds) || deltaSeconds < 0) {
        throw new RangeError("Wave update time must be a non-negative number.");
      }
      if (!Number.isInteger(activeEnemyCount) || activeEnemyCount < 0) {
        throw new RangeError("Active enemy count must be a non-negative integer.");
      }

      const spawnedCount = phase === "spawning" ? advanceSpawnQueue(deltaSeconds) : 0;
      if (phase === "active" && pendingCount === 0 && activeEnemyCount === 0 && spawnedCount === 0) {
        startNextPhase(activeEnemyCount);
      } else if (phase === "countdown") {
        const previousSeconds = Math.ceil(countdownRemaining);
        countdownRemaining = Math.max(0, countdownRemaining - deltaSeconds);
        const currentSeconds = Math.ceil(countdownRemaining);
        if (currentSeconds !== previousSeconds && callbacks.onCountdown) {
          callbacks.onCountdown(currentSeconds);
        }
        if (countdownRemaining === 0) beginNextWave();
      }
    }

    function getProgress(activeEnemyCount) {
      const wave = currentWave();
      const total = wave ? totalForWave(wave) : 0;
      const remaining = pendingCount + activeEnemyCount;
      return {
        waveNumber: wave ? wave.number : 0,
        totalWaves: waves.length,
        phase,
        remaining,
        cleared: Math.max(0, total - remaining),
        total,
        countdown: Math.ceil(countdownRemaining),
        nextWaveNumber: phase === "countdown" ? waveIndex + 2 : null
      };
    }

    function reset() {
      waveIndex = -1;
      phase = "ready";
      groupIndex = 0;
      spawnedInGroup = 0;
      pendingCount = 0;
      spawnTimer = 0;
      countdownRemaining = 0;
    }

    return Object.freeze({
      startNextWave: beginNextWave,
      update,
      getProgress,
      reset,
      get configurations() {
        return waves;
      },
      get phase() {
        return phase;
      },
      get totalWaves() {
        return waves.length;
      }
    });
  }

  global.TowerTacticsWaves = Object.freeze({ createWaveSystem, configurations: waveConfigurations });
})(window);
