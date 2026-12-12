import type { Terrain } from '../world/terrain';
import type { MapData, MovingPlatform } from '../world/entities';
import type { Particles } from '../render/particles';
import type { Fighter } from './fighter';

export interface Controls {
  mx: number; my: number; run: boolean;
  jump: boolean;      // edge
  flip: boolean;      // edge
  jet: boolean;       // held
}
export const NO_INPUT: Controls = { mx: 0, my: 0, run: false, jump: false, flip: false, jet: false };

export interface DamageInfo { amount: number; source?: Fighter | null; kind: 'explosion' | 'fall' | 'melee' | 'lightning' | 'water' | 'other'; kx?: number; ky?: number }

/** What the gameplay entities may access. */
export interface GameCtx {
  terrain: Terrain;
  map: MapData;
  particles: Particles;
  waterLevel: number;
  wind: number;
  gravityMul: number;
  time: number;
  unlimitedJet: boolean;
  fighters: Fighter[];
  damage(f: Fighter, info: DamageInfo): void;
  onDrown(f: Fighter): void;
  shake(a: number): void;
  say(f: Fighter, kind: 'start' | 'hit' | 'kill' | 'water' | 'win' | 'lose' | 'friendly', force?: boolean): void;
  platformsAt?: () => MovingPlatform[];
}
