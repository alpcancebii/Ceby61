import * as THREE from 'three';
import { WORLD_W } from '../core/constants';

/**
 * Bosphorus water. One wide animated surface (also the backdrop sea) plus a
 * translucent cross-section in front of the playfield. Its level is driven by
 * the sudden-death timer, never by turns.
 */
export class Water {
  readonly group = new THREE.Group();
  level: number;
  private surf: THREE.Mesh;
  private front: THREE.Mesh;
  private uniforms = {
    uTime: { value: 0 }, uLevel: { value: 0 }, uCam: { value: new THREE.Vector3() },
    uSky: { value: new THREE.Color(0.85, 0.45, 0.6) }, uTense: { value: 0 },
  };
  constructor(level: number, private frontZ = 7) {
    this.level = level;
    const W = WORLD_W + 1600;
    // top surface: from far background to just in front of the playfield
    const sg = new THREE.PlaneGeometry(W, 900, 220, 60);
    sg.rotateX(-Math.PI / 2);
    sg.translate(WORLD_W / 2, 0, -450 + frontZ);
    const common = `
      uniform float uTime; uniform float uLevel; uniform vec3 uCam; uniform vec3 uSky; uniform float uTense;
      float wave(vec2 p){
        return sin(p.x*0.35+uTime*1.6)*0.22 + sin(p.x*0.9-uTime*2.3+p.y*0.4)*0.09 + sin((p.x+p.y)*0.18+uTime*0.9)*0.3;
      }`;
    const surfMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: true,
      uniforms: this.uniforms,
      vertexShader: common + `
        varying vec3 vW; varying float vH;
        void main(){
          vec3 p = position;
          float near = smoothstep(-160.0, 0.0, p.z);
          float h = wave(p.xz) * (0.35 + near*0.9) * (1.0 + uTense*0.6);
          p.y = uLevel + h;
          vH = h;
          vec4 w = modelMatrix*vec4(p,1.0); vW = w.xyz;
          gl_Position = projectionMatrix*viewMatrix*w;
        }`,
      fragmentShader: common + `
        varying vec3 vW; varying float vH;
        float hsh(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
        float nz(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),f.x),f.y); }
        void main(){
          vec3 V = normalize(uCam - vW);
          float e = 0.6;
          vec3 N = normalize(vec3(-(wave(vW.xz+vec2(e,0.0))-wave(vW.xz-vec2(e,0.0))), 2.0*e, -(wave(vW.xz+vec2(0.0,e))-wave(vW.xz-vec2(0.0,e)))));
          N = normalize(N + vec3(nz(vW.xz*0.8+uTime)*0.2-0.1, 0.0, nz(vW.xz*0.8-uTime)*0.2-0.1));
          float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
          float dist = length(uCam.xz - vW.xz);
          vec3 shallow = vec3(0.06, 0.62, 0.62);
          vec3 deep = vec3(0.05, 0.25, 0.40);
          vec3 far = vec3(0.16, 0.12, 0.30);
          vec3 c = mix(shallow, deep, smoothstep(0.0, 60.0, -vW.z));
          c = mix(c, far, smoothstep(40.0, 260.0, -vW.z));
          c = mix(c, uSky, fres*0.35);
          // sun glitter (sun is behind, slightly right)
          vec3 L = normalize(vec3(0.25, 0.25, -1.0));
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), 600.0);
          c += vec3(1.0, 0.7, 0.5) * spec * 0.9 * smoothstep(-20.0, -120.0, vW.z);
          // city-light shimmer far away
          float sh = step(0.985, hsh(floor(vW.xz*vec2(0.6,0.08)+vec2(floor(uTime*3.0),0.0)))) * smoothstep(30.0, 200.0, -vW.z);
          c += vec3(1.0,0.75,0.4) * sh * 1.2;
          // foam on crests and near the front edge
          float foam = smoothstep(0.36, 0.55, vH + nz(vW.xz*1.5+uTime*0.6)*0.25) * smoothstep(-60.0, -5.0, vW.z);
          foam += smoothstep(${(frontZ - 0.8).toFixed(1)}, ${frontZ.toFixed(1)}, vW.z) * (0.3 + 0.7*nz(vW.xz*3.0 + uTime));
          c = mix(c, vec3(0.95, 1.0, 1.0), clamp(foam, 0.0, 1.0) * 0.8);
          c = mix(c, c*vec3(1.1,0.6,0.6), uTense*0.15);
          gl_FragColor = vec4(c, 0.93);
        }`,
    });
    this.surf = new THREE.Mesh(sg, surfMat);
    this.surf.frustumCulled = false;
    this.surf.renderOrder = 5;
    this.group.add(this.surf);

    // front cross-section (looks like the reference foreground sea)
    const fg = new THREE.PlaneGeometry(W, 1, 300, 1);
    fg.translate(WORLD_W / 2, -0.5, frontZ);
    const frontMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: this.uniforms,
      vertexShader: common + `
        varying vec3 vW; varying float vTop;
        void main(){
          vec3 p = position;
          vTop = step(-0.01, p.y);
          if (vTop > 0.5) p.y = uLevel + wave(vec2(p.x, p.z)) * 1.25 * (1.0 + uTense*0.6);
          else p.y = -300.0;
          vec4 w = modelMatrix*vec4(p,1.0); vW = w.xyz;
          gl_Position = projectionMatrix*viewMatrix*w;
        }`,
      fragmentShader: common + `
        varying vec3 vW;
        void main(){
          float d = uLevel - vW.y;
          vec3 top = vec3(0.10, 0.70, 0.68);
          vec3 bot = vec3(0.02, 0.18, 0.30);
          vec3 c = mix(top, bot, smoothstep(0.0, 14.0, d));
          float caust = sin(vW.x*1.3 + uTime*2.0 + sin(vW.y*2.0+uTime))*0.5+0.5;
          c += vec3(0.1,0.25,0.25) * caust * smoothstep(6.0, 0.0, d) * 0.5;
          float edge = smoothstep(0.5, 0.0, d);
          c = mix(c, vec3(0.85,1.0,1.0), edge*0.7);
          float a = mix(0.62, 0.92, smoothstep(0.0, 12.0, d));
          gl_FragColor = vec4(c, a);
        }`,
    });
    this.front = new THREE.Mesh(fg, frontMat);
    this.front.frustumCulled = false;
    this.front.renderOrder = 6;
    this.group.add(this.front);
  }
  setTense(v: number) { this.uniforms.uTense.value = v; }
  update(dt: number, cam: THREE.Camera) {
    this.uniforms.uTime.value += dt;
    this.uniforms.uLevel.value = this.level;
    this.uniforms.uCam.value.copy(cam.position);
  }
}
