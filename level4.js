(function (global) {
  "use strict";

  const levels = global.TowerTacticsLevels.levels;
  const greenValley = levels[0];
  const desertKingdom = levels[1];
  const darkForest = levels[2];
  const waves = Object.freeze([
    {
      number: 1,
      groups: [
        { type: "basic", count: 8, spawnInterval: 0.88, healthMultiplier: 1.8, speedMultiplier: 1.32 }
      ]
    },
    {
      number: 2,
      groups: [
        { type: "basic", count: 9, spawnInterval: 0.84, healthMultiplier: 1.95, speedMultiplier: 1.35 }
      ]
    },
    {
      number: 3,
      groups: [
        { type: "basic", count: 11, spawnInterval: 0.8, healthMultiplier: 2.1, speedMultiplier: 1.38 }
      ]
    },
    {
      number: 4,
      groups: [
        { type: "basic", count: 6, spawnInterval: 0.78, healthMultiplier: 2.15, speedMultiplier: 1.4 },
        { type: "fast", count: 4, spawnInterval: 0.62, healthMultiplier: 1.95, speedMultiplier: 1.62 }
      ]
    },
    {
      number: 5,
      groups: [
        { type: "basic", count: 7, spawnInterval: 0.74, healthMultiplier: 2.25, speedMultiplier: 1.42 },
        { type: "fast", count: 5, spawnInterval: 0.58, healthMultiplier: 2.05, speedMultiplier: 1.66 }
      ]
    },
    {
      number: 6,
      groups: [
        { type: "basic", count: 8, spawnInterval: 0.7, healthMultiplier: 2.35, speedMultiplier: 1.45 },
        { type: "fast", count: 6, spawnInterval: 0.54, healthMultiplier: 2.15, speedMultiplier: 1.7 }
      ]
    },
    {
      number: 7,
      groups: [
        { type: "fast", count: 7, spawnInterval: 0.52, healthMultiplier: 2.2, speedMultiplier: 1.72 },
        { type: "heavy", count: 3, spawnInterval: 0.78, healthMultiplier: 3.2, speedMultiplier: 1.42 }
      ]
    },
    {
      number: 8,
      groups: [
        { type: "fast", count: 8, spawnInterval: 0.5, healthMultiplier: 2.3, speedMultiplier: 1.76 },
        { type: "heavy", count: 4, spawnInterval: 0.74, healthMultiplier: 3.4, speedMultiplier: 1.45 }
      ]
    },
    {
      number: 9,
      groups: [
        { type: "fast", count: 10, spawnInterval: 0.48, healthMultiplier: 2.4, speedMultiplier: 1.8 },
        { type: "heavy", count: 5, spawnInterval: 0.7, healthMultiplier: 3.6, speedMultiplier: 1.48 }
      ]
    },
    {
      number: 10,
      groups: [
        { type: "basic", count: 7, spawnInterval: 0.68, healthMultiplier: 2.45, speedMultiplier: 1.48 },
        { type: "fast", count: 7, spawnInterval: 0.48, healthMultiplier: 2.4, speedMultiplier: 1.82 },
        { type: "heavy", count: 3, spawnInterval: 0.68, healthMultiplier: 3.7, speedMultiplier: 1.5 }
      ]
    },
    {
      number: 11,
      groups: [
        { type: "basic", count: 8, spawnInterval: 0.64, healthMultiplier: 2.55, speedMultiplier: 1.5 },
        { type: "fast", count: 8, spawnInterval: 0.46, healthMultiplier: 2.5, speedMultiplier: 1.86 },
        { type: "heavy", count: 4, spawnInterval: 0.64, healthMultiplier: 3.85, speedMultiplier: 1.52 }
      ]
    },
    {
      number: 12,
      groups: [
        { type: "basic", count: 10, spawnInterval: 0.6, healthMultiplier: 2.7, speedMultiplier: 1.52 },
        { type: "fast", count: 9, spawnInterval: 0.44, healthMultiplier: 2.6, speedMultiplier: 1.9 },
        { type: "heavy", count: 5, spawnInterval: 0.6, healthMultiplier: 4, speedMultiplier: 1.55 }
      ]
    },
    {
      number: 13,
      groups: [
        { type: "basic", count: 14, spawnInterval: 0.56, healthMultiplier: 2.75, speedMultiplier: 1.55 },
        { type: "fast", count: 10, spawnInterval: 0.42, healthMultiplier: 2.65, speedMultiplier: 1.94 },
        { type: "heavy", count: 6, spawnInterval: 0.58, healthMultiplier: 4.1, speedMultiplier: 1.58 }
      ]
    },
    {
      number: 14,
      groups: [
        { type: "basic", count: 16, spawnInterval: 0.53, healthMultiplier: 2.9, speedMultiplier: 1.58 },
        { type: "fast", count: 12, spawnInterval: 0.4, healthMultiplier: 2.8, speedMultiplier: 1.98 },
        { type: "heavy", count: 7, spawnInterval: 0.55, healthMultiplier: 4.25, speedMultiplier: 1.62 }
      ]
    },
    {
      number: 15,
      groups: [
        { type: "basic", count: 18, spawnInterval: 0.5, healthMultiplier: 3.05, speedMultiplier: 1.6 },
        { type: "fast", count: 14, spawnInterval: 0.38, healthMultiplier: 2.95, speedMultiplier: 2.02 },
        { type: "heavy", count: 8, spawnInterval: 0.52, healthMultiplier: 4.4, speedMultiplier: 1.65 }
      ]
    },
    {
      number: 16,
      groups: [
        { type: "heavy", count: 9, spawnInterval: 0.62, healthMultiplier: 4.7, speedMultiplier: 1.68 }
      ]
    },
    {
      number: 17,
      groups: [
        { type: "heavy", count: 12, spawnInterval: 0.56, healthMultiplier: 5, speedMultiplier: 1.72 }
      ]
    },
    {
      number: 18,
      groups: [
        { type: "heavy", count: 4, spawnInterval: 0.78, healthMultiplier: 4.6, speedMultiplier: 1.65 },
        { type: "boss", count: 1, spawnInterval: 1, healthMultiplier: 4.8, speedMultiplier: 1.4 }
      ]
    }
  ].map((wave) => Object.freeze({
    number: wave.number,
    groups: Object.freeze(wave.groups.map((group) => Object.freeze(group)))
  })));

  const frozenKingdom = Object.freeze({
    number: 4,
    name: "Frozen Kingdom",
    difficulty: "Very Hard",
    mapId: "frozenkingdom",
    bossName: "Frost King",
    startingCoins: 380,
    startingLives: 20,
    waves
  });

  global.TowerTacticsLevels = Object.freeze({
    totalLevels: global.TowerTacticsLevels.totalLevels,
    levels: Object.freeze([greenValley, desertKingdom, darkForest, frozenKingdom])
  });
})(window);
