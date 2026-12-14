(function (global) {
  "use strict";

  const level1 = global.TowerTacticsLevels.levels[0];
  const waves = Object.freeze([
    {
      number: 1,
      groups: [
        { type: "basic", count: 6, spawnInterval: 1, healthMultiplier: 1.2, speedMultiplier: 1.08 }
      ]
    },
    {
      number: 2,
      groups: [
        { type: "basic", count: 7, spawnInterval: 0.96, healthMultiplier: 1.28, speedMultiplier: 1.1 }
      ]
    },
    {
      number: 3,
      groups: [
        { type: "basic", count: 8, spawnInterval: 0.92, healthMultiplier: 1.35, speedMultiplier: 1.12 }
      ]
    },
    {
      number: 4,
      groups: [
        { type: "basic", count: 5, spawnInterval: 0.9, healthMultiplier: 1.42, speedMultiplier: 1.12 },
        { type: "fast", count: 3, spawnInterval: 0.78, healthMultiplier: 1.25, speedMultiplier: 1.2 }
      ]
    },
    {
      number: 5,
      groups: [
        { type: "basic", count: 6, spawnInterval: 0.88, healthMultiplier: 1.5, speedMultiplier: 1.14 },
        { type: "fast", count: 4, spawnInterval: 0.74, healthMultiplier: 1.32, speedMultiplier: 1.24 }
      ]
    },
    {
      number: 6,
      groups: [
        { type: "fast", count: 5, spawnInterval: 0.72, healthMultiplier: 1.4, speedMultiplier: 1.28 },
        { type: "heavy", count: 2, spawnInterval: 1.15, healthMultiplier: 1.55, speedMultiplier: 1.08 }
      ]
    },
    {
      number: 7,
      groups: [
        { type: "fast", count: 6, spawnInterval: 0.68, healthMultiplier: 1.5, speedMultiplier: 1.3 },
        { type: "heavy", count: 3, spawnInterval: 1.05, healthMultiplier: 1.7, speedMultiplier: 1.1 }
      ]
    },
    {
      number: 8,
      groups: [
        { type: "fast", count: 7, spawnInterval: 0.64, healthMultiplier: 1.6, speedMultiplier: 1.32 },
        { type: "heavy", count: 3, spawnInterval: 1, healthMultiplier: 1.85, speedMultiplier: 1.12 }
      ]
    },
    {
      number: 9,
      groups: [
        { type: "basic", count: 5, spawnInterval: 0.78, healthMultiplier: 1.7, speedMultiplier: 1.16 },
        { type: "fast", count: 5, spawnInterval: 0.62, healthMultiplier: 1.65, speedMultiplier: 1.34 },
        { type: "heavy", count: 2, spawnInterval: 0.98, healthMultiplier: 1.95, speedMultiplier: 1.12 }
      ]
    },
    {
      number: 10,
      groups: [
        { type: "basic", count: 6, spawnInterval: 0.74, healthMultiplier: 1.8, speedMultiplier: 1.18 },
        { type: "fast", count: 6, spawnInterval: 0.58, healthMultiplier: 1.75, speedMultiplier: 1.36 },
        { type: "heavy", count: 3, spawnInterval: 0.9, healthMultiplier: 2.05, speedMultiplier: 1.14 }
      ]
    },
    {
      number: 11,
      groups: [
        { type: "basic", count: 10, spawnInterval: 0.68, healthMultiplier: 1.9, speedMultiplier: 1.2 },
        { type: "fast", count: 6, spawnInterval: 0.54, healthMultiplier: 1.8, speedMultiplier: 1.4 },
        { type: "heavy", count: 3, spawnInterval: 0.88, healthMultiplier: 2.1, speedMultiplier: 1.15 }
      ]
    },
    {
      number: 12,
      groups: [
        { type: "heavy", count: 7, spawnInterval: 0.95, healthMultiplier: 2.5, speedMultiplier: 1.18 },
        { type: "fast", count: 3, spawnInterval: 0.55, healthMultiplier: 1.9, speedMultiplier: 1.42 }
      ]
    }
  ].map((wave) => Object.freeze({
    number: wave.number,
    groups: Object.freeze(wave.groups.map((group) => Object.freeze(group)))
  })));

  const desertKingdom = Object.freeze({
    number: 2,
    name: "Desert Kingdom",
    difficulty: "Medium",
    mapId: "desertkingdom",
    startingCoins: 250,
    startingLives: 20,
    waves
  });

  global.TowerTacticsLevels = Object.freeze({
    totalLevels: global.TowerTacticsLevels.totalLevels,
    levels: Object.freeze([level1, desertKingdom])
  });
})(window);
