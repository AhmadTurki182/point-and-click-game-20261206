// Warung Lentera: every sound is made here with the Web Audio API — a pour,
// a chime, a click, and the old radio's tune. No audio file is ever loaded.
let audioCtx = null;
let radioTimer = null;

/** Create the audio context on the first real gesture; silent until then. */
export function ensureAudio() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') void audioCtx.resume();
  } catch {
    audioCtx = null;
  }
  return audioCtx;
}

function tone(freq, start, length, type = 'sine', gain = 0.12) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(0, ctx.currentTime + start);
  amp.gain.linearRampToValueAtTime(gain, ctx.currentTime + start + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + length);
  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(ctx.currentTime + start);
  osc.stop(ctx.currentTime + start + length + 0.05);
}

/** A soft click for examining things. */
export function playClick() {
  tone(620, 0, 0.07, 'triangle', 0.08);
}

/** Coffee pouring: a falling patter of short notes. */
export function playPour() {
  for (let i = 0; i < 7; i += 1) tone(420 - i * 28, i * 0.09, 0.12, 'sine', 0.1);
  tone(180, 0.65, 0.3, 'sine', 0.08);
}

/** A warm two-note chime when the story moves forward. */
export function playChime() {
  tone(523.25, 0, 0.5, 'sine', 0.12);
  tone(783.99, 0.14, 0.7, 'sine', 0.1);
}

/** The radio's tune: a short original melody, looped while it plays. */
const RADIO_TUNE = [
  392.0, 440.0, 523.25, 440.0, 392.0, 329.63, 392.0, 0,
  392.0, 440.0, 523.25, 659.25, 523.25, 440.0, 392.0, 0,
];

export function startRadio() {
  stopRadio();
  const ctx = ensureAudio();
  if (!ctx) return;
  let step = 0;
  const beat = 0.34;
  const playStep = () => {
    const freq = RADIO_TUNE[step % RADIO_TUNE.length];
    if (freq > 0) tone(freq, 0, beat * 0.9, 'triangle', 0.07);
    step += 1;
    radioTimer = window.setTimeout(playStep, beat * 1000);
  };
  playStep();
}

export function stopRadio() {
  if (radioTimer !== null) {
    window.clearTimeout(radioTimer);
    radioTimer = null;
  }
}

/** Play the sound a puzzle result names. */
export function playResultSound(name) {
  if (name === 'pour') playPour();
  else if (name === 'chime') playChime();
  else if (name === 'music') startRadio();
  else if (name === 'silence') stopRadio();
  else playClick();
}
