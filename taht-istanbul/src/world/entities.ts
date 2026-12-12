/** Static gameplay zones/objects produced by the map. */
export interface Ladder { x0: number; x1: number; y0: number; y1: number }
export interface JumpPad { x: number; y: number; power: number; anchor: [number, number]; alive: boolean; cooldown: number }
export interface MovingPlatform {
  ax: number; ay: number; bx: number; by: number; period: number; phase: number;
  w: number; h: number; x: number; y: number; vx: number; vy: number; kind: 'elevator' | 'crane' | 'barge';
}
export interface CrateSpot { x: number; y: number }
export interface SpawnSpot { x: number; y: number; zone: number }
export interface MapData {
  name: string;
  ladders: Ladder[];
  pads: JumpPad[];
  platforms: MovingPlatform[];
  crates: CrateSpot[];
  spawns: SpawnSpot[];
  /** Water level keyframes (seconds since sudden death start -> level). */
  waterKeys: [number, number][];
}
