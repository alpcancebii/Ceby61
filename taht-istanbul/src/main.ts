import './ui/styles.css';
import { Renderer } from './render/renderer';
import { settings, saveSettings } from './core/settings';
import { audio } from './audio/audio';
import { turnClock } from './audio/clock';
import { Game, MatchConfig, GameResult } from './game/game';
import { Hud } from './ui/hud';
import { Menu } from './ui/menu';
import { MenuScene } from './ui/menuScene';

const el = (tag: string, cls = '', html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };

/** Application shell: menu <-> match, render loop with FPS cap, pause, results, dev tools. */
class App {
  private canvas = document.createElement('canvas');
  private renderer: Renderer;
  private menuScene: MenuScene;
  private menu: Menu;
  private game: Game | null = null;
  private hud: Hud | null = null;
  private lastCfg: MatchConfig | null = null;
  private last = performance.now();
  private frameAcc = 0;
  private pauseEl: HTMLElement | null = null;
  private resultEl: HTMLElement | null = null;
  state: 'menu' | 'game' = 'menu';

  constructor() {
    this.canvas.id = 'gl';
    document.body.append(this.canvas);
    this.renderer = new Renderer(this.canvas);
    this.menuScene = new MenuScene();
    this.menuScene.setCharacter(settings.selectedChar, settings.costume);
    this.renderer.setupComposer(this.menuScene.scene, this.menuScene.camera);
    this.menu = new Menu({
      start: (cfg) => this.startMatch(cfg),
      charChanged: (id, c) => this.menuScene.setCharacter(id, c),
      applySettings: () => { audio.applyVolumes(); },
    });
    document.body.append(this.menu.root);
    const rot = el('div', '', '<div class="phone"></div><h2 class="goldtext serif">Telefonu yatay çevir</h2><p>TAHT İSTANBUL yatay ekranda oynanır.</p>');
    rot.id = 'rotate'; document.body.append(rot);
    window.addEventListener('resize', () => this.onResize());
    window.addEventListener('orientationchange', () => setTimeout(() => this.onResize(), 300));
    document.addEventListener('visibilitychange', () => { if (document.hidden && this.game && !this.game.paused && this.game.phase !== 'over') this.togglePause(true); });
    // iOS Safari only starts/resumes audio inside a user gesture: keep trying on every gesture until it runs
    const unlock = () => {
      audio.unlock();
      if (audio.running) for (const ev of gestures) window.removeEventListener(ev, unlock, true);
    };
    const gestures = ['pointerdown', 'touchstart', 'touchend', 'click', 'keydown'];
    for (const ev of gestures) window.addEventListener(ev, unlock, true);
    // coming back to the tab (or after an iOS interruption) the context may be suspended again
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && audio.ctx && audio.ctx.state !== 'running' && !audio.paused) for (const ev of gestures) window.addEventListener(ev, unlock, true);
    });
    audio.setMusic('menu');
    document.getElementById('boot')?.remove();
    requestAnimationFrame((t) => this.loop(t));
    (window as any).__taht = this; // test hook
    (window as any).__audio = { audio, turnClock };
  }

  private onResize() {
    this.renderer.resize();
    this.menuScene.resize();
    if (this.game) { this.game.rig.cam.aspect = innerWidth / innerHeight; this.game.rig.cam.updateProjectionMatrix(); }
  }

  startMatch(cfg: MatchConfig) {
    this.endMatch();
    this.lastCfg = cfg;
    this.menu.hide();
    const loading = el('div', 'loading', '<h2 class="goldtext serif">Galata Çatıları hazırlanıyor…</h2><div class="bar"><i></i></div>');
    document.body.append(loading);
    setTimeout(() => {
      this.renderer.applyQuality();
      const ev = {
        toast: (t: string) => this.hud?.toast(t),
        banner: (a: string, b?: string, c?: string) => this.hud?.banner(a, b, c),
        say: (f: any, t: string) => this.hud?.say(f, t),
        damage: (x: number, y: number, z: number, t: string, c: string) => this.hud?.damage(x, y, z, t, c),
        over: (r: GameResult) => setTimeout(() => this.showResult(r), 2600),
        suddenDeath: () => this.hud?.suddenDeath(),
      };
      this.game = new Game(cfg, ev);
      this.hud = new Hud(this.game, { pause: () => this.togglePause() });
      document.body.append(this.hud.root);
      this.renderer.setupComposer(this.game.scene, this.game.rig.cam);
      this.onResize();
      this.state = 'game';
      audio.setMusic('battle');
      loading.remove();
    }, 60);
  }

  endMatch() {
    turnClock.stop(); audio.setSuddenDeathAmbience(false);
    this.pauseEl?.remove(); this.pauseEl = null;
    this.resultEl?.remove(); this.resultEl = null;
    this.hud?.dispose(); this.hud = null;
    this.game?.dispose(); this.game = null;
  }

  toMenu() {
    this.endMatch();
    this.state = 'menu';
    this.renderer.applyQuality();
    this.renderer.setupComposer(this.menuScene.scene, this.menuScene.camera);
    this.menu.show();
    audio.setMusic('menu');
  }

  togglePause(force?: boolean) {
    const g = this.game; if (!g || g.phase === 'over') return;
    const p = force ?? !g.paused;
    g.paused = p;
    audio.setPaused(p);
    if (!p) { this.pauseEl?.remove(); this.pauseEl = null; return; }
    const ov = el('div', 'screen');
    const panel = el('div', 'panel');
    panel.style.width = 'min(460px,92vw)';
    panel.append(el('h2', 'goldtext', 'Duraklatıldı'), el('p', '', '<small>Bütün zamanlayıcılar ve su durduruldu.</small>'));
    const col = el('div', ''); col.style.display = 'flex'; col.style.flexDirection = 'column'; col.style.gap = '10px';
    const b = (t: string, cls: string, fn: () => void) => { const x = el('button', 'btn ' + cls, t); x.onclick = () => { audio.unlock(); fn(); }; return x; };
    col.append(
      b('Devam Et', 'primary', () => this.togglePause(false)),
      b('Ayarlar', '', () => this.menu.settingsScreen()),
      b('Yeniden Başlat', '', () => { const c = this.lastCfg!; audio.setPaused(false); this.startMatch(c); }),
      b('Ana Menü', 'bordo', () => { audio.setPaused(false); this.toMenu(); }),
    );
    if (settings.devMode) {
      col.append(el('div', '', '<small class="goldtext">GELİŞTİRİCİ</small>'));
      const row = el('div', 'subgrid');
      row.append(
        b('Ani ölüme atla', '', () => { g.jumpToSuddenDeath(); this.togglePause(false); }),
        b('Saat ×20', '', () => { g.setDevScale(20); this.togglePause(false); }),
        b('Saat ×1', '', () => { g.setDevScale(1); this.togglePause(false); }),
        b('Turu bitir', '', () => { this.togglePause(false); g.skipTurn(); }),
      );
      col.append(row);
    }
    panel.append(col);
    ov.append(panel);
    document.body.append(ov);
    this.pauseEl = ov;
  }

  private showResult(r: GameResult) {
    const g = this.game; if (!g) return;
    const ov = el('div', 'screen');
    const p = el('div', 'panel result');
    p.style.width = 'min(640px,94vw)';
    const win = r.winner !== null ? g.teams[r.winner] : null;
    p.append(el('h1', 'goldtext', win ? `${win.name.toUpperCase()} KAZANDI!` : 'BERABERE!'));
    p.append(el('p', '', `<span style="color:${win?.color ?? '#fff'}">${r.reason}</span>`));
    const stats = el('div', 'stats');
    for (const t of g.teams) {
      const alive = t.fighters.filter((f) => f.alive);
      stats.append(el('div', 'fam', `<h4 style="color:${t.color}">${t.name}${t.bot ? ' (Bot)' : ''}</h4><small>Hayatta: ${alive.length}/3 · Toplam can: ${alive.reduce((s, f) => s + f.hp, 0)}</small><br><small>${t.fighters.map((f) => `${f.def.name}${f.alive ? '' : ' ✝'}`).join(', ')}</small>`));
    }
    p.append(stats, el('p', '', `<small>Süre: ${Math.floor(g.elapsed / 60)}:${String(Math.floor(g.elapsed % 60)).padStart(2, '0')} · Tur: ${g.turnNo}</small>`));
    const f = el('div', 'footer');
    const b = (t: string, cls: string, fn: () => void) => { const x = el('button', 'btn ' + cls, t); x.onclick = () => { audio.unlock(); audio.play('ui'); fn(); }; return x; };
    f.append(b('Rövanş', 'primary', () => this.startMatch(this.lastCfg!)), b('Ana Menü', 'bordo', () => this.toMenu()));
    p.append(f);
    ov.append(p);
    document.body.append(ov);
    this.resultEl = ov;
  }

  private loop(now: number) {
    requestAnimationFrame((t) => this.loop(t));
    let dt = (now - this.last) / 1000;
    if (settings.fps === 30) { this.frameAcc += dt; if (this.frameAcc < 1 / 31) return; dt = this.frameAcc; this.frameAcc = 0; }
    this.last = now;
    dt = Math.min(dt, 0.1);
    const t0 = performance.now();
    if (this.state === 'game' && this.game && this.hud) {
      const g = this.game;
      if (!this.hud.inventoryOpen) g.setInput(this.hud.controls());
      else g.setInput({ mx: 0, my: 0, run: false, jump: false, flip: false, jet: false });
      g.update(dt);
      // move clock: independent of the music, follows the 30 s turn timer
      if (g.phase === 'over') turnClock.stop();
      else turnClock.update({ counting: g.phase === 'turn' && !g.paused, turnLeft: g.turnLeft, turnId: g.turnNo });
      // jetpack auto-off once landed
      const a = g.active;
      if (a && a.jetOn && a.onGround && !a.thrusting) { (a as any)._landT = ((a as any)._landT || 0) + dt; if ((a as any)._landT > 0.6) { a.jetOn = false; (a as any)._landT = 0; } } else if (a) (a as any)._landT = 0;
      g.frame(g.paused ? 0 : dt);
      this.hud.update(dt);
      this.renderer.render(g.scene, g.rig.cam);
    } else {
      this.menuScene.update(dt);
      this.renderer.render(this.menuScene.scene, this.menuScene.camera);
    }
    this.renderer.trackFrame(performance.now() - t0 + 0.1, now);
  }
}

try { new App(); }
catch (e) {
  const b = document.getElementById('boot');
  if (b) b.innerHTML = `<div style="padding:30px;color:#fff;font-family:sans-serif">Oyun başlatılamadı: ${(e as Error).message}<br><small>WebGL destekleyen güncel bir tarayıcı gerekir.</small></div>`;
  throw e;
}
export { saveSettings };
