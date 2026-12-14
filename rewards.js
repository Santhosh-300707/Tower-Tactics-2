(function (global) {
  "use strict";

  const enemyScores = Object.freeze({
    basic: 100,
    fast: 150,
    heavy: 300,
    elite: 700,
    boss: 2500,
    volcanoBoss: 5000
  });
  const HEAVY_BONUS_COINS = 10;
  const ELITE_BONUS_COINS = 25;
  const BOSS_BONUS_COINS = 100;
  const VOLCANO_BOSS_BONUS_COINS = 500;
  const LEVEL_COMPLETION_COINS = 100;
  const LEVEL_COMPLETION_SCORE = 1000;
  const FINAL_VICTORY_COINS = 1000;
  const FINAL_VICTORY_SCORE = 5000;

  function createRewardSystem(options) {
    const config = options || {};
    const startingCoins = config.initialCoins === undefined ? 0 : config.initialCoins;
    if (!Number.isFinite(startingCoins) || startingCoins < 0) {
      throw new RangeError("Starting coins must be a non-negative number.");
    }
    if (config.onChange !== undefined && typeof config.onChange !== "function") {
      throw new TypeError("Reward balance updates require a function.");
    }
    if (config.onNotification !== undefined && typeof config.onNotification !== "function") {
      throw new TypeError("Reward notifications require a function.");
    }

    const onChange = config.onChange;
    const onNotification = config.onNotification;
    const awardedEnemies = new Set();
    const awardedWaves = new Set();
    const awardedLevels = new Set();
    let coins = startingCoins;
    let score = 0;
    let victoryAwarded = false;

    function snapshot() {
      return Object.freeze({ coins, score });
    }

    function notify(title, message, type) {
      if (onNotification) onNotification(Object.freeze({ title, message, type }));
    }

    function grant(coinDelta, scoreDelta, reason) {
      if (!Number.isFinite(coinDelta) || !Number.isFinite(scoreDelta)) {
        throw new RangeError("Reward amounts must be finite numbers.");
      }
      if (coins + coinDelta < 0 || score + scoreDelta < 0) {
        throw new RangeError("A reward transaction cannot make balances negative.");
      }

      coins += coinDelta;
      score += scoreDelta;
      if (onChange) {
        onChange(snapshot(), Object.freeze({ coinDelta, scoreDelta, reason }));
      }
      return snapshot();
    }

    function addCoins(amount, reason) {
      if (!Number.isFinite(amount) || amount <= 0) {
        throw new RangeError("Coins to add must be a positive number.");
      }
      return grant(amount, 0, reason || "coins-earned");
    }

    function addScore(amount, reason) {
      if (!Number.isFinite(amount) || amount <= 0) {
        throw new RangeError("Score to add must be a positive number.");
      }
      return grant(0, amount, reason || "score-earned");
    }

    function spendCoins(amount, reason) {
      if (!Number.isFinite(amount) || amount <= 0) {
        throw new RangeError("Coins to spend must be a positive number.");
      }
      if (reason !== undefined && typeof reason !== "string") {
        throw new TypeError("Coin spending reasons must be text.");
      }
      if (coins < amount) return false;
      const transactionReason = reason || "tower-purchase";
      grant(-amount, 0, transactionReason);
      notify(
        transactionReason === "tower-upgrade" ? "TOWER UPGRADED" : "TOWER PURCHASED",
        `−${amount} COINS`,
        "spent"
      );
      return true;
    }

    function awardEnemy(enemy) {
      if (!enemy || (typeof enemy.id !== "number" && typeof enemy.id !== "string")) {
        throw new TypeError("Enemy rewards require a valid enemy ID.");
      }
      if (awardedEnemies.has(enemy.id)) return Object.freeze({ awarded: false, coins: 0, score: 0 });

      const scoreValue = enemyScores[enemy.type];
      if (!Number.isFinite(enemy.reward) || enemy.reward < 0 || scoreValue === undefined) {
        throw new TypeError("Enemy reward data is invalid.");
      }
      const bonusCoins = enemy.type === "volcanoBoss"
        ? VOLCANO_BOSS_BONUS_COINS
        : enemy.type === "boss"
          ? BOSS_BONUS_COINS
          : enemy.type === "elite"
            ? ELITE_BONUS_COINS
            : enemy.type === "heavy" ? HEAVY_BONUS_COINS : 0;
      const totalCoins = enemy.reward + bonusCoins;
      awardedEnemies.add(enemy.id);
      grant(totalCoins, scoreValue, "enemy-defeated");
      const bonusText = enemy.type === "volcanoBoss"
        ? ` · +${bonusCoins} VOLCANO KING BONUS`
        : enemy.type === "boss"
          ? ` · +${bonusCoins} BOSS BONUS`
          : enemy.type === "elite"
            ? ` · +${bonusCoins} ELITE BONUS`
            : bonusCoins > 0 ? ` · +${bonusCoins} HEAVY BONUS` : "";
      notify(
        `+${totalCoins} COINS`,
        `${enemy.type.toUpperCase()} DEFEATED · +${scoreValue} SCORE${bonusText}`,
        "enemy"
      );
      return Object.freeze({ awarded: true, coins: totalCoins, score: scoreValue, bonusCoins });
    }

    function awardWave(waveNumber) {
      if (!Number.isInteger(waveNumber) || waveNumber < 1) {
        throw new RangeError("Wave rewards require a positive wave number.");
      }
      if (awardedWaves.has(waveNumber)) return Object.freeze({ awarded: false, coins: 0, score: 0 });

      const coinBonus = 20 + waveNumber * 5;
      const scoreBonus = 250 * waveNumber;
      awardedWaves.add(waveNumber);
      grant(coinBonus, scoreBonus, "wave-completed");
      notify(
        `WAVE ${waveNumber} BONUS`,
        `+${coinBonus} COINS · +${scoreBonus} SCORE`,
        "wave"
      );
      return Object.freeze({ awarded: true, coins: coinBonus, score: scoreBonus });
    }

    function awardLevel(levelNumber) {
      if (!Number.isInteger(levelNumber) || levelNumber < 1) {
        throw new RangeError("Level rewards require a positive level number.");
      }
      if (awardedLevels.has(levelNumber)) return Object.freeze({ awarded: false, coins: 0, score: 0 });

      awardedLevels.add(levelNumber);
      grant(LEVEL_COMPLETION_COINS, LEVEL_COMPLETION_SCORE, "level-completed");
      notify(
        `LEVEL ${levelNumber} COMPLETE`,
        `+${LEVEL_COMPLETION_COINS} COINS · +${LEVEL_COMPLETION_SCORE} SCORE`,
        "level"
      );
      return Object.freeze({
        awarded: true,
        coins: LEVEL_COMPLETION_COINS,
        score: LEVEL_COMPLETION_SCORE
      });
    }

    function awardGameVictory() {
      if (victoryAwarded) {
        return Object.freeze({ awarded: false, coins: 0, score: 0 });
      }

      grant(FINAL_VICTORY_COINS, FINAL_VICTORY_SCORE, "game-victory");
      victoryAwarded = true;
      notify(
        "GAME VICTORY",
        `+${FINAL_VICTORY_COINS} COINS · +${FINAL_VICTORY_SCORE} SCORE`,
        "level"
      );
      return Object.freeze({
        awarded: true,
        coins: FINAL_VICTORY_COINS,
        score: FINAL_VICTORY_SCORE
      });
    }

    function reset(nextCoins) {
      const balance = nextCoins === undefined ? startingCoins : nextCoins;
      if (!Number.isFinite(balance) || balance < 0) {
        throw new RangeError("Reset coins must be a non-negative number.");
      }
      const coinDelta = balance - coins;
      const scoreDelta = -score;
      coins = balance;
      score = 0;
      awardedEnemies.clear();
      awardedWaves.clear();
      awardedLevels.clear();
      victoryAwarded = false;
      if (onChange) {
        onChange(snapshot(), Object.freeze({ coinDelta, scoreDelta, reason: "reset" }));
      }
      return snapshot();
    }

    return Object.freeze({
      getState: snapshot,
      addCoins,
      addScore,
      spendCoins,
      awardEnemy,
      awardWave,
      awardLevel,
      awardGameVictory,
      reset
    });
  }

  global.TowerTacticsRewards = Object.freeze({ createRewardSystem });
})(window);