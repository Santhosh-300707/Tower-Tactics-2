(function (global) {
  "use strict";

  const maps = Object.freeze({
    greenridge: Object.freeze({
      id: "greenridge",
      name: "Green Valley",
      biome: "grassland",
      baseLabel: "OUTPOST",
      width: 1280,
      height: 720,
      roadWidth: 66,
      turnRadius: 34,
      route: [
        { x: -24, y: 145 },
        { x: 180, y: 145 },
        { x: 180, y: 335 },
        { x: 405, y: 335 },
        { x: 405, y: 165 },
        { x: 640, y: 165 },
        { x: 640, y: 475 },
        { x: 870, y: 475 },
        { x: 870, y: 285 },
        { x: 1180, y: 285 }
      ],
      base: { x: 1110, y: 285 },
      entrance: { x: 48, y: 145 },
      exit: { x: 1180, y: 285 },
      zones: [
        { x: 92, y: 257, radius: 31 },
        { x: 292, y: 244, radius: 31 },
        { x: 520, y: 254, radius: 31 },
        { x: 754, y: 304, radius: 31 },
        { x: 752, y: 568, radius: 31 },
        { x: 987, y: 548, radius: 31 },
        { x: 1025, y: 142, radius: 31 },
        { x: 293, y: 443, radius: 31 }
      ]
    }),
    desertkingdom: Object.freeze({
      id: "desertkingdom",
      name: "Desert Kingdom",
      biome: "desert",
      baseLabel: "KINGDOM",
      width: 1280,
      height: 720,
      roadWidth: 72,
      turnRadius: 38,
      route: [
        { x: -24, y: 590 },
        { x: 190, y: 590 },
        { x: 190, y: 430 },
        { x: 410, y: 430 },
        { x: 410, y: 220 },
        { x: 650, y: 220 },
        { x: 650, y: 520 },
        { x: 895, y: 520 },
        { x: 895, y: 320 },
        { x: 1180, y: 320 }
      ],
      base: { x: 1110, y: 320 },
      entrance: { x: 48, y: 590 },
      exit: { x: 1180, y: 320 },
      zones: [
        { x: 90, y: 470, radius: 31 },
        { x: 300, y: 530, radius: 31 },
        { x: 300, y: 320, radius: 31 },
        { x: 530, y: 330, radius: 31 },
        { x: 760, y: 420, radius: 31 },
        { x: 1030, y: 440, radius: 31 },
        { x: 1020, y: 150, radius: 31 },
        { x: 540, y: 640, radius: 31 }
      ]
    }),
    darkforest: Object.freeze({
      id: "darkforest",
      name: "Dark Forest",
      biome: "forest",
      baseLabel: "SANCTUM",
      width: 1280,
      height: 720,
      roadWidth: 76,
      turnRadius: 40,
      route: [
        { x: -24, y: 620 },
        { x: 160, y: 620 },
        { x: 160, y: 450 },
        { x: 360, y: 450 },
        { x: 360, y: 585 },
        { x: 570, y: 585 },
        { x: 570, y: 360 },
        { x: 840, y: 360 },
        { x: 840, y: 140 },
        { x: 1050, y: 140 },
        { x: 1050, y: 300 },
        { x: 1180, y: 300 }
      ],
      base: { x: 1140, y: 300 },
      entrance: { x: 48, y: 620 },
      exit: { x: 1180, y: 300 },
      zones: [
        { x: 80, y: 500, radius: 31 },
        { x: 275, y: 520, radius: 31 },
        { x: 270, y: 330, radius: 31 },
        { x: 465, y: 500, radius: 31 },
        { x: 690, y: 280, radius: 31 },
        { x: 760, y: 450, radius: 31 },
        { x: 1020, y: 550, radius: 31 },
        { x: 1170, y: 100, radius: 31 }
      ]
    }),
    frozenkingdom: Object.freeze({
      id: "frozenkingdom",
      name: "Frozen Kingdom",
      biome: "frozen",
      baseLabel: "CITADEL",
      width: 1280,
      height: 720,
      roadWidth: 82,
      turnRadius: 42,
      route: [
        { x: -24, y: 100 },
        { x: 180, y: 100 },
        { x: 180, y: 250 },
        { x: 390, y: 250 },
        { x: 390, y: 95 },
        { x: 615, y: 95 },
        { x: 615, y: 340 },
        { x: 830, y: 340 },
        { x: 830, y: 535 },
        { x: 1040, y: 535 },
        { x: 1040, y: 280 },
        { x: 1180, y: 280 }
      ],
      base: { x: 1130, y: 280 },
      entrance: { x: 48, y: 100 },
      exit: { x: 1180, y: 280 },
      zones: [
        { x: 90, y: 185, radius: 31 },
        { x: 285, y: 160, radius: 31 },
        { x: 290, y: 340, radius: 31 },
        { x: 500, y: 205, radius: 31 },
        { x: 500, y: 450, radius: 31 },
        { x: 720, y: 230, radius: 31 },
        { x: 925, y: 430, radius: 31 },
        { x: 1120, y: 120, radius: 31 }
      ]
    }),
    volcanokingdom: Object.freeze({
      id: "volcanokingdom",
      name: "Volcano Kingdom",
      biome: "volcanic",
      baseLabel: "THRONE",
      width: 1280,
      height: 720,
      roadWidth: 80,
      turnRadius: 40,
      route: [
        { x: -24, y: 605 },
        { x: 170, y: 605 },
        { x: 170, y: 440 },
        { x: 365, y: 440 },
        { x: 365, y: 570 },
        { x: 570, y: 570 },
        { x: 570, y: 365 },
        { x: 780, y: 365 },
        { x: 780, y: 145 },
        { x: 980, y: 145 },
        { x: 980, y: 285 },
        { x: 1180, y: 285 }
      ],
      base: { x: 1125, y: 285 },
      entrance: { x: 48, y: 605 },
      exit: { x: 1180, y: 285 },
      zones: [
        { x: 90, y: 500, radius: 31 },
        { x: 270, y: 520, radius: 31 },
        { x: 270, y: 320, radius: 31 },
        { x: 460, y: 480, radius: 31 },
        { x: 680, y: 470, radius: 31 },
        { x: 680, y: 250, radius: 31 },
        { x: 900, y: 390, radius: 31 },
        { x: 1100, y: 110, radius: 31 }
      ]
    })
  });

  function seededRandom(seed) {
    let value = seed;
    return () => {
      value = (value * 16807) % 2147483647;
      return (value - 1) / 2147483646;
    };
  }

  function distanceToRoute(x, y, route) {
    let closest = Infinity;
    for (let index = 0; index < route.length - 1; index += 1) {
      const start = route[index];
      const end = route[index + 1];
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      const progress = Math.max(0, Math.min(1, ((x - start.x) * dx + (y - start.y) * dy) / (dx * dx + dy * dy)));
      const nearestX = start.x + progress * dx;
      const nearestY = start.y + progress * dy;
      closest = Math.min(closest, Math.hypot(x - nearestX, y - nearestY));
    }
    return closest;
  }

  function createRouteGeometry(map) {
    const points = [{ x: map.route[0].x, y: map.route[0].y }];

    function appendLine(end) {
      const start = points[points.length - 1];
      const length = Math.hypot(end.x - start.x, end.y - start.y);
      const steps = Math.max(1, Math.ceil(length / 8));
      for (let step = 1; step <= steps; step += 1) {
        const progress = step / steps;
        points.push({
          x: start.x + (end.x - start.x) * progress,
          y: start.y + (end.y - start.y) * progress
        });
      }
    }

    for (let index = 1; index < map.route.length - 1; index += 1) {
      const before = map.route[index - 1];
      const corner = map.route[index];
      const after = map.route[index + 1];
      const incomingX = corner.x - before.x;
      const incomingY = corner.y - before.y;
      const outgoingX = after.x - corner.x;
      const outgoingY = after.y - corner.y;
      const incomingLength = Math.hypot(incomingX, incomingY);
      const outgoingLength = Math.hypot(outgoingX, outgoingY);
      const radius = Math.min(map.turnRadius, incomingLength / 2, outgoingLength / 2);
      const entry = {
        x: corner.x - (incomingX / incomingLength) * radius,
        y: corner.y - (incomingY / incomingLength) * radius
      };
      const exit = {
        x: corner.x + (outgoingX / outgoingLength) * radius,
        y: corner.y + (outgoingY / outgoingLength) * radius
      };
      appendLine(entry);

      const curveStart = points[points.length - 1];
      const steps = Math.max(8, Math.ceil((radius * Math.PI) / 6));
      for (let step = 1; step <= steps; step += 1) {
        const progress = step / steps;
        const inverse = 1 - progress;
        points.push({
          x: inverse * inverse * curveStart.x + 2 * inverse * progress * corner.x + progress * progress * exit.x,
          y: inverse * inverse * curveStart.y + 2 * inverse * progress * corner.y + progress * progress * exit.y
        });
      }
    }
    appendLine(map.route[map.route.length - 1]);

    const cumulativeLengths = [0];
    for (let index = 1; index < points.length; index += 1) {
      cumulativeLengths.push(
        cumulativeLengths[index - 1] + Math.hypot(points[index].x - points[index - 1].x, points[index].y - points[index - 1].y)
      );
    }

    let spawnDistance = 0;
    let spawnDistanceFromEntrance = Infinity;
    for (let index = 0; index < points.length; index += 1) {
      const distanceFromEntrance = Math.hypot(
        points[index].x - map.entrance.x,
        points[index].y - map.entrance.y
      );
      if (distanceFromEntrance < spawnDistanceFromEntrance) {
        spawnDistance = cumulativeLengths[index];
        spawnDistanceFromEntrance = distanceFromEntrance;
      }
    }

    function sample(distance) {
      const clampedDistance = Math.max(0, Math.min(distance, cumulativeLengths[cumulativeLengths.length - 1]));
      let low = 1;
      let high = cumulativeLengths.length - 1;
      while (low < high) {
        const middle = Math.floor((low + high) / 2);
        if (cumulativeLengths[middle] < clampedDistance) low = middle + 1;
        else high = middle;
      }

      const start = points[low - 1];
      const end = points[low];
      const segmentLength = cumulativeLengths[low] - cumulativeLengths[low - 1];
      const progress = segmentLength === 0 ? 0 : (clampedDistance - cumulativeLengths[low - 1]) / segmentLength;
      const deltaX = end.x - start.x;
      const deltaY = end.y - start.y;
      return {
        x: start.x + deltaX * progress,
        y: start.y + deltaY * progress,
        angle: Math.atan2(deltaY, deltaX)
      };
    }

    return Object.freeze({
      points: Object.freeze(points),
      length: cumulativeLengths[cumulativeLengths.length - 1],
      spawnDistance,
      sample
    });
  }

  function createDecorations(map) {
    const seed = map.biome === "desert"
      ? 1429
      : map.biome === "frozen" ? 3889 : map.biome === "volcanic" ? 5021 : 771;
    const random = seededRandom(seed);
    const props = [];
    const tufts = [];
    const groups = map.biome === "volcanic"
      ? [
          { type: "lava-pool", count: 7, minimum: 28, maximum: 43, roadClearance: 23, zoneClearance: (size) => size * 1.15 },
          { type: "volcano", count: 5, minimum: 34, maximum: 50, roadClearance: 24, zoneClearance: (size) => size * 1.55 },
          { type: "burning-tree", count: 20, minimum: 19, maximum: 29, roadClearance: 17, zoneClearance: (size) => size * 1.7 },
          { type: "lava-rock", count: 34, minimum: 8, maximum: 16, roadClearance: 9 },
          { type: "ash-bush", count: 22, minimum: 8, maximum: 14, roadClearance: 10 }
        ]
      : map.biome === "frozen"
      ? [
          { type: "frozen-lake", count: 5, minimum: 32, maximum: 46, roadClearance: 24, zoneClearance: (size) => size * 1.2 },
          { type: "snow-tree", count: 28, minimum: 22, maximum: 34, roadClearance: 20, zoneClearance: (size) => size * 1.8 },
          { type: "snow-bush", count: 28, minimum: 8, maximum: 14, roadClearance: 12 },
          { type: "ice-rock", count: 25, minimum: 9, maximum: 17, roadClearance: 10 },
          { type: "castle", count: 4, minimum: 18, maximum: 28, roadClearance: 20, zoneClearance: (size) => size * 1.5 }
        ]
      : map.biome === "desert"
      ? [
          { type: "cactus", count: 20, minimum: 12, maximum: 20, roadClearance: 16 },
          { type: "dry-bush", count: 33, minimum: 8, maximum: 14, roadClearance: 10 },
          { type: "rock", count: 24, minimum: 7, maximum: 14, roadClearance: 9 },
          { type: "ruin", count: 8, minimum: 12, maximum: 20, roadClearance: 20 }
        ]
      : map.biome === "forest"
        ? [
            { type: "tree", count: 34, minimum: 26, maximum: 38, roadClearance: 18 },
            { type: "bush", count: 42, minimum: 9, maximum: 16, roadClearance: 11 },
            { type: "rock", count: 25, minimum: 8, maximum: 15, roadClearance: 10 },
            { type: "mystic", count: 18, minimum: 5, maximum: 9, roadClearance: 8 }
          ]
        : [
          { type: "tree", count: 22, minimum: 13, maximum: 19, roadClearance: 14 },
          { type: "bush", count: 43, minimum: 7, maximum: 11, roadClearance: 9 },
          { type: "rock", count: 25, minimum: 6, maximum: 12, roadClearance: 7 }
        ];

    for (const group of groups) {
      let placed = 0;
      for (let attempt = 0; placed < group.count && attempt < 2500; attempt += 1) {
        const x = 22 + random() * (map.width - 44);
        const y = 24 + random() * (map.height - 48);
        const size = group.minimum + random() * (group.maximum - group.minimum);
        if (distanceToRoute(x, y, map.route) < map.roadWidth / 2 + size + group.roadClearance) continue;
        const zoneClearance = group.zoneClearance === undefined ? size : group.zoneClearance(size);
        if (map.zones.some((zone) => Math.hypot(zone.x - x, zone.y - y) < zone.radius + zoneClearance + 8)) continue;
        if (Math.hypot(map.base.x - x, map.base.y - y) < 70 + size) continue;
        if (Math.hypot(map.entrance.x - x, map.entrance.y - y) < 48 + size) continue;
        if (x > 1120 && Math.abs(y - map.exit.y) < 74) continue;
        if (props.some((prop) => Math.hypot(prop.x - x, prop.y - y) < prop.size + size + 7)) continue;

        props.push({ type: group.type, x, y, size, shade: random(), biome: map.biome });
        placed += 1;
      }
    }

    for (let index = 0; index < 390; index += 1) {
      const x = 12 + random() * (map.width - 24);
      const y = 12 + random() * (map.height - 24);
      if (distanceToRoute(x, y, map.route) < map.roadWidth / 2 + 5) continue;
      if (map.zones.some((zone) => Math.hypot(zone.x - x, zone.y - y) < zone.radius + 3)) continue;
      tufts.push({ x, y, length: 2 + random() * 4, angle: random() * Math.PI });
    }

    return { props, tufts };
  }

  function traceRoundedRoute(context, map) {
    const points = map.route;
    context.beginPath();
    context.moveTo(points[0].x, points[0].y);
    for (let index = 1; index < points.length - 1; index += 1) {
      const before = points[index - 1];
      const corner = points[index];
      const after = points[index + 1];
      const incomingX = corner.x - before.x;
      const incomingY = corner.y - before.y;
      const outgoingX = after.x - corner.x;
      const outgoingY = after.y - corner.y;
      const incomingLength = Math.hypot(incomingX, incomingY);
      const outgoingLength = Math.hypot(outgoingX, outgoingY);
      const radius = Math.min(map.turnRadius, incomingLength / 2, outgoingLength / 2);
      const incomingPoint = {
        x: corner.x - (incomingX / incomingLength) * radius,
        y: corner.y - (incomingY / incomingLength) * radius
      };
      const outgoingPoint = {
        x: corner.x + (outgoingX / outgoingLength) * radius,
        y: corner.y + (outgoingY / outgoingLength) * radius
      };

      context.lineTo(incomingPoint.x, incomingPoint.y);
      context.quadraticCurveTo(corner.x, corner.y, outgoingPoint.x, outgoingPoint.y);
    }
    const last = points[points.length - 1];
    context.lineTo(last.x, last.y);
  }

  function drawTerrain(context, map, decorations) {
    const desert = map.biome === "desert";
    const forest = map.biome === "forest";
    const frozen = map.biome === "frozen";
    const volcanic = map.biome === "volcanic";
    const gradient = context.createLinearGradient(0, 0, 0, map.height);
    gradient.addColorStop(0, desert ? "#dfbc78" : forest ? "#294b36" : frozen ? "#e5f4f4" : volcanic ? "#45323a" : "#729b5b");
    gradient.addColorStop(1, desert ? "#b9854d" : forest ? "#142c27" : frozen ? "#a5c8d6" : volcanic ? "#211a21" : "#557b4d");
    context.fillStyle = gradient;
    context.fillRect(0, 0, map.width, map.height);

    context.fillStyle = desert
      ? "rgba(255, 237, 177, .13)"
      : forest ? "rgba(171, 210, 145, .09)" : frozen ? "rgba(255, 255, 255, .42)" : volcanic ? "rgba(255, 126, 62, .14)" : "rgba(231, 236, 167, .07)";
    for (let x = 0; x < map.width; x += 48) {
      for (let y = 0; y < map.height; y += 48) {
        context.beginPath();
        context.arc(x + 24, y + 24, frozen ? 1.8 : desert || forest ? 1.4 : 1, 0, Math.PI * 2);
        context.fill();
      }
    }

    context.save();
    context.strokeStyle = desert
      ? "rgba(126, 87, 47, .2)"
      : forest ? "rgba(139, 179, 119, .23)" : frozen ? "rgba(94, 148, 174, .3)" : volcanic ? "rgba(193, 81, 49, .24)" : "rgba(40, 77, 47, .28)";
    context.lineWidth = frozen || volcanic ? 1.2 : 1.5;
    for (const tuft of decorations.tufts) {
      context.beginPath();
      context.moveTo(tuft.x, tuft.y);
      context.lineTo(tuft.x + Math.cos(tuft.angle) * tuft.length, tuft.y - Math.sin(tuft.angle) * tuft.length);
      context.stroke();
    }
    context.restore();
  }

  function drawTree(context, prop) {
    const size = prop.size;
    const forest = prop.biome === "forest";
    const green = prop.shade > 0.5;
    context.fillStyle = forest ? "rgba(7, 18, 17, .38)" : "rgba(27, 49, 33, .28)";
    context.beginPath();
    context.ellipse(prop.x + 5, prop.y + size * 0.72, size * 0.9, size * 0.44, 0, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = "#735c3f";
    context.fillRect(prop.x - size * 0.12, prop.y + size * 0.08, size * 0.24, size * 0.86);
    context.fillStyle = forest
      ? green ? "#244733" : "#2d5239"
      : green ? "#355d3c" : "#3e6841";
    context.beginPath();
    context.arc(prop.x, prop.y - size * 0.18, size * 0.72, 0, Math.PI * 2);
    context.arc(prop.x - size * 0.45, prop.y + size * 0.04, size * 0.48, 0, Math.PI * 2);
    context.arc(prop.x + size * 0.43, prop.y + size * 0.06, size * 0.5, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = forest
      ? green ? "rgba(122, 161, 98, .42)" : "rgba(155, 179, 105, .38)"
      : green ? "rgba(151, 190, 100, .45)" : "rgba(174, 193, 104, .4)";
    context.beginPath();
    context.arc(prop.x - size * 0.2, prop.y - size * 0.33, size * 0.25, 0, Math.PI * 2);
    context.fill();
  }

  function drawSnowTree(context, prop) {
    const size = prop.size;
    context.fillStyle = "rgba(80, 120, 139, .2)";
    context.beginPath();
    context.ellipse(prop.x + 4, prop.y + size * 0.62, size * 0.72, size * 0.3, 0, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = "#725b49";
    context.fillRect(prop.x - size * 0.09, prop.y + size * 0.05, size * 0.18, size * 0.65);
    for (let tier = 0; tier < 3; tier += 1) {
      const top = prop.y - size * (1.45 - tier * 0.48);
      const bottom = prop.y + size * (tier * 0.34 - 0.5);
      const halfWidth = size * (0.48 + tier * 0.16);
      context.fillStyle = tier % 2 === 0 ? "#426a7b" : "#50798a";
      context.beginPath();
      context.moveTo(prop.x, top);
      context.lineTo(prop.x - halfWidth, bottom);
      context.lineTo(prop.x + halfWidth, bottom);
      context.closePath();
      context.fill();

      context.fillStyle = tier % 2 === 0 ? "#f5ffff" : "#d9f0f3";
      context.beginPath();
      context.moveTo(prop.x, top);
      context.lineTo(prop.x - halfWidth * 0.78, bottom - size * 0.12);
      context.lineTo(prop.x + halfWidth * 0.78, bottom - size * 0.12);
      context.closePath();
      context.fill();
    }
  }

  function drawBush(context, prop) {
    const size = prop.size;
    const forest = prop.biome === "forest";
    context.fillStyle = forest ? "rgba(8, 20, 17, .34)" : "rgba(28, 48, 31, .23)";
    context.beginPath();
    context.ellipse(prop.x + 2, prop.y + size * 0.48, size * 1.15, size * 0.42, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = forest
      ? prop.shade > 0.5 ? "#31563b" : "#3a6140"
      : prop.shade > 0.5 ? "#476f43" : "#52794a";
    context.beginPath();
    context.arc(prop.x - size * 0.45, prop.y, size * 0.62, 0, Math.PI * 2);
    context.arc(prop.x + size * 0.35, prop.y - size * 0.12, size * 0.72, 0, Math.PI * 2);
    context.arc(prop.x + size * 0.72, prop.y + size * 0.08, size * 0.45, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = forest ? "rgba(161, 198, 122, .36)" : "rgba(184, 207, 123, .44)";
    context.beginPath();
    context.arc(prop.x + size * 0.15, prop.y - size * 0.35, size * 0.2, 0, Math.PI * 2);
    context.fill();
  }

  function drawSnowBush(context, prop) {
    const size = prop.size;
    context.fillStyle = "rgba(74, 113, 127, .19)";
    context.beginPath();
    context.ellipse(prop.x + 2, prop.y + size * 0.42, size * 1.12, size * 0.42, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = prop.shade > 0.5 ? "#6e9cac" : "#789faf";
    context.beginPath();
    context.arc(prop.x - size * 0.4, prop.y, size * 0.58, 0, Math.PI * 2);
    context.arc(prop.x + size * 0.35, prop.y - size * 0.08, size * 0.68, 0, Math.PI * 2);
    context.arc(prop.x + size * 0.7, prop.y + size * 0.08, size * 0.44, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "rgba(242, 253, 255, .86)";
    context.beginPath();
    context.ellipse(prop.x, prop.y - size * 0.28, size * 0.55, size * 0.2, 0, Math.PI, Math.PI * 2);
    context.fill();
  }

  function drawRock(context, prop) {
    const size = prop.size;
    const desert = prop.biome === "desert";
    const forest = prop.biome === "forest";
    let rockColor;
    if (desert) rockColor = prop.shade > 0.5 ? "#8c7453" : "#a08a66";
    else if (forest) rockColor = prop.shade > 0.5 ? "#535f51" : "#66705c";
    else rockColor = prop.shade > 0.5 ? "#777f69" : "#858773";
    context.fillStyle = desert
      ? "rgba(88, 59, 34, .22)"
      : forest ? "rgba(7, 19, 17, .3)" : "rgba(27, 42, 34, .25)";
    context.beginPath();
    context.ellipse(prop.x + 2, prop.y + size * 0.56, size * 1.1, size * 0.45, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = rockColor;
    context.beginPath();
    context.moveTo(prop.x - size, prop.y + size * 0.28);
    context.lineTo(prop.x - size * 0.65, prop.y - size * 0.52);
    context.lineTo(prop.x - size * 0.03, prop.y - size * 0.82);
    context.lineTo(prop.x + size * 0.75, prop.y - size * 0.42);
    context.lineTo(prop.x + size, prop.y + size * 0.22);
    context.lineTo(prop.x + size * 0.48, prop.y + size * 0.56);
    context.closePath();
    context.fill();
    context.strokeStyle = desert
      ? "rgba(238, 213, 167, .5)"
      : forest ? "rgba(175, 193, 151, .35)" : "rgba(224, 224, 192, .42)";
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(prop.x - size * 0.48, prop.y - size * 0.29);
    context.lineTo(prop.x - size * 0.03, prop.y - size * 0.62);
    context.lineTo(prop.x + size * 0.4, prop.y - size * 0.38);
    context.stroke();
  }

  function drawIceRock(context, prop) {
    const size = prop.size;
    context.fillStyle = "rgba(58, 105, 129, .2)";
    context.beginPath();
    context.ellipse(prop.x + 2, prop.y + size * 0.46, size * 1.08, size * 0.4, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = prop.shade > 0.5 ? "#75aaba" : "#8abccc";
    context.beginPath();
    context.moveTo(prop.x - size, prop.y + size * 0.3);
    context.lineTo(prop.x - size * 0.52, prop.y - size * 0.52);
    context.lineTo(prop.x - size * 0.02, prop.y - size * 0.94);
    context.lineTo(prop.x + size * 0.68, prop.y - size * 0.5);
    context.lineTo(prop.x + size, prop.y + size * 0.26);
    context.lineTo(prop.x + size * 0.42, prop.y + size * 0.55);
    context.closePath();
    context.fill();
    context.fillStyle = "rgba(236, 252, 255, .76)";
    context.beginPath();
    context.moveTo(prop.x - size * 0.52, prop.y - size * 0.52);
    context.lineTo(prop.x - size * 0.02, prop.y - size * 0.94);
    context.lineTo(prop.x + size * 0.12, prop.y - size * 0.05);
    context.lineTo(prop.x - size * 0.28, prop.y + size * 0.1);
    context.closePath();
    context.fill();
  }

  function drawCactus(context, prop) {
    const size = prop.size;
    context.fillStyle = "rgba(89, 61, 35, .22)";
    context.beginPath();
    context.ellipse(prop.x + 3, prop.y + size * 0.62, size * 0.82, size * 0.3, 0, 0, Math.PI * 2);
    context.fill();

    context.lineCap = "round";
    context.strokeStyle = prop.shade > 0.5 ? "#537c49" : "#64864d";
    context.lineWidth = Math.max(4, size * 0.28);
    context.beginPath();
    context.moveTo(prop.x, prop.y + size * 0.52);
    context.lineTo(prop.x, prop.y - size * 0.72);
    context.moveTo(prop.x, prop.y - size * 0.1);
    context.lineTo(prop.x - size * 0.48, prop.y - size * 0.1);
    context.lineTo(prop.x - size * 0.48, prop.y - size * 0.48);
    context.moveTo(prop.x, prop.y + size * 0.15);
    context.lineTo(prop.x + size * 0.45, prop.y + size * 0.15);
    context.lineTo(prop.x + size * 0.45, prop.y - size * 0.23);
    context.stroke();

    context.strokeStyle = "rgba(201, 211, 126, .55)";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(prop.x - 1, prop.y - size * 0.55);
    context.lineTo(prop.x - 1, prop.y + size * 0.38);
    context.stroke();
  }

  function drawDryBush(context, prop) {
    const size = prop.size;
    context.strokeStyle = prop.shade > 0.5 ? "#886d43" : "#9b7948";
    context.lineWidth = Math.max(1.5, size * 0.13);
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(prop.x, prop.y + size * 0.42);
    context.lineTo(prop.x - size * 0.48, prop.y - size * 0.42);
    context.moveTo(prop.x, prop.y + size * 0.42);
    context.lineTo(prop.x + size * 0.5, prop.y - size * 0.5);
    context.moveTo(prop.x, prop.y + size * 0.2);
    context.lineTo(prop.x - size * 0.08, prop.y - size * 0.7);
    context.moveTo(prop.x - size * 0.25, prop.y - size * 0.02);
    context.lineTo(prop.x - size * 0.7, prop.y - size * 0.2);
    context.moveTo(prop.x + size * 0.22, prop.y - size * 0.08);
    context.lineTo(prop.x + size * 0.72, prop.y - size * 0.25);
    context.stroke();
  }

  function drawRuin(context, prop) {
    const size = prop.size;
    const stone = prop.shade > 0.5 ? "#a98452" : "#9b774b";
    context.fillStyle = "rgba(88, 59, 34, .2)";
    context.beginPath();
    context.ellipse(prop.x + 3, prop.y + size * 0.55, size * 1.05, size * 0.36, 0, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = stone;
    context.fillRect(prop.x - size * 0.78, prop.y - size * 0.62, size * 0.34, size * 1.1);
    context.fillRect(prop.x + size * 0.42, prop.y - size * 0.46, size * 0.34, size * 0.94);
    context.fillRect(prop.x - size * 0.62, prop.y - size * 0.62, size * 1.2, size * 0.23);
    context.fillStyle = "rgba(237, 207, 151, .45)";
    context.fillRect(prop.x - size * 0.51, prop.y - size * 0.55, size * 0.18, size * 0.75);
    context.fillRect(prop.x + size * 0.54, prop.y - size * 0.38, size * 0.14, size * 0.56);
  }

  function drawMystic(context, prop) {
    const glow = prop.shade > 0.5 ? "#9bd48c" : "#7bc8a7";
    context.fillStyle = prop.shade > 0.5 ? "rgba(155, 212, 140, .12)" : "rgba(123, 200, 167, .12)";
    context.beginPath();
    context.arc(prop.x, prop.y, prop.size * 1.8, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = "#526044";
    context.fillRect(prop.x - 1, prop.y - prop.size * 0.2, 2, prop.size * 0.68);
    context.fillStyle = glow;
    for (let index = 0; index < 3; index += 1) {
      const offsetX = (index - 1) * prop.size * 0.38;
      const capY = prop.y - prop.size * (index === 1 ? 0.3 : 0.12);
      context.beginPath();
      context.ellipse(prop.x + offsetX, capY, prop.size * 0.22, prop.size * 0.13, 0, Math.PI, Math.PI * 2);
      context.fill();
    }
  }

  function drawFrozenLake(context, prop) {
    const size = prop.size;
    context.fillStyle = "rgba(74, 116, 135, .23)";
    context.beginPath();
    context.ellipse(prop.x + 3, prop.y + size * 0.2, size * 1.15, size * 0.76, -0.08, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#719fb1";
    context.beginPath();
    context.ellipse(prop.x, prop.y, size * 1.12, size * 0.72, -0.08, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = prop.shade > 0.5 ? "#b9e2e8" : "#a8d4e0";
    context.beginPath();
    context.ellipse(prop.x - size * 0.05, prop.y - size * 0.04, size * 0.9, size * 0.52, -0.08, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "rgba(243, 255, 255, .76)";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(prop.x - size * 0.52, prop.y - size * 0.12);
    context.lineTo(prop.x - size * 0.08, prop.y + size * 0.06);
    context.lineTo(prop.x + size * 0.12, prop.y - size * 0.24);
    context.moveTo(prop.x + size * 0.12, prop.y - size * 0.24);
    context.lineTo(prop.x + size * 0.46, prop.y - size * 0.32);
    context.moveTo(prop.x - size * 0.08, prop.y + size * 0.06);
    context.lineTo(prop.x - size * 0.25, prop.y + size * 0.3);
    context.stroke();
  }

  function drawCastle(context, prop) {
    const size = prop.size;
    const stone = prop.shade > 0.5 ? "#789bab" : "#89aebc";
    context.fillStyle = "rgba(73, 110, 125, .2)";
    context.fillRect(prop.x - size * 0.78, prop.y - size * 0.1, size * 1.56, size * 0.82);
    context.fillStyle = stone;
    context.fillRect(prop.x - size * 0.46, prop.y - size * 0.58, size * 0.92, size * 1.15);
    context.fillRect(prop.x - size * 0.82, prop.y - size * 0.9, size * 0.35, size * 1.15);
    context.fillRect(prop.x + size * 0.47, prop.y - size * 0.84, size * 0.35, size * 1.09);
    context.fillStyle = "#effaff";
    context.fillRect(prop.x - size * 0.5, prop.y - size * 0.62, size, size * 0.16);
    context.fillRect(prop.x - size * 0.88, prop.y - size * 0.94, size * 0.47, size * 0.14);
    context.fillRect(prop.x + size * 0.43, prop.y - size * 0.88, size * 0.43, size * 0.14);
    context.fillStyle = "#476b7a";
    context.fillRect(prop.x - size * 0.12, prop.y + size * 0.17, size * 0.24, size * 0.4);
    context.fillStyle = "#b8e4ed";
    context.fillRect(prop.x - size * 0.68, prop.y - size * 0.36, size * 0.09, size * 0.19);
    context.fillRect(prop.x + size * 0.59, prop.y - size * 0.29, size * 0.09, size * 0.19);
  }

  function drawVolcano(context, prop) {
    const size = prop.size;
    context.fillStyle = "rgba(12, 12, 17, .42)";
    context.beginPath();
    context.ellipse(prop.x + 5, prop.y + size * 0.5, size * 1.12, size * 0.4, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = prop.shade > 0.5 ? "#30272d" : "#3c2b30";
    context.beginPath();
    context.moveTo(prop.x - size, prop.y + size * 0.45);
    context.lineTo(prop.x - size * 0.62, prop.y - size * 0.52);
    context.lineTo(prop.x - size * 0.18, prop.y - size * 1.34);
    context.lineTo(prop.x, prop.y - size * 1.16);
    context.lineTo(prop.x + size * 0.26, prop.y - size * 1.62);
    context.lineTo(prop.x + size * 0.62, prop.y - size * 0.52);
    context.lineTo(prop.x + size, prop.y + size * 0.45);
    context.closePath();
    context.fill();
    context.strokeStyle = "#693a35";
    context.lineWidth = Math.max(2, size * 0.08);
    context.beginPath();
    context.moveTo(prop.x - size * 0.2, prop.y - size * 0.1);
    context.lineTo(prop.x - size * 0.42, prop.y + size * 0.28);
    context.moveTo(prop.x + size * 0.36, prop.y - size * 0.28);
    context.lineTo(prop.x + size * 0.2, prop.y + size * 0.3);
    context.stroke();
    context.fillStyle = "#ed552f";
    context.beginPath();
    context.ellipse(prop.x + size * 0.26, prop.y - size * 1.53, size * 0.25, size * 0.12, -0.15, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#ffb14d";
    context.beginPath();
    context.ellipse(prop.x + size * 0.26, prop.y - size * 1.56, size * 0.12, size * 0.06, -0.15, 0, Math.PI * 2);
    context.fill();
  }

  function drawBurningTree(context, prop) {
    const size = prop.size;
    context.fillStyle = "rgba(13, 12, 16, .35)";
    context.beginPath();
    context.ellipse(prop.x + 3, prop.y + size * 0.57, size * 0.84, size * 0.32, 0, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "#38272a";
    context.lineWidth = Math.max(3, size * 0.18);
    context.beginPath();
    context.moveTo(prop.x, prop.y + size * 0.55);
    context.lineTo(prop.x + size * 0.04, prop.y - size * 0.45);
    context.lineTo(prop.x - size * 0.5, prop.y - size * 0.88);
    context.moveTo(prop.x, prop.y - size * 0.28);
    context.lineTo(prop.x + size * 0.53, prop.y - size * 0.82);
    context.stroke();
    context.fillStyle = prop.shade > 0.5 ? "#5d302b" : "#71372b";
    context.beginPath();
    context.arc(prop.x - size * 0.43, prop.y - size * 0.94, size * 0.35, 0, Math.PI * 2);
    context.arc(prop.x + size * 0.43, prop.y - size * 0.9, size * 0.33, 0, Math.PI * 2);
    context.arc(prop.x, prop.y - size * 1.12, size * 0.4, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#ff7b32";
    context.beginPath();
    context.moveTo(prop.x - size * 0.55, prop.y - size * 0.88);
    context.lineTo(prop.x - size * 0.35, prop.y - size * 1.28);
    context.lineTo(prop.x - size * 0.1, prop.y - size * 0.9);
    context.moveTo(prop.x + size * 0.12, prop.y - size * 1.02);
    context.lineTo(prop.x + size * 0.39, prop.y - size * 1.43);
    context.lineTo(prop.x + size * 0.62, prop.y - size * 0.92);
    context.closePath();
    context.fill();
  }

  function drawLavaRock(context, prop) {
    const size = prop.size;
    context.fillStyle = "#29252b";
    context.beginPath();
    context.moveTo(prop.x - size, prop.y + size * 0.25);
    context.lineTo(prop.x - size * 0.7, prop.y - size * 0.55);
    context.lineTo(prop.x - size * 0.12, prop.y - size * 0.9);
    context.lineTo(prop.x + size * 0.62, prop.y - size * 0.48);
    context.lineTo(prop.x + size, prop.y + size * 0.3);
    context.lineTo(prop.x + size * 0.32, prop.y + size * 0.58);
    context.closePath();
    context.fill();
    context.strokeStyle = prop.shade > 0.5 ? "#ff7538" : "#e45132";
    context.lineWidth = Math.max(1, size * 0.08);
    context.beginPath();
    context.moveTo(prop.x - size * 0.42, prop.y - size * 0.36);
    context.lineTo(prop.x - size * 0.12, prop.y + size * 0.08);
    context.lineTo(prop.x + size * 0.34, prop.y - size * 0.22);
    context.stroke();
  }

  function drawAshBush(context, prop) {
    const size = prop.size;
    context.fillStyle = "#3b2a2b";
    context.beginPath();
    context.arc(prop.x - size * 0.4, prop.y, size * 0.48, 0, Math.PI * 2);
    context.arc(prop.x + size * 0.18, prop.y - size * 0.14, size * 0.6, 0, Math.PI * 2);
    context.arc(prop.x + size * 0.65, prop.y + size * 0.05, size * 0.4, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "rgba(255, 112, 46, .78)";
    context.beginPath();
    context.arc(prop.x - size * 0.22, prop.y - size * 0.08, size * 0.1, 0, Math.PI * 2);
    context.arc(prop.x + size * 0.43, prop.y - size * 0.25, size * 0.08, 0, Math.PI * 2);
    context.fill();
  }

  function drawLavaPool(context, prop) {
    const size = prop.size;
    context.fillStyle = "rgba(12, 11, 16, .52)";
    context.beginPath();
    context.ellipse(prop.x + 2, prop.y + size * 0.16, size * 1.22, size * 0.8, -0.08, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#7a352c";
    context.beginPath();
    context.ellipse(prop.x, prop.y, size * 1.18, size * 0.74, -0.08, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = prop.shade > 0.5 ? "#ee592f" : "#d94b2c";
    context.beginPath();
    context.ellipse(prop.x, prop.y, size, size * 0.58, -0.08, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#ff9b3d";
    context.beginPath();
    context.ellipse(prop.x - size * 0.08, prop.y - size * 0.08, size * 0.54, size * 0.25, -0.1, 0, Math.PI * 2);
    context.fill();
  }

  function drawVolcanicAnimation(context, decorations, elapsedSeconds) {
    for (const pool of decorations.props) {
      if (pool.type !== "lava-pool") continue;
      const pulse = 0.45 + (Math.sin(elapsedSeconds * 2.8 + pool.shade * Math.PI * 2) + 1) * 0.2;
      context.save();
      context.globalAlpha = pulse;
      context.shadowColor = "#ff6b25";
      context.shadowBlur = 12;
      context.strokeStyle = "#ffc05a";
      context.lineWidth = 2;
      context.beginPath();
      context.ellipse(pool.x, pool.y, pool.size * (0.66 + pulse * 0.05), pool.size * 0.34, -0.08, 0, Math.PI * 2);
      context.stroke();
      for (let index = 0; index < 2; index += 1) {
        const phase = (elapsedSeconds * 0.22 + pool.shade + index * 0.5) % 1;
        const x = pool.x + Math.sin(elapsedSeconds * 1.7 + index * 2) * pool.size * 0.38;
        const y = pool.y + pool.size * 0.2 - phase * pool.size * 0.72;
        context.globalAlpha = (1 - phase) * pulse;
        context.fillStyle = index === 0 ? "#ffc05a" : "#ff6b32";
        context.beginPath();
        context.arc(x, y, 1.5 + (1 - phase) * 2.5, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();
    }

    for (const volcano of decorations.props) {
      if (volcano.type !== "volcano") continue;
      const pulse = 0.35 + (Math.sin(elapsedSeconds * 2.1 + volcano.shade * 5) + 1) * 0.2;
      context.save();
      context.globalAlpha = pulse;
      context.shadowColor = "#ff5b2b";
      context.shadowBlur = 15;
      context.fillStyle = "#ff8c35";
      context.beginPath();
      context.ellipse(volcano.x + volcano.size * 0.26, volcano.y - volcano.size * 1.54, volcano.size * 0.2, volcano.size * 0.08, -0.15, 0, Math.PI * 2);
      context.fill();
      context.restore();
    }
  }

  function drawDecorations(context, decorations) {
    for (const prop of decorations.props) {
      if (prop.type === "tree") drawTree(context, prop);
      else if (prop.type === "burning-tree") drawBurningTree(context, prop);
      else if (prop.type === "snow-tree") drawSnowTree(context, prop);
      else if (prop.type === "bush") drawBush(context, prop);
      else if (prop.type === "snow-bush") drawSnowBush(context, prop);
      else if (prop.type === "ice-rock") drawIceRock(context, prop);
      else if (prop.type === "frozen-lake") drawFrozenLake(context, prop);
      else if (prop.type === "castle") drawCastle(context, prop);
      else if (prop.type === "volcano") drawVolcano(context, prop);
      else if (prop.type === "lava-rock") drawLavaRock(context, prop);
      else if (prop.type === "ash-bush") drawAshBush(context, prop);
      else if (prop.type === "lava-pool") drawLavaPool(context, prop);
      else if (prop.type === "cactus") drawCactus(context, prop);
      else if (prop.type === "dry-bush") drawDryBush(context, prop);
      else if (prop.type === "ruin") drawRuin(context, prop);
      else if (prop.type === "mystic") drawMystic(context, prop);
      else drawRock(context, prop);
    }
  }

  function drawRoad(context, map) {
    const desert = map.biome === "desert";
    const forest = map.biome === "forest";
    const frozen = map.biome === "frozen";
    const volcanic = map.biome === "volcanic";
    context.lineCap = "round";
    context.lineJoin = "round";
    traceRoundedRoute(context, map);
    context.strokeStyle = desert
      ? "rgba(104, 72, 39, .32)"
      : forest ? "rgba(7, 17, 15, .55)" : frozen ? "rgba(49, 91, 116, .35)" : volcanic ? "rgba(255, 75, 35, .3)" : "rgba(42, 52, 40, .28)";
    context.lineWidth = map.roadWidth + 13;
    context.stroke();

    traceRoundedRoute(context, map);
    context.strokeStyle = desert ? "#967447" : forest ? "#615847" : frozen ? "#6d9eb2" : volcanic ? "#65403b" : "#a78c61";
    context.lineWidth = map.roadWidth;
    context.stroke();

    traceRoundedRoute(context, map);
    context.strokeStyle = desert ? "#c9a56a" : forest ? "#918268" : frozen ? "#b9e0e8" : volcanic ? "#9a5c43" : "#cfb37e";
    context.lineWidth = map.roadWidth - 9;
    context.stroke();

    traceRoundedRoute(context, map);
    context.setLineDash([7, 13]);
    context.strokeStyle = desert
      ? "rgba(113, 79, 41, .32)"
      : forest ? "rgba(204, 191, 157, .38)" : frozen ? "rgba(255, 255, 255, .76)" : volcanic ? "rgba(255, 131, 77, .45)" : "rgba(99, 78, 50, .29)";
    context.lineWidth = 2;
    context.stroke();
    context.setLineDash([]);
  }

  function drawPlacementZones(context, map) {
    const desert = map.biome === "desert";
    const forest = map.biome === "forest";
    const frozen = map.biome === "frozen";
    const volcanic = map.biome === "volcanic";
    for (const zone of map.zones) {
      context.fillStyle = desert
        ? "rgba(120, 80, 39, .2)"
        : forest ? "rgba(96, 155, 120, .16)" : frozen ? "rgba(66, 131, 157, .17)" : volcanic ? "rgba(171, 71, 48, .2)" : "rgba(36, 76, 47, .18)";
      context.beginPath();
      context.arc(zone.x, zone.y, zone.radius, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = desert
        ? "rgba(255, 227, 168, .8)"
        : forest ? "rgba(168, 214, 174, .82)" : frozen ? "rgba(244, 255, 255, .88)" : volcanic ? "rgba(255, 180, 119, .88)" : "rgba(209, 232, 157, .76)";
      context.lineWidth = 2;
      context.setLineDash([3, 5]);
      context.stroke();
      context.setLineDash([]);

      context.strokeStyle = desert
        ? "rgba(255, 238, 198, .76)"
        : forest ? "rgba(207, 228, 188, .74)" : frozen ? "rgba(230, 251, 255, .88)" : volcanic ? "rgba(255, 207, 151, .82)" : "rgba(227, 239, 191, .7)";
      context.lineWidth = 1.5;
      context.beginPath();
      context.moveTo(zone.x - 6, zone.y - 2);
      context.lineTo(zone.x + 6, zone.y - 2);
      context.moveTo(zone.x, zone.y - 8);
      context.lineTo(zone.x, zone.y + 4);
      context.stroke();
      context.fillStyle = desert ? "#fff0c8" : forest ? "#d0e7c2" : frozen ? "#e9fbff" : volcanic ? "#ffd0a0" : "#e3efbf";
      context.font = "700 7px Consolas, monospace";
      context.textAlign = "center";
      context.fillText("BUILD", zone.x, zone.y + 18);
    }
  }

  function drawBase(context, map) {
    const desert = map.biome === "desert";
    const forest = map.biome === "forest";
    context.save();
    context.translate(map.base.x, map.base.y);
    if (map.biome === "volcanic") {
      context.fillStyle = "rgba(14, 11, 16, .55)";
      context.beginPath();
      context.ellipse(0, 25, 55, 33, 0, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#30252a";
      context.fillRect(-42, -24, 84, 55);
      context.fillRect(-49, -38, 19, 69);
      context.fillRect(30, -38, 19, 69);
      context.fillStyle = "#ff6938";
      context.fillRect(-45, -41, 12, 8);
      context.fillRect(33, -41, 12, 8);
      context.fillStyle = "#5b3435";
      context.beginPath();
      context.moveTo(-47, -24);
      context.lineTo(0, -57);
      context.lineTo(47, -24);
      context.closePath();
      context.fill();
      context.fillStyle = "#f7933a";
      context.fillRect(-8, 2, 16, 29);
      context.fillStyle = "#ffba56";
      context.fillRect(-30, -11, 10, 12);
      context.fillRect(20, -11, 10, 12);
      context.fillStyle = "#ffd7a0";
      context.font = "700 12px Consolas, monospace";
      context.textAlign = "center";
      context.fillText(map.baseLabel, 0, 50);
      context.restore();
      return;
    }

    if (map.biome === "frozen") {
      context.fillStyle = "rgba(57, 98, 119, .25)";
      context.beginPath();
      context.ellipse(0, 24, 55, 33, 0, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#61889c";
      context.fillRect(-41, -21, 82, 50);
      context.fillRect(-48, -34, 20, 63);
      context.fillRect(28, -38, 20, 67);
      context.fillStyle = "#e9f8fb";
      context.fillRect(-44, -37, 12, 8);
      context.fillRect(32, -41, 12, 8);
      context.fillRect(-36, -26, 72, 10);
      context.fillStyle = "#8fc6d7";
      context.beginPath();
      context.moveTo(-44, -21);
      context.lineTo(0, -53);
      context.lineTo(44, -21);
      context.closePath();
      context.fill();
      context.fillStyle = "#263f58";
      context.fillRect(-7, 2, 14, 27);
      context.fillRect(-30, -10, 9, 12);
      context.fillRect(21, -10, 9, 12);
      context.fillStyle = "#f0fbff";
      context.font = "700 12px Consolas, monospace";
      context.textAlign = "center";
      context.fillText(map.baseLabel, 0, 49);
      context.restore();
      return;
    }

    context.fillStyle = desert
      ? "rgba(88, 59, 34, .3)"
      : forest ? "rgba(5, 14, 14, .45)" : "rgba(26, 47, 36, .34)";
    context.beginPath();
    context.ellipse(0, 22, 48, 31, 0, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = desert ? "#806244" : forest ? "#394b3d" : "#76654d";
    context.fillRect(-38, -22, 76, 49);
    context.fillStyle = desert ? "#c7a46d" : forest ? "#71816a" : "#d0b782";
    context.fillRect(-31, -17, 62, 43);
    context.fillStyle = desert ? "#9a6746" : forest ? "#4b5c45" : "#8c5a45";
    context.beginPath();
    context.moveTo(-42, -17);
    context.lineTo(0, -47);
    context.lineTo(42, -17);
    context.closePath();
    context.fill();

    context.fillStyle = desert ? "#68533d" : forest ? "#29352e" : "#43584a";
    context.fillRect(-25, -5, 11, 11);
    context.fillRect(14, -5, 11, 11);
    context.fillStyle = desert ? "#dbc18d" : forest ? "#b5c49e" : "#d8bf8d";
    context.fillRect(-9, 0, 18, 27);
    context.fillStyle = "#f0e2bd";
    context.font = "700 12px Consolas, monospace";
    context.textAlign = "center";
    context.fillText(map.baseLabel, 0, 49);
    context.restore();
  }

  function drawMarkers(context, map) {
    const desert = map.biome === "desert";
    const forest = map.biome === "forest";
    const frozen = map.biome === "frozen";
    const volcanic = map.biome === "volcanic";
    const entryLabelX = Math.max(14, Math.min(map.width - 86, map.entrance.x - 28));
    const entryLabelY = Math.max(14, map.entrance.y - map.roadWidth / 2 - 25);
    context.fillStyle = desert
      ? "rgba(77, 54, 34, .9)"
      : forest ? "rgba(11, 26, 22, .92)" : frozen ? "rgba(35, 69, 87, .92)" : volcanic ? "rgba(42, 24, 27, .94)" : "rgba(28, 47, 36, .86)";
    context.fillRect(entryLabelX, entryLabelY, 72, 22);
    context.fillStyle = "#edc66e";
    context.fillRect(entryLabelX + 6, entryLabelY + 6, 3, 10);
    context.fillStyle = "#f2e7c7";
    context.font = "700 10px Consolas, monospace";
    context.textAlign = "left";
    context.fillText("ENTRY", entryLabelX + 15, entryLabelY + 15);

    context.fillStyle = frozen ? "#a5e4f0" : volcanic ? "#ff8241" : "#e6be65";
    context.beginPath();
    context.moveTo(map.entrance.x - 7, map.entrance.y - 5);
    context.lineTo(map.entrance.x + 5, map.entrance.y);
    context.lineTo(map.entrance.x - 7, map.entrance.y + 5);
    context.closePath();
    context.fill();

    context.strokeStyle = frozen ? "rgba(224, 249, 255, .9)" : volcanic ? "rgba(255, 187, 113, .9)" : "rgba(231, 240, 197, .8)";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(map.exit.x, map.exit.y - 31);
    context.lineTo(map.exit.x, map.exit.y - 5);
    context.stroke();
    context.fillStyle = frozen ? "#8de5f2" : volcanic ? "#ff6337" : forest ? "#a4dbad" : "#83d1b3";
    context.beginPath();
    context.moveTo(map.exit.x, map.exit.y - 30);
    context.lineTo(map.exit.x + 16, map.exit.y - 24);
    context.lineTo(map.exit.x, map.exit.y - 18);
    context.closePath();
    context.fill();
    context.fillStyle = frozen ? "#effbff" : volcanic ? "#ffd1a0" : "#f2e7c7";
    context.font = "700 9px Consolas, monospace";
    context.textAlign = "center";
    context.fillText("EXIT", map.exit.x, map.exit.y - 38);
  }

  function drawBoundary(context, map) {
    const desert = map.biome === "desert";
    const forest = map.biome === "forest";
    const frozen = map.biome === "frozen";
    const volcanic = map.biome === "volcanic";
    context.strokeStyle = desert
      ? "rgba(99, 68, 38, .58)"
      : forest ? "rgba(9, 25, 21, .8)" : frozen ? "rgba(57, 105, 127, .64)" : volcanic ? "rgba(18, 12, 15, .9)" : "rgba(34, 57, 42, .55)";
    context.lineWidth = 2;
    context.strokeRect(13, 13, map.width - 26, map.height - 26);

    context.strokeStyle = desert
      ? "rgba(255, 227, 168, .7)"
      : forest ? "rgba(168, 214, 174, .52)" : frozen ? "rgba(240, 253, 255, .75)" : volcanic ? "rgba(255, 128, 68, .68)" : "rgba(237, 232, 183, .6)";
    context.lineWidth = 1;
    for (let x = 18; x < map.width; x += 80) {
      context.beginPath();
      context.moveTo(x, 12);
      context.lineTo(x + 9, 12);
      context.moveTo(x, map.height - 12);
      context.lineTo(x + 9, map.height - 12);
      context.stroke();
    }
  }

  function createRenderer(mapId) {
    const map = maps[mapId];
    if (!map) throw new RangeError(`Unknown battlefield map: ${mapId}`);
    const decorations = createDecorations(map);
    const path = createRouteGeometry(map);
    const layer = document.createElement("canvas");
    layer.width = map.width;
    layer.height = map.height;
    const layerContext = layer.getContext("2d");
    if (!layerContext) throw new Error("Could not create the battlefield map canvas.");
    drawTerrain(layerContext, map, decorations);
    drawDecorations(layerContext, decorations);
    drawRoad(layerContext, map);
    drawPlacementZones(layerContext, map);
    drawBase(layerContext, map);
    drawMarkers(layerContext, map);
    drawBoundary(layerContext, map);

    return Object.freeze({
      map,
      path,
      draw(context) {
        context.drawImage(layer, 0, 0, map.width, map.height);
    },
    drawAnimation(context, elapsedSeconds) {
      if (map.biome === "volcanic") {
        drawVolcanicAnimation(context, decorations, Number.isFinite(elapsedSeconds) ? elapsedSeconds : 0);
      }
      }
    });
  }

  global.TowerTacticsMap = Object.freeze({
    maps,
    createRenderer
  });
})(window);
