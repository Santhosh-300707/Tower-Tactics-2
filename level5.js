(function (global) {
  "use strict";

  const levels = global.TowerTacticsLevels.levels;
  const waves = Object.freeze([
    {
      number: 1,
      groups: [{ type: "basic", count: 10, spawnInterval: 0.8, healthMultiplier: 3.2, speedMultiplier: 1.5 }]
    },
    {
      number: 2,
      groups: [{ type: "basic", count: 11, spawnInterval: 0.76, healthMultiplier: 3.4, speedMultiplier: 1.54 }]
    },
    {
      number: 3,
      groups: [{ type: "basic", count: 12, spawnInterval: 0.72, healthMultiplier: 3.6, speedMultiplier: 1.58 }]
    },
    {
      number: 4,
      groups: [{ type: "basic", count: 14, spawnInterval: 0.68, healthMultiplier: 3.8, speedMultiplier: 1.62 }]
    },
    {
      number: 5,
      groups: [{ type: "fast", count: 8, spawnInterval: 0.52, healthMultiplier: 3.2, speedMultiplier: 2.08 }]
    },
    {
      number: 6,
      groups: [{ type: "fast", count: 10, spawnInterval: 0.48, healthMultiplier: 3.5, speedMultiplier: 2.14 }]
    },
    {
      number: 7,
      groups: [{ type: "fast", count: 12, spawnInterval: 0.44, healthMultiplier: 3.8, speedMultiplier: 2.2 }]
    },
    {
      number: 8,
      groups: [{ type: "heavy", count: 5, spawnInterval: 0.72, healthMultiplier: 5.8, speedMultiplier: 1.7 }]
    },
    {
      number: 9,
      groups: [{ type: "heavy", count: 6, spawnInterval: 0.68, healthMultiplier: 6.1, speedMultiplier: 1.74 }]
    },
    {
      number: 10,
      groups: [{ type: "heavy", count: 7, spawnInterval: 0.64, healthMultiplier: 6.4, speedMultiplier: 1.78 }]
    },
    {
      number: 11,
      groups: [
        { type: "basic", count: 8, spawnInterval: 0.6, healthMultiplier: 3.9, speedMultiplier: 1.66 },
        { type: "fast", count: 8, spawnInterval: 0.44, healthMultiplier: 3.7, speedMultiplier: 2.24 },
        { type: "heavy", count: 4, spawnInterval: 0.6, healthMultiplier: 6.5, speedMultiplier: 1.8 }
      ]
    },
    {
      number: 12,
      groups: [
        { type: "basic", count: 10, spawnInterval: 0.56, healthMultiplier: 4.1, speedMultiplier: 1.7 },
        { type: "fast", count: 9, spawnInterval: 0.42, healthMultiplier: 3.9, speedMultiplier: 2.28 },
        { type: "heavy", count: 5, spawnInterval: 0.56, healthMultiplier: 6.8, speedMultiplier: 1.84 }
      ]
    },
    {
      number: 13,
      groups: [
        { type: "basic", count: 12, spawnInterval: 0.52, healthMultiplier: 4.3, speedMultiplier: 1.74 },
        { type: "fast", count: 11, spawnInterval: 0.4, healthMultiplier: 4.1, speedMultiplier: 2.32 },
        { type: "heavy", count: 6, spawnInterval: 0.52, healthMultiplier: 7.1, speedMultiplier: 1.88 }
      ]
    },
    {
      number: 14,
      groups: [
        { type: "basic", count: 14, spawnInterval: 0.5, healthMultiplier: 4.5, speedMultiplier: 1.78 },
        { type: "fast", count: 12, spawnInterval: 0.38, healthMultiplier: 4.3, speedMultiplier: 2.36 },
        { type: "heavy", count: 7, spawnInterval: 0.5, healthMultiplier: 7.4, speedMultiplier: 1.92 }
      ]
    },
    {
      number: 15,
      groups: [
        { type: "elite", count: 5, spawnInterval: 0.66, healthMultiplier: 3.4, speedMultiplier: 1.65 },
        { type: "fast", count: 8, spawnInterval: 0.4, healthMultiplier: 4.2, speedMultiplier: 2.4 },
        { type: "heavy", count: 5, spawnInterval: 0.52, healthMultiplier: 7.6, speedMultiplier: 1.96 }
      ]
    },
    {
      number: 16,
      groups: [
        { type: "elite", count: 7, spawnInterval: 0.62, healthMultiplier: 3.8, speedMultiplier: 1.72 },
        { type: "fast", count: 9, spawnInterval: 0.38, healthMultiplier: 4.4, speedMultiplier: 2.44 },
        { type: "heavy", count: 6, spawnInterval: 0.48, healthMultiplier: 7.9, speedMultiplier: 2 }
      ]
    },
    {
      number: 17,
      groups: [
        { type: "elite", count: 9, spawnInterval: 0.58, healthMultiplier: 4.2, speedMultiplier: 1.8 },
        { type: "fast", count: 10, spawnInterval: 0.36, healthMultiplier: 4.6, speedMultiplier: 2.48 },
        { type: "heavy", count: 7, spawnInterval: 0.46, healthMultiplier: 8.2, speedMultiplier: 2.04 }
      ]
    },
    {
      number: 18,
      groups: [{ type: "elite", count: 11, spawnInterval: 0.54, healthMultiplier: 4.8, speedMultiplier: 1.88 }]
    },
    {
      number: 19,
      groups: [{ type: "elite", count: 14, spawnInterval: 0.5, healthMultiplier: 5.2, speedMultiplier: 1.95 }]
    },
    {
      number: 20,
      groups: [
        { type: "elite", count: 5, spawnInterval: 0.6, healthMultiplier: 5, speedMultiplier: 1.9 },
        { type: "volcanoBoss", count: 1, spawnInterval: 1, healthMultiplier: 6.5, speedMultiplier: 1.5 }
      ]
    }
  ].map((wave) => Object.freeze({
    number: wave.number,
    groups: Object.freeze(wave.groups.map((group) => Object.freeze(group)))
  })));

  const volcanoKingdom = Object.freeze({
    number: 5,
    name: "Volcano Kingdom",
    difficulty: "Extreme",
    mapId: "volcanokingdom",
    bossName: "Volcano King",
    startingCoins: 600,
    startingLives: 20,
    waves
  });

  global.TowerTacticsLevels = Object.freeze({
    totalLevels: global.TowerTacticsLevels.totalLevels,
    levels: Object.freeze([...levels, volcanoKingdom])
  });
})(window);
