// Ресурсы: солнце с ветряком (не кончается), дерево под колпаком (отрастает), часы с углём (пустеют).
// Канал 1 у каждого оживляет его историю.
import * as THREE from 'three'
import { noise, fbm, col, mix, smooth, lerp, rng, V, spruce, broadleaf, bush, tuft, stone, box, cyl, rod } from './geo.js'
import { TAU, disc, surface, rimOf, scatterIn, fringe, crystals, band } from './shapes.js'
import { turbineTower, turbineRotor, ball } from './props.js'

/** Летающий островок-подставка с травой сверху. */
function pedestal(m, r, radius, seed, grass = ['#5f8128', '#97a842']) {
  const rim = rimOf(radius, 0.28, seed)
  const top = (x, z) => (fbm(x * 0.8 + seed, z * 0.8) - 0.5) * 0.16
  disc(m, rim, top, (x, z) => mix(col(grass[0]), col(grass[1]), fbm(x * 1.5 + seed, z * 1.5) * 1.7 - 0.4), { rings: 26, spokes: 110, flat: true })
  surface(m, 150, 22, (u, v) => {
    const a = u * TAU, k = Math.max(0.004, (1 - v) ** 0.72 * (1 + (noise(Math.cos(a) * 4 + v * 8 + seed, Math.sin(a) * 4 - v * 6) - 0.5) * 0.5 * Math.min(1, v * 5)))
    const d = rim(a) * k, x = Math.cos(a) * d, z = Math.sin(a) * d
    return V(x, top(Math.cos(a) * rim(a), Math.sin(a) * rim(a)) * (1 - v) - v * radius * 0.82, z)
  }, (p) => {
    const y = p.y
    const tone = y > -0.35 ? ['#47301f', '#6f4a2c'] : y > -1.05 ? ['#b97c3c', '#e6b365'] : y > -1.75 ? ['#96482f', '#c46e44'] : ['#6a5f66', '#938389']
    return band(tone[0], tone[1], Math.atan2(p.z, p.x) * 5, y * 2.2).multiplyScalar(0.85 + noise(p.x * 3 + p.z, y * 4) * 0.34)
  }, { id: 21, mat: 'rock', out: (p) => V(p.x, -0.6, p.z) })
  fringe(m, rim, top, r, () => true, Math.round(radius * 55))
  for (const [x, z] of scatterIn(r, rim, Math.round(radius * 9), 0.34, () => true, 0.2)) tuft(m, x, top(x, z), z, r)
  return { rim, top }
}

const FOOT = (radius) => ({ foot: [radius + 0.5, radius + 0.5, 0], float: 0.13, low: -radius * 0.82 - 0.3 })

// ── сарқылмайтын: солнце, ветер ────────────────────────────────────────────────
const SUN_AT = V(-1.75, 6.15, -0.7)

export function sunwind(m, ctx) {
  const r = rng(601)
  const { top } = pedestal(m, r, 3.3, 2)
  m.at(1.15, 0, -0.35, { ry: -0.12 }, () => turbineTower(m, 4.6))
  ctx.mover((s) => turbineRotor(s, 2.15), (g, t, ch) => {
    g.position.set(1.15 + 0.03, 4.63, -0.1)
    g.rotation.set(0, -0.12, -(t * (0.9 + ch[1] * 1.6)))
  }, { ao: false })
  m.at(2.1, 0, 0.9, { ry: -0.2, s: 0.6 }, () => turbineTower(m, 3.4))
  ctx.mover((s) => turbineRotor(s, 0.95), (g, t, ch) => {
    g.position.set(2.04, 2.07, 1.07)
    g.rotation.set(0, -0.2, -(t * (1.2 + ch[1] * 1.9) + 1))
  }, { ao: false })
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 2; j++) {
      const x = -2.05 + i * 0.78 + j * 0.12, z = 0.35 + j * 0.85
      m.add(box(0.66, 0.05, 0.7).rotateX(0.6).translate(x, 0.5, z), '#1f3f73', { id: 74, mat: 'glass' })
      m.add(box(0.7, 0.03, 0.74).rotateX(0.6).translate(x, 0.47, z - 0.02), '#dfe5ea', { id: 75 })
      m.add(cyl(0.025, 0.025, 0.46, x, 0.23, z - 0.05, 6), '#8d949c', { id: 8, mat: 'metal' })
    }
  }
  for (const [x, z] of [[-2.6, -0.8], [-2.2, -1.7], [0.1, -2.5], [2.6, -1.1]]) spruce(m, x, top(x, z) - 0.05, z, 0.7 + r() * 0.5, r, { young: true })
  // солнце и его лучи
  ctx.mover((s) => {
    s.add(ball(0.92, 0, 0, 0, 1, 1, 1, 4), '#ffc42e', { id: 76, mat: 'crystal', vary: 0.06 })
  }, (g, t, ch) => {
    g.position.copy(SUN_AT)
    g.rotation.y = t * 0.25
    g.scale.setScalar(1 + ch[1] * (0.14 + Math.sin(t * 2.3) * 0.035))
  }, { ao: false })
  ctx.mover((s) => {
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TAU, long = i % 2 === 0
      s.add(box(long ? 0.62 : 0.36, 0.13, 0.1, 0, 0, 0, 0.05).translate(1.38 + (long ? 0.13 : 0), 0, 0).rotateZ(a), '#ffab1f', { id: 77, mat: 'lit', vary: 0.05 })
    }
  }, (g, t, ch) => {
    g.position.copy(SUN_AT)
    g.rotation.z = t * 0.22
    g.scale.setScalar(1 + ch[1] * (0.26 + Math.sin(t * 3.1) * 0.05))
  }, { ao: false })
  // свет течёт к панелям
  for (let n = 0; n < 12; n++) {
    ctx.mover((s) => s.add(ball(0.085, 0, 0, 0), '#ffe27a', { id: 78, mat: 'emit' }), (g, t, ch) => {
      const u = (t * 0.42 + n / 12) % 1
      const to = V(-2.0 + (n % 3) * 0.78, 0.6, 0.55 + (n % 2) * 0.6)
      g.position.lerpVectors(SUN_AT, to, u)
      g.visible = ch[1] > 0.15 && u > 0.2 && u < 0.95
      g.scale.setScalar(Math.max(0.001, ch[1] * Math.sin(u * Math.PI) * 1.2))
    }, { ao: false })
  }
  return { ...FOOT(3.3), high: 8.2 }
}

// ── қалпына келетін: дерево под колпаком ───────────────────────────────────────
export function dome(m, ctx) {
  const r = rng(613)
  const { top } = pedestal(m, r, 3.3, 5)
  const RAD = 2.45, WALL = 2.35
  m.add(new THREE.TorusGeometry(RAD, 0.13, 10, 60).rotateX(Math.PI / 2).translate(0, 0.14, 0), '#a8744a', { id: 40, mat: 'rings' })
  m.add(new THREE.CylinderGeometry(RAD, RAD, WALL, 56, 1, true).translate(0, WALL / 2 + 0.14, 0), '#d8f2ff', { id: 41, mat: 'bell' })
  m.add(new THREE.SphereGeometry(RAD, 56, 24, 0, TAU, 0, Math.PI / 2).translate(0, WALL + 0.14, 0), '#d8f2ff', { id: 42, mat: 'bell' })
  m.add(new THREE.TorusGeometry(RAD, 0.035, 6, 60).rotateX(Math.PI / 2).translate(0, WALL + 0.14, 0), '#9ccbe0', { id: 43, mat: 'metal' })
  m.add(cyl(0.1, 0.16, 0.3, 0, WALL + RAD + 0.24, 0, 14), '#c99a3a', { id: 44, mat: 'metal' })
  m.add(ball(0.24, 0, WALL + RAD + 0.55, 0), '#c99a3a', { id: 45, mat: 'metal' })
  for (const [x, z] of [[-1.4, -0.7], [1.45, -0.5], [-1.1, 1.0]]) bush(m, x, top(x, z), z, 0.22 + r() * 0.12, r)
  m.add(cyl(0.3, 0.38, 0.34, 1.0, 0.15, 0.95, 18), '#7a5230', { id: 46 })
  m.add(cyl(0.29, 0.29, 0.03, 1.0, 0.33, 0.95, 18), '#e3bf8c', { id: 47, mat: 'rings' })
  for (const [x, z] of [[-2.7, 1.2], [2.8, 0.6], [2.4, -1.6]]) spruce(m, x, top(x, z) - 0.05, z, 0.6 + r() * 0.35, r, { young: true })
  // большое дерево: живёт, срубается, отрастает заново
  const cycle = (t) => (t % 8) / 8
  ctx.mover((s) => spruce(s, 0, 0, 0, 4.35, rng(7), { tone: 0.9 }), (g, t, ch) => {
    const u = cycle(t)
    let size = 1, lean = 0
    if (ch[1] > 0.5) {
      if (u < 0.22) { size = 1 }
      else if (u < 0.34) { const k = (u - 0.22) / 0.12; lean = k * k * 1.15; size = 1 - k * 0.25 }
      else if (u < 0.4) { lean = 1.15; size = 0.75 * (1 - (u - 0.34) / 0.06) }
      else { size = 0.12 + 0.88 * smooth(0.4, 0.97, u) }
    }
    g.position.set(-0.15, -0.05, -0.1)
    g.rotation.z = -lean * 0.62
    g.scale.setScalar(Math.max(0.001, size))
  })
  // круговая стрелка «снова и снова»
  ctx.mover((s) => {
    for (const turn of [0, Math.PI]) {
      s.add(new THREE.TorusGeometry(3.05, 0.1, 8, 50, Math.PI * 0.72).rotateX(Math.PI / 2).rotateY(turn), '#2f9a58', { id: 48, mat: 'lit' })
      const x = Math.cos(Math.PI * 0.72) * 3.05, z = Math.sin(Math.PI * 0.72) * 3.05
      const head = new THREE.ConeGeometry(0.3, 0.62, 12).rotateX(Math.PI / 2).rotateY(Math.atan2(-Math.sin(Math.PI * 0.72), Math.cos(Math.PI * 0.72)))
      head.translate(x, 0, z).rotateY(turn)
      s.add(head, '#2f9a58', { id: 48, mat: 'lit' })
    }
  }, (g, t, ch) => {
    g.position.set(0, 2.05 + Math.sin(t * 1.3) * 0.08, 0)
    g.rotation.set(0.12, -t * 0.75, 0.05)
    g.visible = ch[1] > 0.03
    g.scale.setScalar(Math.max(0.001, ch[1]))
  }, { ao: false })
  return { ...FOOT(3.3), high: 6.2 }
}

// ── қалпына келмейтін: песочные часы с углём ───────────────────────────────────
export function hourglass(m, ctx) {
  const r = rng(631)
  const { top } = pedestal(m, r, 3.3, 8, ['#8d7a52', '#b5a06a'])
  const wood = '#8a4f2c', brass = '#c99a3a'
  const NECK = 3.05, HALF = 2.4, WIDE = 1.75
  m.add(cyl(2.2, 2.3, 0.32, 0, 0.28, 0, 44), wood, { id: 40 })
  // верхняя крышка — обод со спицами, чтобы запас был виден
  const CAP = NECK + HALF + 0.3
  m.add(new THREE.TorusGeometry(1.92, 0.18, 10, 60).rotateX(Math.PI / 2).translate(0, CAP, 0), wood, { id: 41 })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + 0.55 + Math.PI
    m.add(rod(V(0, CAP + 0.04, 0), V(Math.cos(a) * 1.92, CAP + 0.04, Math.sin(a) * 1.92), 0.09, 8), wood, { id: 41 })
  }
  m.add(ball(0.26, 0, CAP + 0.18, 0), brass, { id: 42, mat: 'metal' })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + 0.55 + Math.PI, x = Math.cos(a) * 1.92, z = Math.sin(a) * 1.92
    m.add(cyl(0.085, 0.085, HALF * 2 + 0.2, x, NECK, z, 12), brass, { id: 43 + i, mat: 'metal' })
    m.add(ball(0.17, x, NECK, z), brass, { id: 43 + i, mat: 'metal' })
  }
  // стекло: тело вращения с узким горлом
  const profile = []
  for (let i = 0; i <= 40; i++) {
    const v = i / 40 * 2 - 1, k = Math.abs(v)
    profile.push(new THREE.Vector2(0.16 + (WIDE - 0.16) * Math.sin(Math.min(1, k * 1.22) * Math.PI / 2) ** 1.25 * (1 - smooth(0.86, 1, k) * 0.12), NECK + v * HALF))
  }
  m.add(new THREE.LatheGeometry(profile, 56), '#d8f2ff', { id: 46, mat: 'bell' })
  m.add(new THREE.TorusGeometry(0.19, 0.055, 8, 28).rotateX(Math.PI / 2).translate(0, NECK, 0), brass, { id: 47, mat: 'metal' })
  const wall = (y) => {
    const k = Math.abs(y - NECK) / HALF
    return 0.16 + (WIDE - 0.16) * Math.sin(Math.min(1, k * 1.22) * Math.PI / 2) ** 1.25 * (1 - smooth(0.86, 1, k) * 0.12)
  }
  const lump = (x, y, z, i) => m.add(stone(0.11 + r() * 0.11, i * 3.7, 0, 1.1, 0.85, 1).translate(x, y, z), r() > 0.86 ? '#6d6878' : r() > 0.5 ? '#1c1920' : '#332e39', { id: 13, mat: r() > 0.7 ? 'glass' : 'matte', vary: 0.3 })
  // верхний запас: уходит сверху вниз
  for (let i = 0; i < 330; i++) {
    const h = Math.pow(r(), 0.8), y = NECK + 0.22 + h * 1.35, d = Math.sqrt(r()) * Math.max(0.02, wall(y) - 0.2), a = r() * TAU
    m.morph(1, 'vanish', { at: [Math.cos(a) * d * 0.15, NECK + 0.1, Math.sin(a) * d * 0.15], phase: 0.97 - h * 0.9 - d * 0.04 }, () => lump(Math.cos(a) * d, y, Math.sin(a) * d, i))
  }
  // нижняя куча: сначала горстка, потом растёт
  const floor = NECK - HALF + 0.2
  for (let i = 0; i < 400; i++) {
    const d = Math.sqrt(r()) * 1.42, a = r() * TAU, cone = Math.max(0.03, 1.3 * (1 - d / 1.5)), h = r(), y = floor + h * cone
    const x = Math.cos(a) * d, z = Math.sin(a) * d
    if (i < 26) lump(x * 0.5, floor + h * 0.16, z * 0.5, i + 500)
    else m.morph(1, 'grow', { at: [x, y, z], phase: Math.min(0.99, (y - floor) / 1.3 * 0.85 + r() * 0.12) }, () => lump(x, y, z, i + 500))
  }
  // струйка
  for (let n = 0; n < 16; n++) {
    ctx.mover((s) => s.add(stone(0.065, n, 0), '#1c1920', { id: 13 }), (g, t, ch) => {
      const u = (t * 1.25 + n / 16) % 1
      g.position.set(Math.sin(n * 7.3) * 0.05, NECK + 0.15 - u * u * (HALF - 0.95), Math.cos(n * 3.1) * 0.05)
      g.rotation.set(t * 3 + n, n, 0)
      g.visible = ch[1] > 0.01 && ch[1] < 0.99
    }, { ao: false })
  }
  // рядом бочка с нефтью и руда
  m.add(cyl(0.42, 0.42, 0.95, 2.45, 0.46, 0.7, 24), '#2d4a63', { id: 48, mat: 'metal' })
  for (const y of [0.2, 0.72]) m.add(new THREE.TorusGeometry(0.43, 0.035, 6, 28).rotateX(Math.PI / 2).translate(2.45, y, 0.7), '#e0a01c', { id: 49, mat: 'metal' })
  crystals(m, V(-2.45, 0.02, 0.9), V(-0.15, 1, 0.2), 0.62, '#ffb52e', r, { count: 8 })
  for (let i = 0; i < 26; i++) {
    const a = r() * TAU, d = Math.sqrt(r()) * 0.55
    m.add(stone(0.1 + r() * 0.16, i * 5.1, 0).translate(-1.4 + Math.cos(a) * d, 0.12 + (0.55 - d) * 0.5 * r(), 2.05 + Math.sin(a) * d * 0.6), r() > 0.8 ? '#6d6878' : '#232028', { id: 13, vary: 0.3 })
  }
  return { ...FOOT(3.3), high: 6.9 }
}
