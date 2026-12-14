(function (global) {
  "use strict";

  function createPlacementSystem(map, routePath, towerSystem, towerTypes) {
    if (!map || !Array.isArray(map.zones) || !routePath || !Array.isArray(routePath.points)) {
      throw new TypeError("Tower placement requires a map with build zones and a route.");
    }

    function distanceToRoute(x, y) {
      let minimum = Infinity;
      const points = routePath.points;
      for (let index = 1; index < points.length; index += 1) {
        const start = points[index - 1];
        const end = points[index];
        const dx = end.x - start.x;
        const dy = end.y - start.y;
        const progress = Math.max(0, Math.min(1, ((x - start.x) * dx + (y - start.y) * dy) / (dx * dx + dy * dy)));
        minimum = Math.min(minimum, Math.hypot(x - start.x - progress * dx, y - start.y - progress * dy));
      }
      return minimum;
    }

    function preview(type, x, y, availableCoins) {
      const definition = towerTypes[type];
      if (!definition) throw new RangeError(`Unknown tower type: ${type}`);
      if (!Number.isFinite(availableCoins) || availableCoins < 0) {
        throw new RangeError("Available coins must be a non-negative number.");
      }

      const hasPosition = Number.isFinite(x) && Number.isFinite(y);
      const zone = hasPosition
        ? map.zones
          .map((candidate) => ({ candidate, distance: Math.hypot(candidate.x - x, candidate.y - y) }))
          .filter((entry) => entry.distance <= entry.candidate.radius)
          .sort((first, second) => first.distance - second.distance)[0]
        : null;
      const position = zone
        ? { x: zone.candidate.x, y: zone.candidate.y }
        : { x, y };
      let reason = "";

      if (!hasPosition) {
        reason = "outside-build-zone";
      } else if (
        position.x < definition.placementRadius ||
        position.x > map.width - definition.placementRadius ||
        position.y < definition.placementRadius ||
        position.y > map.height - definition.placementRadius
      ) {
        reason = "outside-battlefield";
      } else if (distanceToRoute(position.x, position.y) < map.roadWidth / 2 + definition.placementRadius) {
        reason = "road";
      } else if (!zone) {
        reason = "outside-build-zone";
      } else {
        const overlaps = towerSystem.getTowers().some((tower) => {
          const separation = Math.hypot(tower.position.x - position.x, tower.position.y - position.y);
          return separation < tower.radius + definition.placementRadius + 4;
        });
        if (overlaps) reason = "occupied";
        else if (availableCoins < definition.cost) reason = "insufficient-coins";
      }

      return {
        valid: reason === "",
        reason,
        type,
        position,
        range: definition.attackRange,
        cost: definition.cost
      };
    }

    function place(type, x, y, availableCoins) {
      const result = preview(type, x, y, availableCoins);
      if (!result.valid) return { placed: false, ...result };
      return {
        placed: true,
        tower: towerSystem.create(type, result.position),
        cost: result.cost,
        position: result.position
      };
    }

    return Object.freeze({ preview, place });
  }

  global.TowerTacticsPlacement = Object.freeze({ createPlacementSystem });
})(window);
