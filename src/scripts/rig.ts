/**
 * The guitar behind the "Play it" button.
 *
 *   each string: pluck -> drive -> cab
 *   all strings: chorus -> reverb -> compressor -> out
 *
 * Every string gets its own drive. Distorting the whole chord at once makes the
 * notes fight each other and turns it to mud.
 */
const TAIL = 3.6; // seconds a note is allowed to ring

const SETTINGS = {
  drive: 2.6, // 1 is clean, 10 is a lot
  cabLow: 45, // Hz
  cabHigh: 3600, // Hz
  chorusMix: 0.38,
  reverbMix: 0.2,
  reverbSeconds: 1.7,
  volume: 0.62,
};

export interface Rig {
  audio: BaseAudioContext;
  input: AudioNode;
  curve: Float32Array<ArrayBuffer>;
}

/** Soft clipping: loud peaks round off, quiet parts stay clean. */
function driveCurve(amount: number) {
  const curve = new Float32Array(new ArrayBuffer(2049 * 4));
  for (let i = 0; i < curve.length; i++) {
    const x = (i / (curve.length - 1)) * 2 - 1;
    curve[i] = Math.tanh(amount * x) / Math.tanh(amount);
  }
  return curve;
}

/** A made-up room: noise that fades out and gets darker as it goes. */
function room(audio: BaseAudioContext, seconds: number) {
  const length = Math.round(audio.sampleRate * seconds);
  const impulse = audio.createBuffer(2, length, audio.sampleRate);
  for (let c = 0; c < 2; c++) {
    const out = impulse.getChannelData(c);
    let last = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      last += (Math.random() * 2 - 1 - last) * (0.55 - 0.4 * t);
      out[i] = last * (1 - t) ** 3;
    }
  }
  return impulse;
}

export function createRig(audio: BaseAudioContext): Rig {
  const input = audio.createGain();
  const mix = audio.createGain();

  // Chorus: two copies, slightly late and drifting in pitch, one on each side.
  input.connect(mix);
  [
    { delay: 0.014, rate: 0.7, side: -0.7 },
    { delay: 0.021, rate: 0.93, side: 0.7 },
  ].forEach(({ delay, rate, side }) => {
    const line = audio.createDelay(0.1);
    line.delayTime.value = delay;
    const wobble = audio.createOscillator();
    wobble.frequency.value = rate;
    const depth = audio.createGain();
    depth.gain.value = 0.0016;
    wobble.connect(depth).connect(line.delayTime);
    wobble.start();
    const level = audio.createGain();
    level.gain.value = SETTINGS.chorusMix;
    const pan = audio.createStereoPanner();
    pan.pan.value = side;
    input.connect(line).connect(level).connect(pan).connect(mix);
  });

  const comp = audio.createDynamicsCompressor();
  comp.threshold.value = -22;
  comp.knee.value = 14;
  comp.ratio.value = 3;
  comp.attack.value = 0.008;
  comp.release.value = 0.2;

  const reverb = audio.createConvolver();
  reverb.buffer = room(audio, SETTINGS.reverbSeconds);
  const wet = audio.createGain();
  wet.gain.value = SETTINGS.reverbMix;
  mix.connect(comp);
  mix.connect(reverb).connect(wet).connect(comp);

  const volume = audio.createGain();
  volume.gain.value = SETTINGS.volume;
  comp.connect(volume).connect(audio.destination);

  return { audio, input, curve: driveCurve(SETTINGS.drive) };
}

/** Karplus-Strong: a burst of noise going round a short, slightly leaky loop. */
export function pluck({ audio, input, curve }: Rig, midi: number, time: number, volume: number) {
  const rate = audio.sampleRate;
  const pitch = 440 * 2 ** ((midi - 69) / 12);
  const period = Math.round(rate / pitch - 0.5);
  const buffer = audio.createBuffer(1, Math.round(rate * TAIL), rate);
  const out = buffer.getChannelData(0);
  let peak = 0;
  for (let i = 0; i < period; i++) out[i] = Math.random() * 2 - 1;
  // Thicker strings get a softer pluck, or the low notes sound thin and buzzy.
  const softness = midi < 50 ? 14 : midi < 60 ? 6 : 2;
  for (let pass = 0; pass < softness; pass++) {
    for (let i = 1; i < period; i++) out[i] = (out[i] + out[i - 1]) / 2;
  }
  let mean = 0;
  for (let i = 0; i < period; i++) mean += out[i] / period;
  for (let i = 0; i < period; i++) out[i] -= mean;
  for (let i = period; i < out.length; i++) {
    out[i] = 0.4988 * (out[i - period] + out[Math.max(0, i - period - 1)]);
  }
  for (const x of out) peak = Math.max(peak, Math.abs(x));
  for (let i = 0; i < out.length; i++) out[i] /= peak;

  const string = audio.createBufferSource();
  string.buffer = buffer;
  // The loop can only be a whole number of samples long, so nudge it into tune.
  string.playbackRate.value = (pitch * (period + 0.5)) / rate;

  const drive = audio.createWaveShaper();
  drive.curve = curve;
  drive.oversample = '4x';
  const low = audio.createBiquadFilter();
  low.type = 'highpass';
  low.frequency.value = SETTINGS.cabLow;
  const high = audio.createBiquadFilter();
  high.type = 'lowpass';
  high.frequency.value = SETTINGS.cabHigh;
  const level = audio.createGain();
  level.gain.setValueAtTime(volume, time);
  level.gain.setValueAtTime(volume, time + TAIL * 0.6);
  level.gain.linearRampToValueAtTime(0, time + TAIL * 0.98);

  string.connect(drive).connect(low).connect(high).connect(level).connect(input);
  string.start(time);
}

export const STEP = 0.34;
export const chordTime = (count: number) => count * STEP + 0.35;

/** Once through as a run, oldest to newest, then all together as a chord. */
export function playNotes(rig: Rig, notes: number[], start: number) {
  notes.forEach((midi, i) => {
    pluck(rig, midi, start + i * STEP, 0.34);
    pluck(rig, midi, start + chordTime(notes.length) + i * 0.035, 0.2);
  });
}
