import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { settings } from '../core/settings';

/** WebGL renderer with quality tiers, bloom, shadows and dynamic resolution. */
export class Renderer {
  readonly gl: THREE.WebGLRenderer;
  composer: EffectComposer | null = null;
  private bloom: UnrealBloomPass | null = null;
  private renderPass: RenderPass | null = null;
  scale = 1;
  private maxScale = 1;
  private frameTimes: number[] = [];
  private lastAdjust = 0;

  constructor(readonly canvas: HTMLCanvasElement) {
    this.gl = new THREE.WebGLRenderer({ canvas, antialias: settings.quality >= 2, powerPreference: 'high-performance', alpha: false, stencil: false });
    this.gl.outputColorSpace = THREE.SRGBColorSpace;
    this.gl.toneMapping = THREE.ACESFilmicToneMapping;
    this.gl.toneMappingExposure = 0.95;
    this.gl.shadowMap.enabled = settings.quality >= 1;
    this.gl.shadowMap.type = settings.quality >= 2 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
    this.applyQuality();
  }

  applyQuality() {
    const dpr = window.devicePixelRatio || 1;
    const caps = [1, 1.5, 2, 2.5];
    this.maxScale = Math.min(dpr, caps[settings.quality]);
    if (settings.quality === 0) this.maxScale = Math.min(dpr, 0.85);
    this.scale = this.maxScale;
    this.gl.shadowMap.enabled = settings.quality >= 1;
    this.resize();
  }

  setupComposer(scene: THREE.Scene, camera: THREE.Camera) {
    this.composer?.dispose();
    this.composer = null; this.bloom = null;
    if (settings.quality < 2) return;
    const size = this.gl.getSize(new THREE.Vector2());
    this.composer = new EffectComposer(this.gl);
    this.renderPass = new RenderPass(scene, camera);
    this.composer.addPass(this.renderPass);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), settings.quality >= 3 ? 0.55 : 0.45, 0.45, 0.92);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    this.composer.setPixelRatio(this.scale);
    this.composer.setSize(size.x, size.y);
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.gl.setPixelRatio(this.scale);
    this.gl.setSize(w, h, false);
    if (this.composer) { this.composer.setPixelRatio(this.scale); this.composer.setSize(w, h); }
  }

  /** Dynamic resolution: lower pixel ratio when frames are slow, raise it again when there is headroom. */
  trackFrame(ms: number, now: number) {
    if (!settings.dynamicRes) return;
    this.frameTimes.push(ms);
    if (this.frameTimes.length > 40) this.frameTimes.shift();
    if (now - this.lastAdjust < 1500 || this.frameTimes.length < 40) return;
    const avg = this.frameTimes.reduce((a, b) => a + b, 0) / this.frameTimes.length;
    const target = 1000 / settings.fps;
    let ns = this.scale;
    if (avg > target * 1.25) ns = Math.max(0.5, this.scale * 0.85);
    else if (avg < target * 0.8 && this.scale < this.maxScale) ns = Math.min(this.maxScale, this.scale * 1.1);
    if (Math.abs(ns - this.scale) > 0.02) { this.scale = ns; this.resize(); this.lastAdjust = now; this.frameTimes.length = 0; }
  }

  render(scene: THREE.Scene, camera: THREE.Camera) {
    if (this.composer) {
      if (this.renderPass) { this.renderPass.scene = scene; this.renderPass.camera = camera; }
      this.composer.render();
    } else this.gl.render(scene, camera);
  }
}

/** Sunset key light + sky fill, with a shadow frustum that follows the camera view. */
export class SceneLights {
  readonly sun: THREE.DirectionalLight;
  readonly hemi: THREE.HemisphereLight;
  readonly rim: THREE.DirectionalLight;
  constructor(scene: THREE.Scene) {
    this.hemi = new THREE.HemisphereLight(0x8a78d0, 0x3a2838, 1.1);
    scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xffb890, 2.0);
    this.sun.position.set(-30, 60, 50);
    this.sun.castShadow = settings.quality >= 1;
    const sm = [512, 1024, 2048, 4096][settings.quality];
    this.sun.shadow.mapSize.set(sm, sm);
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.03;
    scene.add(this.sun, this.sun.target);
    this.rim = new THREE.DirectionalLight(0xff70a0, 0.9);
    this.rim.position.set(40, 20, -40);
    scene.add(this.rim);
  }
  /** Re-tints the lights for a map's time of day. */
  setSky(sky: string) {
    const P: Record<string, [number, number, number, number, number, number, number]> = {
      // hemi sky, hemi ground, hemi int, sun colour, sun int, rim colour, rim int
      sunset: [0x8a78d0, 0x3a2838, 1.1, 0xffb890, 2.0, 0xff70a0, 0.9],
      day: [0xb8d4ff, 0x6a5a48, 1.35, 0xfff2dc, 2.3, 0x9ad0ff, 0.5],
      night: [0x4a5aa0, 0x1a1428, 0.75, 0x8aa0ff, 0.9, 0xff40c0, 0.9],
      dawn: [0xa0a8e0, 0x4a3a40, 1.15, 0xffd0a8, 1.8, 0xffa0b0, 0.6],
      storm: [0x8a929e, 0x3a3a40, 1.0, 0xc8ccd8, 1.2, 0x8090a0, 0.4],
    };
    const v = P[sky] ?? P.sunset;
    this.hemi.color.setHex(v[0]); this.hemi.groundColor.setHex(v[1]); this.hemi.intensity = v[2];
    this.sun.color.setHex(v[3]); this.sun.intensity = v[4];
    this.rim.color.setHex(v[5]); this.rim.intensity = v[6];
  }
  follow(x: number, y: number, halfW: number, halfH: number) {
    const s = this.sun;
    s.target.position.set(x, y, 0);
    s.position.set(x - 30, y + 55, 55);
    const c = s.shadow.camera;
    const r = Math.max(halfW, halfH) * 1.25 + 4;
    c.left = -r; c.right = r; c.top = r; c.bottom = -r; c.near = 1; c.far = 200;
    c.updateProjectionMatrix();
  }
}
