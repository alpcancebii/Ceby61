import * as THREE from 'three';
import { WORLD_W, WORLD_H, DEPTH } from '../core/constants';
import { clamp, damp } from '../core/rng';

/**
 * 2.5D follow camera: perspective, slightly elevated, looking along -Z.
 * Supports follow targets, manual pan/zoom (pinch/wheel), whole-map overview,
 * shake and smooth transitions. It never moves behind the facade plane.
 */
export class CameraRig {
  readonly cam: THREE.PerspectiveCamera;
  x = WORLD_W / 2; y = 30;
  dist = 34;               // distance from the z=0 plane
  tx = this.x; ty = this.y; tdist = 34;
  minDist = 12; maxDist = 160;
  manualUntil = 0;         // time until manual control expires
  manual = false;
  overview = false;
  private shakeAmt = 0;
  private shakeT = 0;
  private time = 0;
  followX = 0; followY = 0; followActive = false;

  constructor(aspect: number) {
    this.cam = new THREE.PerspectiveCamera(36, aspect, 0.5, 2000);
  }

  /** Visible half-extents at the playfield plane. */
  halfExtents(dist = this.dist): [number, number] {
    const hh = Math.tan(THREE.MathUtils.degToRad(this.cam.fov / 2)) * dist;
    return [hh * this.cam.aspect, hh];
  }

  follow(x: number, y: number) { this.followX = x; this.followY = y; this.followActive = true; }
  pan(dxPx: number, dyPx: number, viewH: number) {
    const [, hh] = this.halfExtents();
    const k = (hh * 2) / viewH;
    this.tx -= dxPx * k; this.ty += dyPx * k;
    this.x = this.tx; this.y = this.ty;
    this.manual = true; this.overview = false;
  }
  zoomBy(f: number) {
    this.tdist = clamp(this.tdist * f, this.minDist, this.maxDist);
    this.overview = false;
  }
  setOverview(on: boolean) {
    this.overview = on;
    if (on) this.manual = false;
  }
  recenter() { this.manual = false; this.overview = false; this.tdist = Math.min(this.tdist, 40); }
  shake(a: number) { this.shakeAmt = Math.min(1.6, this.shakeAmt + a); }

  overviewDist() {
    const fovT = Math.tan(THREE.MathUtils.degToRad(this.cam.fov / 2));
    return Math.max((WORLD_W * 0.52) / (fovT * this.cam.aspect), (WORLD_H * 0.52) / fovT);
  }

  update(dt: number, allowShake = true) {
    this.time += dt;
    if (this.overview) {
      this.tx = WORLD_W / 2; this.ty = WORLD_H * 0.48; this.tdist = this.overviewDist();
    } else if (!this.manual && this.followActive) {
      this.tx = this.followX; this.ty = this.followY + 1.5;
    }
    const k = this.overview ? 3 : this.manual ? 30 : 5;
    this.x = damp(this.x, this.tx, k, dt);
    this.y = damp(this.y, this.ty, k, dt);
    this.dist = damp(this.dist, this.tdist, 6, dt);
    // clamp so we do not look far outside the world
    const [hw, hh] = this.halfExtents();
    const mx = Math.max(0, WORLD_W / 2 - hw + 20), my0 = Math.min(hh - 4, WORLD_H / 2), my1 = Math.max(my0, WORLD_H + 6 - hh);
    this.x = clamp(this.x, WORLD_W / 2 - mx, WORLD_W / 2 + mx);
    this.y = clamp(this.y, my0, my1);
    if (this.manual) { this.tx = clamp(this.tx, WORLD_W / 2 - mx, WORLD_W / 2 + mx); this.ty = clamp(this.ty, my0, my1); }
    let sx = 0, sy = 0;
    if (this.shakeAmt > 0.001 && allowShake) {
      this.shakeT += dt * 40;
      sx = (Math.sin(this.shakeT * 1.3) + Math.sin(this.shakeT * 2.7)) * 0.25 * this.shakeAmt;
      sy = (Math.cos(this.shakeT * 1.7) + Math.sin(this.shakeT * 3.1)) * 0.25 * this.shakeAmt;
    }
    this.shakeAmt *= Math.exp(-dt * 5);
    // slightly elevated viewpoint (shows floor tops and depth), never inside the facade
    const d = Math.max(this.dist, DEPTH / 2 + 4);
    const lift = d * 0.13;
    this.cam.position.set(this.x + sx, this.y + lift + sy, d + DEPTH / 2);
    this.cam.lookAt(this.x + sx * 0.5, this.y + sy * 0.5, 0);
    this.cam.far = d + 1500;
    this.cam.updateProjectionMatrix();
  }

  /** Screen (px) -> world on the z=0 gameplay plane. */
  screenToWorld(px: number, py: number, w: number, h: number): [number, number] {
    const v = new THREE.Vector3((px / w) * 2 - 1, -(py / h) * 2 + 1, 0.5).unproject(this.cam);
    const dir = v.sub(this.cam.position).normalize();
    const t = -this.cam.position.z / dir.z;
    return [this.cam.position.x + dir.x * t, this.cam.position.y + dir.y * t];
  }
  worldToScreen(x: number, y: number, z: number, w: number, h: number): [number, number, boolean] {
    const v = new THREE.Vector3(x, y, z).project(this.cam);
    return [(v.x * 0.5 + 0.5) * w, (-v.y * 0.5 + 0.5) * h, v.z < 1];
  }
}
