import { Game, GameResult } from '../game/game';
import { Fighter } from '../game/fighter';
import { CAT_NAMES, ITEMS, ItemCat, ITEM } from '../game/items';
import { itemIcon, UI_SVG } from './icons';
import { CELL, GRID_W, GRID_H, WORLD_W, WORLD_H, Mat } from '../core/constants';
import { audio } from '../audio/audio';
import { settings, isTouch } from '../core/settings';
import { Controls } from '../game/types';

const el = (tag: string, cls = '', html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const fmt = (s: number) => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

export interface HudCallbacks { pause(): void; }

/** DOM overlay: team panels, clocks, wind, minimap, touch controls, inventory, floating labels and feedback. */
export class Hud {
  readonly root = el('div', '');
  private teamsEl = el('div', 'teams');
  private timerEl = el('div', 'timer');
  private clockEl = el('div', 'clock');
  private windEl = el('div', 'wind');
  private minimap = document.createElement('canvas');
  private mmCtx: CanvasRenderingContext2D;
  private terrainImg: ImageData;
  private mmDirty = true;
  private actionBtn = el('div', 'action ui');
  private jetBtn = el('div', 'cbtn ui');
  private bagBtn = el('div', 'cbtn ui');
  private jumpBtn = el('div', 'cbtn ui');
  private flipBtn = el('div', 'cbtn ui');
  private joy = el('div', 'joy ui');
  private knob = el('div', 'knob');
  private powerEl = el('div', 'power');
  private hintEl = el('div', 'hint');
  private fuelEl = el('div', 'fuel');
  private labels = new Map<Fighter, HTMLElement>();
  private bubbles = new Map<Fighter, { e: HTMLElement; t: number }>();
  private invEl: HTMLElement | null = null;
  private invCat: ItemCat | 'all' = 'all';
  // input state
  private keys = new Set<string>();
  private joyVec = { x: 0, y: 0 }; private joyId = -1; private joyRun = false;
  private jetHeld = false;
  private jumpQ = false; private flipQ = false;
  private touches = new Map<number, { x: number; y: number; sx: number; sy: number; mode: 'pan' | 'aim' | 'tap'; t: number }>();
  private pinch: { d: number } | null = null;
  private mouse: { down: boolean; x: number; y: number; sx: number; sy: number; mode: 'pan' | 'aim' | 'tap' } = { down: false, x: 0, y: 0, sx: 0, sy: 0, mode: 'pan' };
  private disposers: (() => void)[] = [];

  constructor(private game: Game, private cb: HudCallbacks) {
    this.root.id = 'hud';
    const g = game;
    // top-left teams
    this.root.appendChild(this.teamsEl);
    // top-center
    const topc = el('div', 'topc');
    topc.append(this.clockEl, this.timerEl, this.windEl);
    this.root.appendChild(topc);
    // top-right: minimap + buttons
    const topr = el('div', 'topr');
    this.minimap.id = 'minimap'; this.minimap.className = 'ui';
    this.minimap.width = 460; this.minimap.height = 148;
    this.mmCtx = this.minimap.getContext('2d')!;
    this.terrainImg = this.mmCtx.createImageData(GRID_W / 4, GRID_H / 4);
    const row = el('div', 'iconrow');
    const ib = (svg: string, title: string, fn: () => void) => { const b = el('div', 'ibtn ui', svg); b.title = title; b.addEventListener('pointerdown', (e) => { e.stopPropagation(); audio.play('ui'); fn(); }); return b; };
    row.append(
      ib(UI_SVG.zoomIn, 'Yakınlaştır', () => g.rig.zoomBy(0.75)),
      ib(UI_SVG.zoomOut, 'Uzaklaştır', () => g.rig.zoomBy(1.33)),
      ib(UI_SVG.map, 'Tüm harita', () => g.rig.setOverview(!g.rig.overview)),
      ib(UI_SVG.center, 'Karaktere dön', () => g.rig.recenter()),
      ib(UI_SVG.pause, 'Duraklat', () => this.cb.pause()),
    );
    topr.append(this.minimap, row);
    this.root.appendChild(topr);
    this.minimap.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      const r = this.minimap.getBoundingClientRect();
      const wx = ((e.clientX - r.left) / r.width) * WORLD_W, wy = (1 - (e.clientY - r.top) / r.height) * WORLD_H;
      g.rig.overview = false; g.rig.manual = true; g.rig.tx = wx; g.rig.ty = wy;
    });
    // bottom-left: joystick + jump + flip
    const botl = el('div', 'botl');
    this.joy.append(el('div', 'run'), this.knob);
    this.jumpBtn.innerHTML = UI_SVG.jump + '<small>ZIPLA</small>';
    this.flipBtn.innerHTML = UI_SVG.flip + '<small>TAKLA</small>';
    const jcol = el('div', 'colr'); jcol.append(this.flipBtn, this.jumpBtn);
    botl.append(this.joy, jcol);
    this.root.appendChild(botl);
    // bottom-right: power, jetpack, bag, action
    const botr = el('div', 'botr');
    const col = el('div', 'colr');
    this.jetBtn.innerHTML = UI_SVG.jet + '<small>JETPACK</small>';
    this.bagBtn.innerHTML = UI_SVG.bag + '<small>ÇANTA</small>';
    col.append(this.fuelEl, this.jetBtn, this.bagBtn);
    this.fuelEl.innerHTML = '<i></i>';
    this.actionBtn.innerHTML = `<svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="6"/><circle class="pr" cx="50" cy="50" r="46" fill="none" stroke="#ffe060" stroke-width="6" stroke-dasharray="289" stroke-dashoffset="289" stroke-linecap="round"/></svg><img alt=""><small></small><div class="ammo"></div>`;
    botr.append(col, this.actionBtn);
    this.root.appendChild(botr);
    this.powerEl.innerHTML = '<i></i>';
    this.root.appendChild(this.powerEl);
    this.root.appendChild(this.hintEl);
    if (!isTouch()) { this.joy.style.display = 'none'; jcol.style.display = 'none'; }
    this.bindControls();
  }

  // ======================================================================= input
  private on<K extends keyof WindowEventMap>(t: EventTarget, type: K | string, fn: (e: any) => void, opts?: AddEventListenerOptions) {
    t.addEventListener(type, fn, opts); this.disposers.push(() => t.removeEventListener(type, fn, opts));
  }
  private hold(btn: HTMLElement, down: () => void, up?: () => void) {
    const ids = new Set<number>();
    this.on(btn, 'pointerdown', (e: PointerEvent) => { e.preventDefault(); e.stopPropagation(); ids.add(e.pointerId); try { btn.setPointerCapture(e.pointerId); } catch { /* */ } btn.classList.add('pressed'); audio.unlock(); down(); });
    const end = (e: PointerEvent) => { if (!ids.has(e.pointerId)) return; ids.delete(e.pointerId); btn.classList.remove('pressed'); up?.(); };
    this.on(btn, 'pointerup', end); this.on(btn, 'pointercancel', end);
  }
  private bindControls() {
    const g = this.game;
    this.hold(this.actionBtn, () => g.pressAction(), () => g.releaseAction());
    this.hold(this.jumpBtn, () => { this.jumpQ = true; });
    this.hold(this.flipBtn, () => { this.flipQ = true; });
    this.hold(this.jetBtn, () => { if (g.active && !g.active.jetOn) g.toggleJet(); this.jetHeld = true; }, () => { this.jetHeld = false; });
    this.hold(this.bagBtn, () => this.toggleInventory());
    // joystick
    const joyMove = (e: PointerEvent) => {
      const r = this.joy.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let dx = (e.clientX - cx) / (r.width / 2), dy = (e.clientY - cy) / (r.height / 2);
      const l = Math.hypot(dx, dy);
      this.joyRun = l > 1.05;
      if (l > 1) { dx /= l; dy /= l; }
      this.joyVec = { x: dx, y: -dy };
      this.knob.style.transform = `translate(${dx * r.width * 0.32}px,${dy * r.height * 0.32}px)`;
      this.joy.classList.toggle('running', this.joyRun);
    };
    this.on(this.joy, 'pointerdown', (e: PointerEvent) => { e.preventDefault(); e.stopPropagation(); audio.unlock(); this.joyId = e.pointerId; try { this.joy.setPointerCapture(e.pointerId); } catch { /* */ } joyMove(e); });
    this.on(this.joy, 'pointermove', (e: PointerEvent) => { if (e.pointerId === this.joyId) joyMove(e); });
    const joyEnd = (e: PointerEvent) => { if (e.pointerId !== this.joyId) return; this.joyId = -1; this.joyVec = { x: 0, y: 0 }; this.joyRun = false; this.knob.style.transform = ''; this.joy.classList.remove('running'); };
    this.on(this.joy, 'pointerup', joyEnd); this.on(this.joy, 'pointercancel', joyEnd);
    // keyboard
    this.on(window, 'keydown', (e: KeyboardEvent) => {
      if (this.invEl && e.code !== 'KeyB' && e.code !== 'Tab' && e.code !== 'Escape') return;
      audio.unlock();
      const k = e.code;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab', 'Backspace'].includes(k)) e.preventDefault();
      if (e.repeat) { this.keys.add(k); return; }
      this.keys.add(k);
      switch (k) {
        case 'Space': g.pressAction(); break;
        case 'Enter': case 'KeyK': this.jumpQ = true; break;
        case 'Backspace': case 'KeyL': this.flipQ = true; break;
        case 'KeyJ': case 'KeyE': if (g.active && !g.active.jetOn) g.toggleJet(); break;
        case 'KeyB': case 'Tab': this.toggleInventory(); break;
        case 'KeyP': case 'Escape': if (this.invEl) this.toggleInventory(); else this.cb.pause(); break;
        case 'KeyC': g.rig.recenter(); break;
        case 'KeyM': g.rig.setOverview(!g.rig.overview); break;
        case 'Equal': case 'NumpadAdd': g.rig.zoomBy(0.8); break;
        case 'Minus': case 'NumpadSubtract': g.rig.zoomBy(1.25); break;
        case 'KeyG': g.useItem('chute'); break;
        case 'KeyH': g.selectItem('hook'); break;
        case 'KeyT': g.skipTurn(); break;
        default:
          if (k.startsWith('Digit')) {
            const quick = ['energy', 'ball', 'slap', 'meteor', 'shield', 'teleport', 'hook', 'blackhole', 'minibus'];
            const it = quick[+k.slice(5) - 1]; if (it) g.selectItem(it);
          }
      }
    });
    this.on(window, 'keyup', (e: KeyboardEvent) => { this.keys.delete(e.code); if (e.code === 'Space') g.releaseAction(); });
    this.on(window, 'blur', () => { this.keys.clear(); g.releaseAction(); });
    // world gestures (canvas)
    const canvas = document.getElementById('gl')!;
    const nearActive = (x: number, y: number) => {
      const f = g.active; if (!f) return false;
      const [sx, sy] = g.rig.worldToScreen(f.x, f.y + 1, 0, innerWidth, innerHeight);
      return Math.hypot(sx - x, sy - y) < Math.max(90, innerHeight * 0.16);
    };
    const aimMode = () => ['aimPower', 'aim', 'melee'].includes(g.selected.mode) && g.canAct() && !g.actionUsed;
    const targetMode = () => g.selected.mode === 'target' && g.canAct();
    this.on(canvas, 'pointerdown', (e: PointerEvent) => {
      audio.unlock();
      if (e.pointerType === 'mouse') {
        if (e.button === 2 && targetMode()) { const [wx, wy] = g.rig.screenToWorld(e.clientX, e.clientY, innerWidth, innerHeight); g.setTarget(wx, wy); return; }
        this.mouse = { down: true, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, mode: aimMode() && nearActive(e.clientX, e.clientY) ? 'aim' : targetMode() ? 'tap' : 'pan' };
        if (this.mouse.mode === 'aim') { const [wx, wy] = g.rig.screenToWorld(e.clientX, e.clientY, innerWidth, innerHeight); g.aimAt(wx, wy); }
        return;
      }
      const mode = aimMode() && nearActive(e.clientX, e.clientY) ? 'aim' : targetMode() ? 'tap' : 'pan';
      this.touches.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, mode, t: performance.now() });
      if (this.touches.size === 2) { const [a, b] = [...this.touches.values()]; this.pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) }; }
    });
    this.on(window, 'pointermove', (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        if (!this.mouse.down) return;
        const dx = e.clientX - this.mouse.x, dy = e.clientY - this.mouse.y;
        this.mouse.x = e.clientX; this.mouse.y = e.clientY;
        if (this.mouse.mode === 'aim') { const [wx, wy] = g.rig.screenToWorld(e.clientX, e.clientY, innerWidth, innerHeight); g.aimAt(wx, wy); }
        else if (this.mouse.mode === 'pan' || Math.hypot(e.clientX - this.mouse.sx, e.clientY - this.mouse.sy) > 10) { this.mouse.mode = this.mouse.mode === 'tap' ? 'pan' : this.mouse.mode; if (this.mouse.mode === 'pan') g.rig.pan(dx, dy, innerHeight); }
        return;
      }
      const t = this.touches.get(e.pointerId); if (!t) return;
      const dx = e.clientX - t.x, dy = e.clientY - t.y;
      t.x = e.clientX; t.y = e.clientY;
      if (this.touches.size >= 2 && this.pinch) {
        const [a, b] = [...this.touches.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > 10) { g.rig.zoomBy(this.pinch.d / d); this.pinch.d = d; }
        return;
      }
      if (t.mode === 'aim') { const [wx, wy] = g.rig.screenToWorld(e.clientX, e.clientY, innerWidth, innerHeight); g.aimAt(wx, wy); }
      else { if (t.mode === 'tap' && Math.hypot(e.clientX - t.sx, e.clientY - t.sy) > 14) t.mode = 'pan'; if (t.mode === 'pan') g.rig.pan(dx, dy, innerHeight); }
    });
    const up = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        if (this.mouse.down && this.mouse.mode === 'tap') { const [wx, wy] = g.rig.screenToWorld(e.clientX, e.clientY, innerWidth, innerHeight); g.setTarget(wx, wy); }
        this.mouse.down = false; return;
      }
      const t = this.touches.get(e.pointerId);
      if (t && t.mode === 'tap' && this.touches.size === 1) { const [wx, wy] = g.rig.screenToWorld(e.clientX, e.clientY, innerWidth, innerHeight); g.setTarget(wx, wy); }
      this.touches.delete(e.pointerId);
      if (this.touches.size < 2) this.pinch = null;
    };
    this.on(window, 'pointerup', up); this.on(window, 'pointercancel', up);
    this.on(canvas, 'wheel', (e: WheelEvent) => { e.preventDefault(); g.rig.zoomBy(e.deltaY > 0 ? 1.12 : 0.89); }, { passive: false });
    this.on(canvas, 'contextmenu', (e: Event) => e.preventDefault());
  }

  /** Assemble Controls from keyboard + touch each frame. */
  controls(): Controls {
    const k = this.keys, g = this.game;
    let mx = this.joyVec.x, my = this.joyVec.y;
    if (k.has('KeyA') || k.has('ArrowLeft')) mx = -1;
    if (k.has('KeyD') || k.has('ArrowRight')) mx = 1;
    let up = k.has('KeyW') || k.has('ArrowUp'), down = k.has('KeyS') || k.has('ArrowDown');
    if (Math.abs(this.joyVec.x) < 0.25) mx = mx === this.joyVec.x ? 0 : mx;
    // W/S aim when an aimed item is selected and we are not on a ladder/rope
    const f = g.active;
    const aiming = f && f.aiming && f.state === 'normal' && !f.inLadder(g) && !f.jetOn;
    if (aiming && (up || down)) { g.aimBy((up ? 1 : -1) * 0.025); up = down = false; }
    if (up) my = 1; if (down) my = -1;
    if (Math.abs(my) < 0.45) my = 0;
    const c: Controls = {
      mx: Math.abs(mx) < 0.2 ? 0 : Math.sign(mx) * Math.min(1, Math.abs(mx) * 1.3), my,
      run: k.has('ShiftLeft') || k.has('ShiftRight') || this.joyRun,
      jump: this.jumpQ, flip: this.flipQ,
      jet: this.jetHeld || k.has('KeyJ') || k.has('KeyE'),
    };
    this.jumpQ = false; this.flipQ = false;
    return c;
  }

  // ======================================================================= inventory
  toggleInventory() {
    if (this.invEl) { this.invEl.remove(); this.invEl = null; return; }
    audio.play('ui');
    const ov = el('div', 'overlay');
    const p = el('div', 'panel inv');
    const head = el('header');
    head.append(el('h2', 'goldtext', 'Ekipman Çantası'));
    const close = el('div', 'ibtn', UI_SVG.close); close.addEventListener('pointerdown', (e) => { e.stopPropagation(); this.toggleInventory(); });
    head.append(close);
    const tabs = el('div', 'tabs');
    const grid = el('div', 'grid');
    const cats: (ItemCat | 'all')[] = ['all', 'move', 'defense', 'fantastic', 'mafia', 'strategy', 'legend'];
    const render = () => {
      tabs.innerHTML = ''; grid.innerHTML = '';
      for (const c of cats) {
        const t = el('div', 'tab' + (c === this.invCat ? ' on' : ''), c === 'all' ? 'Tümü' : CAT_NAMES[c]);
        t.addEventListener('pointerup', () => { this.invCat = c; render(); });
        tabs.append(t);
      }
      const g = this.game;
      for (const it of ITEMS) {
        if (this.invCat !== 'all' && it.cat !== this.invCat) continue;
        const ammo = g.ammoOf(it.key);
        const usable = it.implemented && ammo > 0 && (!it.action || !g.actionUsed);
        const card = el('div', 'card' + (usable ? '' : ' off') + (g.selected.key === it.key ? ' sel' : ''));
        const img = document.createElement('img'); img.src = itemIcon(it.key, 104); img.alt = it.name;
        const txt = el('div');
        txt.append(el('div', 't', `${String(it.no).padStart(2, '0')}. ${it.name}`), el('div', 'd', it.implemented ? it.desc : 'Bu ekipman henüz geliştirilmedi (Aşama 3).'));
        if (it.implemented && !it.action) txt.append(el('div', 'tag', 'Aksiyon harcamaz'));
        card.append(img, txt, el('div', 'q', it.implemented ? (isFinite(ammo) ? '×' + ammo : '∞') : ''));
        if (usable) card.addEventListener('pointerup', (e) => {
          if (Math.abs((e as PointerEvent).clientY - downY) > 8) return;
          if (g.selectItem(it.key)) this.toggleInventory();
        });
        let downY = 0;
        card.addEventListener('pointerdown', (e) => { downY = (e as PointerEvent).clientY; });
        grid.append(card);
      }
    };
    render();
    p.append(head, tabs, grid);
    ov.append(p);
    ov.addEventListener('pointerdown', (e) => { if (e.target === ov) this.toggleInventory(); });
    document.body.appendChild(ov);
    this.invEl = ov;
  }
  get inventoryOpen() { return !!this.invEl; }

  // ======================================================================= feedback
  toast(text: string) { const t = el('div', 'toast', text); this.root.appendChild(t); setTimeout(() => t.remove(), 2300); }
  banner(title: string, sub = '', color = '#e8c060') {
    this.root.querySelectorAll('.banner').forEach((b) => b.remove());
    const b = el('div', 'banner', `<h1 class="goldtext">${title}</h1><p style="color:${color}">${sub}</p>`);
    this.root.appendChild(b); setTimeout(() => b.remove(), 1900);
  }
  suddenDeath() {
    const b = el('div', 'sd', '<h1>BOĞAZ TAŞIYOR!</h1><p>SU YÜKSELİYOR — YUKARI KAÇ!</p>');
    this.root.appendChild(b); setTimeout(() => b.remove(), 3700);
  }
  damage(x: number, y: number, z: number, text: string, color: string) {
    const [sx, sy, vis] = this.game.rig.worldToScreen(x, y, z, innerWidth, innerHeight);
    if (!vis) return;
    const d = el('div', 'dmg', text); d.style.left = sx + 'px'; d.style.top = sy + 'px'; d.style.color = color;
    this.root.appendChild(d); setTimeout(() => d.remove(), 1450);
  }
  say(f: Fighter, text: string) {
    const old = this.bubbles.get(f); old?.e.remove();
    const e = el('div', 'bubble', text);
    this.root.appendChild(e);
    this.bubbles.set(f, { e, t: 2.8 });
  }
  over(_r: GameResult) { /* result screen handled by app */ }

  // ======================================================================= per frame
  update(dt: number) {
    const g = this.game, W = innerWidth, H = innerHeight;
    // teams
    const sig = g.teams.map((t) => t.fighters.map((f) => f.hp + (f.alive ? 'a' : 'd')).join(',')).join('|') + g.activeTeam + (g.active?.id ?? -1);
    if ((this.teamsEl as any)._sig !== sig) {
      (this.teamsEl as any)._sig = sig;
      this.teamsEl.innerHTML = '';
      for (const t of g.teams) {
        const te = el('div', 'team' + (t.index === g.activeTeam ? ' active' : ''));
        const em = el('div', 'emblem', t.name[0]); em.style.background = t.color;
        te.append(em);
        for (const f of t.fighters) {
          const m = el('div', 'mem' + (f.alive ? '' : ' dead') + (f === g.active ? ' cur' : ''));
          m.append(el('div', 'nm', f.def.name + (t.bot ? '' : '')));
          const hb = el('div', 'hpbar' + (f.hp < 30 ? ' low' : ''), `<i style="width:${Math.max(0, f.hp)}%"></i>`);
          m.append(hb);
          te.append(m);
        }
        this.teamsEl.append(te);
      }
    }
    // timers
    const tl = g.phase === 'turn' ? g.turnLeft : g.phase === 'retreat' ? g.retreatLeft : g.phase === 'intro' ? g.config.turnTime : 0;
    this.timerEl.className = 'timer' + (g.phase === 'turn' ? (g.turnLeft <= 5 ? ' danger' : g.turnLeft <= 10 ? ' warn' : '') : '');
    this.timerEl.innerHTML = `<b>${Math.ceil(tl)}</b><small>${g.phase === 'retreat' ? 'KAÇ!' : 'HAMLE'}</small>`;
    const remain = g.config.matchTime - g.elapsed;
    const waterTxt = g.suddenDeath ? `<span class="water rising">${UI_SVG.water} YÜKSELİYOR</span>` : `<span class="water">${UI_SVG.water} ${fmt(remain)}</span>`;
    this.clockEl.innerHTML = `<div class="row"><span>MAÇ</span><b>${fmt(g.elapsed)}</b></div><div class="row">${waterTxt}</div>`;
    const wl = Math.round(Math.abs(g.wind) / 14 * 6);
    let bars = '';
    for (let i = 0; i < 6; i++) bars += `<i class="${(g.wind < 0 ? 5 - i < wl : i < wl) ? 'on' + (g.wind < 0 ? ' l' : '') : ''}"></i>`;
    this.windEl.innerHTML = `<small>RÜZGÂR ${g.wind < -0.3 ? '◀' : g.wind > 0.3 ? '▶' : '•'} ${Math.abs(g.wind).toFixed(1)}</small><div class="windbar">${bars}</div>`;
    // action button
    const it = g.selected;
    const img = this.actionBtn.querySelector('img') as HTMLImageElement;
    const src = itemIcon(it.key, 112);
    if (img.src !== src) img.src = src;
    (this.actionBtn.querySelector('small') as HTMLElement).textContent = it.name.length > 13 ? it.name.slice(0, 12) + '…' : it.name;
    const ammo = g.ammoOf(it.key);
    (this.actionBtn.querySelector('.ammo') as HTMLElement).textContent = isFinite(ammo) ? String(ammo) : '∞';
    const canUse = g.canAct() && (!it.action || !g.actionUsed);
    this.actionBtn.classList.toggle('disabled', !canUse);
    (this.actionBtn.querySelector('.pr') as SVGCircleElement).setAttribute('stroke-dashoffset', String(289 * (1 - (g.charging ? g.power : 0))));
    this.powerEl.style.display = g.charging ? 'flex' : 'none';
    (this.powerEl.firstChild as HTMLElement).style.height = (g.power * 100).toFixed(0) + '%';
    const f = g.active;
    this.jetBtn.classList.toggle('on', !!f?.jetOn);
    (this.fuelEl.firstChild as HTMLElement).style.width = f ? Math.min(100, (f.fuel / 5) * 100).toFixed(0) + '%' : '0%';
    // hint
    let hint = '';
    if (g.isBotTurn() && g.phase !== 'over') hint = `${g.teams[g.activeTeam].name} düşünüyor…`;
    else if (!g.controlsTeam(g.activeTeam) && g.phase !== 'over') hint = `Sıra: ${g.teams[g.activeTeam].name} — izle ve bekle`;
    else if (g.phase === 'retreat') hint = 'Kaçış süresi! Güvenli bir yere geç.';
    else if (g.phase === 'turn') {
      if (it.mode === 'target') hint = g.target ? 'Hedef seçildi — aksiyon butonuna bas' : 'Haritada hedefe dokun';
      else if (it.mode === 'aimPower') hint = isTouch() ? 'Karakterin yanından sürükle: nişan · Butonu basılı tut: güç' : 'W/S veya fareyle nişan · SPACE basılı tut: güç';
      else if (it.mode === 'aim') hint = 'Nişan al ve aksiyona bas';
      else if (it.mode === 'melee') hint = 'Rakibe yaklaş ve vur';
      if (f?.jetOn) hint = isTouch() ? 'Jetpack: butonu basılı tut, joystick ile yön ver' : 'Jetpack: J basılı tut · A/D yön';
      if (f?.state === 'rope') hint = '←/→ sallan · ↑/↓ ip · Zıpla: bırak';
    }
    this.hintEl.textContent = hint; this.hintEl.style.display = hint ? '' : 'none';
    // floating labels over characters
    for (const x of g.fighters) {
      let lab = this.labels.get(x);
      if (!lab) { lab = el('div', 'flabel'); this.root.appendChild(lab); this.labels.set(x, lab); }
      const visible = (x.alive || x.state === 'victory') && x.model.root.parent && !(x.invisible > 0 && g.teams[x.team].bot === null && g.isBotTurn() === false && x.team !== g.activeTeam && false);
      if (!visible) { lab.style.display = 'none'; continue; }
      const [sx, sy, vis] = g.rig.worldToScreen(x.x, x.y + x.h + 0.35, 0, W, H);
      if (!vis || sx < -50 || sx > W + 50 || sy < -50 || sy > H + 50) { lab.style.display = 'none'; continue; }
      lab.style.display = '';
      lab.style.left = sx + 'px'; lab.style.top = sy + 'px';
      const col = g.teams[x.team].color;
      const key = `${x.hp}|${x === g.active}|${g.phase === "over"}`;
      if ((lab as any)._k !== key) {
        (lab as any)._k = key;
        lab.innerHTML = `${x === g.active && g.phase !== 'over' ? '<div class="arrow"></div>' : ''}<div class="n" style="color:${col}">${x.def.name}</div><div class="hp" style="color:${col}">${x.hp}</div>`;
      }
      lab.style.opacity = g.rig.dist > 70 ? '0.0' : '1';
    }
    for (const [f, b] of this.bubbles) {
      b.t -= dt;
      if (b.t <= 0) { b.e.remove(); this.bubbles.delete(f); continue; }
      const [sx, sy] = g.rig.worldToScreen(f.x, f.y + f.h + 1.6, 0, W, H);
      b.e.style.left = sx + 'px'; b.e.style.top = sy + 'px';
    }
    this.drawMinimap();
  }

  private mmVer = -1; private mmT = 0;
  private drawMinimap() {
    const g = this.game, t = g.terrain;
    const c = this.mmCtx, w = this.minimap.width, h = this.minimap.height;
    this.mmT++;
    if (t.version !== this.mmVer && this.mmT % 10 === 0) {
      this.mmVer = t.version;
      const img = this.terrainImg, iw = img.width, ih = img.height;
      const COL: Record<number, [number, number, number]> = { 1: [90, 66, 50], 2: [40, 36, 48], 3: [160, 80, 60], 4: [210, 170, 150], 5: [150, 135, 115], 6: [150, 150, 150], 7: [130, 85, 50], 8: [90, 100, 110], 9: [170, 70, 45], 10: [80, 76, 72], 11: [170, 230, 255] };
      for (let y = 0; y < ih; y++) for (let x = 0; x < iw; x++) {
        const m = t.mat[(y * 4 + 2) * t.w + x * 4 + 2];
        const o = ((ih - 1 - y) * iw + x) * 4;
        if (m) { const cc = COL[m] || [120, 120, 120]; img.data[o] = cc[0]; img.data[o + 1] = cc[1]; img.data[o + 2] = cc[2]; img.data[o + 3] = 255; }
        else { img.data[o] = 0; img.data[o + 1] = 0; img.data[o + 2] = 0; img.data[o + 3] = 0; }
      }
      (this as any)._mmBitmap = null;
      createImageBitmap(img).then((bm) => { (this as any)._mmBitmap = bm; });
    }
    const grd = c.createLinearGradient(0, 0, 0, h); grd.addColorStop(0, '#2a1a4a'); grd.addColorStop(1, '#b0607a');
    c.fillStyle = grd; c.fillRect(0, 0, w, h);
    const bm = (this as any)._mmBitmap as ImageBitmap | null;
    if (bm) { c.imageSmoothingEnabled = false; c.drawImage(bm, 0, 0, w, h); }
    // water
    const wy = h - (g.waterLevel / WORLD_H) * h;
    c.fillStyle = 'rgba(40,200,200,0.55)'; c.fillRect(0, wy, w, h - wy);
    // fighters
    for (const f of g.fighters) {
      if (!f.alive) continue;
      const x = (f.x / WORLD_W) * w, y = h - ((f.y + 0.8) / WORLD_H) * h;
      c.fillStyle = g.teams[f.team].color; c.beginPath(); c.arc(x, y, f === g.active ? 5 : 3.5, 0, 7); c.fill();
      if (f === g.active) { c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.stroke(); }
    }
    for (const cr of g.crates) if (!cr.dead) { c.fillStyle = '#ffe060'; c.fillRect((cr.x / WORLD_W) * w - 2, h - (cr.y / WORLD_H) * h - 4, 4, 4); }
    // camera rect
    const [hw, hh] = g.rig.halfExtents();
    c.strokeStyle = 'rgba(255,240,180,0.9)'; c.lineWidth = 1.5;
    c.strokeRect(((g.rig.x - hw) / WORLD_W) * w, h - ((g.rig.y + hh) / WORLD_H) * h, ((hw * 2) / WORLD_W) * w, ((hh * 2) / WORLD_H) * h);
  }

  dispose() {
    for (const d of this.disposers) d();
    this.invEl?.remove();
    this.root.remove();
  }
}
