import * as THREE from 'three';
import { CELL, GRAVITY, WORLD_W, Mat } from '../core/constants';
import { clamp } from '../core/rng';
import { audio } from '../audio/audio';
import { CharacterModel } from './characterModel';
import { CharDef } from './characters';
import { Controls, GameCtx } from './types';
import { MovingPlatform } from '../world/entities';

export type FState = 'normal' | 'climb' | 'hang' | 'rope' | 'tumble' | 'down' | 'getup' | 'slide' | 'dead' | 'drowned' | 'victory' | 'defeat';

const WALK = 4.2, RUN = 7.2;
export const JET_FUEL = 5.0; // seconds of thrust per turn

/** A playable character: physics body against the destructible grid + 3D model. */
export class Fighter {
  readonly model: CharacterModel;
  hp = 100;
  alive = true;
  x = 0; y = 0; vx = 0; vy = 0;
  readonly w = 0.7;
  h = 1.55;
  onGround = false;
  facing = 1;
  state: FState = 'normal';
  stateT = 0;
  jetOn = false; thrusting = false; fuel = JET_FUEL;
  chute = false;
  chuteArmed = false;
  shield = 0;            // turns remaining
  fallProtect = false;
  superJump = false;
  invisible = 0;
  // ---- item effects (Aşama 3 items)
  hover = 0;             // hoverboard seconds left
  gloves = false;        // wall climbing this turn
  gravLow = false;       // gravity belt this turn
  umbrella = false;      // umbrella glide (with chute visual)
  reflect = 0;           // reflects the next projectile (turns)
  cocoon = 0;            // ice cocoon: no damage (turns)
  absorb = 0;            // aura: damage points still absorbed
  ghost = 0;             // ghost family: half damage (turns)
  /** Non-playing stand-ins (decoy / clone / guard): targets that never take turns. */
  decoy: 'decoy' | 'clone' | 'guard' | null = null;
  /** HP at the start of the previous turn (undo). */
  hpPrev = 100; hpNow = 100;
  private hoverMesh: THREE.Object3D | null = null;
  wallClimb = false;
  aiming = false;
  ride: MovingPlatform | null = null;
  rope: { ax: number; ay: number; len: number } | null = null;
  private hangY = 0; private hangDir = 1;
  private airT = 0; private flipT = 0; private highJumpAvail = false;
  private hurtT = 0; private stepT = 0; private inWater = false;
  lastDamageBy = -1;
  turnDamage = 0;
  private shieldMesh: THREE.Mesh;
  lastHitTime = -10;
  crouch = false;
  readonly id: number;
  static nextId = 0;

  constructor(readonly def: CharDef, readonly team: number, familyColor: string, readonly costume = 0) {
    this.id = Fighter.nextId++;
    this.model = new CharacterModel(def, costume, familyColor);
    this.shieldMesh = new THREE.Mesh(new THREE.SphereGeometry(1.15, 24, 16), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uT: { value: 0 }, uC: { value: new THREE.Color(0.3, 0.9, 1.6) } },
      vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vV=normalize(-mv.xyz); vP=position; gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `varying vec3 vN; varying vec3 vV; varying vec3 vP; uniform float uT; uniform vec3 uC;
        void main(){ float f = pow(1.0-abs(dot(vN,vV)), 2.2); float hex = step(0.92, fract(vP.y*6.0+uT)) * 0.3; gl_FragColor = vec4(uC*(f+hex+0.05), f*0.9+0.08); }`,
    }));
    this.shieldMesh.position.y = 0.8;
    this.shieldMesh.visible = false;
    this.model.root.add(this.shieldMesh);
  }

  get cx() { return this.x; }
  get cy() { return this.y + this.h * 0.5; }
  get headY() { return this.y + this.h; }
  get busy() { return this.state === 'tumble' || this.state === 'down' || this.state === 'getup'; }

  /** owTop: highest stair-top that counts as solid (defaults to current feet: stairs are one-way). */
  private collides(ctx: GameCtx, x: number, y: number, h = this.h, owTop = this.y) {
    if (this.dropT > 0) owTop = -1;
    return ctx.terrain.boxSolidChar(x - this.w / 2, y, x + this.w / 2, y + h, owTop);
  }
  climbLad: { x0: number; x1: number; y0: number; y1: number } | null = null;
  climbCd = 0;
  /** Leaving a ladder at its top: step onto the nearest floor beside the hole instead of falling back in. */
  private exitLadderTop(ctx: GameCtx) {
    for (const s of [this.facing, -this.facing]) {
      for (let off = 0.4; off <= 1.8; off += 0.1) {
        const nx = this.x + s * off;
        for (let dd = -0.6; dd <= 1.4; dd += 0.05) {
          const ny = this.y - dd;
          // land fully on the floor beside the hole (support under the centre, outside the ladder zone)
          const l = this.climbLad;
          if (l && nx > l.x0 - 0.05 && nx < l.x1 + 0.05) continue;
          if (!this.collides(ctx, nx, ny) && this.collides(ctx, nx, ny - 0.08) && ctx.terrain.solidAt(nx, ny - 0.1)) {
            // path must be clear at body height
            if (this.collides(ctx, (this.x + nx) / 2, Math.max(ny, this.y) + 0.05)) break;
            this.x = nx; this.y = ny; this.vy = 0; this.vx = 0; this.facing = s; this.onGround = true; this.climbCd = 0.35;
            return;
          }
        }
      }
    }
  }
  /** >0 while dropping down through stairs (hold down). */
  dropT = 0;

  resetTurn(unlimited: boolean) {
    this.fuel = JET_FUEL; this.jetOn = false; this.superJump = false;
    this.gloves = false; this.gravLow = false; this.hover = 0; this.umbrella = false;
    if (unlimited) this.fuel = 999;
  }

  knock(vx: number, vy: number) {
    if (!this.alive) return;
    const k = this.shield > 0 ? 0.45 : 1;
    this.vx += vx * k; this.vy += vy * k;
    this.rope = null; this.chute = false;
    if (Math.hypot(vx, vy) * k > 4) { this.state = 'tumble'; this.stateT = 0; this.onGround = false; this.model.flipDir = vx * this.facing > 0 ? -1 : 1; this.ride = null; }
  }

  inLadder(ctx: GameCtx) {
    for (const l of ctx.map.ladders) if (this.x > l.x0 && this.x < l.x1 && this.y + 0.2 >= l.y0 && this.y < l.y1) return l;
    return null;
  }

  update(dt: number, inp: Controls, ctx: GameCtx) {
    this.stateT += dt; this.hurtT -= dt; this.flipT -= dt; if (this.dropT > 0) this.dropT -= dt; if (this.climbCd > 0) this.climbCd -= dt;
    const t = ctx.terrain;
    const G = GRAVITY * ctx.gravityMul * (this.gravLow ? 0.4 : 1);
    if (this.hover > 0) this.hover -= dt;
    if (this.decoy && this.alive && this.state !== 'tumble' && this.state !== 'down' && this.state !== 'getup') inp = { mx: 0, my: 0, run: false, jump: false, flip: false, jet: false };
    if (!this.alive) {
      if (this.state === 'drowned') { this.vy = -1.2; this.y += this.vy * dt; }
      else { this.vy -= G * dt; this.moveY(ctx, this.vy * dt); this.vx *= 0.9; this.moveX(ctx, this.vx * dt); }
      return;
    }
    if (this.state === 'victory' || this.state === 'defeat') { this.vx = 0; this.vy -= G * dt; this.moveY(ctx, this.vy * dt); return; }

    // ------------------------------------------------ water
    const wl = ctx.waterLevel;
    if (wl > this.y + this.h * 0.9) { this.drown(ctx); return; }
    const wet = wl > this.y + 0.3;
    if (wet && !this.inWater && Math.abs(this.vy) > 3) { ctx.particles.splash(this.x, wl, 18); audio.play('splash', 0.6); }
    this.inWater = wet;
    if (this.x < -6 || this.x > WORLD_W + 6) {
      // flung out over the open Bosphorus: falls into the sea
      if (this.y < wl + 3) { this.drown(ctx); return; }
    }

    // ------------------------------------------------ moving platform carry
    if (this.ride) {
      const p = this.ride;
      const top = p.y + p.h / 2;
      if (Math.abs(this.x - p.x) < p.w / 2 + this.w * 0.3 && Math.abs(this.y - top) < 0.3 && this.vy <= 0.5) {
        this.moveX(ctx, p.vx * dt); this.y = top; if (p.vy > 0 && this.collides(ctx, this.x, this.y)) this.y = top;
      } else this.ride = null;
    }

    const wasGround = this.onGround;
    this.onGround = this.ride !== null || this.collides(ctx, this.x, this.y - 0.06);
    if (this.onGround) { this.airT = 0; this.chute = false; this.umbrella = false; } else this.airT += dt;
    if (this.cocoon > 0) { this.vx = 0; if (this.onGround) this.vy = Math.min(this.vy, 0); inp = { mx: 0, my: 0, run: false, jump: false, flip: false, jet: false }; }

    switch (this.state) {
      case 'climb': {
        const lad = this.inLadder(ctx);
        if (!lad) {
          this.state = 'normal';
          if (inp.my > 0) { this.vy = 4; this.exitLadderTop(ctx); }
          break;
        }
        this.climbLad = lad;
        const mid = (lad.x0 + lad.x1) / 2;
        // sideways input moves along the rungs; otherwise slide back to the middle so the head clears slab holes
        this.vx = inp.mx !== 0 ? inp.mx * 2.5 : clamp((mid - this.x) * 8, -3, 3);
        this.vy = inp.my * 4.2;
        if (inp.mx !== 0) this.facing = inp.mx > 0 ? 1 : -1;
        if (inp.jump) { this.state = 'normal'; this.vy = 7; this.vx = this.facing * 4; audio.play('jump'); }
        this.moveX(ctx, this.vx * dt);
        if (this.state === 'climb') this.x = clamp(this.x, lad.x0, lad.x1);
        const blocked = this.moveY(ctx, this.vy * dt);
        if (blocked && this.vy > 0 && this.state === 'climb') {
          // ladder continues through a thin floor/plank: re-centre, then climb through the hatch
          let done = false;
          for (const tx of [this.x, mid]) {
            for (let d = 0.1; d <= 1.05 && !done; d += 0.05) {
              if (!this.collides(ctx, tx, this.y + d) && this.y + d < lad.y1) { this.x = tx; this.y += d; done = true; }
            }
            if (done) break;
          }
        }
        // near the top and still pushing up (e.g. a beam overhead): step off onto the floor beside
        if (this.state === 'climb' && inp.my > 0 && this.y > lad.y1 - 0.45) {
          const px = this.x, py = this.y; this.exitLadderTop(ctx);
          if (this.x !== px || this.y !== py) this.state = 'normal';
        }
        if (this.onGround && inp.my < 0) this.state = 'normal';
        return this.post(dt, ctx);
      }
      case 'hang': {
        this.vx = 0; this.vy = 0;
        if (inp.my > 0.5 || inp.jump) {
          const nx = this.x + this.hangDir * (this.w + 0.15);
          if (!this.collides(ctx, nx, this.hangY + 0.02)) { this.x = nx; this.y = this.hangY + 0.02; this.state = 'normal'; audio.play('jump', 0.6); }
          else this.state = 'normal';
        } else if (inp.my < -0.5 || this.stateT > 8) { this.state = 'normal'; this.y -= 0.1; }
        return this.post(dt, ctx);
      }
      case 'rope': {
        const r = this.rope!;
        this.vy -= G * dt;
        this.vx += inp.mx * 13 * dt; // pump the swing
        if (inp.my !== 0) r.len = clamp(r.len - inp.my * 6 * dt, 1.5, 28);
        this.vx *= Math.exp(-0.25 * dt); this.vy *= Math.exp(-0.25 * dt);
        let nx = this.x + this.vx * dt, ny = this.cy + this.vy * dt;
        const ndx = nx - r.ax, ndy = ny - r.ay, nd = Math.hypot(ndx, ndy);
        if (nd > r.len) {
          nx = r.ax + (ndx / nd) * r.len; ny = r.ay + (ndy / nd) * r.len;
          const rx = ndx / nd, ry = ndy / nd, vr = this.vx * rx + this.vy * ry;
          if (vr > 0) { this.vx -= vr * rx; this.vy -= vr * ry; }
        }
        const mx = nx - this.x, my = ny - this.cy;
        this.moveX(ctx, mx); this.moveY(ctx, my);
        if (this.vx !== 0) this.facing = this.vx > 0 ? 1 : -1;
        if (inp.jump) { this.rope = null; this.state = 'normal'; this.vy += 4; audio.play('jump'); }
        return this.post(dt, ctx);
      }
      case 'tumble': {
        this.vy -= G * dt;
        this.vx *= Math.exp(-0.3 * dt);
        const hitX = this.moveX(ctx, this.vx * dt);
        if (hitX) { this.vx *= -0.45; ctx.particles.puff(this.x, this.cy, 3, { size: 0.4, speed: 1 }); }
        const impact = -this.vy;
        const hitY = this.moveY(ctx, this.vy * dt);
        if (hitY && impact > 0) {
          this.fallDamage(ctx, impact);
          if (impact > 7) { this.vy = impact * 0.32; this.vx *= 0.65; audio.play('land', 0.8); ctx.particles.puff(this.x, this.y, 4, { size: 0.5, speed: 1.5 }); }
          else { this.vy = 0; this.vx *= 0.5; }
        }
        if (this.onGround && Math.abs(this.vx) < 1.2 && Math.abs(this.vy) < 1.2 && this.stateT > 0.25) { this.state = 'down'; this.stateT = 0; this.vx = 0; }
        if (this.stateT > 6) { this.state = 'normal'; }
        return this.post(dt, ctx);
      }
      case 'down': {
        this.vx *= 0.8; this.vy -= G * dt; if (this.moveY(ctx, this.vy * dt)) this.vy = 0;
        if (this.stateT > 0.7) { this.state = 'getup'; this.stateT = 0; }
        return this.post(dt, ctx);
      }
      case 'getup': {
        this.vy -= G * dt; if (this.moveY(ctx, this.vy * dt)) this.vy = 0;
        if (this.stateT > 0.5) { this.state = 'normal'; this.stateT = 0; }
        return this.post(dt, ctx);
      }
      case 'slide': {
        this.vx *= Math.exp(-2.2 * dt);
        this.vy -= G * dt;
        if (this.moveX(ctx, this.vx * dt)) this.vx = 0;
        if (this.moveY(ctx, this.vy * dt)) this.vy = 0;
        if (this.stateT > 0.6 || Math.abs(this.vx) < 1.5) { this.state = 'normal'; this.h = 1.55; if (this.collides(ctx, this.x, this.y)) this.h = 1.0; }
        return this.post(dt, ctx);
      }
      default: break;
    }

    // ------------------------------------------------ normal movement
    const gait = this.def.gait.speed;
    const wantCrouch = this.onGround && inp.my < -0.5 && Math.abs(inp.mx) < 0.3;
    // hold down while standing on a staircase: drop through it
    if (wantCrouch && this.ride === null && this.state === 'normal') {
      const ty = Math.floor((this.y - 0.05) / CELL);
      const onStair = [this.x - this.w * 0.3, this.x, this.x + this.w * 0.3].some((px) => t.getCell(Math.floor(px / CELL), ty) === Mat.Stair);
      if (onStair && !this.inLadder(ctx)) { this.dropT = 0.22; this.onGround = false; }
    }
    this.crouch = wantCrouch;
    const newH = wantCrouch ? 1.05 : 1.55;
    if (newH > this.h && this.collides(ctx, this.x, this.y, newH)) { /* keep crouched under low ceilings */ } else this.h = newH;
    const lad = this.inLadder(ctx);
    if (lad && this.climbCd <= 0 && Math.abs(inp.my) > 0.5 && !(this.onGround && inp.my < 0 && this.y <= lad.y0 + 0.1) && !this.jetOn) { this.state = 'climb'; this.vx = 0; this.vy = 0; this.chute = false; return this.post(dt, ctx); }

    if (this.chuteArmed && !this.onGround && this.vy < -7) { this.chute = true; this.chuteArmed = false; audio.play('flip', 0.6); }
    const onIce = this.onGround && t.getCell(Math.floor(this.x / CELL), Math.floor((this.y - 0.1) / CELL)) === 11;
    if (this.onGround) {
      const target = inp.mx * (inp.run ? RUN : WALK) * gait * (wet ? 0.55 : 1) * (this.crouch ? 0 : 1);
      if (Math.abs(inp.mx) > 0.1) {
        this.vx += clamp(target - this.vx, -(onIce ? 6 : 45) * dt, (onIce ? 6 : 45) * dt);
        this.facing = inp.mx > 0 ? 1 : -1;
      } else this.vx *= Math.exp(-(onIce ? 0.8 : 14) * dt);
      if (inp.run && inp.my < -0.5 && Math.abs(this.vx) > 4.5) { this.state = 'slide'; this.stateT = 0; this.h = 1.0; this.vx *= 1.3; audio.play('flip', 0.5); }
      if (inp.jump) {
        const sj = this.superJump ? 1.45 : 1;
        if (Math.abs(this.vx) > 5.5) { this.vy = 11.5 * sj; this.vx = this.facing * 8; this.flipT = 0.55; this.model.flipDir = 1; audio.play('flip'); }
        else { this.vy = 11 * sj; this.vx = this.facing * 5.2; }
        this.onGround = false; this.ride = null; this.highJumpAvail = true; audio.play('jump', 1, this.def.voice);
      } else if (inp.flip) {
        const sj = this.superJump ? 1.4 : 1;
        this.vy = 14.5 * sj; this.vx = -this.facing * 2.6; this.flipT = 0.6; this.model.flipDir = -1;
        this.onGround = false; this.ride = null; this.highJumpAvail = false; audio.play('flip');
      }
    } else {
      // air control (havada yön değiştirme)
      if (Math.abs(inp.mx) > 0.1) { this.vx = clamp(this.vx + inp.mx * 9 * dt, -7.5, 7.5); this.facing = inp.mx > 0 ? 1 : -1; }
      if (inp.jump && this.highJumpAvail && this.airT < 0.3 && this.vy > 0) { this.vy = 15 * (this.superJump ? 1.3 : 1); this.highJumpAvail = false; this.flipT = 0.5; this.model.flipDir = -1; audio.play('flip'); }
    }
    // jetpack
    this.thrusting = false;
    if (this.jetOn && inp.jet && this.fuel > 0) {
      this.thrusting = true;
      this.vy += G * 2.05 * dt;
      if (this.vy > 9.5) this.vy = 9.5;
      this.vx = clamp(this.vx + inp.mx * 18 * dt, -9, 9);
      if (Math.abs(inp.mx) < 0.1) this.vx *= Math.exp(-1.5 * dt);
      this.fuel = Math.max(0, this.fuel - dt);
      this.onGround = false; this.ride = null;
      ctx.particles.flame(this.x - this.facing * 0.32, this.y + 0.75, -this.facing * 0.5, -7, 0.45);
      if (Math.random() < 0.5) ctx.particles.puff(this.x - this.facing * 0.3, this.y + 0.5, 1, { size: 0.35, speed: 0.8, life: 1.2, up: -2, color: [0.85, 0.82, 0.86], a: 0.5 });
    } else if (this.jetOn && !this.onGround) {
      this.vx = clamp(this.vx + inp.mx * 10 * dt, -9, 9);
    }
    // hoverboard: free flight close to the ground, steer with the stick
    this.wallClimb = false;
    if (this.hover > 0 && this.state === 'normal') {
      const up = inp.jump ? 1 : inp.my;
      this.vy += ((up > 0.3 ? 5 : up < -0.3 ? -4 : 0) - this.vy) * Math.min(1, dt * 6);
      this.vx += (inp.mx * 8.5 - this.vx) * Math.min(1, dt * 4);
      if (Math.abs(inp.mx) > 0.1) this.facing = inp.mx > 0 ? 1 : -1;
      this.onGround = false; this.ride = null; this.chute = false;
      if (Math.random() < 0.4) ctx.particles.glow(this.x, this.y - 0.05, 0.35, [0.4, 2.2, 2.6], 0.3, 0.4);
    } else if (this.gloves && Math.abs(inp.mx) > 0.1 && this.state === 'normal') {
      // climbing gloves: stick to walls and climb with up / jump
      const dir = inp.mx > 0 ? 1 : -1;
      if (this.collides(ctx, this.x + dir * 0.1, this.y + 0.3, this.h - 0.3)) {
        if (inp.my > 0.3 || inp.jump) { this.vy = 4.5; this.wallClimb = true; this.vx = 0; }
        else if (!this.onGround && this.vy < 0) { this.vy = Math.max(this.vy, -1.2); this.wallClimb = true; }
        this.facing = dir;
      } else if (this.vy > 0 && this.collides(ctx, this.x + dir * 0.1, this.y - 0.2, 0.5)) this.vx = dir * 3.5; // over the top
    }
    // parachute / umbrella (paraşütle süzülme)
    if (this.hover > 0 && this.state === 'normal') { /* hoverboard handles vertical motion */ }
    else if (this.wallClimb) { /* gloves */ }
    else if (this.chute && this.umbrella && !this.onGround) {
      this.vy -= G * dt;
      if (this.vy < -1.3) this.vy += (-1.3 - this.vy) * Math.min(1, dt * 8);
      this.vx += (ctx.wind * 1.2 + inp.mx * 7 - this.vx) * Math.min(1, dt * 2.5);
      if (Math.abs(inp.mx) > 0.1) this.facing = inp.mx > 0 ? 1 : -1;
    } else if (this.chute && !this.onGround) {
      this.vy -= G * dt;
      if (this.vy < -2.4) this.vy += (-2.4 - this.vy) * Math.min(1, dt * 8);
      this.vx += (ctx.wind * 0.9 + inp.mx * 4 - this.vx) * Math.min(1, dt * 2);
    } else this.vy -= G * dt;
    if (wet) { this.vy *= Math.exp(-3 * dt); if (inp.jump || inp.my > 0.5) this.vy = Math.max(this.vy, 3.5); }
    this.vy = Math.max(this.vy, -42);

    // ledge grab (kenara tutunma)
    if (!this.onGround && this.vy < 1.5 && !this.jetOn && !this.chute && (inp.mx * this.facing > 0.3)) {
      const sx = this.x + this.facing * (this.w / 2 + 0.14);
      if (t.solidAt(sx, this.y + 1.2) && !t.solidAt(sx, this.y + 1.95) && !t.solidAt(sx, this.y + 2.6)) {
        let ly = this.y + 1.95;
        while (ly > this.y + 0.9 && !t.solidAt(sx, ly - 0.01)) ly -= CELL * 0.5;
        ly = Math.ceil(ly / CELL) * CELL;
        if (!this.collides(ctx, this.x, ly - 1.45)) {
          this.state = 'hang'; this.stateT = 0; this.hangY = ly; this.hangDir = this.facing; this.y = ly - 1.45; this.vx = 0; this.vy = 0; audio.play('land', 0.4);
          return this.post(dt, ctx);
        }
      }
    }

    const impact = -this.vy;
    if (this.moveX(ctx, this.vx * dt)) { if (!this.onGround) this.vx *= 0.2; else this.vx = 0; }
    const landed = this.moveY(ctx, this.vy * dt);
    if (landed) {
      if (impact > 0) {
        this.fallDamage(ctx, impact);
        if (impact > 6) { audio.play('land', Math.min(1, impact / 20)); ctx.particles.puff(this.x, this.y, 3, { size: 0.35, speed: 1, color: [0.7, 0.65, 0.6] }); }
        if (impact > 24 && this.alive) { this.state = 'down'; this.stateT = 0; }
      }
      this.vy = 0;
    }
    // platforms (one-way, land from above)
    for (const p of ctx.map.platforms) {
      const top = p.y + p.h / 2;
      if (this.vy <= 0 && Math.abs(this.x - p.x) < p.w / 2 + this.w * 0.3 && this.y <= top && this.y - this.vy * dt >= top - 0.35) {
        if (impact > 0) this.fallDamage(ctx, impact);
        this.y = top; this.vy = 0; this.ride = p; this.onGround = true;
      }
    }
    // ground snap when walking downhill
    if (wasGround && !this.onGround && this.vy <= 0 && !this.thrusting) {
      for (let d = 0.05; d <= 0.55; d += 0.05) if (this.collides(ctx, this.x, this.y - d - 0.02)) { this.y -= d; this.onGround = true; break; }
    }
    // jump pads
    for (const pad of ctx.map.pads) {
      pad.cooldown -= dt;
      if (pad.alive && pad.cooldown <= 0 && Math.abs(this.x - pad.x) < 1.0 && this.y >= pad.y - 0.1 && this.y < pad.y + 0.4 && this.vy <= 0.1) {
        this.vy = pad.power; this.onGround = false; this.flipT = 0.55; this.model.flipDir = this.facing; pad.cooldown = 0.4; this.ride = null;
        audio.play('boing'); ctx.particles.sparks(pad.x, pad.y + 0.2, 10, { color: [0.4, 2, 2.5], speed: 6 });
      }
    }
    // footsteps
    if (this.onGround && Math.abs(this.vx) > 1) { this.stepT -= dt * Math.abs(this.vx); if (this.stepT < 0) { this.stepT = 2.2; audio.play('step', 0.6, 0.8 + Math.random() * 0.4); } }
    this.post(dt, ctx);
  }

  private fallDamage(ctx: GameCtx, impact: number) {
    if (impact > 18.5 && !this.fallProtect && !this.inWater) {
      const dmg = Math.round((impact - 18.5) * 2.6);
      if (dmg > 0) ctx.damage(this, { amount: dmg, kind: 'fall' });
    }
  }

  drown(ctx: GameCtx) {
    if (!this.alive) return;
    this.alive = false; this.state = 'drowned'; this.hp = 0; this.jetOn = false; this.rope = null;
    ctx.particles.splash(this.x, ctx.waterLevel, 30, 1.2);
    audio.play('splash'); audio.play('drown');
    ctx.onDrown(this);
  }

  /** Returns true when blocked. Includes step-up for stairs and slopes. */
  moveX(ctx: GameCtx, dx: number): boolean {
    if (dx === 0) return false;
    const steps = Math.ceil(Math.abs(dx) / 0.08);
    const sdx = dx / steps;
    for (let i = 0; i < steps; i++) {
      const nx = this.x + sdx;
      // grounded walkers treat stair steps up to knee height as solid so they climb them
      const ow = this.y + (this.onGround ? 0.5 : 0);
      if (!this.collides(ctx, nx, this.y, this.h, ow)) { this.x = nx; continue; }
      let stepped = false;
      if (this.onGround || this.state === 'climb' || this.state === 'normal') {
        for (const up of [0.25, 0.5, 0.6]) {
          if (!this.onGround && up > 0.25) break;
          if (!this.collides(ctx, nx, this.y + up, this.h, this.y + up)) { this.x = nx; this.y += up; stepped = true; break; }
        }
      }
      if (!stepped) return true;
    }
    return false;
  }
  /** Returns true on contact (landing or ceiling). */
  moveY(ctx: GameCtx, dy: number): boolean {
    if (dy === 0) return false;
    const steps = Math.ceil(Math.abs(dy) / 0.08);
    const sdy = dy / steps;
    for (let i = 0; i < steps; i++) {
      const ny = this.y + sdy;
      if (!this.collides(ctx, this.x, ny)) { this.y = ny; continue; }
      if (sdy < 0) {
        const snap = (Math.floor(ny / CELL) + 1) * CELL;
        if (snap <= this.y + 0.001 && !this.collides(ctx, this.x, snap)) this.y = snap;
        this.onGround = true;
      } else this.vy = Math.min(0, this.vy);
      return true;
    }
    return false;
  }

  private post(dt: number, ctx: GameCtx) {
    // unstuck: if buried by added terrain, push up
    if (this.collides(ctx, this.x, this.y)) {
      for (let k = 1; k < 24; k++) { if (!this.collides(ctx, this.x, this.y + k * CELL)) { this.y += k * CELL; break; } }
    }
  }

  hurtFlash() { this.hurtT = 0.6; }

  /** Picks animation + facial expression from the physical state. */
  syncModel(dt: number, now: number) {
    const m = this.model;
    m.root.position.set(this.x, this.y, 0);
    m.facing = this.facing;
    m.jetpack.visible = this.jetOn && this.alive;
    m.thrusting = this.thrusting;
    m.chute.visible = this.chute && this.alive && !this.onGround;
    this.shieldMesh.visible = (this.shield > 0 || this.reflect > 0 || this.absorb > 0) && this.alive;
    (this.shieldMesh.material as THREE.ShaderMaterial).uniforms.uC.value.setRGB(this.reflect > 0 ? 2.2 : this.absorb > 0 ? 1.8 : 0.3, this.reflect > 0 ? 1.6 : this.absorb > 0 ? 0.5 : 0.9, this.reflect > 0 ? 0.3 : this.absorb > 0 ? 2.2 : 1.6);
    if (this.hover > 0 && this.alive) {
      if (!this.hoverMesh) {
        const g = new THREE.Group();
        const deck = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.1, 0.5), new THREE.MeshStandardMaterial({ color: 0x1a1a2a, metalness: 0.6, roughness: 0.3 }));
        const glow = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.04, 0.42), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.4, 2.4, 2.8), toneMapped: false }));
        glow.position.y = -0.07; g.add(deck, glow); g.position.y = -0.04;
        this.hoverMesh = g; this.model.root.add(g);
      }
      this.hoverMesh.visible = true;
    } else if (this.hoverMesh) this.hoverMesh.visible = false;
    (this.shieldMesh.material as THREE.ShaderMaterial).uniforms.uT.value = now;
    m.setOpacity(this.invisible > 0 && this.alive ? 0.28 : 1);
    let a: Parameters<CharacterModel['setAnim']>[0] = 'idle';
    let face: Parameters<CharacterModel['setFace']>[0] = this.hp < 30 ? 'sad' : 'idle';
    const sp = Math.abs(this.vx);
    if (!this.alive) { a = this.state === 'drowned' ? 'drown' : 'dead'; face = 'dizzy'; }
    else if (this.wallClimb && this.state === 'normal') a = 'climb';
    else switch (this.state) {
      case 'victory': a = 'victory'; face = 'happy'; break;
      case 'defeat': a = 'defeat'; face = 'sad'; break;
      case 'climb': a = 'climb'; break;
      case 'hang': a = 'hang'; face = 'scared'; break;
      case 'rope': a = 'swing'; face = 'happy'; break;
      case 'tumble': a = 'tumble'; face = 'dizzy'; break;
      case 'down': a = 'down'; face = 'dizzy'; break;
      case 'getup': a = 'getup'; face = 'hurt'; break;
      case 'slide': a = 'slide'; face = 'happy'; break;
      default:
        if (this.inWater && !this.onGround) { a = 'swim'; face = 'scared'; }
        else if (!this.onGround) {
          if (this.thrusting) { a = 'fly'; face = 'happy'; }
          else if (this.chute) { a = 'chute'; face = 'smug'; }
          else if (this.flipT > 0) { a = 'flip'; face = 'happy'; }
          else if (this.vy < -10) { a = 'fall'; face = 'scared'; }
          else { a = 'jump'; face = 'surprised'; }
        } else if (this.crouch) a = 'crouch';
        else if (this.aiming && sp < 0.6) { a = 'aim'; face = 'focus'; }
        else if (sp > 5.5) a = 'run';
        else if (sp > 0.4) a = 'walk';
    }
    if (this.hurtT > 0 && this.alive && this.state === 'normal') face = 'hurt';
    m.setAnim(a);
    if (m.face !== face) m.setFace(face);
    m.update(dt, sp, this.vy);
  }
}
