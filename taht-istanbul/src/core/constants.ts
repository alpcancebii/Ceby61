// Global world constants. 1 world unit ~ 0.6 m; characters are ~1.7 units tall.
export const CELL = 0.25;           // terrain cell size (world units)
export const GRID_W = 1200;         // cells -> 300 units wide
export const GRID_H = 380;          // cells -> 95 units tall
export const WORLD_W = GRID_W * CELL;
export const WORLD_H = GRID_H * CELL;
export const DEPTH = 3.2;           // terrain extrusion depth (z from -DEPTH/2 .. +DEPTH/2)
export const CHUNK = 32;            // cells per render chunk side
export const GRAVITY = 26;          // units/s^2
export const FIXED_DT = 1 / 60;
export const SEA_LEVEL = 5.5;       // initial water height (units)
export const WATER_MAX = 74;        // highest playable water level after sudden death

export enum Mat {
  Empty = 0,
  Rock = 1,
  Bedrock = 2,
  Brick = 3,
  Plaster = 4,
  Stone = 5,
  Concrete = 6,
  Wood = 7,
  Metal = 8,
  Tile = 9,
  Asphalt = 10,
  Ice = 11,
  Stair = 12, // one-way: solid only from above (characters pass through from below/side)
}
export const MAT_COUNT = 13;

/** 0 = soft, 1 = indestructible. Explosion radius is scaled by (1-hardness) for each cell. */
export const MAT_HARDNESS: number[] = [0, 0.15, 1, 0.2, 0.1, 0.3, 0.35, 0.05, 0.55, 0.1, 0.25, 0.05, 0.05];

/** Building plaster palette (index stored in tint grid). Reference: pastel Istanbul facades. */
export const TINTS: [number, number, number][] = [
  [1, 1, 1],          // 0 neutral
  [0.95, 0.74, 0.32], // 1 ochre yellow
  [0.93, 0.56, 0.6],  // 2 rose pink
  [0.86, 0.36, 0.33], // 3 brick red
  [0.52, 0.72, 0.48], // 4 sage green
  [0.66, 0.58, 0.82], // 5 lavender
  [0.55, 0.7, 0.86],  // 6 powder blue
  [0.92, 0.86, 0.74], // 7 cream
  [0.75, 0.75, 0.78], // 8 grey
];
