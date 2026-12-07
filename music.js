// =====================================================================
// MUSIC + SOUND EFFECTS — all generated live with the Web Audio API.
// No audio files, no copyright issues, works offline.
//   Sound.startMusic("chill" | "party"), Sound.stopMusic()
//   Sound.sfx("pop" | "flip" | "cluck" | "win" | "bad")
// Browsers only allow audio after the user taps something, so
// Sound.unlock() is called on the first tap.
// =====================================================================
const Sound = (() => {
  let ctx = null, master, musicBus, sfxBus, noiseBuf;
  let mode = null, step = 0, nextTime = 0, timerId = null;

  // I – V – vi – IV in C major (happy pop progression)
  const CHORDS = [
    [60, 64, 67], // C
    [55, 59, 62], // G
    [57, 60, 64], // Am
    [53, 57, 60], // F
  ];
  const TEMPO = { chill: 100, party: 124 };
  const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

  function init() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.connect(ctx.destination);
    musicBus = ctx.createGain();
    sfxBus = ctx.createGain();
    musicBus.connect(master);
    sfxBus.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    setVolume(SETTINGS.volume);
  }
  function unlock() {
    init();
    if (ctx && ctx.state === "suspended") ctx.resume();
  }
  function setVolume(v) {
    if (master) master.gain.value = v;
  }

  // ---------- instruments ----------
  function tone(freq, time, dur, type, vol, bus = musicBus) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(vol, time + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    o.connect(g).connect(bus);
    o.start(time);
    o.stop(time + dur + 0.05);
  }
  function kick(time, vol = 0.6) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(150, time);
    o.frequency.exponentialRampToValueAtTime(40, time + 0.15);
    g.gain.setValueAtTime(vol, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.25);
    o.connect(g).connect(musicBus);
    o.start(time);
    o.stop(time + 0.3);
  }
  function noise(time, dur, vol, freq, type = "highpass", bus = musicBus) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf;
    f.type = type;
    f.frequency.value = freq;
    g.gain.setValueAtTime(vol, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    s.connect(f).connect(g).connect(bus);
    s.start(time);
    s.stop(time + dur + 0.05);
  }

  // ---------- one 16th-note step of the song ----------
  function playStep(s, time) {
    const bar = Math.floor(s / 16) % CHORDS.length;
    const i = s % 16;
    const chord = CHORDS[bar];
    const party = mode === "party";

    // drums
    if (party ? i % 4 === 0 : i === 0 || i === 8 || i === 11) kick(time, party ? 0.7 : 0.45);
    if (party && (i === 4 || i === 12)) noise(time, 0.18, 0.35, 1800, "bandpass");     // clap
    if (party ? i % 2 === 1 : i % 4 === 2) noise(time, 0.05, party ? 0.12 : 0.07, 7000); // hi-hat

    // bass
    if (party ? i % 4 === 2 : i === 0 || i === 6 || i === 10) tone(midi(chord[0] - 24), time, 0.22, "triangle", 0.35);

    // bouncy arpeggio
    if (i % 2 === 0) {
      const note = chord[(i / 2) % 3] + (i >= 8 ? 12 : 0);
      tone(midi(note), time, party ? 0.12 : 0.2, party ? "square" : "triangle", party ? 0.06 : 0.09);
    }
    // soft pad on the first beat of each bar
    if (i === 0 && !party) chord.forEach((n) => tone(midi(n), time, 1.8, "sine", 0.04));
  }

  function scheduler() {
    const stepDur = 60 / TEMPO[mode] / 4;
    while (nextTime < ctx.currentTime + 0.12) {
      playStep(step, nextTime);
      nextTime += stepDur;
      step++;
    }
  }

  function startMusic(m = "chill") {
    unlock();
    if (!ctx) return;
    if (mode === m) return;
    mode = m;
    step = 0;
    nextTime = ctx.currentTime + 0.05;
    clearInterval(timerId);
    timerId = setInterval(scheduler, 25);
  }
  function stopMusic() {
    clearInterval(timerId);
    timerId = null;
    mode = null;
  }

  // ---------- sound effects ----------
  function sfx(name) {
    if (!SETTINGS.sfx) return;
    unlock();
    if (!ctx) return;
    const t = ctx.currentTime;
    if (name === "pop") {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.setValueAtTime(400, t);
      o.frequency.exponentialRampToValueAtTime(900, t + 0.08);
      g.gain.setValueAtTime(0.3, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      o.connect(g).connect(sfxBus);
      o.start(t); o.stop(t + 0.15);
    } else if (name === "flip") {
      noise(t, 0.25, 0.25, 1200, "bandpass", sfxBus);
      tone(midi(79), t + 0.18, 0.15, "triangle", 0.2, sfxBus);
    } else if (name === "cluck") {
      [0, 0.12, 0.2].forEach((d, k) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "square";
        o.frequency.setValueAtTime(700 - k * 60, t + d);
        o.frequency.exponentialRampToValueAtTime(350, t + d + 0.08);
        g.gain.setValueAtTime(0.12, t + d);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.09);
        o.connect(g).connect(sfxBus);
        o.start(t + d); o.stop(t + d + 0.1);
      });
    } else if (name === "win") {
      [72, 76, 79, 84].forEach((n, k) => tone(midi(n), t + k * 0.09, 0.25, "triangle", 0.2, sfxBus));
    } else if (name === "bad") {
      [67, 63, 60, 55].forEach((n, k) => tone(midi(n), t + k * 0.15, 0.3, "sawtooth", 0.08, sfxBus));
    }
  }

  return { unlock, startMusic, stopMusic, setVolume, sfx, get mode() { return mode; } };
})();
