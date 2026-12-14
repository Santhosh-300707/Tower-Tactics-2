(function (global) {
  "use strict";

  const musicNotes = Object.freeze([
    130.81, 164.81, 196, 261.63, 196, 164.81, 146.83, 196,
    130.81, 164.81, 220, 261.63, 220, 196, 164.81, 130.81
  ]);
  const musicBeatSeconds = 0.5;
  const sounds = Object.freeze({
    start: Object.freeze({ start: 392, end: 587.33, duration: 0.18, volume: 0.08, wave: "sine" }),
    place: Object.freeze({ start: 493.88, end: 783.99, duration: 0.13, volume: 0.06, wave: "triangle" }),
    upgrade: Object.freeze({ start: 392, end: 783.99, duration: 0.24, volume: 0.07, wave: "triangle" }),
    wave: Object.freeze({ start: 293.66, end: 587.33, duration: 0.28, volume: 0.07, wave: "sine" }),
    reward: Object.freeze({ start: 659.25, end: 987.77, duration: 0.16, volume: 0.045, wave: "sine" }),
    pause: Object.freeze({ start: 440, end: 329.63, duration: 0.14, volume: 0.05, wave: "sine" }),
    resume: Object.freeze({ start: 329.63, end: 440, duration: 0.14, volume: 0.05, wave: "sine" }),
    victory: Object.freeze({ start: 523.25, end: 1046.5, duration: 0.48, volume: 0.09, wave: "triangle" }),
    defeat: Object.freeze({ start: 392, end: 130.81, duration: 0.52, volume: 0.08, wave: "sine" })
  });

  function createAudioSystem() {
    let context = null;
    let musicBuffer = null;
    let musicSource = null;
    let musicGain = null;
    let muted = true;

    function getAudioContext() {
      const AudioContextConstructor = global.AudioContext || global.webkitAudioContext;
      if (!AudioContextConstructor) return null;
      if (!context) context = new AudioContextConstructor();
      return context;
    }

    function createMusicBuffer(audioContext) {
      const duration = musicNotes.length * musicBeatSeconds;
      const buffer = audioContext.createBuffer(
        1,
        Math.ceil(audioContext.sampleRate * duration),
        audioContext.sampleRate
      );
      const samples = buffer.getChannelData(0);

      for (let index = 0; index < samples.length; index += 1) {
        const time = index / audioContext.sampleRate;
        const beatIndex = Math.floor(time / musicBeatSeconds);
        const beatTime = time - beatIndex * musicBeatSeconds;
        const attack = Math.min(1, beatTime / 0.06);
        const release = Math.min(1, (musicBeatSeconds - beatTime) / 0.12);
        const envelope = Math.max(0, Math.min(attack, release));
        const frequency = musicNotes[beatIndex % musicNotes.length];
        const fundamental = Math.sin(2 * Math.PI * frequency * time);
        const harmony = Math.sin(2 * Math.PI * frequency * 1.5 * time) * 0.18;
        samples[index] = (fundamental + harmony) * envelope * 0.14;
      }

      return buffer;
    }

    function startMusic(audioContext) {
      if (muted || musicSource) return;

      const source = audioContext.createBufferSource();
      const gain = audioContext.createGain();
      if (!musicBuffer) musicBuffer = createMusicBuffer(audioContext);
      source.buffer = musicBuffer;
      source.loop = true;
      gain.gain.setValueAtTime(0.3, audioContext.currentTime);
      source.connect(gain);
      gain.connect(audioContext.destination);
      source.onended = () => {
        source.disconnect();
        gain.disconnect();
      };
      source.start();
      musicSource = source;
      musicGain = gain;
    }

    function stopMusic() {
      if (!musicSource || !musicGain) return;

      const source = musicSource;
      const gain = musicGain;
      const stopAt = context.currentTime + 0.35;
      gain.gain.setTargetAtTime(0, context.currentTime, 0.07);
      musicSource = null;
      musicGain = null;
      source.stop(stopAt);
    }

    async function setMuted(nextMuted) {
      if (typeof nextMuted !== "boolean") {
        throw new TypeError("The sound mute state must be a boolean.");
      }

      if (nextMuted) {
        muted = true;
        stopMusic();
        return true;
      }

      const audioContext = getAudioContext();
      if (!audioContext) return false;
      await audioContext.resume();
      muted = false;
      startMusic(audioContext);
      return true;
    }

    function play(name) {
      const sound = sounds[name];
      if (!sound) throw new RangeError(`Unknown sound effect: ${name}`);
      if (muted || !context) return false;

      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const now = context.currentTime;
      oscillator.type = sound.wave;
      oscillator.frequency.setValueAtTime(sound.start, now);
      oscillator.frequency.exponentialRampToValueAtTime(sound.end, now + sound.duration);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(sound.volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + sound.duration);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.onended = () => {
        oscillator.disconnect();
        gain.disconnect();
      };
      oscillator.start(now);
      oscillator.stop(now + sound.duration + 0.02);
      return true;
    }

    return Object.freeze({
      setMuted,
      play,
      get muted() {
        return muted;
      },
      get supported() {
        return Boolean(global.AudioContext || global.webkitAudioContext);
      }
    });
  }

  global.TowerTacticsAudio = Object.freeze({ createAudioSystem });
})(window);
