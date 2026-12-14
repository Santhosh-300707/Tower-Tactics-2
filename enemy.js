(function (global) {
  "use strict";

  const enemyTypes = Object.freeze({
    basic: Object.freeze({
      health: 100,
      speed: 56,
      resistance: 0.05,
      reward: 10,
      radius: 12,
      color: "#a9564d"
    }),
    fast: Object.freeze({
      health: 62,
      speed: 88,
      resistance: 0,
      reward: 14,
      radius: 10,
      color: "#53a88b"
    }),
    heavy: Object.freeze({
      health: 230,
      speed: 34,
      resistance: 0.3,
      reward: 24,
      radius: 16,
      color: "#737b83"
    })
  });

  function createEnemySystem(path, hooks) {
    if (!path || typeof path.sample !== "function" || !Number.isFinite(path.length)) {
      throw new TypeError("Enemy movement requires a valid battlefield path.");
    }

    const onDefeated = hooks ? hooks.onDefeated : undefined;
    if (onDefeated !== undefined && typeof onDefeated !== "function") {
      throw new TypeError("The enemy defeat handler must be a function.");
    }

    const enemies = [];
    let nextId = 1;
    let escapedCount = 0;

    function spawn(type) {
      const definition = enemyTypes[type];
      if (!definition) throw new RangeError(`Unknown enemy type: ${type}`);

      const enemy = {
        id: nextId,
        type,
        distance: Math.min(20, path.length),
        health: definition.health,
        maxHealth: definition.health,
        speed: definition.speed,
        resistance: definition.resistance,
        reward: definition.reward,
        radius: definition.radius,
        color: definition.color,
        age: 0,
        rewarded: false
      };
      nextId += 1;
      enemies.push(enemy);
      return enemy.id;
    }

    function update(deltaSeconds) {
      if (!Number.isFinite(deltaSeconds) || deltaSeconds < 0) {
        throw new RangeError("Enemy update time must be a non-negative number.");
      }

      let escapedThisUpdate = 0;
      for (let index = enemies.length - 1; index >= 0; index -= 1) {
        const enemy = enemies[index];
        enemy.age += deltaSeconds;
        enemy.distance += enemy.speed * deltaSeconds;
        if (enemy.distance >= path.length) {
          enemies.splice(index, 1);
          escapedCount += 1;
          escapedThisUpdate += 1;
        }
      }
      return escapedThisUpdate;
    }

    function damage(enemyId, rawDamage) {
      if (!Number.isFinite(rawDamage) || rawDamage <= 0) {
        throw new RangeError("Enemy damage must be a positive number.");
      }

      const index = enemies.findIndex((enemy) => enemy.id === enemyId);
      if (index === -1) {
        return { applied: false, defeated: false, remainingHealth: 0, coinsAwarded: 0 };
      }

      const enemy = enemies[index];
      const appliedDamage = Math.min(enemy.health, rawDamage * (1 - enemy.resistance));
      enemy.health = Math.max(0, enemy.health - appliedDamage);
      const defeated = enemy.health === 0;
      let coinsAwarded = 0;

      if (defeated) {
        enemies.splice(index, 1);
        if (!enemy.rewarded) {
          enemy.rewarded = true;
          coinsAwarded = enemy.reward;
          if (onDefeated) {
            onDefeated(Object.freeze({
              id: enemy.id,
              type: enemy.type,
              reward: coinsAwarded
            }));
          }
        }
      }

      return {
        applied: true,
        defeated,
        remainingHealth: enemy.health,
        damage: appliedDamage,
        coinsAwarded
      };
    }

    function drawBasic(context, enemy, stride) {
      context.fillStyle = "#543c35";
      context.fillRect(-6, 5 + stride, 4, 7);
      context.fillRect(4, 5 - stride, 4, 7);
      context.fillStyle = "#653f3c";
      context.beginPath();
      context.ellipse(0, 1, 11, 8, 0, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = enemy.color;
      context.beginPath();
      context.ellipse(0, 0, 9, 7, 0, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#d4a36f";
      context.beginPath();
      context.arc(6, -5, 6, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#73453e";
      context.beginPath();
      context.moveTo(1, -8);
      context.lineTo(3, -15);
      context.lineTo(8, -9);
      context.lineTo(12, -14);
      context.lineTo(13, -5);
      context.closePath();
      context.fill();
      context.fillStyle = "#f4e3b2";
      context.beginPath();
      context.arc(8, -6, 1.5, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#d8c38b";
      context.beginPath();
      context.moveTo(-8, -2);
      context.lineTo(-14, -5);
      context.lineTo(-12, 4);
      context.closePath();
      context.fill();
    }

    function drawFast(context, enemy, stride) {
      context.strokeStyle = "rgba(204, 241, 189, .78)";
      context.lineWidth = 2;
      for (let index = 0; index < 3; index += 1) {
        const offset = index * 4;
        context.beginPath();
        context.moveTo(-12 - offset, -5 + offset);
        context.lineTo(-19 - offset, -5 + offset);
        context.stroke();
      }
      context.fillStyle = "#365a55";
      context.fillRect(-4, 4 + stride, 3, 8);
      context.fillRect(5, 4 - stride, 3, 8);
      context.fillStyle = enemy.color;
      context.beginPath();
      context.moveTo(-11, 1);
      context.lineTo(-4, -7);
      context.lineTo(6, -6);
      context.lineTo(12, 0);
      context.lineTo(5, 6);
      context.lineTo(-6, 6);
      context.closePath();
      context.fill();
      context.fillStyle = "#b8dfbb";
      context.beginPath();
      context.arc(7, -5, 5, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#244b43";
      context.beginPath();
      context.moveTo(3, -8);
      context.lineTo(8, -15);
      context.lineTo(12, -7);
      context.closePath();
      context.fill();
      context.fillStyle = "#f4e3b2";
      context.beginPath();
      context.arc(9, -5, 1.3, 0, Math.PI * 2);
      context.fill();
    }

    function drawHeavy(context, enemy, stride) {
      context.fillStyle = "#4a4b50";
      context.fillRect(-7, 8 + stride * 0.5, 5, 8);
      context.fillRect(5, 8 - stride * 0.5, 5, 8);
      context.fillStyle = "#454d56";
      context.beginPath();
      context.ellipse(0, 1, 15, 12, 0, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = enemy.color;
      context.beginPath();
      context.ellipse(0, 0, 12, 10, 0, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#a9b0b0";
      context.beginPath();
      context.moveTo(-8, -7);
      context.lineTo(-12, -15);
      context.lineTo(-2, -11);
      context.lineTo(4, -14);
      context.lineTo(12, -7);
      context.lineTo(9, 0);
      context.lineTo(-6, 0);
      context.closePath();
      context.fill();
      context.fillStyle = "#f1d88e";
      context.fillRect(5, -5, 3, 2);
      context.fillStyle = "#4d555e";
      context.beginPath();
      context.moveTo(10, -1);
      context.lineTo(18, 2);
      context.lineTo(15, 11);
      context.lineTo(8, 8);
      context.closePath();
      context.fill();
    }

    function drawEnemy(context, enemy) {
      const position = path.sample(enemy.distance);
      const healthRatio = enemy.health / enemy.maxHealth;
      const barWidth = enemy.type === "heavy" ? 40 : 34;
      const bob = Math.sin(enemy.age * 10) * 1.4;
      const stride = Math.sin(enemy.age * 13) * 2.4;

      context.save();
      context.translate(position.x, position.y);
      context.fillStyle = "rgba(35, 38, 31, .3)";
      context.beginPath();
      context.ellipse(1, enemy.radius * 0.75, enemy.radius * 1.25, 6, 0, 0, Math.PI * 2);
      context.fill();

      context.fillStyle = "rgba(38, 42, 34, .82)";
      context.fillRect(-barWidth / 2, -enemy.radius - 14, barWidth, 5);
      context.fillStyle = healthRatio > 0.6 ? "#8bd283" : healthRatio > 0.3 ? "#e5c365" : "#e97168";
      context.fillRect(-barWidth / 2 + 1, -enemy.radius - 13, (barWidth - 2) * healthRatio, 3);

      context.translate(0, bob);
      context.rotate(position.angle);
      if (enemy.type === "fast") drawFast(context, enemy, stride);
      else if (enemy.type === "heavy") drawHeavy(context, enemy, stride);
      else drawBasic(context, enemy, stride);
      context.restore();
    }

    function draw(context) {
      for (const enemy of enemies) drawEnemy(context, enemy);
    }

    function getActiveEnemies() {
      return enemies.map((enemy) => {
        const position = path.sample(enemy.distance);
        return {
          id: enemy.id,
          type: enemy.type,
          x: position.x,
          y: position.y,
          angle: position.angle,
          health: enemy.health,
          maxHealth: enemy.maxHealth,
          speed: enemy.speed,
          radius: enemy.radius,
          resistance: enemy.resistance,
          reward: enemy.reward
        };
      });
    }

    function clear() {
      enemies.length = 0;
      escapedCount = 0;
    }

    return Object.freeze({
      spawn,
      update,
      damage,
      draw,
      clear,
      getActiveEnemies,
      get activeCount() {
        return enemies.length;
      },
      get escapedCount() {
        return escapedCount;
      }
    });
  }

  global.TowerTacticsEnemies = Object.freeze({
    types: enemyTypes,
    createEnemySystem
  });
})(window);
