/**
 * The guitar behind the "Play it" button: clean plucked strings, no effects.
 *
 * The notes are picked to sound nice together, not read off the frets. Each row
 * is one pass up the neck, with one note per job from oldest to newest.
 * Numbers are MIDI notes (60 is middle C).
 */
const G_MAJ9 = [43, 50, 55, 59, 62, 66, 69];
const A_ADD9 = [45, 52, 57, 61, 64, 69, 71];
const D_ADD9 = [38, 45, 50, 57, 64, 66, 69];

const STEP = 0.2; // seconds between notes in a run
const STRUM = 0.045; // seconds between strings in the last chord
const RING = 3.2; // seconds a note rings

export interface Played {
  job: number; // which note on the neck to light up
  midi: number;
  at: number; // seconds from the start
  volume: number;
  strum: boolean;
}

/** Two gentle runs up the neck, then a chord to land on. */
export function phrase(jobs: number): Played[] {
  // If there are ever more jobs than notes, carry on an octave higher.
  const pick = (chord: number[], i: number) => chord[i % chord.length] + 12 * Math.floor(i / chord.length);
  const played: Played[] = [];
  [G_MAJ9, A_ADD9].forEach((chord, pass) => {
    for (let i = 0; i < jobs; i++) {
      played.push({ job: i, midi: pick(chord, i), at: (pass * jobs + i) * STEP, volume: 0.19, strum: false });
    }
  });
  const landing = 2 * jobs * STEP + 0.12;
  for (let i = 0; i < jobs; i++) {
    played.push({ job: i, midi: pick(D_ADD9, i), at: landing + i * STRUM, volume: 0.15, strum: true });
  }
  return played;
}

/** Karplus-Strong: a burst of noise going round a short, slightly leaky loop. */
export function pluck(audio: BaseAudioContext, midi: number, time: number, volume: number) {
  const rate = audio.sampleRate;
  const pitch = 440 * 2 ** ((midi - 69) / 12);
  const period = Math.round(rate / pitch - 0.5);
  const buffer = audio.createBuffer(1, Math.round(rate * RING), rate);
  const out = buffer.getChannelData(0);
  for (let i = 0; i < period; i++) out[i] = Math.random() * 2 - 1;
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 1; i < period; i++) out[i] = (out[i] + out[i - 1]) / 2;
  }
  for (let i = period; i < out.length; i++) {
    out[i] = 0.4985 * (out[i - period] + out[Math.max(0, i - period - 1)]);
  }
  const peak = out.reduce((most, x) => Math.max(most, Math.abs(x)), 0);

  const string = audio.createBufferSource();
  string.buffer = buffer;
  // The loop can only be a whole number of samples long, so nudge it into tune.
  string.playbackRate.value = (pitch * (period + 0.5)) / rate;
  const gain = audio.createGain();
  gain.gain.setValueAtTime(volume / peak, time);
  gain.gain.linearRampToValueAtTime(0, time + RING * 0.97);
  string.connect(gain).connect(audio.destination);
  string.start(time);
}
