// Synthesized feedback chimes via Web Audio — no audio asset files to fetch
// or license, works fully offline.

let ctx: AudioContext | undefined;

function getContext(): AudioContext | undefined {
  if (typeof window === "undefined") return undefined;
  if (!ctx) {
    const AudioCtor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new AudioCtor();
  }
  return ctx;
}

function playTone(audioCtx: AudioContext, freq: number, startTime: number, duration: number, gain: number) {
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, startTime);
  gainNode.gain.setValueAtTime(0, startTime);
  gainNode.gain.linearRampToValueAtTime(gain, startTime + 0.015);
  gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  osc.connect(gainNode).connect(audioCtx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

/** Bright ascending three-note arpeggio for a correct answer. */
export function playCorrectChime() {
  const audioCtx = getContext();
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
  notes.forEach((freq, i) => playTone(audioCtx, freq, now + i * 0.08, 0.35, 0.18));
}

/** Short low thud for a wrong answer — understated, not punishing. */
export function playWrongThud() {
  const audioCtx = getContext();
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  playTone(audioCtx, 164.81, now, 0.22, 0.12); // E3
}
