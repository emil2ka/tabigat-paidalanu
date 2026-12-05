// Су шаруашылығы: огромная капля. Сверху — ущелье с плотиной, внутри живая вода с рыбами.
import * as THREE from 'three'
import { noise, fbm, col, mix, smooth, lerp, rng, V, spruce, tuft, bush, stone, box, cyl, tube, prism } from './geo.js'
import { TAU, rimOf, disc, pool, surface, taper, scatterIn, fringe } from './shapes.js'
import { house, pylon, fence } from './machines.js'
import { dam, sheet, spray } from './dam.js'
import { fish, ball } from './props.js'

const R = rimOf(5.3, 0.42, 8)
const UP = 0.62, DOWN = -0.46, SOIL = -1.0
const RISE = 0.34 // на столько поднимается водохранилище
const rect = (x, z, x0, x1, z0, z1, e = 0.2) => smooth(x0 - e, x0 + e, x) * smooth(x1 + e, x1 - e, x) * smooth(z0 - e, z0 + e, z) * smooth(z1 + e, z1 - e, z)
const field = (x, z) => rect(x, z, -2.45, -1.15, 1.15, 3.45, 0.16)
const village = (x, z) => rect(x, z, 2.6, 3.55, -2.98, -1.82, 0.18)
const POWER = [2.15, 0.85]
const axis = (z) => Math.sin(z * 0.55 + 0.4) * 0.42 - 0.2
const damZ = (x) => -0.35 - 0.8 * Math.sin(Math.PI * Math.min(1, Math.max(0, (x - axis(-0.5) + 3.7) / 7.4)))
const inner = (x, z) => R(Math.atan2(z, x)) - Math.hypot(x, z)

function ground(x, z) {
  const d = Math.abs(x - axis(z))
  const up = z < damZ(x)
  const w = up ? 2.75 : 2.3 + smooth(0.5, 4, z) * 0.8
  const wall = smooth(w, w + 2.2, d + (fbm(x * 0.9, z * 0.9) - 0.5) * 1.1)
  const peak = 1.9 + fbm(x * 0.75 + 3, z * 0.75) * 2.7 - smooth(0.8, 4.8, z) * 1.65
  let floor
  if (up) floor = -1.35 + smooth(1.7, w, d) * 1.6
  else {
    floor = lerp(-0.86, 0.02 + (noise(x * 2.2, z * 2.2) - 0.5) * 0.12, smooth(0.78, 1.3, d))
    if (Math.abs(x - POWER[0]) < 1.15 && Math.abs(z - POWER[1]) < 0.85) floor = Math.max(floor, 0.02)
  }
  const back = smooth(-3.5, -4.8, z) * (1.5 + fbm(x * 1.1, z * 1.1) * 1.9)
  let h = Math.max(lerp(floor, Math.max(floor, peak), wall), floor + back)
  h += (noise(x * 3.4, z * 3.4) - 0.5) * 0.24 * smooth(0.25, 1.0, h)
  const cap = lerp(1.7, 0.1, smooth(-3.6, 2.4, z)) + Math.max(0, inner(x, z)) * 1.25
  h = h > cap ? cap + (h - cap) * 0.1 : h
  h = lerp(h, 0.71, village(x, z)) // терраса прибрежного посёлка
  h = lerp(h, 0.03, field(x, z)) // поле под полив
  return lerp(h, Math.max(h, 1.14), smooth(-4.35, -4.95, z)) // задний берег держит поднявшуюся воду
}

// ── образующая капли: (радиус, высота) сверху вниз ─────────────────────────────
const STRETCH = 1.17
const deepen = (y) => -0.98 + (y + 0.98) * STRETCH
const PROFILE = new THREE.SplineCurve([[5.3, -0.98], [5.74, -1.42], [5.66, -2.3], [5.02, -3.32], [3.86, -4.36], [2.54, -5.34], [1.34, -6.28], [0.52, -7.02], [0.015, -7.46]].map(([x, y]) => new THREE.Vector2(x, deepen(y))))
const SAMPLES = PROFILE.getPoints(160)
const radiusAt = (y) => {
  for (let i = 1; i < SAMPLES.length; i++) {
    if (SAMPLES[i].y <= y) return lerp(SAMPLES[i - 1].x, SAMPLES[i].x, (y - SAMPLES[i - 1].y) / (SAMPLES[i].y - SAMPLES[i - 1].y || 1))
  }
  return 0
}
function shell(a, v) {
  const p = PROFILE.getPoint(v)
  const lip = lerp(R(a) / 5.3, 1, smooth(0, 0.28, v))
  const wave = (Math.sin(a * 5 + p.y * 2.3) * 0.06 + (noise(Math.cos(a) * 3 + p.y, Math.sin(a) * 3 - p.y) - 0.5) * 0.2) * smooth(0.02, 0.2, v) * smooth(1, 0.8, v)
  const r = Math.max(0, p.x * lip + wave)
  return V(Math.cos(a) * r, p.y, Math.sin(a) * r)
}

/** Бесшовная оболочка вращения с цветом по глубине; грани смотрят наружу. */
export function revolve(model, nu, nv, P, colour, mats) {
  const pos = new Float32Array(nu * (nv + 1) * 3), clr = new Float32Array(nu * (nv + 1) * 3), index = []
  for (let i = 0; i < nu; i++) {
    for (let j = 0; j <= nv; j++) {
      const p = P((i / nu) * TAU, j / nv), k = i * (nv + 1) + j, c = colour(p, j / nv)
      pos.set([p.x, p.y, p.z], k * 3)
      clr.set([c.r, c.g, c.b], k * 3)
    }
  }
  for (let i = 0; i < nu; i++) {
    for (let j = 0; j < nv; j++) {
      const a = i * (nv + 1) + j, b = ((i + 1) % nu) * (nv + 1) + j
      index.push(a, b, b + 1, a, b + 1, a + 1)
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  g.setAttribute('color', new THREE.BufferAttribute(clr, 3))
  g.setIndex(index)
  g.computeVertexNormals()
  for (const mat of mats) model.add(g.clone(), null, { id: 29, mat })
}

const water = (y) => {
  const t = smooth(-0.9, -8.4, y)
  return t < 0.45 ? mix(col('#63d2d4'), col('#1c8aaa'), t / 0.45) : mix(col('#1c8aaa'), col('#0a3a60'), (t - 0.45) / 0.55)
}

export function drop(m, ctx) {
  const r = rng(23)

  // ── капля ──
  revolve(m, 220, 90, shell, (p) => water(p.y + (noise(p.x * 0.8, p.z * 0.8) - 0.5) * 0.5), ['dropIn', 'drop'])

  // корни свисают из почвы в воду
  for (let i = 0; i < 20; i++) {
    const a = r() * TAU, d = 1.4 + r() * 3.2, x = Math.cos(a) * d, z = Math.sin(a) * d, l = 0.5 + r() * 1.25
    taper(m, [V(x, -0.95, z), V(x + (r() - 0.5) * 0.4, -1.05 - l * 0.5, z + (r() - 0.5) * 0.4), V(x + (r() - 0.5) * 0.7, -1.1 - l, z + (r() - 0.5) * 0.7)], 0.055 + r() * 0.045, 0.006, '#8a6844', { id: 4, mat: 'lit', n: 16, sides: 5 })
  }
  // дно капли: камни и водоросли
  for (let i = 0; i < 38; i++) {
    const a = r() * TAU, d = Math.sqrt(r()) * 1.25, s = 0.1 + r() * 0.16
    m.add(stone(s, i * 2.7, 0, 1, 0.7, 1).translate(Math.cos(a) * d, -7.24 + r() * 0.14 + d * 0.17, Math.sin(a) * d), r() > 0.5 ? '#c9b48a' : '#8f9a8c', { id: 30, mat: 'lit', vary: 0.3 })
  }
  for (let i = 0; i < 24; i++) {
    const a = r() * TAU, d = Math.sqrt(r()) * 1.15, x = Math.cos(a) * d, z = Math.sin(a) * d
    const l = 1.0 + r() * 1.85, lean = 0.25 + r() * 0.5, phase = r() * 6
    const pts = [0, 0.33, 0.66, 1].map((t) => V(x * (1 + t * lean * 1.6) + Math.sin(t * 5 + phase) * 0.16 * t, -7.2 + t * l, z * (1 + t * lean * 1.6) + Math.cos(t * 4 + phase) * 0.16 * t))
    taper(m, pts, 0.085 + r() * 0.04, 0.012, ['#3f8f4a', '#6fb04a', '#2e7a62', '#a8bc4e'][i % 4], { id: 2, mat: 'lit', n: 18, sides: 6, flatten: 1 })
  }
  // коралловые кустики
  for (const [a, y, c] of [[0.8, -5.55, '#ff6a40'], [2.4, -5.35, '#ffae3c'], [1.5, -6.55, '#ee4a70'], [2.0, -6.1, '#b868e0']]) {
    const base = V(Math.cos(a) * (radiusAt(y) - 0.55), y, Math.sin(a) * (radiusAt(y) - 0.55))
    for (let i = 0; i < 7; i++) {
      const tip = base.clone().add(V((r() - 0.5) * 0.7, 0.28 + r() * 0.5, (r() - 0.5) * 0.7))
      taper(m, [base, base.clone().lerp(tip, 0.5).add(V((r() - 0.5) * 0.2, 0, (r() - 0.5) * 0.2)), tip], 0.085, 0.034, c, { id: 33, mat: 'lit', n: 8, sides: 6 })
      m.add(ball(0.055, tip.x, tip.y, tip.z, 1, 1, 1, 1), c, { id: 33, mat: 'lit' })
    }
  }

  // ── берег: почвенный обод над водой ──
  surface(m, 340, 8, (u, v) => {
    const a = u * TAU, x = Math.cos(a) * R(a), z = Math.sin(a) * R(a)
    return V(x, lerp(ground(x, z), SOIL, v), z)
  }, (p) => {
    const top = ground(p.x, p.z), s = Math.atan2(p.z, p.x) * 5.3
    if (top > 0.85 && p.y > 0.25) return mix(col('#84766a'), col('#b3a28a'), fbm(s * 0.9, p.y * 3.2))
    if (p.y > top - 0.27) return mix(col('#47301f'), col('#6d482c'), noise(s * 5, p.y * 12))
    return p.y > -0.55 + (noise(s * 0.8, 3) - 0.5) * 0.3 ? mix(col('#bd8a4e'), col('#dcb070'), fbm(s, p.y * 6)) : mix(col('#98503a'), col('#c07650'), fbm(s, p.y * 6))
  }, { id: 21, mat: 'rock' })

  // ── ущелье ──
  disc(m, R, ground, (x, z, y, ny) => {
    let c = mix(col('#567428'), col('#86a03a'), fbm(x * 1.4, z * 1.4) * 1.6 - 0.35)
    const rock = mix(col('#75675a'), col('#b2a088'), fbm(x * 2.3, y * 3.4 + z))
    c = mix(c, rock, Math.max(smooth(0.24, 0.5, 1 - ny), smooth(1.9, 2.6, y + (fbm(x * 3, z * 3) - 0.5) * 0.8)))
    c = mix(c, col('#f4f6f8'), smooth(2.92, 3.3, y + (noise(x * 4, z * 4) - 0.5) * 0.5))
    if (z >= damZ(x) && y < -0.2) c = mix(col('#55624f'), col('#b3a37e'), smooth(-0.62, -0.24, y))
    if (z < damZ(x) && y < UP + 0.2 && village(x, z) < 0.5) c = mix(col('#3f5148'), col('#b0a07c'), smooth(0.2, UP + 0.16, y))
    if (field(x, z) > 0.5) c = mix(col('#8a6038'), col('#a57a48'), fbm(x * 5, z * 5))
    return c
  }, { rings: 86, spokes: 270, flat: true })
  // водохранилище поднимается (канал 2), нижняя река при этом мелеет и мутнеет
  m.morph(2, 'arrive', { at: [0, -RISE, 0] }, () => pool(m, R, ground, UP + RISE, (x, z) => z < damZ(x) - 0.08 && Math.abs(x - axis(z)) < 3.8))
  const below = (x, z) => z >= damZ(x) + 0.45 && Math.abs(x - axis(z)) < 2.2
  m.morph(2, 'depart', { at: [0, -0.22, 0] }, () => pool(m, R, ground, DOWN, below))
  m.morph(2, 'arrive', { at: [0, -0.36, 0] }, () => pool(m, R, ground, DOWN - 0.2, below, { mat: 'murk' }))
  fringe(m, R, ground, r, (x, z) => ground(x, z) > -0.1 && ground(x, z) < 0.9, 420)

  dam(m, r, { mid: axis(-0.5), damZ, DOWN, shut: 2 })

  // водопад переливается через берег и стекает по боку капли
  const falls = []
  for (let a = 0.8; a < 2.35; a += 0.008) if (ground(Math.cos(a) * (R(a) - 0.01), Math.sin(a) * (R(a) - 0.01)) < DOWN - 0.2) falls.push(a)
  const lip = falls.length ? (falls[0] + falls[falls.length - 1]) / 2 : 0
  // река иссякла — водопад через край тоже втягивается
  if (falls.length) m.morph(2, 'vanish', { at: [Math.cos(lip) * R(lip), DOWN - 0.2, Math.sin(lip) * R(lip)] }, () => {
    const a0 = falls[falls.length - 1], a1 = falls[0]
    const at = (a, y, off) => {
      const rr = y > SOIL ? R(a) + off : Math.max(R(a), radiusAt(y)) + off
      return [Math.cos(a) * rr, y, Math.sin(a) * rr]
    }
    const rows = [[DOWN, -0.03, 1], [DOWN - 0.13, 0.15, 0.86], [-1.0, 0.24, 0.68], [-1.5, 0.2, 0.48], [-2.1, 0.17, 0.3], [-2.75, 0.15, 0.13], [-3.3, 0.13, 0]]
    for (let i = 1; i < rows.length; i++) {
      const [y0, o0, v0] = rows[i - 1], [y1, o1, v1] = rows[i]
      const n = 8
      for (let k = 0; k < n; k++) {
        const pinch = (t) => lerp(a0, a1, t)
        sheet(m, [at(pinch(k / n), y0, o0), at(pinch((k + 1) / n), y0, o0)], [at(pinch(k / n), y1, o1), at(pinch((k + 1) / n), y1, o1)], v0, v1, 1)
      }
    }
    spray(m, r, 80, (r) => {
      const a = lerp(a0, a1, r()), t = r(), y = -3.1 + t * t * 0.7
      return at(a, y, 0.1 + r() * 0.3)
    }, 0.07)
  })

  // станция, ЛЭП
  m.at(POWER[0], 0.02, POWER[1], { ry: -0.14 }, () => {
    house(m, { w: 1.5, h: 0.62, d: 0.82, wall: '#ece3cf', roof: '#a8483a', chimney: false, rise: 0.24, lit: false })
    const light = (w, h, d, x, y, z, i) => m.morph(1, 'grow', { at: [x, y, z], phase: i * 0.14 }, () => m.add(box(w, h, d, x, y, z), '#ffc56e', { id: 45, mat: 'emit' }))
    for (const [i, x] of [-0.52, -0.17, 0.17, 0.52].entries()) {
      m.add(box(0.09, 0.34, 0.03, x, 0.28, -0.42), '#33414f', { id: 9, mat: 'glass' })
      light(0.095, 0.345, 0.036, x, 0.28, -0.423, i)
    }
    for (const [i, x] of [-0.45, 0.45].entries()) light(0.152, 0.172, 0.042, x, 0.36, 0.41, i)
    light(0.042, 0.172, 0.152, 0.75, 0.36, 0, 2)
    for (let i = 0; i < 3; i++) {
      m.add(box(0.24, 0.24, 0.24, -0.4 + i * 0.4, 0.12, 0.76, 0.03), '#8b949d', { id: 8, mat: 'metal' })
      for (const dx of [-0.06, 0.06]) m.add(cyl(0.02, 0.02, 0.18, -0.4 + i * 0.4 + dx, 0.33, 0.76, 6), '#4e7c86', { id: 51 })
    }
  })
  fence(m, [[1.35, 1.95], [3.25, 1.75], [3.35, 0.75]], ground)
  const P1 = [3.5, 2.5], P2 = [4.35, -0.35]
  const b1 = ground(...P1), b2 = ground(...P2)
  m.at(P1[0], b1, P1[1], { ry: 0.5 }, () => pylon(m, 2.25))
  m.at(P2[0], b2 - 0.05, P2[1], { ry: 0.15, s: 0.8 }, () => pylon(m, 2.0))
  const lines = []
  for (const off of [-0.4, 0.4]) {
    const path = new THREE.CurvePath()
    lines.push(path)
    const a = V(2.4 + off * 0.5, 0.72, 1.45), b = V(P1[0] + Math.sin(0.5) * off, b1 + 1.86, P1[1] + Math.cos(0.5) * off), c = V(P2[0] + off * 0.1, b2 + 1.36, P2[1] + off * 0.8)
    for (const [p, q] of [[a, b], [b, c]]) {
      const mid = p.clone().lerp(q, 0.5)
      mid.y -= 0.2
      m.add(tube([p, mid, q], 0.012, 24, 4), '#2b2f36', { id: 53 })
      path.add(new THREE.CatmullRomCurve3([p, mid, q], false, 'catmullrom', 0.2))
    }
  }
  // лодка на водохранилище
  m.morph(2, 'arrive', { at: [0, -RISE, 0] }, () => m.at(-0.75, UP + RISE + 0.02, -2.55, { ry: 0.5 }, () => {
    m.add(prism([[-0.3, 0.09], [0.36, 0.09], [0.25, -0.03], [-0.25, -0.03]], 0.2, 0.025), '#c8402f', { id: 59 })
    m.add(cyl(0.012, 0.012, 0.56, 0, 0.36, 0, 6), '#7a5532', { id: 52 })
    m.add(prism([[0.025, 0.62], [0.025, 0.14], [0.28, 0.16]], 0.012, 0.003), '#fbf7ec', { id: 58 })
    m.add(prism([[-0.025, 0.54], [-0.025, 0.16], [-0.22, 0.17]], 0.012, 0.003), '#f0e8d6', { id: 58 })
  }))

  // прибрежные дома, которые накроет водой
  for (const [x, z, ry, s] of [[2.98, -2.64, -0.55, 1], [3.12, -2.08, -0.25, 0.86]]) {
    m.at(x, 0.7, z, { ry, s }, () => house(m, { w: 0.54, h: 0.3, d: 0.4, rise: 0.21, lit: false, roof: '#b4482f' }))
  }

  // ── поле ниже плотины: грядки, канава от реки, посевы (канал 1), капельный полив (канал 3) ──
  for (let i = 0; i < 6; i++) {
    const x = -2.3 + i * 0.205
    m.add(box(0.12, 0.05, 2.04, x, 0.05, 2.32, 0.02), '#6d4a2e', { id: 63 })
    for (let k = 0; k < 13; k++) {
      const z = 1.36 + k * 0.16
      m.morph(1, 'grow', { at: [x, 0.07, z], phase: k / 18 + i * 0.03 }, () => m.add(stone(0.068, i * 13 + k, 0, 0.9, 1.15, 0.9).translate(x, 0.12, z), k % 3 ? '#74a232' : '#97bf44', { id: 2, vary: 0.3 }))
    }
    m.morph(3, 'grow', { at: [x + 0.08, 0.13, 1.27], phase: i / 12 }, () => m.add(box(0.022, 0.022, 2.04, x + 0.08, 0.135, 2.29), '#25272d', { id: 64 }))
    for (let k = 0; k < 9; k++) {
      const z = 1.42 + k * 0.23
      m.morph(3, 'grow', { at: [x + 0.08, 0.12, z], phase: 0.25 + k / 14 }, () => m.add(ball(0.03, x + 0.08, 0.115, z, 1, 1.35, 1, 1), '#7fe6ff', { id: 29, mat: 'emit' }))
    }
  }
  m.morph(3, 'grow', { at: [-1.0, 0.13, 1.27] }, () => m.add(box(1.4, 0.035, 0.035, -1.69, 0.14, 1.26), '#25272d', { id: 64 }))
  for (const dz of [-0.075, 0.075]) m.add(box(1.5, 0.06, 0.04, -1.7, 0.05, 1.09 + dz), '#8d7a5c', { id: 62 })
  m.morph(1, 'grow', { at: [-0.95, 0.06, 1.09] }, () => m.add(box(1.5, 0.02, 0.11, -1.7, 0.062, 1.09), '#ffffff', { id: 3, mat: 'water' }))
  m.add(box(0.2, 0.17, 0.2, -0.95, 0.09, 1.09, 0.03), '#2f6f9a', { id: 8, mat: 'metal' })

  // ── рыбоход: лестница из ступеней-бассейнов в обход плотины (канал 3) ──
  const climb = new THREE.CatmullRomCurve3([V(-1.8, 0, -0.6), V(-1.76, 0, -0.18), V(-1.6, 0, 0.22), V(-1.32, 0, 0.55), V(-0.92, 0, 0.76)])
  const N = 9
  const steps = Array.from({ length: N }, (_, i) => {
    const u = i / (N - 1), p = climb.getPointAt(u), d = climb.getTangentAt(u)
    return { x: p.x, y: 0.66 - u * 1.1, z: p.z, ry: Math.atan2(d.x, d.z) }
  })
  steps.forEach((p, i) => {
    const base = Math.min(ground(p.x, p.z), p.y - 0.1) - 0.12
    m.morph(3, 'grow', { at: [p.x, base, p.z], phase: (N - 1 - i) / 12 }, () => m.at(p.x, 0, p.z, { ry: p.ry }, () => {
      m.add(box(0.46, p.y - base, 0.2, 0, (p.y + base) / 2, 0), '#cfc7b5', { id: 54 })
      for (const s of [-1, 1]) m.add(box(0.065, 0.14, 0.215, s * 0.235, p.y + 0.06, 0, 0.012), '#efe8d8', { id: 55 })
      m.add(box(0.4, 0.075, 0.035, 0, p.y + 0.025, 0.088), '#a99e8a', { id: 54 })
      m.add(box(0.4, 0.02, 0.185, 0, p.y + 0.048, -0.01), '#ffffff', { id: 3, mat: 'water' })
      spray(m, r, 5, (r) => [(r() - 0.5) * 0.34, p.y + 0.06, 0.1 + r() * 0.06], 0.035)
    }))
  })
  for (let n = 0; n < 3; n++) {
    ctx.mover((s) => fish(s, ['#ff8a1e', '#ffd02e', '#f2452e'][n], { s: 0.82 }), (g, t, ch) => {
      const u = ((t * 0.1 + n / 3) % 1) * (N - 1), i = Math.floor(u), f = u - i
      const a = steps[N - 1 - i], b = steps[Math.max(0, N - 2 - i)], j = smooth(0.4, 0.95, f)
      g.position.set(lerp(a.x, b.x, j), lerp(a.y, b.y, j) + 0.13 + Math.sin(Math.PI * j) * 0.22, lerp(a.z, b.z, j))
      g.rotation.set(0, Math.atan2(-(b.z - a.z), b.x - a.x), Math.cos(Math.PI * j) * 0.6 * Math.sin(Math.PI * j) * 2, 'YXZ')
      g.visible = ch[3] > 0.6
      g.scale.setScalar(smooth(0.6, 1, ch[3]) * smooth(0, 0.4, u) * smooth(N - 1, N - 1.4, u) + 0.001)
    }, { ao: false })
  }
  // рыбы бьются о бетон: прохода вверх по реке нет (канал 2)
  for (let n = 0; n < 4; n++) {
    const x = axis(-0.5) + [-0.66, -0.2, 0.26, 0.7][n]
    ctx.mover((s) => fish(s, ['#ff8a1e', '#f2452e', '#ffd02e', '#ff8a1e'][n], { s: 1.35 }), (g, t, ch) => {
      const k = (t * 0.52 + n * 0.29) % 1, hop = Math.sin(Math.PI * k)
      g.position.set(x + Math.sin(n * 2.7) * 0.06, DOWN - 0.26 + hop * 0.68, damZ(x) + 0.78 + (1 - hop) * 0.7)
      g.rotation.set(0, Math.PI / 2 + Math.sin(n * 5.1) * 0.25, Math.cos(Math.PI * k) * 0.85, 'YXZ')
      g.visible = ch[2] > 0.05
      g.scale.setScalar(Math.max(0.001, smooth(0.2, 1, ch[2])))
    }, { ao: false })
  }
  // свет бежит по проводам (канал 1)
  for (let n = 0; n < 6; n++) {
    ctx.mover((s) => s.add(ball(0.07, 0, 0, 0, 1, 1, 1, 1), '#ffd560', { id: 94, mat: 'emit' }), (g, t, ch) => {
      const k = (t * 0.3 + Math.floor(n / 2) / 3 + (n % 2) * 0.12) % 1
      g.position.copy(lines[n % 2].getPointAt(k))
      g.visible = ch[1] > 0.05
      g.scale.setScalar(Math.max(0.001, ch[1] * smooth(0, 0.06, k) * smooth(1, 0.94, k)))
    }, { ao: false })
  }

  const land = (x, z) => {
    const h = ground(x, z)
    const dh = Math.hypot(ground(x + 0.2, z) - h, ground(x, z + 0.2) - h)
    const dz = z - damZ(x)
    return h > (dz < 0 ? UP + 0.12 : -0.08) && h < 2.45 && dh < 0.36 && (Math.abs(dz) > 0.75 || Math.abs(x - axis(z)) > 3.5)
      && !(Math.abs(x - POWER[0]) < 1.3 && z > -0.1 && z < 2.1) && Math.hypot(x - P1[0], z - P1[1]) > 0.7 && Math.hypot(x - P2[0], z - P2[1]) > 0.55
      && field(x, z) < 0.05 && rect(x, z, -2.6, -0.8, 0.6, 3.7) < 0.1 && rect(x, z, -2.2, -1.2, -1.0, 0.8) < 0.1 && rect(x, z, 2.5, 3.65, -3.05, -1.5) < 0.1
  }
  // перед плотиной высоких деревьев нет: нижняя река и всё, что на ней происходит, должны быть видны
  const open = (x, z) => z > damZ(x) && Math.abs(x - axis(z)) < (z > 3 ? 1.55 : 2.0)
  for (const [x, z] of scatterIn(r, R, 100, 0.43, (x, z) => land(x, z) && !open(x, z), 0.2, 12000)) spruce(m, x, ground(x, z) - 0.07, z, 0.55 + r() * 0.72, r, { tone: r() })
  for (const [x, z] of scatterIn(r, R, 44, 0.33, land, 0.14)) bush(m, x, ground(x, z) - 0.04, z, 0.07 + r() * 0.08, r)
  for (const [x, z] of scatterIn(r, R, 120, 0.19, (x, z) => land(x, z) && ground(x, z) < 0.5, 0.08)) tuft(m, x, ground(x, z), z, r)
  for (let i = 0; i < 70; i++) {
    const z = lerp(0.35, 5.0, r()), x = axis(z) + (r() > 0.5 ? 1 : -1) * (0.72 + r() * 0.42)
    const s = 0.05 + r() * r() * 0.2
    if (inner(x, z) > 0.2) m.add(stone(s, i * 5.3, 0).translate(x, ground(x, z) + s * 0.2, z), r() > 0.5 ? '#8f877a' : '#b2a996', { id: 30, vary: 0.25 })
  }

  // беда: затопленный лес сереет, дно нижней реки обнажается илом
  const drowned = (x, y, z) => z < damZ(x) - 0.12 && y < 2.4 && ground(x, z) < UP + RISE + 0.16
  m.paint(2, '#857357', (x, y, z, id) => (id === 2 && drowned(x, y, z) ? noise(x * 3, z * 3) * 0.7 : -1), { mat: 'leaf' })
  m.paint(2, '#857357', (x, y, z, id) => (id === 2 && drowned(x, y, z) ? noise(x * 3, z * 3) * 0.7 : -1))
  m.paint(2, '#8f7650', (x, y, z, id) => (id === 1 && z > damZ(x) + 0.35 && y > DOWN - 0.34 && y < DOWN + 0.14 && Math.abs(x - axis(z)) < 2 ? noise(x * 4, z * 4) * 0.6 : -1), { vary: 0.3 })

  // ── живое: рыбы, пузыри, падающие капли ──
  const SCHOOLS = [
    { y: -2.45, inset: 0.74, speed: 0.16, kinds: [['#ff8a1e', 2.4], ['#ffd02e', 1.8], ['#ff8a1e', 2.0], ['#f2452e', 2.2], ['#ffd02e', 1.7], ['#ff5f8c', 1.7]] },
    { y: -4.05, inset: 0.82, speed: -0.12, kinds: [['#ff5f8c', 2.1], ['#f2452e', 2.6], ['#ffd02e', 1.7], ['#ff8a1e', 2.0], ['#ffd02e', 2.2]] },
    { y: -5.45, inset: 0.78, speed: 0.21, kinds: [['#ffd02e', 1.7], ['#ffd02e', 1.35], ['#ff8a1e', 1.55]] },
  ]
  SCHOOLS.forEach((school, n) => {
    ctx.mover((s) => {
      school.kinds.forEach(([color, size], i) => {
        // половина стаи держится ближе к зрителю
        const a = (i / school.kinds.length) * TAU + n * 0.9 + (i % 2) * 0.35
        const y = school.y + Math.sin(i * 2.4 + n) * 0.34, rr = radiusAt(y) - school.inset - (i % 3) * 0.16
        const dir = school.speed > 0 ? -Math.PI / 2 : Math.PI / 2
        s.at(Math.cos(a) * rr, y, Math.sin(a) * rr, { ry: -a + dir, rz: Math.sin(i * 1.7) * 0.14 }, () => fish(s, color, { s: size }))
      })
    }, (g, t) => {
      g.rotation.y = -t * school.speed
      g.position.y = Math.sin(t * 0.9 + n * 2) * 0.09
    })
  })
  for (let n = 0; n < 4; n++) {
    ctx.mover((s) => {
      const a = n * 1.7 + 0.5
      for (let i = 0; i < 6; i++) {
        s.add(new THREE.IcosahedronGeometry(0.045 + ((i * 7) % 4) * 0.018, 2).translate(Math.cos(a) * 1.05 + Math.sin(i * 2.7) * 0.2, i * 0.27, Math.sin(a) * 1.05 + Math.cos(i * 3.1) * 0.2), '#eaffff', { id: 29, mat: 'mist' })
      }
    }, (g, t) => {
      const k = (t * 0.17 + n * 0.27) % 1
      g.position.y = -6.8 + k * 4.0
      g.scale.set(0.75 + k * 0.5, 1, 0.75 + k * 0.5)
    })
  }
  const tear = (s, size) => {
    const pts = [[0.001, -0.3], [0.17, -0.26], [0.25, -0.1], [0.2, 0.06], [0.09, 0.22], [0.001, 0.44]]
    const curve = new THREE.SplineCurve(pts.map(([x, y]) => new THREE.Vector2(x * size, y * size)))
    // образующая идёт сверху вниз, чтобы грани смотрели наружу
    revolve(s, 30, 24, (a, v) => { const p = curve.getPoint(1 - v); return V(Math.cos(a) * p.x, p.y, Math.sin(a) * p.x) }, (p) => mix(col('#8fe4e4'), col('#2a97b8'), smooth(0.4, -0.3, p.y / size)), ['dropIn', 'drop'])
  }
  for (const [x, z, size, phase] of [[0.05, 0.05, 1.25, 0], [0.55, 0.5, 0.65, 0.42], [-0.5, 0.2, 0.5, 0.73]]) {
    ctx.mover((s) => tear(s, size), (g, t) => {
      const k = (t * 0.26 + phase) % 1
      g.position.set(x, -8.75 - k * k * 1.35, z)
      g.scale.setScalar(Math.min(1, k * 6) * (1 - smooth(0.86, 1, k)))
    })
  }

  return { foot: [5.9, 5.9, 0] }
}
