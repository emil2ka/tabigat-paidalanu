// Всё, что есть только на «живой» стороне: вечернее небо и дым.
import * as THREE from 'three'
import { rng, canvasTexture } from './kit.js'

export const SUN_DIR = new THREE.Vector3(-0.48, 0.64, 0.6).normalize()

let puffTex
function puff() {
  puffTex ||= canvasTexture(192, 192, (g, s) => {
    const r = rng(7)
    for (let i = 0; i < 42; i++) {
      const x = s / 2 + (r() - 0.5) * s * 0.52
      const y = s / 2 + (r() - 0.5) * s * 0.34
      const rad = s * (0.08 + r() * 0.15)
      const gr = g.createRadialGradient(x, y, 0, x, y, rad)
      gr.addColorStop(0, 'rgba(255,255,255,.34)')
      gr.addColorStop(1, 'rgba(255,255,255,0)')
      g.fillStyle = gr
      g.fillRect(0, 0, s, s)
    }
  })
  return puffTex
}

export function steam(parent, origin, { count = 24, rate = 0.07, size = 1, rise = 5.5, wind = [1.6, -0.4], opacity = 0.42, color = '#e9ddd6' } = {}) {
  const r = rng(Math.round(origin.x * 31 + origin.z * 17) + 99)
  const puffs = []
  for (let i = 0; i < count; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff(), color, transparent: true, depthWrite: false, opacity: 0, rotation: (r() - 0.5) * 0.8 }))
    s.userData.drawHidden = true
    parent.add(s)
    puffs.push({ s, off: (i + r() * 0.6) / count, wob: r() * 6.28 })
  }
  const look = { color: new THREE.Color(color), opacity, size: 1 }
  const tick = (t) => {
    for (const { s, off, wob } of puffs) {
      const p = (t * rate + off) % 1
      s.position.set(
        origin.x + wind[0] * p * p * 3 + Math.sin(wob + p * 7) * 0.22 * p,
        origin.y + rise * p,
        origin.z + wind[1] * p * p * 3,
      )
      const sc = size * look.size * (0.5 + p * 2.6)
      s.scale.set(sc, sc, 1)
      s.material.opacity = look.opacity * Math.min(1, p * 7) * (1 - p) ** 1.2
      s.material.color.copy(look.color)
    }
  }
  tick.look = look
  tick.base = { color: new THREE.Color(color), opacity }
  return tick
}

const SKY = /* glsl */ `
  vec3 skyColor(vec3 d, vec3 sun) {
    vec3 top = vec3(0.06, 0.19, 0.46), mid = vec3(0.27, 0.50, 0.82), hor = vec3(1.18, 0.88, 0.62);
    vec3 c = mix(mix(hor, mid, smoothstep(0.0, 0.2, d.y)), top, smoothstep(0.16, 0.66, d.y));
    c = mix(c, vec3(0.62, 0.60, 0.62), smoothstep(0.0, -0.12, d.y));
    float s = max(dot(d, sun), 0.0);
    return c + vec3(1.5, 0.85, 0.35) * pow(s, 10.0) * 0.35;
  }`

export function skyDome() {
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(460, 48, 32),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: { uSun: { value: SUN_DIR } },
      vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: /* glsl */ `
        uniform vec3 uSun; varying vec3 vP;
        ${SKY}
        float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        void main() {
          vec3 d = normalize(vP);
          vec3 c = skyColor(d, uSun) * 0.84;
          vec2 q = d.xz / (max(d.y, 0.0) + 0.16) * 1.5;
          float w = n(q) * 0.52 + n(q * 2.3 + 5.0) * 0.3 + n(q * 5.1) * 0.18;
          c = mix(c, vec3(1.14, 1.0, 0.9), smoothstep(0.5, 0.84, w) * 0.5 * smoothstep(0.0, 0.1, d.y));
          gl_FragColor = vec4(c, 1.0);
        }`,
    }),
  )
  m.userData.drawHidden = true
  m.renderOrder = -10
  m.frustumCulled = false
  return m
}

export function skyEnvironment(renderer) {
  const scene = new THREE.Scene()
  scene.add(new THREE.Mesh(
    new THREE.SphereGeometry(50, 48, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: { uSun: { value: SUN_DIR } },
      vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: /* glsl */ `
        uniform vec3 uSun; varying vec3 vP;
        ${SKY}
        void main() {
          vec3 d = normalize(vP);
          vec3 c = skyColor(d, uSun) + vec3(9.0, 5.8, 2.8) * pow(max(dot(d, uSun), 0.0), 400.0);
          gl_FragColor = vec4(c, 1.0);
        }`,
    }),
  ))
  const pm = new THREE.PMREMGenerator(renderer)
  const tex = pm.fromScene(scene, 0.015).texture
  pm.dispose()
  return tex
}
