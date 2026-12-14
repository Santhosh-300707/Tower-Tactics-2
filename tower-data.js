(function (global) {
  "use strict";

  const towerTypes = Object.freeze({
    archer: Object.freeze({
      name: "Archer Tower",
      cost: 50,
      damage: 24,
      attackRange: 155,
      attackSpeed: 1.2,
      projectileSpeed: 420,
      placementRadius: 18,
      color: "#91c978",
      accent: "#d8bf8d"
    }),
    cannon: Object.freeze({
      name: "Cannon Tower",
      cost: 80,
      damage: 60,
      attackRange: 126,
      attackSpeed: 0.55,
      projectileSpeed: 280,
      placementRadius: 22,
      color: "#d79568",
      accent: "#d0b782"
    }),
    magic: Object.freeze({
      name: "Magic Tower",
      cost: 70,
      damage: 18,
      attackRange: 142,
      attackSpeed: 2,
      projectileSpeed: 650,
      placementRadius: 18,
      color: "#9b82df",
      accent: "#7edccc"
    })
  });

  global.TowerTacticsTowerData = Object.freeze({ types: towerTypes });
})(window);
