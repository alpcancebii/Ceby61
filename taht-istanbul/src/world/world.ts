import * as THREE from 'three';
import { Terrain } from './terrain';
import { TerrainRenderer } from './terrainMesh';
import { Props, LightPool } from './props';
import { defineProps } from './propLibrary';
import { buildGalata } from './galata';
import { Background } from './background';
import { Water } from './water';
import { buildBackdrop } from './backdrop';
import { MapData } from './entities';
import { SEA_LEVEL } from '../core/constants';

/** Everything static-ish about a map: destructible terrain, decorations, backdrop and water. */
export class World {
  readonly terrain = new Terrain();
  readonly props: Props;
  readonly terrainRenderer: TerrainRenderer;
  readonly background: Background;
  readonly water: Water;
  readonly data: MapData;
  readonly lightPool: LightPool;
  readonly group = new THREE.Group();

  constructor(readonly scene: THREE.Scene, quality: number) {
    this.props = new Props(this.terrain);
    defineProps(this.props);
    this.data = buildGalata(this.terrain, this.props);
    this.props.finalize();
    this.terrain.dirty.clear();
    this.terrainRenderer = new TerrainRenderer(this.terrain, quality);
    this.terrainRenderer.update(-1);
    this.background = new Background({ quality });
    this.water = new Water(SEA_LEVEL);
    this.lightPool = new LightPool(scene, this.props, [2, 4, 6, 8][quality]);
    this.group.add(buildBackdrop(16), this.background.group, this.terrainRenderer.group, this.props.group, this.water.group);
    scene.add(this.group);
  }

  update(dt: number, cam: THREE.Camera, fx: number, fy: number) {
    this.terrainRenderer.update(16);
    this.background.update(dt);
    this.water.update(dt, cam);
    this.lightPool.update(dt, fx, fy);
  }

  dispose() {
    this.scene.remove(this.group);
    this.terrainRenderer.dispose();
    this.props.dispose();
    this.group.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) m.geometry?.dispose(); });
  }
}
