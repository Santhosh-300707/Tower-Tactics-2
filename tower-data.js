(function (global) {
  "use strict";

  const towerTypes = Object.freeze({
    archer: Object.freeze({
      name: "Archer Tower",
      cost: 50,
      damage: 20,
      attackRange: 155,
      attackSpeed: 1.1,
      projectileSpeed: 420,
      upgradeCosts: Object.freeze([100, 160]),
      placementRadius: 18,
      color: "#91c978",
      accent: "#d8bf8d"
    }),
    cannon: Object.freeze({
      name: "Cannon Tower",
      cost: 80,
      damage: 64,
      attackRange: 132,
      attackSpeed: 0.55,
      projectileSpeed: 280,
      upgradeCosts: Object.freeze([130, 200]),
      placementRadius: 22,
      color: "#d79568",
      accent: "#d0b782"
    }),
    magic: Object.freeze({
      name: "Magic Tower",
      cost: 70,
      damage: 16,
      attackRange: 142,
      attackSpeed: 1.8,
      projectileSpeed: 650,
      upgradeCosts: Object.freeze([115, 180]),
      placementRadius: 18,
      color: "#9b82df",
      accent: "#7edccc"
    })
  });

  global.TowerTacticsTowerData = Object.freeze({ types: towerTypes });
})(window);
