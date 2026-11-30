/**
 * Happy, gentle background music generated live with the Web Audio API, so
 * there is no audio file to download and nothing to license.
 *
 * A bright loop at 96 BPM in C major: I - V - vi - IV (C, G, Am, F), one bar each.
 * - Marimba-like arpeggio on every eighth note (bouncy, soft attack, short decay)
 * - Warm round bass on beats 1 and 3
 * - A little whistled-style melody that answers every other bar
 * - Soft chord bed underneath, plus a light reverb
 * Master volume stays low so it sits in the background.
 */
const BPM = 96;
const EIGHTH = 60 / BPM / 2;
const VOLUME = 0.28;

// chord tones (MIDI) per bar
const BARS = [
  { bass: 36, chord: [60, 64, 67, 72] }, // C
  { bass: 43, chord: [59, 62, 67, 71] }, // G
  { bass: 45, chord: [60, 64, 69, 72] }, // Am
  { bass: 41, chord: [60, 65, 69, 72] }, // F
];
// arpeggio pattern over 8 eighths: indexes into chord
const ARP = [0, 2, 1, 3, 2, 1, 3, 2];
// melody phrases (MIDI, 0 = rest), 8 eighths, played on odd bars
const PHRASES = [
  [76, 0, 79, 0, 81, 79, 76, 0],
  [74, 0, 76, 79, 0, 76, 74, 0],
  [76, 77, 79, 0, 84, 0, 81, 0],
  [77, 0, 76, 74, 72, 0, 0, 0],
];

const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

export class Ambient {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private dry!: GainNode;
  private wet!: GainNode;
  private timer = 0;
  private nextTime = 0;
  private step = 0;
  playing = false;

  private setup() {
    const ctx = new AudioContext();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor();
    this.master.connect(comp).connect(ctx.destination);

    const len = Math.floor(ctx.sampleRate * 2.2);
    const impulse = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const data = impulse.getChannelData(c);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    const reverb = ctx.createConvolver();
    reverb.buffer = impulse;
    this.wet = ctx.createGain();
    this.wet.gain.value = 0.3;
    this.dry = ctx.createGain();
    this.dry.gain.value = 0.85;
    this.wet.connect(reverb).connect(this.master);
    this.dry.connect(this.master);
  }

  private voice(at: number, midi: number, opts: { type: OscillatorType; peak: number; attack: number; decay: number; partial?: number }) {
    const ctx = this.ctx!;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, at);
    env.gain.exponentialRampToValueAtTime(opts.peak, at + opts.attack);
    env.gain.exponentialRampToValueAtTime(0.0001, at + opts.attack + opts.decay);
    env.connect(this.dry);
    env.connect(this.wet);
    const osc = ctx.createOscillator();
    osc.type = opts.type;
    osc.frequency.value = hz(midi);
    osc.connect(env);
    osc.start(at);
    osc.stop(at + opts.attack + opts.decay + 0.05);
    if (opts.partial) {
      // a quiet overtone gives the wooden "marimba" colour
      const o2 = ctx.createOscillator();
      const g2 = ctx.createGain();
      o2.type = "sine";
      o2.frequency.value = hz(midi) * opts.partial;
      g2.gain.value = 0.18;
      o2.connect(g2).connect(env);
      o2.start(at);
      o2.stop(at + opts.attack + opts.decay * 0.4);
    }
  }

  private pad(at: number, chord: number[]) {
    const ctx = this.ctx!;
    const dur = EIGHTH * 8;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1200;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(0.018, at + 0.4);
    env.gain.linearRampToValueAtTime(0, at + dur + 0.3);
    filter.connect(env);
    env.connect(this.wet);
    env.connect(this.dry);
    for (const n of chord.slice(0, 3)) {
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.value = hz(n);
      osc.connect(filter);
      osc.start(at);
      osc.stop(at + dur + 0.4);
    }
  }

  private schedule = () => {
    const ahead = this.ctx!.currentTime + 0.4;
    while (this.nextTime < ahead) {
      const t = this.nextTime;
      const barIndex = Math.floor(this.step / 8);
      const inBar = this.step % 8;
      const bar = BARS[barIndex % BARS.length];
      // gentle swing on off-beats
      const at = inBar % 2 ? t + EIGHTH * 0.12 : t;

      if (inBar === 0) this.pad(at, bar.chord);
      if (inBar === 0 || inBar === 4) this.voice(at, bar.bass, { type: "sine", peak: 0.16, attack: 0.01, decay: 0.55 });
      this.voice(at, bar.chord[ARP[inBar]], { type: "sine", peak: 0.07, attack: 0.005, decay: 0.32, partial: 3.98 });

      if (barIndex % 2 === 1) {
        const phrase = PHRASES[Math.floor(barIndex / 2) % PHRASES.length];
        const note = phrase[inBar];
        if (note) this.voice(at, note, { type: "triangle", peak: 0.05, attack: 0.02, decay: 0.45 });
      }

      this.step++;
      this.nextTime += EIGHTH;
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
    this.master.gain.linearRampToValueAtTime(VOLUME, now + 1.5);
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
