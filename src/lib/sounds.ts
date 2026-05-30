"use client";

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  }
  return audioCtx;
}

export function resumeAudio() {
  const ctx = getCtx();
  if (ctx.state === "suspended") void ctx.resume();
}

function playTone(freq: number, duration: number, type: OscillatorType = "sine", gain = 0.15) {
  const ctx = getCtx();
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(gain, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

export function playBoing() {
  const ctx = getCtx();
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(400, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.4);
  g.gain.setValueAtTime(0.2, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.4);
}

export function playSqueak() {
  playTone(1200, 0.08, "square", 0.08);
  setTimeout(() => playTone(1600, 0.06, "square", 0.06), 50);
}

export function playFanfare() {
  const notes = [523, 659, 784, 1047];
  notes.forEach((n, i) => setTimeout(() => playTone(n, 0.25, "triangle", 0.12), i * 120));
}

export function playDrumroll() {
  for (let i = 0; i < 12; i++) {
    setTimeout(() => playTone(100 + Math.random() * 50, 0.05, "square", 0.06), i * 60);
  }
}

export function playStamp() {
  playTone(80, 0.15, "square", 0.25);
  setTimeout(() => playTone(60, 0.2, "square", 0.2), 80);
}

export function playAngelChoir() {
  [262, 330, 392, 523, 659].forEach((n, i) =>
    setTimeout(() => playTone(n, 0.8, "sine", 0.06), i * 150)
  );
}

export function playDramatic() {
  playTone(110, 0.5, "sawtooth", 0.08);
  setTimeout(() => playTone(87, 0.8, "sawtooth", 0.06), 200);
}

export function playClick() {
  playTone(800, 0.05, "square", 0.05);
}

export function playBingo() {
  [392, 494, 587, 784].forEach((n, i) =>
    setTimeout(() => playTone(n, 0.2, "triangle", 0.15), i * 100)
  );
}

export function startLofiBeat(muted: boolean): () => void {
  const ctx = getCtx();
  const master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.04;
  master.connect(ctx.destination);

  let interval: ReturnType<typeof setInterval>;
  let step = 0;
  const bassNotes = [110, 110, 130.81, 110, 98, 98, 110, 130.81];
  const hatPattern = [1, 0, 1, 0, 1, 0, 1, 1];

  interval = setInterval(() => {
    const t = ctx.currentTime;
    if (hatPattern[step % 8]) {
      const hat = ctx.createOscillator();
      const hg = ctx.createGain();
      hat.type = "square";
      hat.frequency.value = 8000 + Math.random() * 2000;
      hg.gain.setValueAtTime(0.02, t);
      hg.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
      hat.connect(hg);
      hg.connect(master);
      hat.start(t);
      hat.stop(t + 0.03);
    }
    if (step % 2 === 0) {
      const bass = ctx.createOscillator();
      const bg = ctx.createGain();
      bass.type = "sine";
      bass.frequency.value = bassNotes[Math.floor(step / 2) % bassNotes.length];
      bg.gain.setValueAtTime(0.08, t);
      bg.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
      bass.connect(bg);
      bg.connect(master);
      bass.start(t);
      bass.stop(t + 0.15);
    }
    step++;
  }, 250);

  return () => {
    clearInterval(interval);
    master.gain.value = 0;
  };
}

export function setLofiVolume(muted: boolean) {
  // Volume controlled via startLofiBeat master gain on toggle
}
