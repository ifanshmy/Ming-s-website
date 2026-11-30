/**
 * "Sunny kalimba": cheerful background music generated live with the Web Audio
 * API, so there is no audio file to download and nothing to license.
 *
 * 108 BPM in F major, one bar per chord: F - Dm - Bb - C (I vi IV V).
 * - Kalimba (sine + bright overtone) playing a syncopated pattern
 * - Round plucked bass with a little bounce
 * - Soft shaker on the off-beats
 * - A bell melody that sings every other bar
 */
const BPM = 108;
const STEP = 60 / BPM / 2; // eighth note
const VOLUME = 0.6;

const BARS = [
  { bass: 41, tones: [65, 69, 72, 77] }, // F
  { bass: 38, tones: [62, 65, 69, 74] }, // Dm
  { bass: 46, tones: [62, 65, 70, 74] }, // Bb
  { bass: 48, tones: [64, 67, 72, 76] }, // C
];
// kalimba: which chord tone on each eighth (-1 = rest) -> syncopated
const KALIMBA = [0, 2, -1, 3, 1, -1, 2, 3];
// bass on eighths 0, 3, 4
const BASS_STEPS = [0, 3, 4];
const BELL = [
  [81, 0, 79, 77, 0, 77, 79, 0],
  [77, 0, 76, 74, 0, 72, 74, 0],
  [74, 77, 0, 79, 81, 0, 79, 0],
  [79, 0, 77, 76, 0, 72, 0, 0],
];

const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

export class Ambient {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private bus!: GainNode;
  private wet!: GainNode;
  private noise!: AudioBuffer;
  private timer = 0;
  private nextTime = 0;
  private step = 0;
  playing = false;
  /** true once the browser actually lets audio run */
  get audible() {
    return this.ctx?.state === "running";
  }

  private setup() {
    const ctx = new AudioContext();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 3;
    this.master.connect(comp).connect(ctx.destination);

    const len = Math.floor(ctx.sampleRate * 1.8);
    const impulse = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = impulse.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    const reverb = ctx.createConvolver();
    reverb.buffer = impulse;
    this.wet = ctx.createGain();
    this.wet.gain.value = 0.28;
    this.bus = ctx.createGain();
    this.wet.connect(reverb).connect(this.master);
    this.bus.connect(this.master);

    this.noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.2), ctx.sampleRate);
    const n = this.noise.getChannelData(0);
    for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
  }

  private tone(at: number, freq: number, type: OscillatorType, peak: number, decay: number, overtone?: { ratio: number; gain: number }) {
    const ctx = this.ctx!;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, at);
    env.gain.exponentialRampToValueAtTime(peak, at + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, at + decay);
    env.connect(this.bus);
    env.connect(this.wet);
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = freq;
    osc.connect(env);
    osc.start(at);
    osc.stop(at + decay + 0.05);
    if (overtone) {
      const o2 = ctx.createOscillator();
      const g2 = ctx.createGain();
      o2.frequency.value = freq * overtone.ratio;
      g2.gain.setValueAtTime(overtone.gain, at);
      g2.gain.exponentialRampToValueAtTime(0.0001, at + decay * 0.25);
      o2.connect(g2).connect(env);
      o2.start(at);
      o2.stop(at + decay * 0.3);
    }
  }

  private shaker(at: number, peak: number) {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 6500;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, at);
    env.gain.exponentialRampToValueAtTime(peak, at + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, at + 0.09);
    src.connect(hp).connect(env).connect(this.bus);
    src.start(at);
    src.stop(at + 0.12);
  }

  private schedule = () => {
    const ahead = this.ctx!.currentTime + 0.35;
    while (this.nextTime < ahead) {
      const bar = Math.floor(this.step / 8);
      const s = this.step % 8;
      const chord = BARS[bar % BARS.length];
      const at = s % 2 ? this.nextTime + STEP * 0.1 : this.nextTime; // light swing

      const k = KALIMBA[s];
      if (k >= 0) this.tone(at, hz(chord.tones[k] + 12), "sine", 0.09, 0.7, { ratio: 5.4, gain: 0.25 });
      if (BASS_STEPS.includes(s)) this.tone(at, hz(chord.bass), "triangle", s === 0 ? 0.22 : 0.15, 0.4);
      if (s % 2 === 1) this.shaker(at, 0.05);
      if (bar % 2 === 1) {
        const note = BELL[Math.floor(bar / 2) % BELL.length][s];
        if (note) this.tone(at, hz(note), "sine", 0.06, 1.1, { ratio: 2.76, gain: 0.3 });
      }

      this.step++;
      this.nextTime += STEP;
    }
  };

  async start() {
    if (!this.ctx) this.setup();
    const ctx = this.ctx!;
    await ctx.resume();
    const now = ctx.currentTime;
    this.nextTime = now + 0.1;
    this.step = 0;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(VOLUME, now + 1.2);
    window.clearInterval(this.timer);
    this.schedule();
    this.timer = window.setInterval(this.schedule, 100);
    this.playing = true;
  }

  stop() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(0, now + 0.8);
    window.clearInterval(this.timer);
    this.playing = false;
    window.setTimeout(() => {
      if (!this.playing) ctx.suspend();
    }, 1000);
  }
}
