// Материалы «живой» стороны: летний вечер в казахской степи.
import * as THREE from 'three'

export const CLOCK = { value: 0 }

const NOISE = /* glsl */ `
float mHash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float mNoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mHash(i), mHash(i + vec2(1,0)), f.x), mix(mHash(i + vec2(0,1)), mHash(i + vec2(1,1)), f.x), f.y);
}`

const std = (color, roughness = 0.82, metalness = 0, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra })

const glow = (color, intensity) =>
  new THREE.MeshStandardMaterial({ color: '#1a120a', emissive: color, emissiveIntensity: intensity, roughness: 0.6 })

// пласт на срезе: слоистость, зерно и камешки в мировых координатах
function rock(a, b, { grain = 3.4, stripes = 3.2, pebbles = 0, rough = 0.95, glint = 0 } = {}) {
  const mat = std('#ffffff', rough, 0, { side: THREE.DoubleSide })
  const ca = new THREE.Color(a), cb = new THREE.Color(b)
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uA = { value: ca }
    sh.uniforms.uB = { value: cb }
    sh.uniforms.uK = { value: new THREE.Vector4(grain, stripes, pebbles, glint) }
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vRock;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvRock = (modelMatrix * vec4(transformed, 1.0)).xyz;')
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform vec3 uA, uB;\nuniform vec4 uK;\nvarying vec3 vRock;\n${NOISE}`)
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        {
          vec2 p = vec2(vRock.x + vRock.z, vRock.y);
          float band = mNoise(vec2(p.x * 0.22, p.y * uK.y + mNoise(p * 0.35) * 1.8));
          float grain = mNoise(p * uK.x * 2.0) * 0.6 + mNoise(p * uK.x * 5.2) * 0.4;
          vec3 c = mix(uA, uB, smoothstep(0.28, 0.72, band));
          c *= 0.82 + grain * 0.36;
          if (uK.z > 0.0) {
            vec2 cell = floor(p * 2.6), f = fract(p * 2.6) - 0.5;
            float h = mHash(cell);
            float d = length(f - (vec2(mHash(cell + 3.7), mHash(cell + 9.1)) - 0.5) * 0.5);
            float s = step(1.0 - uK.z, h) * smoothstep(0.3, 0.2, d);
            c = mix(c, c * (0.62 + mHash(cell + 1.3) * 0.95), s);
          }
          diffuseColor.rgb = c;
        }`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        if (uK.w > 0.0) {
          vec2 p = vec2(vRock.x + vRock.z, vRock.y) * 7.0;
          float h = mHash(floor(p));
          totalEmissiveRadiance += vec3(1.0, 0.72, 0.32) * step(1.0 - uK.w, h) * smoothstep(0.45, 0.1, length(fract(p) - 0.5)) * 1.6;
        }`,
      )
  }
  mat.customProgramCacheKey = () => 'rock'
  return mat
}

export function strataMaterial(name) {
  const m = {
    soil: () => rock('#3a2416', '#58381f', { grain: 4.5, pebbles: 0.14 }),
    clay: () => rock('#b57a43', '#d29a5c', { grain: 2.6, stripes: 4.4 }),
    aquifer: () => rock('#4d93a0', '#a9c3a4', { grain: 4.2, stripes: 2.4, pebbles: 0.3, rough: 0.45 }),
    sandstone: () => rock('#a8553a', '#cb8452', { grain: 3.2, stripes: 5.2, pebbles: 0.08 }),
    coal: () => rock('#0d0c0e', '#2b282c', { grain: 3.0, stripes: 6.5, rough: 0.34, glint: 0.012 }),
    limestone: () => rock('#a99d86', '#d3c7ad', { grain: 2.2, stripes: 2.8, pebbles: 0.2 }),
    bedrock: () => rock('#4b414b', '#6f5e62', { grain: 3.4, stripes: 1.2, pebbles: 0.45 }),
    ore: () => rock('#8a3d22', '#d8893a', { grain: 4.0, stripes: 3.0, pebbles: 0.4, rough: 0.35, glint: 0.07 }),
    granite: () => rock('#5d544e', '#8d8379', { grain: 3.0, stripes: 0.8, pebbles: 0.34 }),
    shale: () => rock('#343c47', '#57626b', { grain: 2.4, stripes: 7.5, rough: 0.8 }),
    oil: () => rock('#050407', '#221a12', { grain: 1.4, stripes: 1.8, rough: 0.14 }),
    gas: () => rock('#c9a45a', '#ecd592', { grain: 5.0, stripes: 2.2, pebbles: 0.24, rough: 0.4 }),
  }
  return m[name]()
}

// вода с живой рябью
export function waterMaterial() {
  const mat = new THREE.MeshStandardMaterial({ color: '#1f7384', roughness: 0.1, metalness: 0.22, envMapIntensity: 1.9, side: THREE.DoubleSide })
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uClock = CLOCK
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWater;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvWater = (modelMatrix * vec4(transformed, 1.0)).xyz;')
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform float uClock;\nvarying vec3 vWater;\n${NOISE}`)
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        {
          vec2 p = vWater.xz * 2.1;
          float t = uClock * 0.55;
          float e = 0.09;
          #define W(q) (mNoise((q) + vec2(t, t * 0.7)) + mNoise((q) * 2.3 - vec2(t * 1.3, -t)) * 0.5)
          vec3 wn = vec3(W(p) - W(p + vec2(e, 0.0)), 0.0, W(p) - W(p + vec2(0.0, e)));
          normal = normalize(normal + (viewMatrix * vec4(wn.x, 0.0, wn.z, 0.0)).xyz * 1.25);
        }`,
      )
  }
  mat.customProgramCacheKey = () => 'water'
  return mat
}

// пена и струи: водосброс и водопад с края макета
export function foamMaterial(speed = 2.2, alpha = 0.92) {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
    uniforms: { uClock: CLOCK, uK: { value: new THREE.Vector2(speed, alpha) } },
    clipping: true,
    vertexShader: `
      #include <clipping_planes_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <clipping_planes_vertex>
      }`,
    fragmentShader: /* glsl */ `
      #include <clipping_planes_pars_fragment>
      uniform float uClock; uniform vec2 uK; varying vec2 vUv;
      ${NOISE}
      void main() {
        #include <clipping_planes_fragment>
        float flow = vUv.y * 9.0 + uClock * uK.x * 3.0;
        float n = mNoise(vec2(vUv.x * 14.0, flow)) * 0.6 + mNoise(vec2(vUv.x * 31.0, flow * 1.9)) * 0.4;
        vec3 c = mix(vec3(0.22, 0.52, 0.62), vec3(1.25, 1.32, 1.38), smoothstep(0.38, 0.78, n));
        float edge = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
        float a = uK.y * edge * (0.62 + 0.38 * n) * smoothstep(0.0, 0.42, vUv.y);
        gl_FragColor = vec4(c, a);
      }`,
  })
}

export function makeMaterials() {
  const DS = THREE.DoubleSide
  return {
    concrete: std('#d9cfbd', 0.86),
    concreteDark: std('#9a9186', 0.9),
    asphalt: std('#575559', 0.8),
    white: std('#f1ede4', 0.48),
    felt: std('#f3ead8', 0.92),
    feltShade: std('#d9cbb2', 0.95),
    ornament: std('#a8372b', 0.7),
    door: std('#8a4a22', 0.6),
    steel: std('#aab2bb', 0.38, 0.7),
    steelDark: std('#4a4f57', 0.45, 0.6),
    wire: std('#2c2f35', 0.5, 0.4),
    yellow: std('#eaa820', 0.42, 0.25),
    orange: std('#e0661f', 0.45, 0.15),
    red: std('#b6382b', 0.45, 0.2),
    green: std('#3f7d3a', 0.5, 0.2),
    blue: std('#2d63a6', 0.45, 0.2),
    tyre: std('#1a1b1f', 0.92),
    glassDark: std('#1c2a3a', 0.12, 0.55),
    coal: std('#141215', 0.5, 0.2),
    dirt: std('#8c6844', 0.96),
    straw: std('#d9ae4e', 0.9),
    wood: std('#8f5a30', 0.78),
    woodLight: std('#cfa26a', 0.8),
    trunk: std('#4b3223', 0.95),
    spruce: std('#2b4a2a', 0.9),
    spruceLight: std('#3f6330', 0.9),
    bush: std('#5c7f2d', 0.88),
    bushGold: std('#a58b32', 0.88),
    wool: std('#efe8da', 0.96),
    sheepDark: std('#3a2f29', 0.9),
    horse: std('#7a4424', 0.75),
    horseDark: std('#2c1c14', 0.75),
    wallWhite: std('#eee6d6', 0.8),
    wallOchre: std('#d99a5b', 0.8),
    wallBlue: std('#a8c4d4', 0.75),
    wallBrick: std('#b5583f', 0.82),
    roofRed: std('#9f3b2c', 0.6),
    roofBlue: std('#315f7c', 0.5, 0.25),
    roofDark: std('#4a4650', 0.65),
    gold: std('#e6ae3d', 0.25, 1, { emissive: '#6a3c06', emissiveIntensity: 0.5 }),
    dome: std('#2f8f86', 0.35, 0.35, { side: DS }),
    window: glow('#ffbe62', 1.55),
    lamp: glow('#ffd291', 5),
    turbine: std('#f4f3ef', 0.42, 0.1),
  }
}
