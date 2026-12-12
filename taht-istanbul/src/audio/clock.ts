import { audio } from './audio';

/**
 * Mechanical wall-clock tick-tock + heartbeat for the 30 s turn timer.
 * Completely independent from the music: own buses (clock / heart), own scheduler.
 *
 * Sounds are synthesised once into AudioBuffers with modal synthesis: an escapement
 * "click" (short noise burst + second, softer catch a few ms later) exciting the
 * resonances of a wooden case. Tick and tock use different mode sets and every
 * hit picks one of several slightly detuned variants, so it never sounds like a loop.
 *
 * Timeline (seconds left in the turn):
 *   30-15  one tick per second, normal level
 *   15-10  a bit louder, a faint low tension drone fades in
 *   10-5   two beats per second
 *    5-1   fast ticking (three per second) + soft heartbeat every second
 *    0     one heavy mechanical strike, then silence (turn passes)
 */

type Mode = [freq: number, decay: number, amp: number];

const TICK: Mode[] = [[1900, 0.011, 0.55], [2950, 0.007, 0.32], [4400, 0.0045, 0.2], [1010, 0.022, 0.35], [540, 0.038, 0.24], [265, 0.05, 0.16], [150, 0.03, 0.2]];
const TOCK: Mode[] = [[1430, 0.013, 0.55], [2330, 0.008, 0.3], [3650, 0.005, 0.18], [790, 0.028, 0.42], [430, 0.048, 0.3], [228, 0.06, 0.2], [128, 0.035, 0.24]];

function render(sr: number, dur: number, fill: (d: Float32Array, sr: number) => void): AudioBuffer {
  const ctx = audio.ctx!;
  const buf = ctx.createBuffer(1, Math.ceil(sr * dur), sr);
  const d = buf.getChannelData(0);
  fill(d, sr);
  let peak = 0;
  for (let i = 0; i < d.length; i++) peak = Math.max(peak, Math.abs(d[i]));
  if (peak > 0) for (let i = 0; i < d.length; i++) d[i] *= 0.9 / peak;
  return buf;
}

/** Wooden-case escapement click. */
function clickBuffer(modes: Mode[], seed: number): AudioBuffer {
  let r = seed;
  const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647);
  const jit = modes.map(([f, dc, a]) => [f * (0.97 + rnd() * 0.06), dc * (0.9 + rnd() * 0.2), a * (0.85 + rnd() * 0.3), rnd() * Math.PI * 2]);
  const second = 0.0055 + rnd() * 0.004; // pallet catch
  const secondAmp = 0.35 + rnd() * 0.2;
  return render(audio.ctx!.sampleRate, 0.16, (d, sr) => {
    let hp = 0, prev = 0;
    for (let i = 0; i < d.length; i++) {
      const t = i / sr;
      let v = 0;
      for (const [hit, amp] of [[0, 1], [second, secondAmp]]) {
        const tt = t - hit; if (tt < 0) continue;
        const att = Math.min(1, tt / 0.0003);
        for (const [f, dc, a, ph] of jit) v += amp * a * att * Math.exp(-tt / dc) * Math.sin(2 * Math.PI * f * tt + ph);
        // tiny filtered noise burst = the metal-on-metal contact
        const n = Math.random() * 2 - 1;
        hp = 0.75 * (hp + n - prev); prev = n;
        v += amp * 0.35 * att * Math.exp(-tt / 0.0016) * hp;
      }
      d[i] = v;
    }
  });
}

/** Heavy final strike: low wooden clunk + a short gong-like hammer on the bell spring. */
function strikeBuffer(): AudioBuffer {
  const clunk: Mode[] = [[95, 0.09, 0.6], [210, 0.07, 0.45], [480, 0.04, 0.35], [920, 0.02, 0.25], [1650, 0.01, 0.2]];
  const f0 = 196;
  const bell: Mode[] = [[f0, 1.5, 0.5], [f0 * 2.32, 1.0, 0.28], [f0 * 3.97, 0.6, 0.16], [f0 * 5.44, 0.35, 0.08], [f0 * 1.003, 1.6, 0.25]];
  return render(audio.ctx!.sampleRate, 2.6, (d, sr) => {
    for (let i = 0; i < d.length; i++) {
      const t = i / sr; const att = Math.min(1, t / 0.0006);
      let v = 0;
      for (const [f, dc, a] of clunk) v += a * att * Math.exp(-t / dc) * Math.sin(2 * Math.PI * f * t);
      for (const [f, dc, a] of bell) v += 0.55 * a * att * Math.exp(-t / dc) * Math.sin(2 * Math.PI * f * t);
      v += 0.25 * att * Math.exp(-t / 0.003) * (Math.random() * 2 - 1);
      d[i] = v;
    }
  });
}

/** "Lub-dub" heartbeat; harmonics keep it audible on phone speakers. */
function heartBuffer(): AudioBuffer {
  const beat = (t: number, f0: number, f1: number, amp: number) => {
    if (t < 0) return 0;
    const f = f1 + (f0 - f1) * Math.exp(-t / 0.05);
    const env = Math.min(1, t / 0.006) * Math.exp(-t / 0.075);
    const ph = 2 * Math.PI * f * t;
    return amp * env * (Math.sin(ph) + 0.45 * Math.sin(2 * ph) + 0.2 * Math.sin(3 * ph));
  };
  return render(audio.ctx!.sampleRate, 0.6, (d, sr) => {
    let lp = 0;
    for (let i = 0; i < d.length; i++) {
      const t = i / sr;
      const v = beat(t, 72, 46, 1) + beat(t - 0.19, 82, 54, 0.7);
      lp += (v - lp) * 0.25; // soften the attack, chest-like
      d[i] = lp;
    }
  });
}

export interface ClockInput {
  /** true while the 30 s move timer is counting (phase === 'turn', not paused, not over) */
  counting: boolean;
  turnLeft: number;
  /** changes every turn */
  turnId: number;
}

export class TurnClock {
  private ticks: AudioBuffer[] = [];
  private tocks: AudioBuffer[] = [];
  private strike: AudioBuffer | null = null;
  private heart: AudioBuffer | null = null;
  private live: AudioBufferSourceNode[] = [];
  private drone: { oscs: OscillatorNode[]; g: GainNode } | null = null;
  private turnId = -1;
  private nextB = Infinity; // next boundary (seconds-left value) not yet scheduled
  private beat = 0;
  private struck = false;
  /** debug/test counters */
  stats = { ticks: 0, hearts: 0, strikes: 0 };

  private ensure() {
    if (this.ticks.length || !audio.ctx) return !!this.ticks.length;
    for (let i = 0; i < 4; i++) { this.ticks.push(clickBuffer(TICK, 11 + i * 7)); this.tocks.push(clickBuffer(TOCK, 101 + i * 13)); }
    this.strike = strikeBuffer();
    this.heart = heartBuffer();
    return true;
  }

  /** Beat grid: 1/s above 10 s, 2/s from 10 s, 3/s in the last 5 s. Returns the next boundary below b. */
  private below(b: number): number {
    const eps = 1e-6;
    if (b > 10 + eps) return Math.ceil(b - 1 - eps);
    if (b > 5 + eps) return Math.ceil((b - 0.5 - eps) * 2) / 2;
    return Math.ceil((b - 1 / 3 - eps) * 3) / 3;
  }
  private levelAt(b: number) { return b > 15 ? 1 : b > 10 ? 1.3 : b > 5 ? 1.45 : 1.6; }

  private play(buf: AudioBuffer, bus: GainNode, when: number, vol: number, rate = 1) {
    const ctx = audio.ctx!;
    const src = ctx.createBufferSource(); src.buffer = buf; src.playbackRate.value = rate;
    const g = ctx.createGain(); g.gain.value = vol;
    src.connect(g).connect(bus);
    src.start(Math.max(when, ctx.currentTime));
    this.live.push(src);
    src.onended = () => { const i = this.live.indexOf(src); if (i >= 0) this.live.splice(i, 1); };
  }

  private setDrone(level: number) {
    const ctx = audio.ctx!; const t = ctx.currentTime;
    if (level <= 0) {
      if (!this.drone) return;
      const d = this.drone; this.drone = null;
      d.g.gain.cancelScheduledValues(t); d.g.gain.setValueAtTime(d.g.gain.value, t); d.g.gain.linearRampToValueAtTime(0, t + 0.4);
      for (const o of d.oscs) try { o.stop(t + 0.45); } catch { /* */ }
      return;
    }
    if (!this.drone) {
      const g = ctx.createGain(); g.gain.value = 0;
      const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 220;
      fl.connect(g).connect(audio.clockBus);
      const oscs = [55, 82.4, 110.3].map((f, i) => { const o = ctx.createOscillator(); o.type = i ? 'triangle' : 'sawtooth'; o.frequency.value = f; o.detune.value = i * 3; o.connect(fl); o.start(t); return o; });
      this.drone = { oscs, g };
    }
    this.drone.g.gain.setTargetAtTime(level, t, 0.6);
  }

  /** Stop everything at once (turn change, action used, match over). */
  stop() {
    for (const s of this.live) { try { s.onended = null; s.stop(); } catch { /* */ } }
    this.live = [];
    if (audio.ctx) this.setDrone(0);
    this.nextB = Infinity;
  }

  update(inp: ClockInput) {
    const ctx = audio.ctx;
    if (!ctx || ctx.state !== 'running') return;
    if (!this.ensure()) return;
    if (inp.turnId !== this.turnId) {
      // new turn: back to normal speed, heartbeat reset, nothing carried over
      this.stop();
      this.turnId = inp.turnId; this.beat = 0; this.struck = false;
      this.nextB = this.below(inp.turnLeft + 1e-3);
    }
    if (!inp.counting) {
      // action used / retreat / resolve: the move clock goes quiet (strike only on time-out, scheduled below)
      if (this.live.length || this.drone) {
        if (!this.struck) this.stop();
        else this.setDrone(0);
      }
      return;
    }
    const tl = inp.turnLeft;
    const look = 0.12; // schedule slightly ahead for sample-accurate rhythm
    while (this.nextB !== Infinity && this.nextB >= 0 && tl - look <= this.nextB + 1e-6) {
      const b = this.nextB;
      // beats already well in the past (timer jumped, tab was throttled): skip, never burst
      if (b > 1e-6 && tl < b - 0.25) { this.nextB = Math.max(0, this.below(b)); this.beat++; continue; }
      const when = ctx.currentTime + Math.max(0, tl - b);
      if (b <= 1e-6) {
        // time is up: single heavy strike, then silence
        this.play(this.strike!, audio.clockBus, when, 1.5);
        this.stats.strikes++; this.struck = true;
        this.nextB = Infinity;
        break;
      }
      const isTock = this.beat % 2 === 1;
      const set = isTock ? this.tocks : this.ticks;
      const buf = set[(Math.random() * set.length) | 0];
      this.play(buf, audio.clockBus, when, this.levelAt(b) * (0.92 + Math.random() * 0.12), 0.985 + Math.random() * 0.03);
      this.stats.ticks++; this.beat++;
      // heartbeat on each whole second of the last five
      if (b <= 5 + 1e-6 && Math.abs(b - Math.round(b)) < 1e-4) {
        this.play(this.heart!, audio.heartBus, when + 0.02, 0.8 + (5 - b) * 0.08);
        this.stats.hearts++;
      }
      this.nextB = this.below(b);
      if (this.nextB < 0) this.nextB = 0;
    }
    this.setDrone(tl <= 15 ? (tl > 10 ? 0.05 : tl > 5 ? 0.08 : 0.11) : 0);
  }
}

export const turnClock = new TurnClock();
