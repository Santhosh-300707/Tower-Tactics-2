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
    }),
    elite: Object.freeze({
      health: 360,
      speed: 64,
      resistance: 0.42,
      reward: 42,
      radius: 18,
      color: "#d67d36"
    }),
    boss: Object.freeze({
      health: 1000,
      speed: 27,
      resistance: 0.24,
      reward: 180,
      radius: 27,
      color: "#82c9dc"
    }),
    volcanoBoss: Object.freeze({
      health: 1400,
      speed: 30,
      resistance: 0.32,
      reward: 300,
      radius: 34,
      color: "#ed6239"
    })
  });

  const damageColors = Object.freeze({
    archer: "#fff0bd",
    cannon: "#ffc16e",
    magic: "#8ef1db",
    generic: "#f4e3b2"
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
    const hitEffects = [];
    const damageNumbers = [];
    const defeatEffects = [];
    let nextId = 1;
    let escapedCount = 0;

    function advanceEffectList(effects, deltaSeconds) {
      for (let index = effects.length - 1; index >= 0; index -= 1) {
        effects[index].elapsed += deltaSeconds;
        if (effects[index].elapsed >= effects[index].duration) effects.splice(index, 1);
      }
    }

    function advanceEffects(deltaSeconds) {
      advanceEffectList(hitEffects, deltaSeconds);
      advanceEffectList(damageNumbers, deltaSeconds);
      advanceEffectList(defeatEffects, deltaSeconds);
    }

    function addDamageFeedback(enemy, damage, damageType, position) {
      const color = damageColors[damageType] || damageColors.generic;
      hitEffects.push({
        x: position.x,
        y: position.y,
        radius: enemy.radius,
        color,
        elapsed: 0,
        duration: 0.24
      });
      damageNumbers.push({
        x: position.x,
        y: position.y - enemy.radius - 16,
        text: `-${Math.round(damage)}`,
        color,
        elapsed: 0,
        duration: 0.72
      });
    }

    function addDefeatEffect(enemy, position) {
      defeatEffects.push({
        x: position.x,
        y: position.y,
        radius: enemy.radius,
        color: enemy.color,
        elapsed: 0,
        duration: 0.48
      });
    }

    function spawn(type, modifiers) {
      const definition = enemyTypes[type];
      if (!definition) throw new RangeError(`Unknown enemy type: ${type}`);
      const options = modifiers || {};
      const healthMultiplier = options.healthMultiplier === undefined ? 1 : options.healthMultiplier;
      const speedMultiplier = options.speedMultiplier === undefined ? 1 : options.speedMultiplier;
      if (!Number.isFinite(healthMultiplier) || healthMultiplier <= 0) {
        throw new RangeError("Enemy health multiplier must be a positive number.");
      }
      if (!Number.isFinite(speedMultiplier) || speedMultiplier <= 0) {
        throw new RangeError("Enemy speed multiplier must be a positive number.");
      }

      const enemy = {
        id: nextId,
        type,
        distance: Number.isFinite(path.spawnDistance) ? path.spawnDistance : Math.min(20, path.length),
        health: definition.health * healthMultiplier,
        maxHealth: definition.health * healthMultiplier,
        speed: definition.speed * speedMultiplier,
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
      advanceEffects(deltaSeconds);
      return escapedThisUpdate;
    }

    function damage(enemyId, rawDamage, damageType) {
      if (!Number.isFinite(rawDamage) || rawDamage <= 0) {
        throw new RangeError("Enemy damage must be a positive number.");
      }

      const index = enemies.findIndex((enemy) => enemy.id === enemyId);
      if (index === -1) {
        return { applied: false, defeated: false, remainingHealth: 0, coinsAwarded: 0 };
      }

      const enemy = enemies[index];
      const position = path.sample(enemy.distance);
      const appliedDamage = Math.min(enemy.health, rawDamage * (1 - enemy.resistance));
      enemy.health = Math.max(0, enemy.health - appliedDamage);
      addDamageFeedback(enemy, appliedDamage, damageType, position);
      const defeated = enemy.health === 0;
      let coinsAwarded = 0;

      if (defeated) {
        addDefeatEffect(enemy, position);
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

    function drawBoss(context, enemy, stride) {
      const pulse = 0.5 + Math.sin(enemy.age * 4) * 0.08;
      context.save();
      context.globalAlpha = pulse;
      context.strokeStyle = "#9cecff";
      context.lineWidth = 2;
      context.beginPath();
      context.arc(0, 0, enemy.radius + 8 + Math.sin(enemy.age * 5) * 2, 0, Math.PI * 2);
      context.stroke();
      context.restore();

      context.fillStyle = "#304e62";
      context.fillRect(-13, 15 + stride * 0.35, 9, 13);
      context.fillRect(6, 15 - stride * 0.35, 9, 13);
      context.fillStyle = "#416b80";
      context.beginPath();
      context.ellipse(0, 4, 23, 21, 0, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = enemy.color;
      context.beginPath();
      context.ellipse(0, 1, 19, 18, 0, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#d9f7ff";
      context.beginPath();
      context.moveTo(-17, -8);
      context.lineTo(-23, -25);
      context.lineTo(-8, -16);
      context.lineTo(0, -31);
      context.lineTo(8, -16);
      context.lineTo(23, -25);
      context.lineTo(17, -7);
      context.closePath();
      context.fill();
      context.fillStyle = "#527e95";
      context.beginPath();
      context.moveTo(-12, -8);
      context.lineTo(-18, -17);
      context.lineTo(-7, -13);
      context.lineTo(0, -24);
      context.lineTo(7, -13);
      context.lineTo(18, -17);
      context.lineTo(12, -7);
      context.closePath();
      context.fill();
      context.fillStyle = "#b5f6ff";
      context.fillRect(-11, -3, 5, 3);
      context.fillRect(6, -3, 5, 3);
      context.fillStyle = "#e9fbff";
      context.beginPath();
      context.moveTo(-19, 4);
      context.lineTo(-29, 1);
      context.lineTo(-24, 17);
      context.lineTo(-15, 15);
      context.closePath();
      context.fill();
      context.fillStyle = "#31586d";
      context.beginPath();
      context.moveTo(13, 1);
      context.lineTo(24, 4);
      context.lineTo(21, 19);
      context.lineTo(11, 16);
      context.closePath();
      context.fill();
    }

    function drawElite(context, enemy, stride) {
      context.fillStyle = "#493128";
      context.fillRect(-9, 10 + stride * 0.35, 6, 10);
      context.fillRect(6, 10 - stride * 0.35, 6, 10);
      context.fillStyle = "#633b2c";
      context.beginPath();
      context.ellipse(0, 3, 17, 15, 0, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = enemy.color;
      context.beginPath();
      context.ellipse(0, 0, 14, 12, 0, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#4a3130";
      context.beginPath();
      context.moveTo(-14, -5);
      context.lineTo(-18, -19);
      context.lineTo(-7, -13);
      context.lineTo(0, -22);
      context.lineTo(8, -13);
      context.lineTo(18, -18);
      context.lineTo(14, -3);
      context.closePath();
      context.fill();
      context.fillStyle = "#ffc05a";
      context.fillRect(-10, -5, 6, 3);
      context.fillRect(5, -5, 6, 3);
      context.strokeStyle = "#ffb04b";
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(-7, 4);
      context.lineTo(0, 9);
      context.lineTo(8, 3);
      context.stroke();
      context.fillStyle = "#34282b";
      context.beginPath();
      context.moveTo(12, 1);
      context.lineTo(23, 4);
      context.lineTo(19, 20);
      context.lineTo(10, 15);
      context.closePath();
      context.fill();
    }

    function drawVolcanoBoss(context, enemy, stride) {
      const pulse = 0.5 + Math.sin(enemy.age * 4.5) * 0.12;
      context.save();
      context.globalAlpha = pulse;
      context.shadowColor = "#ff4a22";
      context.shadowBlur = 14;
      context.strokeStyle = "#ff8a37";
      context.lineWidth = 3;
      context.beginPath();
      context.arc(0, 0, enemy.radius + 9 + Math.sin(enemy.age * 5.5) * 2, 0, Math.PI * 2);
      context.stroke();
      context.restore();

      context.fillStyle = "#33262b";
      context.fillRect(-16, 20 + stride * 0.3, 11, 15);
      context.fillRect(6, 20 - stride * 0.3, 11, 15);
      context.fillStyle = "#5b302c";
      context.beginPath();
      context.ellipse(0, 5, 29, 27, 0, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = enemy.color;
      context.beginPath();
      context.ellipse(0, 1, 24, 23, 0, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#30252b";
      context.beginPath();
      context.moveTo(-21, -6);
      context.lineTo(-29, -26);
      context.lineTo(-13, -20);
      context.lineTo(-4, -35);
      context.lineTo(5, -23);
      context.lineTo(22, -32);
      context.lineTo(20, -8);
      context.closePath();
      context.fill();
      context.fillStyle = "#ff9737";
      context.beginPath();
      context.moveTo(-17, -8);
      context.lineTo(-22, -21);
      context.lineTo(-11, -16);
      context.lineTo(-4, -29);
      context.lineTo(3, -18);
      context.lineTo(17, -26);
      context.lineTo(16, -8);
      context.closePath();
      context.fill();
      context.fillStyle = "#fff0a1";
      context.fillRect(-13, -2, 7, 4);
      context.fillRect(7, -2, 7, 4);
      context.strokeStyle = "#ffca58";
      context.lineWidth = 3;
      context.beginPath();
      context.moveTo(-13, 8);
      context.lineTo(-5, 15);
      context.lineTo(1, 8);
      context.lineTo(9, 15);
      context.lineTo(15, 7);
      context.stroke();
      context.fillStyle = "#39262a";
      context.beginPath();
      context.moveTo(16, 2);
      context.lineTo(31, 6);
      context.lineTo(27, 25);
      context.lineTo(13, 20);
      context.closePath();
      context.fill();
    }

    function drawEnemy(context, enemy) {
      const position = path.sample(enemy.distance);
      const healthRatio = enemy.health / enemy.maxHealth;
      const isBoss = enemy.type === "boss" || enemy.type === "volcanoBoss";
      const barWidth = enemy.type === "volcanoBoss" ? 104 : enemy.type === "boss" ? 88 : enemy.type === "elite" ? 48 : enemy.type === "heavy" ? 40 : 34;
      const barHeight = enemy.type === "volcanoBoss" ? 10 : isBoss ? 8 : 5;
      const bob = Math.sin(enemy.age * 10) * 1.4;
      const stride = Math.sin(enemy.age * 13) * 2.4;

      context.save();
      context.translate(position.x, position.y);
      context.fillStyle = "rgba(35, 38, 31, .3)";
      context.beginPath();
      context.ellipse(1, enemy.radius * 0.75, enemy.radius * 1.25, 6, 0, 0, Math.PI * 2);
      context.fill();

      context.fillStyle = "rgba(38, 42, 34, .82)";
      context.fillRect(-barWidth / 2, -enemy.radius - 17, barWidth, barHeight);
      context.fillStyle = enemy.type === "boss"
        ? healthRatio > 0.5 ? "#83e6f4" : "#f08c83"
        : enemy.type === "volcanoBoss"
          ? healthRatio > 0.5 ? "#ffac43" : "#f24e35"
          : enemy.type === "elite"
            ? healthRatio > 0.5 ? "#f8a344" : "#ed6543"
            : healthRatio > 0.6 ? "#8bd283" : healthRatio > 0.3 ? "#e5c365" : "#e97168";
      context.fillRect(-barWidth / 2 + 1, -enemy.radius - 16, (barWidth - 2) * healthRatio, barHeight - 2);

      context.translate(0, bob);
      context.rotate(position.angle);
      if (enemy.type === "fast") drawFast(context, enemy, stride);
      else if (enemy.type === "heavy") drawHeavy(context, enemy, stride);
      else if (enemy.type === "elite") drawElite(context, enemy, stride);
      else if (enemy.type === "boss") drawBoss(context, enemy, stride);
      else if (enemy.type === "volcanoBoss") drawVolcanoBoss(context, enemy, stride);
      else drawBasic(context, enemy, stride);
      context.restore();
    }

    function drawHitEffects(context) {
      for (const effect of hitEffects) {
        const progress = effect.elapsed / effect.duration;
        const alpha = 1 - progress;
        context.save();
        context.globalAlpha = alpha;
        context.strokeStyle = effect.color;
        context.lineWidth = 2;
        context.beginPath();
        context.arc(effect.x, effect.y, effect.radius * 0.6 + progress * 10, 0, Math.PI * 2);
        context.stroke();
        for (let index = 0; index < 4; index += 1) {
          const angle = index * Math.PI / 2 + Math.PI / 4;
          const innerRadius = effect.radius + progress * 3;
          const outerRadius = innerRadius + 4 * (1 - progress);
          context.beginPath();
          context.moveTo(
            effect.x + Math.cos(angle) * innerRadius,
            effect.y + Math.sin(angle) * innerRadius
          );
          context.lineTo(
            effect.x + Math.cos(angle) * outerRadius,
            effect.y + Math.sin(angle) * outerRadius
          );
          context.stroke();
        }
        context.restore();
      }
    }

    function drawDefeatEffects(context) {
      for (const effect of defeatEffects) {
        const progress = effect.elapsed / effect.duration;
        context.save();
        context.globalAlpha = 1 - progress;
        context.strokeStyle = effect.color;
        context.lineWidth = 2.5;
        context.beginPath();
        context.arc(effect.x, effect.y, effect.radius * 0.5 + progress * 20, 0, Math.PI * 2);
        context.stroke();
        for (let index = 0; index < 6; index += 1) {
          const angle = index * Math.PI / 3;
          const innerRadius = effect.radius * 0.4 + progress * 5;
          const outerRadius = effect.radius + progress * 15;
          context.beginPath();
          context.moveTo(
            effect.x + Math.cos(angle) * innerRadius,
            effect.y + Math.sin(angle) * innerRadius
          );
          context.lineTo(
            effect.x + Math.cos(angle) * outerRadius,
            effect.y + Math.sin(angle) * outerRadius
          );
          context.stroke();
        }
        context.restore();
      }
    }

    function drawDamageNumbers(context) {
      for (const number of damageNumbers) {
        const progress = number.elapsed / number.duration;
        const y = number.y - progress * 24;
        context.save();
        context.globalAlpha = 1 - progress;
        context.font = "700 13px Consolas, monospace";
        context.textAlign = "center";
        context.lineWidth = 3;
        context.strokeStyle = "rgba(25, 32, 29, .9)";
        context.fillStyle = number.color;
        context.strokeText(number.text, number.x, y);
        context.fillText(number.text, number.x, y);
        context.restore();
      }
    }

    function draw(context) {
      for (const enemy of enemies) drawEnemy(context, enemy);
      drawHitEffects(context);
      drawDefeatEffects(context);
      drawDamageNumbers(context);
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

    function getBossStatus() {
      const boss = enemies.find((enemy) => enemy.type === "boss" || enemy.type === "volcanoBoss");
      if (!boss) return null;
      return Object.freeze({
        type: boss.type,
        health: boss.health,
        maxHealth: boss.maxHealth
      });
    }

    function clear() {
      enemies.length = 0;
      hitEffects.length = 0;
      damageNumbers.length = 0;
      defeatEffects.length = 0;
      escapedCount = 0;
    }

    return Object.freeze({
      spawn,
      update,
      damage,
      draw,
      clear,
      getActiveEnemies,
      getBossStatus,
      get visualEffectCount() {
        return hitEffects.length + damageNumbers.length + defeatEffects.length;
      },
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
