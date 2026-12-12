import { settings } from '../core/settings';
import { RNG } from '../core/rng';
import { loadCustomTrack, saveCustomTrack, clearCustomTrack } from './musicStore';

type MusicMode = 'off' | 'menu' | 'battle' | 'tense' | 'victory' | 'defeat';

/**
 * Fully synthesised audio (WebAudio): sound effects, looping jetpack/wind beds,
 * an original procedural soundtrack in the Hicaz makam (bağlama-like plucks,
 * darbuka, bass, ney-like lead, pads) and device text-to-speech for voice lines.
 */
class AudioEngine {
  ctx: AudioContext | null = null;
  private master!: GainNode; private sfxBus!: GainNode; private musicBus!: GainNode;
  /** Separate buses so every category has its own volume (Ayarlar). */
  clockBus!: GainNode; heartBus!: GainNode; voiceBus!: GainNode;
  private synthBus!: GainNode; // procedural fallback music sits a bit hotter than the mp3s
  private noiseBuf!: AudioBuffer;
  private jet: { src: AudioBufferSourceNode; g: GainNode; f: BiquadFilterNode } | null = null;
  private windBed: { g: GainNode; f: BiquadFilterNode } | null = null;
  private mode: MusicMode = 'off';
  private nextNote = 0; private step = 0; private bar = 0;
  private timer: number | null = null;
  private rng = new RNG(99);
  private melody: number[] = [];
  paused = false;

  // ---- file music (menu.mp3 / match-ambient.mp3); falls back to the procedural score when missing
  private tracks: Record<string, { url: string; buf: AudioBuffer | null; state: 'idle' | 'loading' | 'ready' | 'failed'; custom: string | null }> = {
    menu: { url: 'audio/menu.mp3', buf: null, state: 'idle', custom: null },
    match: { url: 'audio/match-ambient.mp3', buf: null, state: 'idle', custom: null },
  };
  /** Name of the device file chosen for a slot ('menu' | 'match'), or null when the bundled/synth music is used. */
  trackInfo(key: string) { const t = this.tracks[key]; return { custom: t.custom, state: t.state }; }
  private decode(ab: ArrayBuffer): Promise<AudioBuffer> {
    const ctx = this.ctx!;
    return new Promise<AudioBuffer>((res, rej) => {
      // callback form for older Safari, promise form elsewhere
      const pr = ctx.decodeAudioData(ab, res, rej) as unknown as Promise<AudioBuffer> | undefined;
      if (pr && typeof pr.then === 'function') pr.then(res, rej);
    });
  }
  /** Player picked a music file from their device: decode, keep it in IndexedDB, play it now. */
  async setCustomTrack(key: string, file: File): Promise<boolean> {
    this.unlock();
    if (!this.ctx) return false;
    const ab = await file.arrayBuffer();
    let buf: AudioBuffer;
    try { buf = await this.decode(ab.slice(0)); } catch { return false; }
    await saveCustomTrack(key, ab, file.name);
    const tr = this.tracks[key];
    tr.buf = buf; tr.state = 'ready'; tr.custom = file.name;
    this.restartFileMusic();
    return true;
  }
  async resetCustomTrack(key: string) {
    await clearCustomTrack(key);
    const tr = this.tracks[key];
    tr.custom = null; tr.buf = null; tr.state = 'idle';
    this.loadTrack(key);
    this.restartFileMusic();
  }
  private restartFileMusic() {
    if (this.filePlayer) { const k = this.filePlayer.key; this.filePlayer.key = '_' + k; }
    this.refreshFileMusic();
  }
  private filePlayer: { key: string; src: AudioBufferSourceNode; g: GainNode } | null = null;

  /** Call from every user gesture until the context runs (iOS Safari needs a touch to start audio). */
  unlock() {
    if (this.ctx) {
      if (this.ctx.state !== 'running' && !this.paused) this.ctx.resume().catch(() => { /* */ });
      return;
    }
    const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
    if (!AC) return;
    const ctx = (this.ctx = new AC() as AudioContext);
    this.master = ctx.createGain(); this.master.connect(ctx.destination);
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    comp.connect(this.master);
    const bus = () => { const g = ctx.createGain(); g.connect(comp); return g; };
    this.sfxBus = bus(); this.musicBus = bus(); this.clockBus = bus(); this.heartBus = bus(); this.voiceBus = bus();
    this.synthBus = ctx.createGain(); this.synthBus.gain.value = 2.2; this.synthBus.connect(this.musicBus);
    this.noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // iOS: play a silent buffer inside the gesture to fully unlock output
    try { const sb = ctx.createBufferSource(); sb.buffer = ctx.createBuffer(1, 1, 22050); sb.connect(ctx.destination); sb.start(0); } catch { /* */ }
    if (ctx.state !== 'running') ctx.resume().catch(() => { /* */ });
    this.applyVolumes();
    this.timer = window.setInterval(() => this.schedule(), 50);
    for (const k of Object.keys(this.tracks)) this.loadTrack(k);
    const m = this.mode; this.mode = 'off'; this.setMusic(m);
  }
  get running() { return !!this.ctx && this.ctx.state === 'running'; }
  applyVolumes() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.sfxBus.gain.setTargetAtTime(settings.sfx, t, 0.02);
    this.musicBus.gain.setTargetAtTime(settings.music, t, 0.02);
    this.clockBus.gain.setTargetAtTime(settings.clock, t, 0.02);
    this.heartBus.gain.setTargetAtTime(settings.heart, t, 0.02);
    this.voiceBus.gain.setTargetAtTime(settings.voiceVol, t, 0.02);
  }
  setPaused(p: boolean) {
    this.paused = p;
    if (!this.ctx) return;
    if (p) this.ctx.suspend().catch(() => { /* */ }); else this.ctx.resume().catch(() => { /* */ });
    if (p) try { window.speechSynthesis?.cancel(); } catch { /* */ }
  }

  private loadTrack(key: string) {
    const tr = this.tracks[key];
    if (!this.ctx || tr.state !== 'idle') return;
    tr.state = 'loading';
    // 1) a file the player chose on this device, 2) the bundled mp3, 3) procedural fallback
    loadCustomTrack(key)
      .then(async (c) => {
        if (c) { try { const buf = await this.decode(c.data.slice(0)); tr.custom = c.name; return buf; } catch { /* fall through */ } }
        const r = await fetch(tr.url);
        if (!r.ok) throw new Error(String(r.status));
        return this.decode(await r.arrayBuffer());
      })
      .then((buf) => { if (tr.state !== 'loading') return; tr.buf = buf; tr.state = 'ready'; this.refreshFileMusic(); })
      .catch(() => { if (tr.state !== 'loading') return; tr.state = 'failed'; this.refreshFileMusic(); });
  }
  private wantedTrack(): string | null {
    const m = this.mode;
    return m === 'menu' ? 'menu' : m === 'battle' || m === 'tense' ? 'match' : null;
  }
  /** True when the procedural score should play for the current mode (no file, or file failed). */
  private synthActive(): boolean {
    const k = this.wantedTrack();
    if (!k) return this.mode !== 'off'; // victory / defeat keep the short procedural outro
    return this.tracks[k].state === 'failed';
  }
  private refreshFileMusic() {
    const ctx = this.ctx; if (!ctx) return;
    const k = this.wantedTrack();
    const tr = k ? this.tracks[k] : null;
    if (this.filePlayer && this.filePlayer.key === k) return;
    const t = ctx.currentTime;
    if (this.filePlayer) {
      const old = this.filePlayer; this.filePlayer = null;
      old.g.gain.cancelScheduledValues(t); old.g.gain.setValueAtTime(old.g.gain.value, t); old.g.gain.linearRampToValueAtTime(0, t + 1.2);
      try { old.src.stop(t + 1.3); } catch { /* */ }
    }
    if (!k || !tr || tr.state !== 'ready' || !tr.buf) return;
    const src = ctx.createBufferSource(); src.buffer = tr.buf; src.loop = true;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 1.5);
    src.connect(g).connect(this.musicBus); src.start(t);
    this.filePlayer = { key: k, src, g };
  }

  // -------------------------------------------------------------- sudden-death atmosphere
  private amb: { nodes: AudioScheduledSourceNode[]; g: GainNode; nextSiren: number } | null = null;
  /** Distant sirens + rushing water + low drone for the rising-water phase. */
  setSuddenDeathAmbience(on: boolean) {
    const ctx = this.ctx; if (!ctx) return;
    const t = ctx.currentTime;
    if (!on) {
      if (!this.amb) return;
      const a = this.amb; this.amb = null;
      a.g.gain.cancelScheduledValues(t); a.g.gain.setValueAtTime(a.g.gain.value, t); a.g.gain.linearRampToValueAtTime(0, t + 1.5);
      for (const n of a.nodes) try { n.stop(t + 1.6); } catch { /* */ }
      return;
    }
    if (this.amb) return;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 4); g.connect(this.sfxBus);
    const nodes: AudioScheduledSourceNode[] = [];
    // water: two filtered noise layers with slow swells
    for (const [type, f, vol, lfoHz] of [['lowpass', 420, 0.16, 0.07], ['bandpass', 1400, 0.035, 0.11]] as [BiquadFilterType, number, number, number][]) {
      const src = ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true; src.playbackRate.value = 0.7 + Math.random() * 0.2;
      const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = 0.7;
      const lg = ctx.createGain(); lg.gain.value = vol;
      const lfo = ctx.createOscillator(); lfo.frequency.value = lfoHz; const lfoG = ctx.createGain(); lfoG.gain.value = vol * 0.6;
      lfo.connect(lfoG).connect(lg.gain);
      src.connect(fl).connect(lg).connect(g); src.start(t); lfo.start(t); nodes.push(src, lfo);
    }
    // low tension drone (D1 + A1, gently beating)
    for (const [f, vol] of [[36.7, 0.05], [55.3, 0.035], [73.6, 0.02]]) {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = Math.random() * 8 - 4;
      const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 160;
      const og = ctx.createGain(); og.gain.value = vol;
      o.connect(fl).connect(og).connect(g); o.start(t); nodes.push(o);
    }
    this.amb = { nodes, g, nextSiren: t + 6 };
  }
  /** A far-away wailing siren with echo, placed randomly left/right. */
  private distantSiren(t: number) {
    const ctx = this.ctx!; const a = this.amb!; const dur = 7;
    const o = ctx.createOscillator(); o.type = 'triangle';
    const o2 = ctx.createOscillator(); o2.type = 'sine';
    o.frequency.setValueAtTime(480, t); o2.frequency.setValueAtTime(482 * 1.5, t);
    for (let k = 0; k < 3; k++) {
      const a0 = t + k * (dur / 3);
      o.frequency.linearRampToValueAtTime(760, a0 + dur / 6); o.frequency.linearRampToValueAtTime(480, a0 + dur / 3);
      o2.frequency.linearRampToValueAtTime(1140, a0 + dur / 6); o2.frequency.linearRampToValueAtTime(723, a0 + dur / 3);
    }
    const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 1300;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.045, t + 1.6); g.gain.setValueAtTime(0.045, t + dur - 2); g.gain.linearRampToValueAtTime(0, t + dur);
    const og2 = ctx.createGain(); og2.gain.value = 0.35;
    const delay = ctx.createDelay(1); delay.delayTime.value = 0.42; const fb = ctx.createGain(); fb.gain.value = 0.35;
    const pan = (ctx as any).createStereoPanner ? ctx.createStereoPanner() : null;
    o.connect(fl); o2.connect(og2).connect(fl); fl.connect(g);
    const out: AudioNode = pan ?? a.g;
    if (pan) { pan.pan.value = Math.random() < 0.5 ? -0.7 : 0.7; pan.connect(a.g); }
    g.connect(out); g.connect(delay); delay.connect(fb).connect(delay); delay.connect(out);
    o.start(t); o2.start(t); o.stop(t + dur + 0.1); o2.stop(t + dur + 0.1);
  }

  private env(g: GainNode, t: number, a: number, peak: number, dec: number) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec);
  }
  private noise(t: number, dur: number, type: BiquadFilterType, freq: number, q: number, vol: number, bus?: AudioNode, freqEnd?: number) {
    const ctx = this.ctx!;
    const s = ctx.createBufferSource(); s.buffer = this.noiseBuf; s.loop = true;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
    const g = ctx.createGain(); this.env(g, t, 0.005, vol, dur);
    s.connect(f).connect(g).connect(bus || this.sfxBus);
    s.start(t, Math.random()); s.stop(t + dur + 0.1);
  }
  private tone(t: number, type: OscillatorType, f0: number, f1: number, dur: number, vol: number, bus?: AudioNode, attack = 0.005) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
    const g = ctx.createGain(); this.env(g, t, attack, vol, dur);
    o.connect(g).connect(bus || this.sfxBus);
    o.start(t); o.stop(t + dur + attack + 0.05);
  }

  play(name: string, vol = 1, pitch = 1) {
    const ctx = this.ctx; if (!ctx || this.paused) return;
    const t = ctx.currentTime;
    const v = vol;
    switch (name) {
      case 'explosion': this.noise(t, 1.1 * pitch, 'lowpass', 1800, 0.7, 0.9 * v, undefined, 90); this.tone(t, 'sine', 120 / pitch, 30, 0.7, 0.9 * v); this.noise(t, 0.08, 'highpass', 3000, 0.5, 0.4 * v); break;
      case 'bigExplosion': this.noise(t, 2.2, 'lowpass', 1400, 0.7, 1 * v, undefined, 50); this.tone(t, 'sine', 90, 22, 1.4, 1 * v); this.tone(t + 0.05, 'triangle', 60, 20, 1.2, 0.6 * v); break;
      case 'shoot': this.noise(t, 0.25, 'bandpass', 900, 1.2, 0.5 * v, undefined, 300); this.tone(t, 'square', 220 * pitch, 80, 0.15, 0.15 * v); break;
      case 'energy': this.tone(t, 'sawtooth', 300 * pitch, 1200, 0.25, 0.18 * v); this.tone(t, 'sine', 600 * pitch, 2000, 0.3, 0.2 * v); break;
      case 'bounce': this.tone(t, 'sine', 300 * pitch, 140, 0.12, 0.35 * v); break;
      case 'punch': this.noise(t, 0.12, 'lowpass', 900, 1, 0.8 * v); this.tone(t, 'sine', 160, 50, 0.15, 0.7 * v); break;
      case 'slap': this.noise(t, 0.09, 'highpass', 1500, 0.8, 1.0 * v); this.noise(t, 0.2, 'bandpass', 2400, 3, 0.4 * v); break;
      case 'jump': this.tone(t, 'sine', 260 * pitch, 520 * pitch, 0.12, 0.18 * v); break;
      case 'flip': this.noise(t, 0.35, 'bandpass', 600, 2, 0.25 * v, undefined, 2000); break;
      case 'land': this.noise(t, 0.08, 'lowpass', 500, 1, 0.35 * v); break;
      case 'step': this.noise(t, 0.04, 'bandpass', 1200 * pitch, 2, 0.08 * v); break;
      case 'splash': this.noise(t, 0.7, 'bandpass', 1200, 0.6, 0.7 * v, undefined, 400); this.noise(t + 0.05, 0.5, 'highpass', 3000, 0.5, 0.3 * v); break;
      case 'pickup': [0, 0.07, 0.14].forEach((d, i) => this.tone(t + d, 'triangle', [660, 880, 1320][i], [660, 880, 1320][i], 0.12, 0.25 * v)); break;
      case 'click': this.tone(t, 'square', 1200, 900, 0.03, 0.08 * v); break;
      case 'ui': this.tone(t, 'triangle', 700, 1000, 0.07, 0.15 * v); break;
      case 'tick': this.tone(t, 'square', 1500, 1500, 0.025, 0.08 * v); break;
      case 'turn': this.tone(t, 'sine', 220, 218, 1.4, 0.35 * v); this.tone(t, 'sine', 330, 328, 1.2, 0.18 * v); this.tone(t, 'sine', 440 * 1.02, 436, 0.9, 0.1 * v); break;
      case 'teleport': this.tone(t, 'sine', 200, 2400, 0.4, 0.3 * v); this.tone(t + 0.1, 'triangle', 2400, 300, 0.35, 0.2 * v); break;
      case 'shield': this.tone(t, 'sine', 300, 900, 0.5, 0.3 * v); this.tone(t, 'triangle', 450, 1350, 0.5, 0.15 * v); break;
      case 'heal': [0, 0.1, 0.2, 0.3].forEach((d, i) => this.tone(t + d, 'sine', [523, 659, 784, 1046][i], [523, 659, 784, 1046][i], 0.3, 0.2 * v)); break;
      case 'lightning': this.noise(t, 0.6, 'highpass', 800, 0.3, 1 * v); this.tone(t, 'sawtooth', 80, 40, 0.5, 0.4 * v); break;
      case 'gull': this.tone(t, 'triangle', 1800, 1200, 0.18, 0.2 * v); this.tone(t + 0.2, 'triangle', 1900, 1100, 0.22, 0.18 * v); break;
      case 'horn': this.tone(t, 'sawtooth', 330, 330, 0.5, 0.18 * v, undefined, 0.02); this.tone(t, 'sawtooth', 415, 415, 0.5, 0.15 * v, undefined, 0.02); break;
      case 'ferry': this.tone(t, 'sawtooth', 98, 96, 1.6, 0.1 * v, undefined, 0.2); this.tone(t, 'sawtooth', 147, 145, 1.6, 0.07 * v, undefined, 0.2); break;
      case 'money': for (let i = 0; i < 5; i++) this.tone(t + i * 0.05, 'triangle', 1800 + i * 200, 2400, 0.08, 0.12 * v); break;
      case 'drown': for (let i = 0; i < 6; i++) this.tone(t + i * 0.09, 'sine', 300 + Math.random() * 500, 900, 0.07, 0.2 * v); break;
      case 'build': this.noise(t, 0.3, 'lowpass', 400, 1, 0.5 * v); this.tone(t, 'square', 110, 100, 0.2, 0.15 * v); break;
      case 'freeze': this.noise(t, 0.6, 'highpass', 4000, 2, 0.4 * v, undefined, 8000); this.tone(t, 'sine', 2000, 3000, 0.4, 0.1 * v); break;
      case 'magnet': this.tone(t, 'sawtooth', 60, 70, 1.5, 0.15 * v, undefined, 0.2); this.tone(t, 'sine', 120, 140, 1.5, 0.2 * v, undefined, 0.2); break;
      case 'tornado': this.noise(t, 2.5, 'bandpass', 300, 1, 0.6 * v, undefined, 900); break;
      case 'blackhole': this.tone(t, 'sine', 400, 30, 2.5, 0.5 * v); this.noise(t, 2.5, 'lowpass', 300, 2, 0.4 * v, undefined, 60); break;
      case 'hurt': this.tone(t, 'square', 400 * pitch, 200 * pitch, 0.12, 0.08 * v); break;
      case 'win': [0, 0.15, 0.3, 0.45, 0.7].forEach((d, i) => this.tone(t + d, 'triangle', [293, 349, 440, 587, 698][i], [293, 349, 440, 587, 698][i], 0.5, 0.25 * v)); break;
      case 'lose': [0, 0.3, 0.6].forEach((d, i) => this.tone(t + d, 'sawtooth', [293, 277, 233][i], [293, 277, 220][i], 0.5, 0.12 * v)); break;
      case 'siren': for (let i = 0; i < 6; i++) { this.tone(t + i * 0.6, 'sawtooth', 600, 900, 0.3, 0.25 * v, undefined, 0.02); this.tone(t + i * 0.6 + 0.3, 'sawtooth', 900, 600, 0.3, 0.25 * v, undefined, 0.02); } break;
      case 'chain': this.noise(t, 0.4, 'bandpass', 2000, 4, 0.3 * v); break;
      case 'hook': this.tone(t, 'square', 800, 200, 0.12, 0.1 * v); this.noise(t + 0.1, 0.05, 'highpass', 3000, 1, 0.5 * v); break;
      case 'crate': this.noise(t, 0.2, 'lowpass', 600, 1, 0.6 * v); this.tone(t, 'sine', 90, 60, 0.2, 0.5 * v); break;
      case 'boing': this.tone(t, 'sine', 180, 600, 0.3, 0.35 * v); this.tone(t + 0.05, 'sine', 600, 300, 0.2, 0.2 * v); break;
      case 'tea': this.tone(t, 'sine', 1400, 1500, 0.15, 0.15 * v); this.tone(t + 0.12, 'sine', 1800, 1900, 0.2, 0.12 * v); break;
    }
  }

  /** Comic gibberish "voice" blips when TTS is not available. */
  babble(pitch: number, n = 5) {
    const ctx = this.ctx; if (!ctx) return;
    for (let i = 0; i < n; i++) this.tone(ctx.currentTime + i * 0.08, 'triangle', (180 + Math.random() * 120) * pitch, (150 + Math.random() * 100) * pitch, 0.07, 0.14, this.voiceBus);
  }

  private voices: SpeechSynthesisVoice[] = [];
  speak(text: string, pitch: number) {
    if (!settings.voices || this.paused) return;
    const ss = window.speechSynthesis;
    if (!ss) { this.babble(pitch); return; }
    if (!this.voices.length) this.voices = ss.getVoices();
    const tr = this.voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('tr'));
    if (!tr) { this.babble(pitch); return; }
    try {
      ss.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.voice = tr; u.lang = 'tr-TR'; u.pitch = Math.max(0.1, Math.min(2, pitch)); u.rate = 1.08; u.volume = Math.max(0, Math.min(1, settings.voiceVol));
      ss.speak(u);
    } catch { this.babble(pitch); }
  }

  jetpack(on: boolean, intensity = 1) {
    const ctx = this.ctx; if (!ctx) return;
    if (on && !this.jet) {
      const src = ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
      const g = ctx.createGain(); g.gain.value = 0;
      src.connect(f).connect(g).connect(this.sfxBus); src.start();
      this.jet = { src, g, f };
    }
    if (this.jet) {
      const t = ctx.currentTime;
      this.jet.g.gain.setTargetAtTime(on ? 0.35 * intensity : 0, t, 0.05);
      this.jet.f.frequency.setTargetAtTime(on ? 700 + intensity * 900 : 300, t, 0.05);
      if (!on) { const j = this.jet; this.jet = null; setTimeout(() => { try { j.src.stop(); } catch { /* */ } }, 300); }
    }
  }
  wind(strength: number) {
    const ctx = this.ctx; if (!ctx) return;
    if (!this.windBed) {
      const src = ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 400; f.Q.value = 0.6;
      const g = ctx.createGain(); g.gain.value = 0;
      src.connect(f).connect(g).connect(this.sfxBus); src.start();
      this.windBed = { g, f };
    }
    this.windBed.g.gain.setTargetAtTime(0.02 + Math.abs(strength) * 0.05, ctx.currentTime, 0.8);
    this.windBed.f.frequency.setTargetAtTime(300 + Math.abs(strength) * 120, ctx.currentTime, 0.8);
  }

  // -------------------------------------------------------------- music
  setMusic(m: MusicMode) {
    if (m === this.mode) return;
    this.mode = m;
    this.step = 0; this.bar = 0;
    if (this.ctx) this.nextNote = this.ctx.currentTime + 0.1;
    this.melody = [];
    if (m === 'victory' && this.ctx) this.play('win');
    if (m === 'defeat' && this.ctx) this.play('lose');
    this.refreshFileMusic();
  }
  private schedule() {
    const ctx = this.ctx; if (!ctx || this.paused) return;
    if (this.amb && ctx.currentTime >= this.amb.nextSiren) { this.distantSiren(ctx.currentTime + 0.05); this.amb.nextSiren = ctx.currentTime + 16 + Math.random() * 18; }
    if (this.mode === 'off' || !this.synthActive()) { this.nextNote = ctx.currentTime + 0.1; return; }
    const bpm = this.mode === 'tense' ? 132 : this.mode === 'menu' ? 84 : this.mode === 'battle' ? 104 : 90;
    const spb = 60 / bpm / 2; // eighth notes
    while (this.nextNote < ctx.currentTime + 0.25) {
      this.playStep(this.nextNote, this.step, spb);
      this.nextNote += spb;
      this.step++;
      if (this.step % 16 === 0) this.bar++;
    }
  }
  private playStep(t: number, s: number, spb: number) {
    const bus = this.synthBus;
    const HICAZ = [0, 1, 4, 5, 7, 8, 10, 12, 13, 16, 17, 19];
    const root = 146.83; // D3
    const note = (deg: number, oct = 0) => root * Math.pow(2, (HICAZ[((deg % 7) + 7) % 7] + 12 * (Math.floor(deg / 7) + oct)) / 12);
    const i = s % 16;
    const mode = this.mode;
    if (mode === 'victory' || mode === 'defeat') {
      if (i === 0 && this.bar < 4) {
        const prog = mode === 'victory' ? [0, 3, 4, 0] : [0, 5, 3, 0];
        const d = prog[this.bar % 4];
        for (const k of [0, 2, 4]) this.pad(t, note(d + k, 0), spb * 15, 0.06, bus);
      }
      return;
    }
    const tense = mode === 'tense';
    // darbuka: düm-tek-tek-düm-tek (maqsum-ish)
    const dum = [0, 6, 8].includes(i) || (tense && i === 12);
    const tek = [2, 4, 10, 12, 14].includes(i) || (tense && i % 2 === 1 && this.rng.chance(0.3));
    if (mode !== 'menu' || i % 4 === 0) {
      if (dum) { this.tone(t, 'sine', 150, 55, 0.25, mode === 'menu' ? 0.18 : 0.35, bus); }
      if (tek) this.noise(t, 0.06, 'bandpass', 3200, 3, mode === 'menu' ? 0.06 : 0.16, bus);
      if (tense && i % 2 === 0) this.noise(t, 0.03, 'highpass', 7000, 1, 0.05, bus);
    }
    // bass
    if (i % 4 === 0) {
      const prog = tense ? [0, 1, 0, 6] : [0, 0, 3, 4];
      const d = prog[this.bar % 4];
      this.bass(t, note(d, -1), spb * (tense ? 1.5 : 3.5), bus);
      if (i === 0) for (const k of [0, 2, 4]) this.pad(t, note(d + k, 0), spb * 15, mode === 'menu' ? 0.035 : 0.025, bus);
    }
    // bağlama pluck melody (phrase repeats every 2 bars, varies every 8)
    if (this.melody.length === 0 || (s % 128 === 0 && i === 0)) {
      this.melody = [];
      let deg = 7;
      for (let k = 0; k < 32; k++) {
        deg += this.rng.pick([-1, -1, 1, 1, 0, -2, 2]);
        deg = Math.max(3, Math.min(12, deg));
        this.melody.push(this.rng.chance(mode === 'menu' ? 0.45 : tense ? 0.75 : 0.6) ? deg : -1);
      }
    }
    const m = this.melody[s % 32];
    if (m >= 0) this.pluck(t, note(m, 0), tense ? 0.09 : 0.11, bus);
    // ney-like long notes occasionally in menu
    if (mode === 'menu' && i === 0 && this.bar % 2 === 0) this.ney(t, note(this.rng.pick([7, 8, 9, 11]), 0), spb * 7, bus);
  }
  private pluck(t: number, f: number, vol: number, bus: AudioNode) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f;
    const o2 = ctx.createOscillator(); o2.type = 'square'; o2.frequency.value = f * 2.002;
    const flt = ctx.createBiquadFilter(); flt.type = 'lowpass'; flt.frequency.setValueAtTime(f * 8, t); flt.frequency.exponentialRampToValueAtTime(f * 1.5, t + 0.25); flt.Q.value = 6;
    const g = ctx.createGain(); this.env(g, t, 0.003, vol, 0.45);
    const g2 = ctx.createGain(); g2.gain.value = 0.25;
    o.connect(flt); o2.connect(g2).connect(flt); flt.connect(g).connect(bus);
    o.start(t); o2.start(t); o.stop(t + 0.6); o2.stop(t + 0.6);
  }
  private bass(t: number, f: number, dur: number, bus: AudioNode) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = f;
    const flt = ctx.createBiquadFilter(); flt.type = 'lowpass'; flt.frequency.value = 400;
    const g = ctx.createGain(); this.env(g, t, 0.01, 0.22, dur);
    o.connect(flt).connect(g).connect(bus); o.start(t); o.stop(t + dur + 0.1);
  }
  private pad(t: number, f: number, dur: number, vol: number, bus: AudioNode) {
    const ctx = this.ctx!;
    for (const det of [-6, 6]) {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = det;
      const flt = ctx.createBiquadFilter(); flt.type = 'lowpass'; flt.frequency.value = 900;
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + dur * 0.3); g.gain.linearRampToValueAtTime(0.0001, t + dur);
      o.connect(flt).connect(g).connect(bus); o.start(t); o.stop(t + dur + 0.1);
    }
  }
  private ney(t: number, f: number, dur: number, bus: AudioNode) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f * 2;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 5; const lg = ctx.createGain(); lg.gain.value = f * 0.02;
    lfo.connect(lg).connect(o.frequency);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.07, t + 0.3); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(bus); o.start(t); lfo.start(t); o.stop(t + dur + 0.1); lfo.stop(t + dur + 0.1);
    this.noise(t, dur * 0.6, 'bandpass', f * 2, 8, 0.02, bus);
  }
}

export const audio = new AudioEngine();
