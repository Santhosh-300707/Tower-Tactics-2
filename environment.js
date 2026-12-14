(function (global) {
  "use strict";

  const environments = Object.freeze({
    grassland: Object.freeze({
      particleCount: 12,
      particleKinds: ["leaf"],
      particleColor: "#d7e99a",
      particleSpeed: 18,
      wind: 18,
      grassCount: 72,
      fogColor: null,
      heatColor: null,
      sparkles: 0
    }),
    desert: Object.freeze({
      particleCount: 30,
      particleKinds: ["sand"],
      particleColor: "#f2d394",
      particleSpeed: 12,
      wind: 42,
      grassCount: 0,
      fogColor: null,
      heatColor: "#ffd48a",
      sparkles: 0
    }),
    forest: Object.freeze({
      particleCount: 22,
      particleKinds: ["firefly", "leaf", "firefly", "leaf"],
      particleColor: "#c5e88f",
      particleSpeed: 14,
      wind: 8,
      grassCount: 0,
      fogColor: "#b7d2b2",
      heatColor: null,
      sparkles: 0
    }),
    frozen: Object.freeze({
      particleCount: 36,
      particleKinds: ["snow"],
      particleColor: "#e9fbff",
      particleSpeed: 26,
      wind: 13,
      grassCount: 0,
      fogColor: "#d9f3f5",
      heatColor: null,
      sparkles: 9
    }),
    volcanic: Object.freeze({
      particleCount: 26,
      particleKinds: ["ember"],
      particleColor: "#ff9a45",
      particleSpeed: 21,
      wind: 6,
      grassCount: 0,
      fogColor: null,
      heatColor: "#ff7147",
      sparkles: 0
    })
  });

  function seededRandom(seed) {
    let value = seed;
    return () => {
      value = (value * 16807) % 2147483647;
      return (value - 1) / 2147483646;
    };
  }

  function createEnvironmentSystem(map) {
    if (
      !map ||
      !Number.isFinite(map.width) ||
      !Number.isFinite(map.height) ||
      !Object.prototype.hasOwnProperty.call(environments, map.biome)
    ) {
      throw new TypeError("Environmental effects require a supported battlefield map.");
    }

    const config = environments[map.biome];
    const random = seededRandom(map.width + map.height + map.biome.length * 97);
    const particles = new Array(config.particleCount);
    const grass = new Array(config.grassCount);
    const fogBands = config.fogColor ? new Array(3) : [];
    const sparkles = new Array(config.sparkles);
    let elapsed = 0;

    for (let index = 0; index < particles.length; index += 1) {
      particles[index] = {
        kind: config.particleKinds[index % config.particleKinds.length],
        x: random() * map.width,
        y: random() * map.height,
        size: 1.4 + random() * 2.4,
        speed: config.particleSpeed * (0.65 + random() * 0.7),
        drift: (random() - 0.5) * 18,
        phase: random() * Math.PI * 2,
        phaseSpeed: 0.7 + random() * 1.8
      };
    }

    for (let index = 0; index < grass.length; index += 1) {
      grass[index] = {
        x: random() * map.width,
        y: random() * map.height,
        length: 3 + random() * 5,
        phase: random() * Math.PI * 2
      };
    }

    for (let index = 0; index < fogBands.length; index += 1) {
      fogBands[index] = {
        x: random() * map.width,
        y: map.height * (0.2 + random() * 0.65),
        width: map.width * (0.12 + random() * 0.1),
        height: 18 + random() * 26,
        speed: 5 + random() * 8,
        phase: random() * Math.PI * 2
      };
    }

    for (let index = 0; index < sparkles.length; index += 1) {
      sparkles[index] = {
        x: random() * map.width,
        y: random() * map.height,
        phase: random() * Math.PI * 2
      };
    }

    function update(deltaSeconds) {
      if (!Number.isFinite(deltaSeconds) || deltaSeconds < 0) {
        throw new RangeError("Environmental update time must be a non-negative number.");
      }

      const step = Math.min(deltaSeconds, 0.05);
      elapsed = (elapsed + step) % 10000;
      for (const particle of particles) {
        particle.x += (config.wind + particle.drift) * step;
        particle.y += particle.speed * step;
        particle.phase += particle.phaseSpeed * step;
        if (particle.x > map.width + 12) particle.x = -12;
        else if (particle.x < -12) particle.x = map.width + 12;
        if (particle.y > map.height + 12) {
          particle.y = -12;
          particle.x = random() * map.width;
        }
      }
      for (const band of fogBands) {
        band.x += band.speed * step;
        if (band.x - band.width > map.width) band.x = -band.width;
        band.phase += step * 0.3;
      }
    }

    function drawGrass(context) {
      context.strokeStyle = "rgba(210, 235, 155, .2)";
      context.lineWidth = 1;
      for (const blade of grass) {
        const sway = Math.sin(elapsed * 1.8 + blade.phase) * 3;
        context.beginPath();
        context.moveTo(blade.x, blade.y);
        context.lineTo(blade.x + sway, blade.y - blade.length);
        context.stroke();
      }
    }

    function drawFog(context) {
      context.fillStyle = config.fogColor;
      for (const band of fogBands) {
        context.globalAlpha = 0.045 + (Math.sin(band.phase) + 1) * 0.012;
        context.beginPath();
        context.ellipse(
          band.x,
          band.y,
          band.width,
          band.height,
          0,
          0,
          Math.PI * 2
        );
        context.fill();
      }
      context.globalAlpha = 1;
    }

    function drawHeat(context) {
      context.strokeStyle = config.heatColor;
      context.lineWidth = 1;
      context.globalAlpha = map.biome === "volcanic" ? 0.1 : 0.075;
      for (let index = 0; index < 5; index += 1) {
        const y = map.height * (0.16 + index * 0.17) + Math.sin(elapsed * 1.7 + index) * 5;
        context.beginPath();
        context.moveTo(0, y);
        for (let x = 0; x <= map.width; x += 160) {
          context.lineTo(x, y + Math.sin(elapsed * 2 + x * 0.012 + index) * 2.5);
        }
        context.stroke();
      }
      context.globalAlpha = 1;
    }

    function drawParticles(context) {
      context.fillStyle = config.particleColor;
      context.strokeStyle = config.particleColor;
      for (const particle of particles) {
        if (particle.kind === "leaf") {
          context.save();
          context.globalAlpha = 0.38 + Math.sin(particle.phase) * 0.12;
          context.translate(particle.x, particle.y);
          context.rotate(particle.phase);
          context.beginPath();
          context.ellipse(0, 0, particle.size * 1.6, particle.size * 0.72, 0, 0, Math.PI * 2);
          context.fill();
          context.restore();
        } else if (particle.kind === "firefly") {
          context.globalAlpha = 0.2 + (Math.sin(particle.phase) + 1) * 0.24;
          context.beginPath();
          context.arc(particle.x, particle.y, particle.size * 1.3, 0, Math.PI * 2);
          context.fill();
        } else if (particle.kind === "sand") {
          context.globalAlpha = 0.16 + (Math.sin(particle.phase) + 1) * 0.1;
          context.fillRect(particle.x, particle.y, particle.size * 2.6, 1);
        } else if (particle.kind === "ember") {
          context.globalAlpha = 0.3 + (Math.sin(particle.phase) + 1) * 0.26;
          context.beginPath();
          context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          context.fill();
        } else {
          context.globalAlpha = 0.24 + (Math.sin(particle.phase) + 1) * 0.22;
          context.beginPath();
          context.arc(particle.x, particle.y, particle.size * 0.72, 0, Math.PI * 2);
          context.fill();
        }
      }
      context.globalAlpha = 1;
    }

    function drawSparkles(context) {
      context.strokeStyle = "#d9fbff";
      context.lineWidth = 1;
      for (const sparkle of sparkles) {
        context.globalAlpha = 0.16 + (Math.sin(elapsed * 2.4 + sparkle.phase) + 1) * 0.2;
        context.beginPath();
        context.moveTo(sparkle.x - 3, sparkle.y);
        context.lineTo(sparkle.x + 3, sparkle.y);
        context.moveTo(sparkle.x, sparkle.y - 3);
        context.lineTo(sparkle.x, sparkle.y + 3);
        context.stroke();
      }
      context.globalAlpha = 1;
    }

    function draw(context) {
      context.save();
      if (grass.length > 0) drawGrass(context);
      if (fogBands.length > 0) drawFog(context);
      if (config.heatColor) drawHeat(context);
      drawParticles(context);
      if (sparkles.length > 0) drawSparkles(context);
      context.restore();
    }

    return Object.freeze({
      biome: map.biome,
      update,
      draw,
      get particleCount() {
        return particles.length;
      }
    });
  }

  global.TowerTacticsEnvironment = Object.freeze({ createEnvironmentSystem });
})(window);
