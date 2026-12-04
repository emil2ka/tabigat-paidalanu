// «Бір аумақ — екі болашақ»: одна и та же долина при бездумном и при разумном использовании.
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { Kit, tag, box, cyl, ball, bar, rng, v } from '../kit.js'
import { steam } from '../atmosphere.js'
import { height, pitK, fieldAt, riverInfo, fbm, smooth, DAM, WATER, PIT, PASTURE, FIELDS } from './terrain.js'

const lerp = THREE.MathUtils.lerp
const clearing = (x, z) => {
  const w = (fbm(x * 0.7, z * 0.7) - 0.5) * 2.2
  return Math.max(
    smooth(1.15, 0.75, Math.hypot((x + 22.6 + w) / 6.2, (z - 1.2 + w) / 4.6)),
    smooth(1.15, 0.75, Math.hypot((x + 28.5 - w) / 3.8, (z + 7.4 + w) / 3.2)),
  )
}

// маска угодий: R — лес под вырубку, G — пашня, B — пастбище, A — окрестности карьера
const MX = -40, MZ = -26, MW = 80, MH = 72
function maskTexture() {
  const w = 320, h = 288
  const data = new Uint8Array(w * h * 4)
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const x = MX + ((i + 0.5) / w) * MW, z = MZ + ((j + 0.5) / h) * MH
      const o = (j * w + i) * 4
      data[o] = clearing(x, z) * 255
      const f = fieldAt(x, z)
      data[o + 1] = f ? 255 * smooth(0, 0.35, Math.min(x - f[0], f[1] - x, z - f[2], f[3] - z)) : 0
      const wob = (fbm(x * 0.5 + 7, z * 0.5) - 0.5) * 0.4
      data[o + 2] = f || riverInfo(x, z).d < 2.4 ? 0 : 255 * smooth(1.3, 0.85, Math.hypot((x - PASTURE.x) / PASTURE.rx, (z - PASTURE.z) / PASTURE.rz) + wob)
      data[o + 3] = 255 * smooth(1.55, 1.1, pitK(x, z))
    }
  }
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat)
  t.magFilter = t.minFilter = THREE.LinearFilter
  t.needsUpdate = true
  return t
}

function paintGround(mesh, uniforms) {
  const col = (hex) => ({ value: new THREE.Color(hex) })
  mesh.material.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms, {
      cBare: col('#7d5f3e'), cBare2: col('#4f3a27'), cDry: col('#bfa077'), cGully: col('#5c432c'), cSalt: col('#e4ddcc'),
      cSand: col('#d2b27c'), cDust: col('#9d9288'), cLush: col('#62862c'), cLush2: col('#93a83c'), cGold: col('#dcb24a'), cSoil: col('#6d4a31'),
    })
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vLand; varying float vFlat;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvLand = position; vFlat = normal.y;')
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
      uniform sampler2D tMask; uniform float uBad, uGood;
      uniform vec3 cBare, cBare2, cDry, cGully, cSalt, cSand, cDust, cLush, cLush2, cGold, cSoil;
      varying vec3 vLand; varying float vFlat;
      float sHash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
      float sNoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(sHash(i), sHash(i+vec2(1,0)), f.x), mix(sHash(i+vec2(0,1)), sHash(i+vec2(1,1)), f.x), f.y); }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
      if (uBad > 0.001 || uGood > 0.001) {
        vec2 mu = (vLand.xz - vec2(${MX}.0, ${MZ}.0)) / vec2(${MW}.0, ${MH}.0);
        vec4 mk = (mu.x < 0.0 || mu.x > 1.0 || mu.y < 0.0 || mu.y > 1.0) ? vec4(0.0) : texture2D(tMask, mu);
        float a = sNoise(vLand.xz * 0.9), b = sNoise(vLand.xz * 3.7), c = a * 0.65 + b * 0.35;
        vec3 q = diffuseColor.rgb;
        // нерационально
        q = mix(q, mix(cBare, cBare2, smoothstep(0.35, 0.75, c)), mk.r * uBad);
        float gully = 1.0 - smoothstep(0.02, 0.09, abs(sNoise(vec2(vLand.x * 0.75 + a * 1.6, vLand.z * 0.34)) - 0.5));
        vec3 worn = mix(cDry, cSalt, smoothstep(0.64, 0.8, sNoise(vLand.xz * 0.62 + 11.0)));
        worn = mix(worn * (0.86 + b * 0.28), cGully, gully * 0.9);
        q = mix(q, worn, mk.g * uBad * 0.94);
        q = mix(q, cSand * (0.84 + b * 0.32), mk.b * uBad * smoothstep(0.3, 0.52, c));
        q = mix(q, cDust * (0.9 + b * 0.2), mk.a * uBad * 0.62);
        // рационально
        float strip = fract(vLand.x / 3.6 + 0.13);
        vec3 crop = strip < 0.34 ? cLush2 : strip < 0.67 ? cGold : cSoil;
        crop *= 0.8 + 0.34 * smoothstep(-0.4, 0.8, sin(vLand.z * 8.6));
        q = mix(q, crop, mk.g * uGood * 0.92);
        q = mix(q, mix(cLush, cLush2, c), mk.b * uGood * 0.82);
        q = mix(q, mix(cLush, cLush2, b), mk.r * uGood * 0.72);
        q = mix(q, mix(cLush, cLush2, c), mk.a * uGood * smoothstep(0.8, 0.95, vFlat) * 0.9);
        diffuseColor.rgb = q;
      }`)
  }
  mesh.material.customProgramCacheKey = () => 'ground-scenario'
}

// россыпь одинаковых вещей, которые растут из земли или исчезают
function swarm(parent, geo, mat, list, id) {
  tag(geo, id)
  const m = new THREE.InstancedMesh(geo, mat, list.length)
  m.castShadow = true
  m.receiveShadow = true
  m.frustumCulled = false
  parent.add(m)
  const d = new THREE.Object3D()
  let last = -1
  const set = (k) => {
    if (Math.abs(k - last) < 0.002) return
    last = k
    m.visible = k > 0.01
    list.forEach(([x, y, z, ry, s], i) => {
      const own = THREE.MathUtils.clamp(k * 1.6 - ((i * 0.618) % 1) * 0.6, 0, 1)
      d.position.set(x, y, z)
      d.rotation.set(0, ry, 0)
      d.scale.setScalar(Math.max(0.0001, s * own))
      d.updateMatrix()
      m.setMatrixAt(i, d.matrix)
    })
    m.instanceMatrix.needsUpdate = true
  }
  set(0)
  return set
}

// то, что построено ради природы: выезжает из-под земли
function rising(parent, depth) {
  const g = new THREE.Group()
  parent.add(g)
  const set = (k) => {
    g.visible = k > 0.01
    g.position.y = -(1 - k) * depth
  }
  set(0)
  return { g, set }
}

export function createScenario(land, M, parts) {
  const uniforms = { tMask: { value: maskTexture() }, uBad: { value: 0 }, uGood: { value: 0 } }
  paintGround(parts.ground, uniforms)
  const merge = (list) => mergeGeometries(list.map((g) => (g.index ? g.toNonIndexed() : g)), false)
  const r = rng(515)

  // лес: деревья на расширенной вырубке исчезают, вместо них пни, потом саженцы
  const doomed = parts.forest.trees.map(([mesh, list]) => {
    const at = list.map((p, i) => [i, p]).filter(([, p]) => clearing(p[0], p[2]) > 0.35)
    return { mesh, at }
  })
  const stumpAt = [], sapAt = []
  for (let i = 0; stumpAt.length < 120 && i < 2000; i++) {
    const x = -32 + r() * 17, z = -10 + r() * 16
    if (clearing(x, z) < 0.55 || riverInfo(x, z).d < 1.6 || fieldAt(x, z)) continue
    stumpAt.push([x, height(x, z) + 0.08, z, r() * 6, 0.8 + r() * 0.5])
    sapAt.push([x + 0.35, height(x + 0.35, z + 0.3) - 0.03, z + 0.3, r() * 6, 0.45 + r() * 0.3])
  }
  const stumps = swarm(land, cyl(0.12, 0.15, 0.2, 0, 0, 0, 9), M.woodLight, stumpAt, 62)
  const young = merge([new THREE.ConeGeometry(0.34, 0.8, 7).translate(0, 0.55, 0), new THREE.ConeGeometry(0.22, 0.6, 7).translate(0, 0.98, 0)])
  const saplings = swarm(land, young, M.spruceLight, sapAt, 60)
  const fell = new THREE.Object3D()
  let felled = -1
  const forestState = (k) => {
    if (Math.abs(k - felled) < 0.002) return
    felled = k
    for (const { mesh, at } of doomed) {
      for (const [i, [x, y, z, ry, s]] of at) {
        const own = THREE.MathUtils.clamp(k * 1.7 - ((i * 0.618) % 1) * 0.7, 0, 1)
        fell.position.set(x, y, z)
        fell.rotation.set(0, ry, 0)
        fell.scale.setScalar(Math.max(0.0001, s * (1 - own)))
        fell.updateMatrix()
        mesh.setMatrixAt(i, fell.matrix)
      }
      mesh.instanceMatrix.needsUpdate = true
    }
  }

  // перевыпас: стада становится слишком много
  const crowd = []
  for (let i = 0; i < 90; i++) {
    const x = PASTURE.x + (r() - 0.5) * 13, z = PASTURE.z + (r() - 0.5) * 11
    if (riverInfo(x, z).d < 2.2 || fieldAt(x, z) || Math.hypot(x - 3.9, z - 1.5) < 2.1) continue
    crowd.push([x, height(x, z), z, r() * 6.28, 0.9 + r() * 0.25])
  }
  const woolGeo = ball(0.2, 0, 0.27, 0, 10, 8)
  woolGeo.scale(1, 1, 1.3)
  const extraWool = swarm(land, woolGeo, M.wool, crowd, 51)
  const extraHeads = swarm(land, ball(0.095, 0, 0.35, 0.3, 8, 6), M.sheepDark, crowd, 51)

  // свалка у города
  const junk = []
  for (let i = 0; i < 150; i++) {
    const a = r() * 6.28, d = Math.sqrt(r()) * 2.4
    const x = 29 + Math.cos(a) * d, z = -3.9 + Math.sin(a) * d * 0.7
    junk.push([x, height(x, z) + 0.1 + (2.4 - d) * 0.18 * r(), z, r() * 6, 0.6 + r() * 0.9])
  }
  const trashA = swarm(land, box(0.34, 0.2, 0.28), M.concreteDark, junk.filter((_, i) => i % 3 === 0), 70)
  const trashB = swarm(land, box(0.28, 0.16, 0.3), M.wallBrick, junk.filter((_, i) => i % 3 === 1), 70)
  const trashC = swarm(land, ball(0.17, 0, 0, 0, 7, 5), M.glassDark, junk.filter((_, i) => i % 3 === 2), 70)

  // солнечная станция на месте свалки
  const solar = rising(land, 1.6)
  const panels = new Kit(solar.g, 93)
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 6; col++) {
      const x = 26 + col * 1.2, z = -6 + row * 1.15
      const y = height(x, z)
      const p = box(1.04, 0.05, 0.66).rotateX(0.55).translate(x, y + 0.44, z)
      panels.add(p, M.glassDark)
      panels.add(box(1.08, 0.03, 0.03).translate(x, y + 0.62, z - 0.28), M.steel)
      for (const dx of [-0.36, 0.36]) panels.add(box(0.05, 0.42, 0.05, x + dx, y + 0.18, z - 0.06), M.steelDark)
    }
  }
  panels.build()

  // рекультивация: на дне карьера озеро, на уступах деревья
  const pond = []
  const level = -3.75
  for (let x = PIT.x - PIT.rx; x < PIT.x + PIT.rx; x += 0.28) {
    for (let z = PIT.z - PIT.rz; z < PIT.z + PIT.rz; z += 0.28) {
      if (pitK(x, z) > 0.62 || height(x + 0.14, z + 0.14) > level + 0.1) continue
      pond.push(x, 0, z, x, 0, z + 0.28, x + 0.28, 0, z, x + 0.28, 0, z, x, 0, z + 0.28, x + 0.28, 0, z + 0.28)
    }
  }
  const pondGeo = new THREE.BufferGeometry()
  pondGeo.setAttribute('position', new THREE.Float32BufferAttribute(pond, 3))
  pondGeo.setAttribute('normal', new THREE.Float32BufferAttribute(pond.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3))
  tag(pondGeo, 3)
  const lake = new THREE.Mesh(pondGeo, parts.water.mat)
  lake.visible = false
  land.add(lake)
  const green = []
  for (let i = 0; green.length < 150 && i < 4000; i++) {
    const x = PIT.x + (r() - 0.5) * PIT.rx * 2.5, z = PIT.z + (r() - 0.5) * PIT.rz * 2.5
    const k = pitK(x, z)
    const y = height(x, z)
    if (k > 1.3 || y < level + 0.15 || Math.abs(height(x + 0.25, z) - y) + Math.abs(height(x, z + 0.25) - y) > 0.16) continue
    green.push([x, y - 0.04, z, r() * 6, 0.4 + r() * 0.34])
  }
  const benchTrees = swarm(land, young.clone(), M.spruceLight, green, 30)

  // рыбоход у плотины: ступени в обход бетона
  const pass = rising(land, 3)
  pass.g.position.set(DAM.x, 0, DAM.z)
  const steps = new Kit(pass.g, 20)
  const water = new Kit(pass.g, 3)
  const flow = new THREE.MeshStandardMaterial({ color: '#58c4d4', roughness: 0.2, emissive: '#0d4a55', emissiveIntensity: 0.6 })
  const spin = new THREE.Matrix4().makeRotationY(DAM.angle)
  for (let i = 0; i < 10; i++) {
    const t = i / 9
    const x = -4.25 + Math.sin(t * Math.PI) * -0.55, z = 0.25 + t * 3.5
    const y = lerp(WATER, 0.45, t)
    steps.add(box(1.12, 0.3, 0.46, x, y - 0.2, z).applyMatrix4(spin), M.concrete)
    for (const e of [-0.6, 0.6]) steps.add(box(0.12, 0.42, 0.46, x + e, y, z).applyMatrix4(spin), M.yellow)
    water.add(box(0.98, 0.06, 0.44, x, y - 0.03, z).applyMatrix4(spin), flow)
  }
  steps.build()
  water.build()

  // пастбище по кругу: загоны, отдыхающие участки
  const paddock = rising(land, 1)
  const fence = new Kit(paddock.g, 53)
  const run = (ax, az, bx, bz) => {
    const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 0.8)
    let prev = null
    for (let i = 0; i <= n; i++) {
      const x = lerp(ax, bx, i / n), z = lerp(az, bz, i / n)
      if (riverInfo(x, z).d < 1.7) { prev = null; continue }
      const p = v(x, height(x, z), z)
      fence.add(box(0.1, 0.62, 0.1, p.x, p.y + 0.3, p.z), M.woodLight)
      if (prev) for (const y of [0.3, 0.52]) fence.add(bar(v(prev.x, prev.y + y, prev.z), v(p.x, p.y + y, p.z), 0.045), M.woodLight)
      prev = p
    }
  }
  run(-4.6, -4.6, 10.6, -4.6)
  run(-4.6, 7.6, 10.6, 7.6)
  run(-4.6, -4.6, -4.6, 7.6)
  run(10.6, -4.6, 10.6, 7.6)
  run(5.6, -4.6, 5.6, 7.6)
  run(-4.6, 2.9, 5.6, 2.9)
  fence.build()

  // капельное орошение и лесополосы вдоль полей
  const drip = rising(land, 0.5)
  const pipes = new Kit(drip.g, 43)
  const [fx0, fx1, fz0, fz1] = FIELDS[5]
  const blue = M.blue
  for (let z = fz0 + 0.5; z < fz1; z += 0.9) pipes.add(box(fx1 - fx0 - 0.4, 0.07, 0.07, (fx0 + fx1) / 2, height((fx0 + fx1) / 2, z) + 0.14, z), blue)
  pipes.add(box(0.14, 0.14, fz1 - fz0 - 0.4, fx0 + 0.25, height(fx0 + 0.25, (fz0 + fz1) / 2) + 0.18, (fz0 + fz1) / 2), blue)
  pipes.build()
  const belt = []
  for (const [x0, x1, z0, z1] of FIELDS) {
    for (let x = x0; x <= x1; x += 0.85) {
      if (riverInfo(x, z1 + 0.35).d > 1.7) belt.push([x, height(x, z1 + 0.35) + 0.12, z1 + 0.35, r() * 6, 0.62 + r() * 0.25])
    }
  }
  const shrub = new THREE.IcosahedronGeometry(0.34, 1).translate(0, 0.3, 0)
  const belts = swarm(land, shrub, M.bush, belt, 61)

  // пыль, смог и грязная вода
  const dust = [[17, 6.5], [23.5, 11.5], [20, 13.5], [-24, 15], [-18, 9]].map(([x, z]) =>
    steam(land, v(x, height(x, z) + 0.3, z), { count: 16, rate: 0.09, size: 1.7, rise: 3.2, wind: [2.6, -0.7], opacity: 0, color: '#b9a183' }))
  const smog = [[17, -11], [24, -9], [29, -14]].map(([x, z]) =>
    steam(land, v(x, 4.5, z), { count: 12, rate: 0.035, size: 3.6, rise: 3.5, wind: [-1.4, 1.2], opacity: 0, color: '#6d625c' }))
  const water0 = new THREE.Color('#1f7384'), waterBad = new THREE.Color('#6b5530'), waterGood = new THREE.Color('#17879c')
  const black = new THREE.Color('#2f2a29'), white = new THREE.Color('#ffffff')

  let bad = 0, good = 0
  return {
    set(b, g) { bad = b; good = g },
    tick(t) {
      uniforms.uBad.value = bad
      uniforms.uGood.value = good
      forestState(bad)
      stumps(bad)
      saplings(good)
      for (const f of [extraWool, extraHeads, trashA, trashB, trashC]) f(bad)
      benchTrees(good)
      belts(good)
      solar.set(good)
      pass.set(good)
      paddock.set(good)
      drip.set(good)
      lake.visible = good > 0.02
      lake.position.y = lerp(-5.2, level, good)
      for (const s of parts.city.smokes) {
        s.look.color.copy(s.base.color).lerp(black, bad).lerp(white, good)
        s.look.opacity = lerp(s.base.opacity, 0.86, bad) * (1 - good * 0.86)
        s.look.size = 1 + bad * 0.7 - good * 0.4
      }
      for (const s of dust) { s.look.opacity = bad * 0.55; s(t) }
      for (const s of smog) { s.look.opacity = bad * 0.5; s(t) }
      parts.water.mat.color.copy(water0).lerp(waterBad, bad).lerp(waterGood, good)
      parts.water.mat.roughness = 0.1 + bad * 0.35
    },
  }
}
