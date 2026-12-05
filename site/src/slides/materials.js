import * as THREE from 'three'
import { CLOCK, foamMaterial, waterMaterial } from '../materials.js'
import { RINGS } from './rings.js'
import { CHANNELS, MORPH_PARS, patchVertex } from './morph.js'
import { gBuffer } from './pipeline.js'

// рассеянный свет гасится запечённой в вершины видимостью неба; glow подсвечивает собственным цветом
function occluded(mat, { glow = 0, rings = false, channels = null } = {}) {
  if (rings) mat.defines = { ...mat.defines, USE_UV: '' }
  mat.onBeforeCompile = (sh) => {
    if (channels) patchVertex(sh, channels)
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aAO;\nvarying float vAO;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvAO = aAO;')
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying float vAO;${rings ? RINGS : ''}`)
      .replace(
        '#include <aomap_fragment>',
        `#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= vAO * vAO * 0.35 + vAO * 0.65;
        reflectedLight.indirectSpecular *= vAO * vAO;
        reflectedLight.directDiffuse *= mix(1.0, vAO, 0.3);`,
      )
    if (rings) sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= sawnWood(vUv);')
    if (glow) sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb * ${glow.toFixed(3)} * (0.45 + 0.55 * vAO);`)
  }
  mat.customProgramCacheKey = () => `occluded-${glow}-${rings}-${!!channels}`
  return mat
}

const basic = (o, channels) => {
  const m = new THREE.MeshBasicMaterial(o)
  if (channels) {
    m.onBeforeCompile = (sh) => patchVertex(sh, channels)
    m.customProgramCacheKey = () => `basic-morph-${!!o.side}`
  }
  return m
}

const water = (color, channels) => {
  const m = waterMaterial()
  if (color) Object.assign(m, { roughness: 0.28, metalness: 0.08, envMapIntensity: 1.1 }).color.set(color)
  if (channels) {
    const wave = m.onBeforeCompile
    m.onBeforeCompile = (sh) => {
      patchVertex(sh, channels)
      wave(sh)
    }
    m.customProgramCacheKey = () => 'water-morph'
  }
  return m
}

const foam = (channels) => {
  const m = foamMaterial(1.3, 0.96)
  if (channels) {
    m.uniforms.uCh = channels
    m.vertexShader = m.vertexShader
      .replace('varying vec2 vUv;', `varying vec2 vUv;\n${MORPH_PARS}`)
      .replace('vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);', 'vec3 tp = position, tn = vec3(0.0, 1.0, 0.0);\n        morphIt(tp, tn);\n        vec4 mvPosition = modelViewMatrix * vec4(tp, 1.0);')
  }
  return m
}

const WORLD = /* glsl */ `
attribute vec3 color;
varying vec3 vW, vN, vC;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vC = color;
  gl_Position = projectionMatrix * viewMatrix * w;
}`

const NOISE = /* glsl */ `
float wHash(vec3 p) { return fract(sin(dot(p, vec3(41.3, 289.1, 117.7))) * 43758.5453); }
float wNoise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(wHash(i), wHash(i + vec3(1,0,0)), f.x), mix(wHash(i + vec3(0,1,0)), wHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(wHash(i + vec3(0,0,1)), wHash(i + vec3(1,0,1)), f.x), mix(wHash(i + vec3(0,1,1)), wHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}`

const SUN = 'const vec3 SUN = normalize(vec3(-0.52, 0.72, 0.46));'

// толща капли: дальняя стенка с лучами и бликами со дна
const deepWater = () => new THREE.ShaderMaterial({
  side: THREE.BackSide,
  uniforms: { uClock: CLOCK },
  vertexShader: WORLD,
  fragmentShader: /* glsl */ `
    uniform float uClock;
    varying vec3 vW, vN, vC;
    ${SUN}
    ${NOISE}
    void main() {
      vec3 n = normalize(vN), v = normalize(cameraPosition - vW);
      float facing = abs(dot(n, v));
      float lit = max(dot(-n, SUN), 0.0);
      float t = uClock * 0.32;
      float a = wNoise(vW * 1.25 + vec3(t, 0.0, t * 0.6)), b = wNoise(vW * 1.7 - vec3(t * 0.8, t * 0.4, 0.0));
      float caustic = pow(clamp(1.0 - abs(a + b - 1.0) * 1.6, 0.0, 1.0), 6.0);
      float ray = smoothstep(0.55, 0.85, wNoise(vec3(vW.x * 1.5 + vW.y * 0.45, t * 0.8, vW.z * 0.6)));
      float high = smoothstep(-6.4, -1.0, vW.y);
      vec3 c = vC * (0.72 + 0.55 * lit) * (0.66 + 0.46 * facing);
      c += vec3(0.42, 0.95, 0.9) * caustic * (0.08 + 0.34 * high);
      c += vec3(0.35, 0.85, 0.85) * ray * high * high * 0.2;
      c *= mix(0.78, 1.0, smoothstep(-0.98, -1.7, vW.y));
      gl_FragColor = vec4(c, 1.0);
    }`,
})

// наружная плёнка капли: прозрачная середина, светлый край и блики
const waterSkin = () => new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  uniforms: { uClock: CLOCK },
  vertexShader: WORLD,
  fragmentShader: /* glsl */ `
    uniform float uClock;
    varying vec3 vW, vN, vC;
    ${SUN}
    ${NOISE}
    void main() {
      vec3 n = normalize(vN);
      float t = uClock * 0.4;
      n = normalize(n + (vec3(wNoise(vW * 1.4 + t), wNoise(vW * 1.4 + 7.0 - t), wNoise(vW * 1.4 + 13.0)) - 0.5) * 0.16);
      vec3 v = normalize(cameraPosition - vW), h = normalize(SUN + v), r = reflect(-v, n);
      float fres = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.5);
      float spec = pow(max(dot(n, h), 0.0), 150.0) * 4.0 + pow(max(dot(n, h), 0.0), 26.0) * 0.17;
      float pane = smoothstep(0.935, 0.975, dot(r, normalize(vec3(0.82, 0.2, 0.54)))) * 0.55;
      float sky = smoothstep(0.25, 0.95, r.y) * 0.2;
      float alpha = clamp(0.035 + fres * 0.66 + spec + pane + sky * 0.45, 0.0, 1.0);
      vec3 c = mix(vec3(0.2, 0.66, 0.74), vec3(0.78, 0.97, 1.0), fres);
      c = mix(c, vec3(1.35, 1.42, 1.45), clamp(spec + pane + sky * 0.5, 0.0, 1.0));
      gl_FragColor = vec4(c, alpha);
    }`,
})

function make(name, channels) {
  const std = (o, x) => occluded(new THREE.MeshStandardMaterial({ vertexColors: true, ...o }), { ...x, channels })
  switch (name) {
    case 'matte': return std({ roughness: 0.93 })
    case 'leaf': return std({ roughness: 0.86, side: THREE.DoubleSide })
    case 'rock': return std({ roughness: 0.93, side: THREE.DoubleSide }) // крутые борозды и сколы видны с любой стороны
    case 'metal': return std({ roughness: 0.38, metalness: 0.35 })
    case 'glass': return std({ roughness: 0.08, metalness: 0.7, envMapIntensity: 2.4 })
    case 'rings': return std({ roughness: 0.8 }, { rings: true })
    case 'lit': return std({ roughness: 0.7 }, { glow: 0.34 })
    case 'crystal': return std({ roughness: 0.16, metalness: 0.15, envMapIntensity: 1.8 }, { glow: 0.62 })
    case 'cloud': return std({ roughness: 1 }, { glow: 0.3 })
    case 'mist': return std({ roughness: 1, emissive: '#6f8c94', transparent: true, opacity: 0.58, depthWrite: false })
    case 'dust': return std({ roughness: 1, emissive: '#5a4632', transparent: true, opacity: 0.62, depthWrite: false })
    case 'bell': return std({ roughness: 0.05, metalness: 0.2, envMapIntensity: 2.6, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide })
    case 'cave': return basic({ vertexColors: true, side: THREE.DoubleSide }, channels)
    case 'emit': return basic({ vertexColors: true, color: new THREE.Color(1.8, 1.8, 1.8) }, channels)
    case 'water': return water(null, channels)
    case 'murk': return water('#5d4a26', channels)
    case 'foam': return foam(channels)
    case 'dropIn': return deepWater()
    case 'drop': return waterSkin()
    default: throw new Error(`Нет материала «${name}»`)
  }
}

const shared = new Map()

/** Набор материалов одного объекта: общие для неподвижного и свои для того, что меняется. */
export function createKit() {
  const channels = { value: new Array(CHANNELS).fill(0) }
  const slot = { value: 0 }
  const own = new Map(), drawn = new Map()
  let depth = null
  return {
    channels,
    slot,
    material(name, morph) {
      const store = morph ? own : shared
      if (!store.has(name)) store.set(name, make(name, morph ? channels : null))
      return store.get(name)
    },
    get depth() {
      if (!depth) {
        depth = new THREE.MeshDepthMaterial()
        depth.onBeforeCompile = (sh) => patchVertex(sh, channels)
        depth.customProgramCacheKey = () => 'depth-morph'
      }
      return depth
    },
    // чертёжный проход: брызги и прозрачные плёнки не чертятся
    gbuffer(name, morph) {
      if (['mist', 'dust', 'drop', 'bell'].includes(name)) return null
      const inside = name === 'dropIn'
      const key = `${inside}-${morph}`
      if (!drawn.has(key)) drawn.set(key, gBuffer(inside ? THREE.BackSide : THREE.DoubleSide, slot, morph ? channels : null))
      return drawn.get(key)
    },
  }
}
