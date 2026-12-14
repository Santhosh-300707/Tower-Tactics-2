(function (global) {
  "use strict";

  function createEnemySystem(path) {
    if (!path || typeof path.sample !== "function" || !Number.isFinite(path.length)) {
      throw new TypeError("Enemy movement requires a valid battlefield path.");
    }

    const enemies = [];
    let nextId = 1;
    let escapedCount = 0;

    function spawn(options) {
      const settings = options || {};
      const speed = Number.isFinite(settings.speed) && settings.speed > 0 ? settings.speed : 58;
      const enemy = {
        id: nextId,
        distance: Math.min(20, path.length),
        speed,
        age: 0,
        radius: 12,
        tint: settings.tint || "#a9564d"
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

    function drawEnemy(context, enemy) {
      const position = path.sample(enemy.distance);
      const bob = Math.sin(enemy.age * 10) * 1.4;
      const stride = Math.sin(enemy.age * 13) * 2.4;

      context.save();
      context.translate(position.x, position.y);

      context.fillStyle = "rgba(35, 38, 31, .3)";
      context.beginPath();
      context.ellipse(1, 10, 15, 6, 0, 0, Math.PI * 2);
      context.fill();

      context.fillStyle = "rgba(38, 42, 34, .78)";
      context.fillRect(-15, -22, 30, 4);
      context.fillStyle = "#dc9a71";
      context.fillRect(-14, -21, 28, 2);

      context.translate(0, bob);
      context.rotate(position.angle);

      context.fillStyle = "#543c35";
      context.fillRect(-6, 5 + stride, 4, 7);
      context.fillRect(4, 5 - stride, 4, 7);

      context.fillStyle = "#653f3c";
      context.beginPath();
      context.ellipse(0, 1, 11, 8, 0, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = enemy.tint;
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
      context.restore();
    }

    function draw(context) {
      for (const enemy of enemies) drawEnemy(context, enemy);
    }

    function clear() {
      enemies.length = 0;
      escapedCount = 0;
    }

    return Object.freeze({
      spawn,
      update,
      draw,
      clear,
      get activeCount() {
        return enemies.length;
      },
      get escapedCount() {
        return escapedCount;
      }
    });
  }

  global.TowerTacticsEnemies = Object.freeze({ createEnemySystem });
})(window);
