(function (global) {
  "use strict";

  const towerTypes = global.TowerTacticsTowerData.types;
  const ATTACK_ANIMATION_DURATION = 0.22;

  function drawPolygon(context, points, fill, stroke) {
    context.beginPath();
    points.forEach((point, index) => {
      if (index === 0) context.moveTo(point.x, point.y);
      else context.lineTo(point.x, point.y);
    });
    context.closePath();
    context.fillStyle = fill;
    context.fill();
    if (stroke) {
      context.strokeStyle = stroke;
      context.lineWidth = 2;
      context.stroke();
    }
  }

  function drawBase(context, type) {
    const definition = towerTypes[type];
    context.fillStyle = "rgba(25, 39, 31, .35)";
    context.beginPath();
    context.ellipse(0, 12, 19, 9, 0, 0, Math.PI * 2);
    context.fill();

    if (type === "magic") {
      drawPolygon(context, [
        { x: 0, y: 13 }, { x: 15, y: 7 }, { x: 15, y: -3 },
        { x: 0, y: -9 }, { x: -15, y: -3 }, { x: -15, y: 7 }
      ], "#4d426f", "#b8a5ee");
      context.fillStyle = "#7965a6";
      context.fillRect(-8, 2, 16, 8);
      return;
    }

    context.fillStyle = "#4d5848";
    context.beginPath();
    context.ellipse(0, 7, 18, 10, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = type === "cannon" ? "#8c7655" : "#776247";
    context.fillRect(-15, -1, 30, 12);
    context.fillStyle = definition.accent;
    context.fillRect(-12, 1, 24, 3);
  }

  function drawArcher(context, definition, animation) {
    drawBase(context, "archer");
    context.fillStyle = "#674c35";
    context.fillRect(-10, -13, 20, 15);
    context.fillStyle = definition.color;
    context.fillRect(-8, -12, 16, 13);
    drawPolygon(context, [
      { x: -13, y: -12 }, { x: 0, y: -24 }, { x: 13, y: -12 }
    ], "#567749", "#d4d8a1");
    context.fillStyle = "#344632";
    context.fillRect(-3, -8, 6, 8);

    context.strokeStyle = "#e7d6a5";
    context.lineWidth = 2;
    context.beginPath();
    context.arc(10, -9, 8, -1.35, 1.35);
    context.stroke();
    context.strokeStyle = "#eadfbd";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(12, -16);
    context.lineTo(12, -2);
    context.stroke();

    if (animation > 0) {
      const progress = 1 - animation / ATTACK_ANIMATION_DURATION;
      context.strokeStyle = "#f4e3b2";
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(-2 + progress * 13, -9);
      context.lineTo(8 + progress * 13, -9);
      context.stroke();
    }
  }

  function drawCannon(context, definition, animation) {
    drawBase(context, "cannon");
    context.fillStyle = "#655340";
    context.beginPath();
    context.arc(0, -7, 11, Math.PI, 0);
    context.lineTo(11, 0);
    context.lineTo(-11, 0);
    context.closePath();
    context.fill();
    context.fillStyle = definition.color;
    context.beginPath();
    context.arc(0, -8, 8, Math.PI, 0);
    context.lineTo(8, -1);
    context.lineTo(-8, -1);
    context.closePath();
    context.fill();
    context.strokeStyle = "#363b3d";
    context.lineWidth = 7;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(2, -11);
    context.lineTo(16, -16);
    context.stroke();
    context.fillStyle = "#d9d4ba";
    context.beginPath();
    context.arc(16, -16, 3, 0, Math.PI * 2);
    context.fill();

    if (animation > 0) {
      context.fillStyle = `rgba(255, 207, 123, ${Math.min(1, animation / 0.12)})`;
      context.beginPath();
      context.arc(21, -16, 8 * (animation / ATTACK_ANIMATION_DURATION), 0, Math.PI * 2);
      context.fill();
    }
  }

  function drawMagic(context, definition, animation) {
    drawBase(context, "magic");
    context.fillStyle = "#453d62";
    context.fillRect(-8, -10, 16, 14);
    context.fillStyle = "#7760a7";
    context.fillRect(-5, -13, 10, 7);
    const glow = animation > 0 ? 0.45 + animation * 1.7 : 0.4;
    context.fillStyle = `rgba(126, 220, 204, ${Math.min(glow, 0.85)})`;
    context.beginPath();
    context.arc(0, -18, 11 + animation * 10, 0, Math.PI * 2);
    context.fill();
    drawPolygon(context, [
      { x: 0, y: -29 }, { x: 8, y: -18 }, { x: 0, y: -8 }, { x: -8, y: -18 }
    ], definition.accent, "#d5fff2");
    context.fillStyle = "#f1f0c4";
    context.beginPath();
    context.arc(-12, -19, 1.5, 0, Math.PI * 2);
    context.arc(12, -19, 1.5, 0, Math.PI * 2);
    context.fill();
  }

  function drawTowerSprite(context, type, x, y, scale, animation) {
    const definition = towerTypes[type];
    if (!definition) throw new RangeError(`Unknown tower type: ${type}`);

    context.save();
    context.translate(x, y);
    context.scale(scale, scale);
    if (type === "archer") drawArcher(context, definition, animation);
    else if (type === "cannon") drawCannon(context, definition, animation);
    else drawMagic(context, definition, animation);
    context.restore();
  }

  function createTowerSystem() {
    const towers = [];
    let nextId = 1;

    function create(type, position) {
      const definition = towerTypes[type];
      if (!definition) throw new RangeError(`Unknown tower type: ${type}`);
      if (!position || !Number.isFinite(position.x) || !Number.isFinite(position.y)) {
        throw new TypeError("Tower placement requires a finite x/y position.");
      }

      const tower = {
        id: `tower-${nextId}`,
        type,
        name: definition.name,
        cost: definition.cost,
        damage: definition.damage,
        attackRange: definition.attackRange,
        attackSpeed: definition.attackSpeed,
        projectileSpeed: definition.projectileSpeed,
        radius: definition.placementRadius,
        upgradeLevel: 1,
        position: { x: position.x, y: position.y },
        attackAnimation: 0
      };
      nextId += 1;
      towers.push(tower);
      return tower;
    }

    function getTowers() {
      return towers.map((tower) => ({
        ...tower,
        position: { x: tower.position.x, y: tower.position.y }
      }));
    }

    function getUpgradeQuote(towerId) {
      const tower = towers.find((item) => item.id === towerId);
      if (!tower) return null;
      const definition = towerTypes[tower.type];
      const cost = definition.upgradeCosts[tower.upgradeLevel - 1];
      if (cost === undefined) return null;
      return Object.freeze({ towerId, cost, nextLevel: tower.upgradeLevel + 1 });
    }

    function upgrade(towerId) {
      const tower = towers.find((item) => item.id === towerId);
      const quote = getUpgradeQuote(towerId);
      if (!tower || !quote) return null;

      const definition = towerTypes[tower.type];
      tower.upgradeLevel = quote.nextLevel;
      tower.damage = Math.round(definition.damage * (1 + (tower.upgradeLevel - 1) * 0.2));
      tower.attackRange = definition.attackRange + (tower.upgradeLevel - 1) * 5;
      tower.attackSpeed = Number((definition.attackSpeed * (1 + (tower.upgradeLevel - 1) * 0.1)).toFixed(2));
      tower.projectileSpeed = definition.projectileSpeed * (1 + (tower.upgradeLevel - 1) * 0.08);
      return Object.freeze({ ...tower, position: { ...tower.position }, cost: quote.cost });
    }

    function update(deltaSeconds) {
      if (!Number.isFinite(deltaSeconds) || deltaSeconds < 0) {
        throw new RangeError("Tower update time must be a non-negative number.");
      }
      for (const tower of towers) {
        tower.attackAnimation = Math.max(0, tower.attackAnimation - deltaSeconds);
      }
    }

    function triggerAttack(towerId) {
      const tower = towers.find((item) => item.id === towerId);
      if (!tower) return false;
      tower.attackAnimation = ATTACK_ANIMATION_DURATION;
      return true;
    }

    function render(context) {
      for (const tower of towers) {
        drawTowerSprite(
          context,
          tower.type,
          tower.position.x,
          tower.position.y,
          1,
          tower.attackAnimation
        );
      }
    }

    function renderPreview(context, type, x, y, scale, opacity) {
      context.save();
      context.globalAlpha = opacity === undefined ? 1 : opacity;
      drawTowerSprite(context, type, x, y, scale, 0);
      context.restore();
    }

    function clear() {
      towers.length = 0;
    }

    return Object.freeze({
      create,
      getTowers,
      getUpgradeQuote,
      upgrade,
      update,
      triggerAttack,
      render,
      renderPreview,
      clear
    });
  }

  global.TowerTacticsTowers = Object.freeze({ createTowerSystem });
})(window);
