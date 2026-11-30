/**
 * Soft, calm background music generated live with the Web Audio API, so there
 * is no audio file to download and nothing to license.
 *
 * - Pad: slow, warm 7th chords (Fmaj7 > Em7 > Dm9 > Cmaj7), each ~8 s, with a
 *   long fade in and out through a gentle low-pass filter.
 * - Music box: a sparse pentatonic melody, one soft note every 1.5-3.5 s.
 * - Both go through a generated reverb. Master volume stays low.
 */
const CHORDS = [
  [53, 57, 60, 64], // Fmaj7
  [52, 55, 59, 62], // Em7
  [50, 53, 57, 60, 64], // Dm9
  [48, 52, 55, 59], // Cmaj7
];
const MELODY = [72, 74, 76, 79, 81, 84, 86, 88]; // C major pentatonic, high
const CHORD_SECONDS = 8;
const VOLUME = 0.22;

const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

export class Ambient {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private dry!: GainNode;
  private wet!: GainNode;
  private timer = 0;
  private nextChord = 0;
  private nextNote = 0;
  private chordIndex = 0;
  playing = false;

  private setup() {
    const ctx = new AudioContext();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor();
    this.master.connect(comp).connect(ctx.destination);

    // Reverb from a decaying noise impulse
    const len = ctx.sampleRate * 4;
    const impulse = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const data = impulse.getChannelData(c);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5);
    }
    const reverb = ctx.createConvolver();
    reverb.buffer = impulse;
    this.wet = ctx.createGain();
    this.wet.gain.value = 0.55;
    this.dry = ctx.createGain();
    this.dry.gain.value = 0.6;
    this.wet.connect(reverb).connect(this.master);
    this.dry.connect(this.master);
  }

  private pad(at: number, notes: number[]) {
    const ctx = this.ctx!;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 900;
    filter.Q.value = 0.4;
    const env = ctx.createGain();
    const len = CHORD_SECONDS + 3;
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(0.06, at + 2.5);
    env.gain.setValueAtTime(0.06, at + len - 4);
    env.gain.linearRampToValueAtTime(0, at + len);
    filter.connect(env);
    env.connect(this.dry);
    env.connect(this.wet);
    for (const n of notes) {
      for (const detune of [-6, 6]) {
        const osc = ctx.createOscillator();
        osc.type = "triangle";
        osc.frequency.value = hz(n);
        osc.detune.value = detune;
        osc.connect(filter);
        osc.start(at);
        osc.stop(at + len + 0.1);
      }
    }
  }

  private pluck(at: number, note: number) {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = hz(note);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(0.035, at + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, at + 2.8);
    osc.connect(env);
    env.connect(this.wet);
    env.connect(this.dry);
    osc.start(at);
    osc.stop(at + 3);
  }

  private schedule = () => {
    const ctx = this.ctx!;
    const ahead = ctx.currentTime + 1;
    while (this.nextChord < ahead) {
      this.pad(this.nextChord, CHORDS[this.chordIndex % CHORDS.length]);
      this.chordIndex++;
      this.nextChord += CHORD_SECONDS;
    }
    while (this.nextNote < ahead) {
      this.pluck(this.nextNote, MELODY[Math.floor(Math.random() * MELODY.length)]);
      this.nextNote += 1.5 + Math.random() * 2;
    }
  };

  async start() {
    if (!this.ctx) this.setup();
    const ctx = this.ctx!;
    await ctx.resume();
    const now = ctx.currentTime;
    this.nextChord = now + 0.1;
    this.nextNote = now + 2;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(VOLUME, now + 2.5);
    window.clearInterval(this.timer);
    this.schedule();
    this.timer = window.setInterval(this.schedule, 250);
    this.playing = true;
  }

  stop() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(0, now + 1.2);
    window.clearInterval(this.timer);
    this.playing = false;
    window.setTimeout(() => {
      if (!this.playing) ctx.suspend();
    }, 1400);
  }
}
