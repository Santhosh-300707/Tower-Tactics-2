(function (global) {
  "use strict";

  const waves = Object.freeze([
    {
      number: 1,
      groups: [
        { type: "basic", count: 5, spawnInterval: 1.1, healthMultiplier: 1, speedMultiplier: 1 }
      ]
    },
    {
      number: 2,
      groups: [
        { type: "basic", count: 6, spawnInterval: 1.05, healthMultiplier: 1.04, speedMultiplier: 1 }
      ]
    },
    {
      number: 3,
      groups: [
        { type: "basic", count: 7, spawnInterval: 1, healthMultiplier: 1.08, speedMultiplier: 1.02 }
      ]
    },
    {
      number: 4,
      groups: [
        { type: "basic", count: 5, spawnInterval: 1, healthMultiplier: 1.12, speedMultiplier: 1.02 },
        { type: "fast", count: 2, spawnInterval: 0.9, healthMultiplier: 1, speedMultiplier: 1.04 }
      ]
    },
    {
      number: 5,
      groups: [
        { type: "basic", count: 5, spawnInterval: 0.95, healthMultiplier: 1.16, speedMultiplier: 1.04 },
        { type: "fast", count: 3, spawnInterval: 0.85, healthMultiplier: 1.04, speedMultiplier: 1.08 }
      ]
    },
    {
      number: 6,
      groups: [
        { type: "fast", count: 6, spawnInterval: 0.85, healthMultiplier: 1.08, speedMultiplier: 1.12 }
      ]
    },
    {
      number: 7,
      groups: [
        { type: "fast", count: 8, spawnInterval: 0.78, healthMultiplier: 1.12, speedMultiplier: 1.16 }
      ]
    },
    {
      number: 8,
      groups: [
        { type: "basic", count: 5, spawnInterval: 0.85, healthMultiplier: 1.22, speedMultiplier: 1.06 },
        { type: "fast", count: 4, spawnInterval: 0.72, healthMultiplier: 1.12, speedMultiplier: 1.18 }
      ]
    },
    {
      number: 9,
      groups: [
        { type: "basic", count: 4, spawnInterval: 0.8, healthMultiplier: 1.28, speedMultiplier: 1.08 },
        { type: "fast", count: 4, spawnInterval: 0.68, healthMultiplier: 1.18, speedMultiplier: 1.2 },
        { type: "heavy", count: 2, spawnInterval: 1.2, healthMultiplier: 1.12, speedMultiplier: 0.98 }
      ]
    },
    {
      number: 10,
      groups: [
        { type: "heavy", count: 5, spawnInterval: 1.15, healthMultiplier: 1.35, speedMultiplier: 1.02 },
        { type: "basic", count: 3, spawnInterval: 0.78, healthMultiplier: 1.3, speedMultiplier: 1.1 }
      ]
    }
  ].map((wave) => Object.freeze({
    number: wave.number,
    groups: Object.freeze(wave.groups.map((group) => Object.freeze(group)))
  })));

  const greenValley = Object.freeze({
    number: 1,
    name: "Green Valley",
    difficulty: "Easy",
    mapId: "greenridge",
    startingCoins: 200,
    startingLives: 20,
    waves
  });

  global.TowerTacticsLevels = Object.freeze({
    totalLevels: 5,
    levels: Object.freeze([greenValley])
  });
})(window);
