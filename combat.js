(function (global) {
  "use strict";

  const projectileVisuals = Object.freeze({
    archer: Object.freeze({ radius: 2.5, impactDuration: 0.2 }),
    cannon: Object.freeze({ radius: 5, impactDuration: 0.42 }),
    magic: Object.freeze({ radius: 5.5, impactDuration: 0.34 })
  });

  function createCombatSystem(towerSystem, enemySystem) {
    if (
      !towerSystem ||
      typeof towerSystem.getTowers !== "function" ||
      typeof towerSystem.triggerAttack !== "function" ||
      !enemySystem ||
      typeof enemySystem.getActiveEnemies !== "function" ||
      typeof enemySystem.damage !== "function"
    ) {
      throw new TypeError("Combat requires tower and enemy systems with targeting and damage support.");
    }

    const towerStates = new Map();
    const projectiles = [];
    const impacts = [];
    let nextProjectileId = 1;

    function findTarget(tower, state, enemiesById) {
      let closestTarget = null;
      let closestDistance = Infinity;
      for (const enemy of enemiesById.values()) {
        const distance = Math.hypot(enemy.x - tower.position.x, enemy.y - tower.position.y);
        if (distance <= tower.attackRange && distance < closestDistance) {
          closestTarget = enemy;
          closestDistance = distance;
        }
      }
      state.targetId = closestTarget ? closestTarget.id : null;
      return closestTarget;
    }

    function projectileOrigin(tower) {
      if (tower.type === "archer") {
        return { x: tower.position.x + 7, y: tower.position.y - 9 };
      }
      if (tower.type === "cannon") {
        return { x: tower.position.x + 16, y: tower.position.y - 16 };
      }
      return { x: tower.position.x, y: tower.position.y - 20 };
    }

    function fire(tower, target) {
      const origin = projectileOrigin(tower);
      const visual = projectileVisuals[tower.type];
      projectiles.push({
        id: nextProjectileId,
        type: tower.type,
        towerId: tower.id,
        targetId: target.id,
        x: origin.x,
        y: origin.y,
        angle: Math.atan2(target.y - origin.y, target.x - origin.x),
        speed: tower.projectileSpeed,
        damage: tower.damage,
        radius: visual.radius
      });
      nextProjectileId += 1;
      towerSystem.triggerAttack(tower.id);
    }

    function addImpact(type, x, y) {
      impacts.push({
        type,
        x,
        y,
        elapsed: 0,
        duration: projectileVisuals[type].impactDuration
      });
    }

    function updateProjectiles(deltaSeconds, enemiesById) {
      for (let index = projectiles.length - 1; index >= 0; index -= 1) {
        const projectile = projectiles[index];
        const target = enemiesById.get(projectile.targetId);
        if (!target) {
          projectiles.splice(index, 1);
          continue;
        }

        const deltaX = target.x - projectile.x;
        const deltaY = target.y - projectile.y;
        const distance = Math.hypot(deltaX, deltaY);
        const collisionDistance = target.radius + projectile.radius;
        const travelDistance = projectile.speed * deltaSeconds;
        if (distance <= collisionDistance + travelDistance) {
          const result = enemySystem.damage(target.id, projectile.damage, projectile.type);
          projectiles.splice(index, 1);
          if (result.applied) {
            target.health = result.remainingHealth;
            if (result.defeated) enemiesById.delete(target.id);
            addImpact(projectile.type, target.x, target.y);
          }
          continue;
        }

        if (distance > 0) {
          projectile.angle = Math.atan2(deltaY, deltaX);
          projectile.x += (deltaX / distance) * travelDistance;
          projectile.y += (deltaY / distance) * travelDistance;
        }
      }
    }

    function updateImpacts(deltaSeconds) {
      for (let index = impacts.length - 1; index >= 0; index -= 1) {
        impacts[index].elapsed += deltaSeconds;
        if (impacts[index].elapsed >= impacts[index].duration) impacts.splice(index, 1);
      }
    }

    function update(deltaSeconds) {
      if (!Number.isFinite(deltaSeconds) || deltaSeconds < 0) {
        throw new RangeError("Combat update time must be a non-negative number.");
      }

      updateImpacts(deltaSeconds);
      const enemiesById = new Map(
        enemySystem.getActiveEnemies().map((enemy) => [enemy.id, enemy])
      );
      updateProjectiles(deltaSeconds, enemiesById);

      const towers = towerSystem.getTowers();
      const activeTowerIds = new Set(towers.map((tower) => tower.id));
      for (const towerId of towerStates.keys()) {
        if (!activeTowerIds.has(towerId)) towerStates.delete(towerId);
      }

      for (const tower of towers) {
        let state = towerStates.get(tower.id);
        if (!state) {
          state = { cooldown: 0, targetId: null };
          towerStates.set(tower.id, state);
        }
        state.cooldown = Math.max(0, state.cooldown - deltaSeconds);

        const target = findTarget(tower, state, enemiesById);
        if (!target || state.cooldown > 0) continue;

        fire(tower, target);
        state.cooldown = 1 / tower.attackSpeed;
      }
    }

    function drawProjectile(context, projectile) {
      context.save();
      context.translate(projectile.x, projectile.y);
      context.rotate(projectile.angle);

      if (projectile.type === "archer") {
        context.strokeStyle = "#f3dfaa";
        context.lineWidth = 2;
        context.beginPath();
        context.moveTo(-8, 0);
        context.lineTo(5, 0);
        context.stroke();
        context.fillStyle = "#d5b879";
        context.beginPath();
        context.moveTo(7, 0);
        context.lineTo(2, -3);
        context.lineTo(2, 3);
        context.closePath();
        context.fill();
        context.strokeStyle = "#b8d28b";
        context.lineWidth = 1.5;
        context.beginPath();
        context.moveTo(-7, 0);
        context.lineTo(-10, -3);
        context.moveTo(-7, 0);
        context.lineTo(-10, 3);
        context.stroke();
      } else if (projectile.type === "cannon") {
        context.fillStyle = "rgba(255, 164, 83, .3)";
        context.beginPath();
        context.arc(0, 0, 9, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = "#3e4544";
        context.beginPath();
        context.arc(0, 0, 5, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = "#d7c49b";
        context.beginPath();
        context.arc(-1.5, -1.5, 1.5, 0, Math.PI * 2);
        context.fill();
      } else {
        context.fillStyle = "rgba(97, 234, 215, .28)";
        context.beginPath();
        context.arc(0, 0, 10, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = "#74e4d4";
        context.beginPath();
        context.arc(0, 0, 5.5, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = "#e0fff3";
        context.beginPath();
        context.arc(-1.5, -1.5, 2, 0, Math.PI * 2);
        context.fill();
      }

      context.restore();
    }

    function drawImpact(context, impact) {
      const progress = Math.min(impact.elapsed / impact.duration, 1);
      const alpha = 1 - progress;
      context.save();
      context.translate(impact.x, impact.y);
      context.globalAlpha = alpha;

      if (impact.type === "archer") {
        context.strokeStyle = "#f8e6b5";
        context.lineWidth = 2;
        context.beginPath();
        context.moveTo(-5 - progress * 5, -4);
        context.lineTo(5 + progress * 5, 4);
        context.moveTo(-5 - progress * 5, 4);
        context.lineTo(5 + progress * 5, -4);
        context.stroke();
      } else if (impact.type === "cannon") {
        context.fillStyle = "rgba(255, 155, 69, .38)";
        context.beginPath();
        context.arc(0, 0, 4 + progress * 17, 0, Math.PI * 2);
        context.fill();
        context.strokeStyle = "#ffd08b";
        context.lineWidth = 2;
        context.beginPath();
        context.arc(0, 0, 4 + progress * 19, 0, Math.PI * 2);
        context.stroke();
        context.fillStyle = "#fff0c1";
        context.beginPath();
        context.arc(0, 0, Math.max(1, 5 * (1 - progress)), 0, Math.PI * 2);
        context.fill();
      } else {
        context.strokeStyle = "#8ff6df";
        context.lineWidth = 2;
        context.beginPath();
        context.arc(0, 0, 4 + progress * 16, 0, Math.PI * 2);
        context.stroke();
        context.strokeStyle = "rgba(226, 255, 244, .8)";
        context.beginPath();
        context.arc(0, 0, 8 + progress * 10, progress * Math.PI, progress * Math.PI + Math.PI * 1.35);
        context.stroke();
        context.fillStyle = "#d8fff2";
        context.beginPath();
        context.arc(Math.cos(progress * 8) * 8, Math.sin(progress * 8) * 8, 2, 0, Math.PI * 2);
        context.fill();
      }

      context.restore();
    }

    function draw(context) {
      for (const projectile of projectiles) drawProjectile(context, projectile);
      for (const impact of impacts) drawImpact(context, impact);
    }

    function getProjectiles() {
      return projectiles.map((projectile) => ({ ...projectile }));
    }

    function clear() {
      towerStates.clear();
      projectiles.length = 0;
      impacts.length = 0;
    }

    return Object.freeze({
      update,
      draw,
      clear,
      getProjectiles,
      get projectileCount() {
        return projectiles.length;
      },
      get impactCount() {
        return impacts.length;
      }
    });
  }

  global.TowerTacticsCombat = Object.freeze({ createCombatSystem });
})(window);
