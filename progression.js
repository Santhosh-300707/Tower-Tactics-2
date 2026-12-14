(function (global) {
  "use strict";

  const STORAGE_KEY = "g0077.tower-tactics.progress.v1";

  function createProgressionManager(totalLevels) {
    if (!Number.isInteger(totalLevels) || totalLevels < 1) {
      throw new RangeError("Level progression requires a positive level count.");
    }

    let unlockedLevel = 1;
    const completedLevels = new Set();
    const savedProgress = global.localStorage.getItem(STORAGE_KEY);

    if (savedProgress !== null) {
      const progress = JSON.parse(savedProgress);
      if (
        !progress ||
        progress.version !== 1 ||
        !Number.isInteger(progress.unlockedLevel) ||
        progress.unlockedLevel < 1 ||
        progress.unlockedLevel > totalLevels ||
        !Array.isArray(progress.completedLevels) ||
        progress.completedLevels.some((level) => !Number.isInteger(level) || level < 1 || level > totalLevels)
      ) {
        throw new TypeError("Saved level progression data is invalid.");
      }

      unlockedLevel = progress.unlockedLevel;
      progress.completedLevels.forEach((level) => completedLevels.add(level));
    }

    function save() {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        version: 1,
        unlockedLevel,
        completedLevels: Array.from(completedLevels).sort((a, b) => a - b)
      }));
    }

    function getState() {
      return Object.freeze({
        unlockedLevel,
        completedLevels: Object.freeze(Array.from(completedLevels).sort((a, b) => a - b))
      });
    }

    function isUnlocked(levelNumber) {
      return Number.isInteger(levelNumber) && levelNumber >= 1 && levelNumber <= unlockedLevel;
    }

    function completeLevel(levelNumber) {
      if (!Number.isInteger(levelNumber) || levelNumber < 1 || levelNumber > totalLevels) {
        throw new RangeError("Level completion requires a configured level number.");
      }
      if (!isUnlocked(levelNumber)) {
        throw new Error("A locked level cannot be completed.");
      }

      const previousUnlockedLevel = unlockedLevel;
      completedLevels.add(levelNumber);
      unlockedLevel = Math.min(totalLevels, Math.max(unlockedLevel, levelNumber + 1));
      save();
      return Object.freeze({
        newlyUnlocked: unlockedLevel > previousUnlockedLevel,
        unlockedLevel,
        completedLevels: getState().completedLevels
      });
    }

    return Object.freeze({
      getState,
      isUnlocked,
      isCompleted: (levelNumber) => completedLevels.has(levelNumber),
      completeLevel
    });
  }

  global.TowerTacticsProgression = Object.freeze({ createProgressionManager });
})(window);
