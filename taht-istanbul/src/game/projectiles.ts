import * as THREE from 'three';
import type { Fighter } from './fighter';

export interface Projectile {
  kind: string;
  x: number; y: number; vx: number; vy: number;
  r: number;
  owner: Fighter | null;
  age: number;
  fuse: number;          // seconds until auto-detonation (-1: none)
  bounce: number;        // 0 explode on contact; >0 restitution
  windK: number; gravK: number;
  hitFighters: boolean;
  obj: THREE.Object3D;
  dead: boolean;
  trail?: 'fire' | 'energy' | 'smoke' | 'cash' | 'none';
  spin?: number;
  onExplode: (p: Projectile) => void;
  onTick?: (p: Projectile, dt: number) => boolean;
  data?: any;
}

export interface Effect {
  t: number; dur: number;
  update: (e: Effect, dt: number) => void;
  end?: (e: Effect) => void;
  focus?: () => [number, number];
  obj?: THREE.Object3D;
  blocking?: boolean;
  data?: any;
}
