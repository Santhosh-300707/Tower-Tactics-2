(function (global) {
  "use strict";

  const levels = global.TowerTacticsLevels.levels;
  const greenValley = levels[0];
  const desertKingdom = levels[1];
  const waves = Object.freeze([
    {
      number: 1,
      groups: [
        { type: "basic", count: 7, spawnInterval: 0.95, healthMultiplier: 1.5, speedMultiplier: 1.25 }
      ]
    },
    {
      number: 2,
      groups: [
        { type: "basic", count: 8, spawnInterval: 0.9, healthMultiplier: 1.6, speedMultiplier: 1.28 }
      ]
    },
    {
      number: 3,
      groups: [
        { type: "basic", count: 9, spawnInterval: 0.86, healthMultiplier: 1.7, speedMultiplier: 1.3 }
      ]
    },
    {
      number: 4,
      groups: [
        { type: "basic", count: 6, spawnInterval: 0.84, healthMultiplier: 1.75, speedMultiplier: 1.3 },
        { type: "fast", count: 3, spawnInterval: 0.7, healthMultiplier: 1.55, speedMultiplier: 1.42 }
      ]
    },
    {
      number: 5,
      groups: [
        { type: "basic", count: 7, spawnInterval: 0.8, healthMultiplier: 1.85, speedMultiplier: 1.32 },
        { type: "fast", count: 4, spawnInterval: 0.66, healthMultiplier: 1.65, speedMultiplier: 1.45 }
      ]
    },
    {
      number: 6,
      groups: [
        { type: "basic", count: 8, spawnInterval: 0.76, healthMultiplier: 1.95, speedMultiplier: 1.34 },
        { type: "fast", count: 5, spawnInterval: 0.62, healthMultiplier: 1.75, speedMultiplier: 1.48 }
      ]
    },
    {
      number: 7,
      groups: [
        { type: "fast", count: 5, spawnInterval: 0.6, healthMultiplier: 1.85, speedMultiplier: 1.5 },
        { type: "heavy", count: 2, spawnInterval: 1.05, healthMultiplier: 2.2, speedMultiplier: 1.22 }
      ]
    },
    {
      number: 8,
      groups: [
        { type: "fast", count: 6, spawnInterval: 0.58, healthMultiplier: 1.95, speedMultiplier: 1.52 },
        { type: "heavy", count: 3, spawnInterval: 1, healthMultiplier: 2.35, speedMultiplier: 1.24 }
      ]
    },
    {
      number: 9,
      groups: [
        { type: "fast", count: 7, spawnInterval: 0.56, healthMultiplier: 2.05, speedMultiplier: 1.55 },
        { type: "heavy", count: 4, spawnInterval: 0.95, healthMultiplier: 2.5, speedMultiplier: 1.26 }
      ]
    },
    {
      number: 10,
      groups: [
        { type: "basic", count: 5, spawnInterval: 0.72, healthMultiplier: 2.1, speedMultiplier: 1.36 },
        { type: "fast", count: 5, spawnInterval: 0.55, healthMultiplier: 2.1, speedMultiplier: 1.58 },
        { type: "heavy", count: 3, spawnInterval: 0.9, healthMultiplier: 2.6, speedMultiplier: 1.28 }
      ]
    },
    {
      number: 11,
      groups: [
        { type: "basic", count: 6, spawnInterval: 0.7, healthMultiplier: 2.2, speedMultiplier: 1.38 },
        { type: "fast", count: 6, spawnInterval: 0.52, healthMultiplier: 2.2, speedMultiplier: 1.6 },
        { type: "heavy", count: 4, spawnInterval: 0.86, healthMultiplier: 2.75, speedMultiplier: 1.3 }
      ]
    },
    {
      number: 12,
      groups: [
        { type: "basic", count: 7, spawnInterval: 0.68, healthMultiplier: 2.3, speedMultiplier: 1.4 },
        { type: "fast", count: 7, spawnInterval: 0.5, healthMultiplier: 2.3, speedMultiplier: 1.62 },
        { type: "heavy", count: 4, spawnInterval: 0.82, healthMultiplier: 2.9, speedMultiplier: 1.32 }
      ]
    },
    {
      number: 13,
      groups: [
        { type: "basic", count: 12, spawnInterval: 0.64, healthMultiplier: 2.35, speedMultiplier: 1.42 },
        { type: "fast", count: 8, spawnInterval: 0.48, healthMultiplier: 2.3, speedMultiplier: 1.65 },
        { type: "heavy", count: 4, spawnInterval: 0.8, healthMultiplier: 2.95, speedMultiplier: 1.34 }
      ]
    },
    {
      number: 14,
      groups: [
        { type: "basic", count: 14, spawnInterval: 0.6, healthMultiplier: 2.5, speedMultiplier: 1.44 },
        { type: "fast", count: 10, spawnInterval: 0.46, healthMultiplier: 2.45, speedMultiplier: 1.68 },
        { type: "heavy", count: 5, spawnInterval: 0.76, healthMultiplier: 3.1, speedMultiplier: 1.36 }
      ]
    },
    {
      number: 15,
      groups: [
        { type: "heavy", count: 9, spawnInterval: 0.85, healthMultiplier: 3.6, speedMultiplier: 1.4 },
        { type: "fast", count: 4, spawnInterval: 0.48, healthMultiplier: 2.6, speedMultiplier: 1.72 }
      ]
    }
  ].map((wave) => Object.freeze({
    number: wave.number,
    groups: Object.freeze(wave.groups.map((group) => Object.freeze(group)))
  })));

  const darkForest = Object.freeze({
    number: 3,
    name: "Dark Forest",
    difficulty: "Hard",
    mapId: "darkforest",
    startingCoins: 300,
    startingLives: 20,
    waves
  });

  global.TowerTacticsLevels = Object.freeze({
    totalLevels: global.TowerTacticsLevels.totalLevels,
    levels: Object.freeze([greenValley, desertKingdom, darkForest])
  });
})(window);
