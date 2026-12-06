// Егіншілік: летящий сырмақ с орнаментом қошқар мүйіз, один край закручен; на нём поля.
import * as THREE from 'three'
import { col, mix, clamp, smooth, lerp, noise, fbm, rng, V, box, cyl, rod, stone, wheelGeo, bush, tuft, broadleaf } from './geo.js'
import { surface, taper } from './shapes.js'
import { combine, combineReel, tractor, fence } from './machines.js'
import { fields } from './fields.js'
import { yurt, horse, sheep, ball } from './props.js'

const X0 = -5.9, XR = 3.55           // плоская часть: от бахромы до начала свитка
const HW = 4.25                       // полуширина
const T = 0.15                        // половина толщины войлока
const BORDER = 0.98
const A = 1.08, B = 0.095, TURN = Math.PI * 2 + 0.95
const ROLL = A * TURN - (B * TURN * TURN) / 2
const LENGTH = XR - X0 + ROLL

const wave = (x, z) => 0.4 * Math.sin(x * 0.52 + 0.9) + 0.15 * Math.sin(z * 0.72 + 0.4) + 0.06 * Math.sin(x * 1.4 - z * 0.9) - 0.1

/** Точка срединной поверхности по длине s и ширине z, и нормаль «лицевой» стороны. */
function spine(s, z) {
  if (s <= XR - X0) {
    const x = X0 + s, e = 0.05
    return { p: V(x, wave(x, z), z), n: V(wave(x - e, z) - wave(x + e, z), e * 2, wave(x, z - e) - wave(x, z + e)).normalize() }
  }
  const th = (A - Math.sqrt(Math.max(0, A * A - 2 * B * (s - (XR - X0))))) / B
  const rho = A - B * th, y0 = wave(XR, z)
  return { p: V(XR + rho * Math.sin(th), y0 + A - rho * Math.cos(th), z), n: V(-Math.sin(th), Math.cos(th), 0) }
}
const face = (s, z, off) => {
  const { p, n } = spine(s, z)
  return p.addScaledVector(n, off)
}
/** Высота лицевой стороны на плоской части. */
export const deck = (x, z) => wave(x, z) + T

const RED = '#a52f26', DEEP = '#6e1f20', CREAM = '#f3e8cc', OCHRE = '#dc9b33', TEAL = '#2f7277'
const felt = (c, p) => col(c).multiplyScalar(0.88 + noise(p.x * 11, p.z * 11 + p.y * 7) * 0.2)

// поля: прямоугольники внутри каймы
const rect = (x0, x1, z0, z1) => (x, z, pad = 0) => x > x0 + pad && x < x1 - pad && z > z0 + pad && z < z1 - pad
const WHEAT = rect(-4.85, -1.2, 0.35, 3.18)
const PLOW = rect(-4.85, -1.2, -3.18, -0.4)
const ROWS = rect(-0.62, 3.2, 0.35, 3.18)
const YARD = rect(-0.62, 3.2, -3.18, -0.4)
const CANAL = (x) => -0.02 + Math.sin(x * 0.9) * 0.1

export function carpet(m, ctx) {
  const r = rng(41)
  const inField = (x, z) => x > -4.94 && x < XR - 0.25 && Math.abs(z) < HW - BORDER

  // ── войлок ──
  // лицо: расшитая кайма и земля внутри
  const colourTop = (p, u, v) => {
    const s = u * LENGTH, z = lerp(-HW, HW, v), x = X0 + s
    const edge = Math.min(HW - Math.abs(z), s)
    if (s > XR - X0 - 0.2 || !inField(x, z)) {
      if (edge < 0.13) return felt(CREAM, p)
      if (edge < 0.24) return felt(DEEP, p)
      if (s > XR - X0 + 0.12) {
        const k = Math.floor((s - (XR - X0)) / 0.62)
        return felt(Math.abs(z) < HW - BORDER ? [RED, CREAM, RED, TEAL, RED, OCHRE][k % 6] : RED, p)
      }
      const inside = Math.max(Math.abs(z) - (HW - BORDER), -4.94 - x, x - (XR - 0.25))
      if (inside < 0.1) return felt(OCHRE, p)
      return felt(RED, p)
    }
    let c = mix(col('#6c8a2e'), col('#97a842'), fbm(x * 1.5, z * 1.5) * 1.6 - 0.35)
    if (WHEAT(x, z)) c = x > -2.45 ? mix(col('#a97d2a'), col('#c99d3c'), noise(x * 6, z * 6)) : mix(col('#cda24a'), col('#f0cd7c'), smooth(0.35, 0.65, Math.sin(z * 15) * 0.5 + 0.5))
    if (PLOW(x, z)) c = mix(col('#3d2718'), col('#85572f'), Math.sin(z * 17 + Math.sin(x * 0.7) * 0.8) * 0.5 + 0.4)
    if (ROWS(x, z)) c = mix(col('#4f3420'), col('#86603a'), Math.cos(x * 13.4) * 0.5 + 0.38)
    if (YARD(x, z)) c = mix(c, mix(col('#b09462'), col('#cdb480'), noise(x * 6, z * 6)), smooth(0.4, 0.72, fbm(x * 1.2 + 3, z * 1.2)) * 0.8)
    const d = Math.abs(z - CANAL(x))
    if (d < 0.33) c = d < 0.22 ? col('#2f8fa6').multiplyScalar(0.9 + noise(x * 5, z * 11) * 0.25) : col('#bfa878')
    return c
  }
  surface(m, 330, 190, (u, v) => face(u * LENGTH, lerp(-HW, HW, v), T), colourTop, { id: 27, out: (p) => outward(p, 1) })
  // изнанка: широкие войлочные полосы
  surface(m, 240, 60, (u, v) => face(u * LENGTH, lerp(-HW, HW, v), -T), (p, u, v) => {
    const s = u * LENGTH, z = lerp(-HW, HW, v)
    if (HW - Math.abs(z) < 0.14) return felt(CREAM, p)
    if (HW - Math.abs(z) < BORDER) return felt(RED, p)
    const k = Math.floor(s / 0.62)
    const zig = Math.abs(((s / 0.62) % 1) - 0.5) * 2
    return felt(k % 2 ? (Math.abs(Math.abs(z) - 1.6) < zig * 0.55 ? OCHRE : DEEP) : CREAM, p)
  }, { id: 23, out: (p) => outward(p, -1) })
  // торцы: слои войлока видны на срезе
  for (const side of [-1, 1]) {
    surface(m, 420, 4, (u, v) => face(u * LENGTH, side * HW, lerp(-T, T, v)), (p, u, v) => felt(v < 0.26 ? RED : v < 0.74 ? CREAM : RED, p), { id: 22, out: () => V(0, 0, side) })
  }
  for (const s of [0, LENGTH]) surface(m, 1, 80, (u, v) => face(s, lerp(-HW, HW, v), lerp(-T, T, u)), (p) => felt(CREAM, p), { id: 22, out: () => (s === 0 ? V(-1, 0, 0) : spine(LENGTH - 0.01, 0).p.clone().sub(spine(LENGTH - 0.1, 0).p)) })

  function outward(p, sign) {
    if (p.x <= XR + 0.01 && p.y < wave(XR, p.z) + 0.5) return V(0, sign, 0)
    const c = V(XR, wave(XR, p.z) + A, p.z)
    return c.sub(p).multiplyScalar(sign)
  }

  // ── орнамент: выпуклые рога, ромбы и строчка ──
  const stitch = (path, r0, r1, color, id = 62) => {
    const pts = path.map(([s, z]) => face(s, z, T + 0.018))
    taper(m, pts, r0, r1, color, { id, n: Math.max(8, path.length * 3), sides: 6, flatten: 0.62, vary: 0.06 })
  }
  // мотив в местных координатах: u вдоль каймы, w поперёк (−1…1)
  const horn = (toGlobal) => {
    for (const k of [-1, 1]) {
      const path = [[k * 0.012, -0.31], [k * 0.014, -0.13], [k * 0.016, 0.0]]
      for (let i = 0; i <= 18; i++) {
        const t = i / 18, a = Math.PI - t * Math.PI * 2.45, rr = 0.2 * (1 - t * 0.72)
        path.push([k * (0.215 + Math.cos(a) * rr), 0.12 + Math.sin(a) * rr])
      }
      stitch(path.map(([u, w]) => toGlobal(u, w)), 0.05, 0.018, CREAM)
      stitch([[0, -0.2], [k * 0.14, -0.2], [k * 0.27, -0.29]].map(([u, w]) => toGlobal(u, w)), 0.033, 0.012, CREAM)
    }
    const [s, z] = toGlobal(0, -0.35)
    const { p, n } = spine(s, z)
    m.add(new THREE.OctahedronGeometry(0.075, 0).scale(1, 0.4, 1).translate(p.x + n.x * (T + 0.02), p.y + n.y * (T + 0.02), z), OCHRE, { id: 63 })
  }
  const diamond = (s, z, size, color) => {
    const { p, n } = spine(s, z)
    const g = new THREE.OctahedronGeometry(size, 0).scale(1, 0.38, 1)
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), n))
    m.add(g.translate(p.x + n.x * (T + 0.015), p.y + n.y * (T + 0.015), p.z + n.z * (T + 0.015)), color, { id: 63 })
  }
  const mid = HW - BORDER / 2 - 0.05
  const flat = XR - X0
  for (const side of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      const s = 0.62 + i * 1.04
      if (s > flat - 0.3) continue
      const flip = i % 2 ? -1 : 1
      horn((u, w) => [s + u, side * (mid + w * flip * 0.98)])
      diamond(s + 0.52, side * mid, 0.14, OCHRE)
      diamond(s + 0.52, side * mid, 0.075, TEAL)
    }
  }
  // кайма вдоль левого торца
  for (let i = 0; i < 6; i++) {
    const z = -2.62 + i * 1.048
    const flip = i % 2 ? -1 : 1
    horn((u, w) => [0.55 + w * flip * 0.98, z + u])
    if (i < 5) { diamond(0.55, z + 0.52, 0.14, OCHRE); diamond(0.55, z + 0.52, 0.075, TEAL) }
  }
  // орнамент на свитке — виден на закрученном краю
  for (let i = 0; i < 5; i++) {
    const s = flat + 0.55 + i * 0.94
    for (const side of [-1, 1]) horn((u, w) => [s + u * (0.9 - i * 0.07), side * (mid + w * 0.98)])
    diamond(s + 0.47, 0, 0.3 - i * 0.032, CREAM)
    diamond(s + 0.47, 0, 0.15 - i * 0.016, TEAL)
  }
  // спираль на торце свитка
  for (const side of [-1, 1]) {
    const pts = []
    for (let i = 0; i <= 70; i++) pts.push(face(flat - 0.6 + (i / 70) * (ROLL + 0.55), side * (HW + 0.012), 0))
    taper(m, pts, 0.042, 0.028, OCHRE, { id: 62, n: 200, sides: 6 })
  }
  // кисти: на левом торце и по углам
  const tassel = (x, y, z, dir, size = 1) => {
    m.add(ball(0.085 * size, x, y - 0.03, z, 1, 1, 1, 2), OCHRE, { id: 64 })
    m.add(new THREE.TorusGeometry(0.055 * size, 0.022 * size, 6, 14).rotateX(Math.PI / 2).translate(x + dir * 0.03, y - 0.12 * size, z), TEAL, { id: 64 })
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * Math.PI * 2, spread = 0.07 + r() * 0.07
      const len = (0.55 + r() * 0.22) * size
      taper(m, [V(x + dir * 0.02, y - 0.1 * size, z), V(x + dir * 0.12 + Math.cos(a) * spread * 0.7, y - len * 0.55, z + Math.sin(a) * spread * 0.7), V(x + dir * (0.1 + r() * 0.12) + Math.cos(a) * spread, y - len, z + Math.sin(a) * spread)], 0.026 * size, 0.008, i % 3 === 0 ? CREAM : RED, { id: 65, n: 10, sides: 4 })
    }
  }
  for (let i = 0; i < 13; i++) {
    const z = lerp(-HW + 0.18, HW - 0.18, i / 12)
    tassel(X0 - 0.06, wave(X0, z) - 0.03, z, -1, i === 0 || i === 12 ? 1.35 : 0.95)
  }

  // ── пшеница, комбайн, пашня с трактором ──
  const stalk = new THREE.ConeGeometry(0.014, 0.34, 3, 1, true).translate(0, 0.17, 0)
  const ear = new THREE.OctahedronGeometry(0.036, 0).scale(0.8, 2.1, 0.8).translate(0, 0.37, 0)
  // комбайн едет влево (канал 1): всё, что он прошёл, ложится стернёй
  const passed = (x, z) => clamp((-x - 2.65) / 2.35 - 0.1, 0, 0.64) / 0.65 + (z > 2.6 ? 0.08 : 0)
  for (let x = -4.82; x < -2.45; x += 0.117) {
    for (let z = 0.42; z < 3.15; z += 0.117) {
      const px = x + (r() - 0.5) * 0.08, pz = z + (r() - 0.5) * 0.08
      if (Math.abs(pz - CANAL(px)) < 0.38) continue
      const s = 0.82 + r() * 0.32 + (noise(px * 1.4, pz * 1.4) - 0.5) * 0.35
      const y = deck(px, pz) - 0.02, cut = pz > 0.8, phase = passed(px, pz)
      const grow = () => m.at(px, y, pz, { s, rz: (r() - 0.5) * 0.28 + 0.07, rx: (r() - 0.5) * 0.22, ry: r() * 3 }, () => {
        m.add(stalk.clone(), '#cfa845', { id: 10, mat: 'leaf', vary: 0.25 })
        m.add(ear.clone(), r() > 0.35 ? '#efc35a' : '#dca83e', { id: 10, mat: 'leaf', vary: 0.3 })
      })
      if (!cut) { grow(); continue }
      m.morph(1, 'vanish', { at: [px, y, pz], phase }, grow)
      m.morph(1, 'grow', { at: [px, y, pz], phase: Math.min(0.99, phase + 0.04) }, () => m.add(new THREE.ConeGeometry(0.024, 0.075, 4, 1, true).translate(px, y + 0.05, pz), '#d4ae55', { id: 10, mat: 'leaf', vary: 0.35 }))
    }
  }
  for (let x = -2.36; x < -1.25; x += 0.13) {
    for (let z = 0.45; z < 3.1; z += 0.2) m.add(new THREE.ConeGeometry(0.022, 0.07, 4, 1, true).translate(x, deck(x, z) + 0.03, z), '#d9b45c', { id: 10, mat: 'leaf', vary: 0.3 })
  }
  const slope = (x, z) => Math.atan2(deck(x + 0.4, z) - deck(x - 0.4, z), 0.8)
  const combineX = (ch) => lerp(-2.0, -3.7, ch[1])
  ctx.mover((s) => combine(s, { auger: -1, reel: false }), (g, t, ch) => {
    const x = combineX(ch)
    g.position.set(x, deck(x, 1.8) + 0.01 + Math.sin(t * 21) * 0.004, 1.8)
    g.rotation.set(0, Math.PI + 0.05, -slope(x, 1.8), 'YZX')
    g.scale.setScalar(1.06)
  })
  // мотовило крутится, пока комбайн работает
  const lean = new THREE.Quaternion(), turn = new THREE.Quaternion(), axle = V(0, 0, 1)
  ctx.mover((s) => combineReel(s), (g, t, ch) => {
    const x = combineX(ch)
    lean.setFromEuler(new THREE.Euler(0, Math.PI + 0.05, -slope(x, 1.8), 'YZX'))
    g.position.set(1.3, 0.34, 0).multiplyScalar(1.06).applyQuaternion(lean).add(V(x, deck(x, 1.8) + 0.01 + Math.sin(t * 21) * 0.004, 1.8))
    g.quaternion.copy(lean).multiply(turn.setFromAxisAngle(axle, -t * 4.5 * ch[1]))
    g.scale.setScalar(1.06)
  }, { ao: false })
  const bale = (x, z, a, s = 1) => {
    m.at(x, deck(x, z) + 0.18 * s, z, { ry: a, s }, () => {
      m.add(wheelGeo(0.2, 0.28, 0, 0, 0, 20), '#dcb250', { id: 18, vary: 0.2 })
      for (const k of [-1, 1]) {
        for (const [rad, c] of [[0.17, '#ecca76'], [0.11, '#c99f43'], [0.05, '#ecca76']]) m.add(new THREE.CircleGeometry(rad, 18).rotateY(k > 0 ? 0 : Math.PI).translate(0, 0, k * (0.142 + (0.2 - rad) * 0.012)), c, { id: 19 })
      }
    })
  }
  for (const [x, z, a] of [[-1.4, 0.75, 0.4], [-1.55, 2.9, -0.7]]) bale(x, z, a)
  for (const [x, z, a] of [[-2.2, 0.86, 0.5], [-2.05, 1.92, -0.3], [-4.72, 2.98, 1.1], [-1.86, 2.46, 0.2], [-1.62, 1.35, 1.4]]) {
    m.morph(1, 'grow', { at: [x, deck(x, z), z], phase: Math.min(0.98, passed(x - 0.9, z) + 0.1) }, () => bale(x, z, a, 1.08))
  }

  m.at(-2.9, deck(-2.9, -1.75) + 0.01, -1.72, { ry: 0.08 }, () => m.at(0, 0, 0, { rz: slope(-2.9, -1.75), s: 1.2 }, () => {
    tractor(m)
    m.add(box(0.06, 0.05, 0.9, -0.68, 0.24, 0), '#2b4f77', { id: 66 })
    m.add(rod(V(-0.42, 0.3, 0), V(-0.68, 0.24, 0), 0.025), '#2b4f77', { id: 66 })
    for (const z of [-0.36, -0.12, 0.12, 0.36]) {
      m.add(rod(V(-0.68, 0.24, z), V(-0.82, 0.08, z), 0.02), '#2b4f77', { id: 66 })
      m.add(new THREE.ConeGeometry(0.07, 0.17, 4).rotateZ(1.9).translate(-0.84, 0.06, z), '#9aa2ab', { id: 8, mat: 'metal' })
    }
  }))
  // ровные ряды всходов
  for (let x = -0.47; x < 3.2; x += 0.469) {
    for (let z = 0.52; z < 3.15; z += 0.215) {
      if (Math.abs(z - CANAL(x)) < 0.42) continue
      const s = 0.085 + r() * 0.04
      m.add(stone(s, r() * 90, 1, 1, 0.85, 1).translate(x + (r() - 0.5) * 0.04, deck(x, z) + s * 0.45, z), r() > 0.5 ? '#55932c' : '#78b23a', { id: 60, vary: 0.4 })
      if (r() < 0.14) m.add(ball(0.04, x, deck(x, z) + s * 1.05, z + 0.03, 1, 1, 1, 1), '#e8542f', { id: 60 })
    }
  }

  // ── кочевье: юрты, кони, овцы, тополя ──
  const stand = (x, z, opts, fn) => m.at(x, deck(x, z) - 0.015, z, opts, fn)
  stand(0.85, -2.05, { ry: -1.25, s: 1.35 }, () => yurt(m))
  stand(2.2, -1.75, { ry: -1.85, s: 0.98 }, () => yurt(m, { door: '#2f6f77' }))
  stand(-0.15, -0.95, { ry: -0.5, s: 0.92 }, () => horse(m, '#8a4c26', { graze: true }))
  stand(1.95, -2.9, { ry: 3.35, s: 0.92 }, () => horse(m, '#4a2f20'))
  stand(1.45, -0.82, { ry: 0.4, s: 0.8 }, () => horse(m, '#d9c3a0', { graze: true }))
  for (const [x, z, a, k] of [[2.2, -0.62, 2.4, 1], [2.6, -0.95, 3.6, 2], [0.45, -0.68, 0.7, 3], [0.2, -2.8, 1.9, 4]]) stand(x, z, { ry: a, s: 0.95 }, () => sheep(m, k, { graze: k % 2 === 0 }))
  fence(m, [[-0.45, -3.12], [1.6, -3.14], [3.15, -3.1]], deck, 0.33)

  const poplar = (x, z) => {
    const y = deck(x, z), h = 0.95 + r() * 0.45
    m.add(cyl(0.032, 0.055, h * 0.5, x, y + h * 0.22, z, 6), '#6b4b30', { id: 4 })
    for (let i = 0; i < 4; i++) {
      const s = 0.19 - i * 0.032
      m.add(stone(s, r() * 80, 2, 0.9, 1.75, 0.9).translate(x + (r() - 0.5) * 0.05, y + h * 0.42 + i * h * 0.19, z + (r() - 0.5) * 0.05), r() > 0.5 ? '#55782a' : '#74923a', { id: 2, vary: 0.45 })
    }
  }
  for (let x = -4.6; x < -1.3; x += 0.62) poplar(x, -3.08 + (r() - 0.5) * 0.08)
  for (const x of [-0.9, -0.95]) poplar(x, x === -0.9 ? -2.4 : -1.4)
  broadleaf(m, -0.95, deck(-0.95, -2.95) - 0.03, -2.95, 0.42, r, ['#6f9234', '#8ca23a'])

  // мостик через канал, травинки и цветы по межам
  m.at(-0.91, deck(-0.91, 0) + 0.03, CANAL(-0.91), {}, () => m.add(box(0.5, 0.06, 0.85, 0, 0.03, 0, 0.02), '#8a6238', { id: 52 }))
  for (let i = 0; i < 640; i++) {
    const x = lerp(-4.88, 3.25, r()), z = lerp(-3.22, 3.22, r())
    if (WHEAT(x, z) || PLOW(x, z) || ROWS(x, z) || Math.abs(z - CANAL(x)) < 0.36) continue
    if (r() < 0.8) tuft(m, x, deck(x, z), z, r)
    else m.add(new THREE.OctahedronGeometry(0.03, 0).translate(x, deck(x, z) + 0.07, z), r() > 0.6 ? '#f6eeda' : r() > 0.5 ? '#f0be2e' : '#c08ad0', { id: 1 })
  }
  for (let i = 0; i < 46; i++) {
    const x = lerp(-4.8, 3.15, r()), z = CANAL(x) + (r() > 0.5 ? 1 : -1) * (0.27 + r() * 0.06)
    m.add(stone(0.035 + r() * 0.05, i, 0).translate(x, deck(x, z) + 0.02, z), '#cdbd94', { id: 30, vary: 0.3 })
  }
  // кусты по краю двора
  for (const [x, z] of [[-1.05, -0.62], [3.1, -3.0], [-1.1, 3.1]]) bush(m, x, deck(x, z) - 0.02, z, 0.11, r)

  // ── урожай (канал 1): корзины, мешки, мешок зерна и прибавление в отаре ──
  const born = (x, z, phase, fn, ch = 1) => m.morph(ch, 'grow', { at: [x, deck(x, z), z], phase }, fn)
  for (const [i, [x, z, c]] of [[0.02, -1.62, '#d9432f'], [0.36, -1.42, '#ef9a25'], [-0.22, -1.28, '#7fae34'], [0.12, -2.12, '#ef9a25']].entries()) {
    born(x, z, 0.35 + i * 0.12, () => {
      const y = deck(x, z)
      m.add(box(0.3, 0.14, 0.22, x, y + 0.07, z, 0.015), '#a6743c', { id: 67 })
      for (let k = 0; k < 11; k++) m.add(ball(0.05, x + (r() - 0.5) * 0.2, y + 0.15 + r() * 0.04, z + (r() - 0.5) * 0.13, 1, 1, 1, 1), c, { id: 68, vary: 0.3 })
    })
  }
  born(-0.05, -2.55, 0.6, () => {
    const y = deck(-0.05, -2.55)
    m.add(new THREE.ConeGeometry(0.34, 0.3, 18).translate(-0.05, y + 0.15, -2.55), '#e8bf55', { id: 69, vary: 0.2 })
    for (const [dx, dz] of [[0.42, 0.05], [0.4, 0.33], [0.62, 0.2]]) m.add(ball(0.12, -0.05 + dx, y + 0.13, -2.55 + dz, 1, 1.25, 1, 2), '#d8caa4', { id: 67 })
  })
  for (const [i, [x, z, a]] of [[-0.3, -0.72, 1.1], [2.95, -2.45, 2.6], [1.15, -0.6, 4.0]].entries()) born(x, z, 0.55 + i * 0.15, () => m.at(x, deck(x, z) - 0.015, z, { ry: a, s: 0.82 }, () => sheep(m, i + 5, { graze: i !== 1 })))

  // ── беда (канал 2): трещины, соль, увядшие посевы, бочки с химией ──
  const crack = rng(97)
  for (let i = 0; i < 44; i++) {
    const wheatSide = i % 3 === 0
    let x = wheatSide ? lerp(-4.7, -2.5, crack()) : lerp(-4.7, -1.35, crack()), z = wheatSide ? lerp(1.4, 3.0, crack()) : lerp(-2.95, -0.5, crack())
    let a = crack() * 6.28
    const start = [x, deck(x, z), z], path = []
    for (let k = 0; k < 5; k++) {
      path.push(V(x, deck(x, z) + 0.014, z))
      a += (crack() - 0.5) * 1.7
      x += Math.cos(a) * 0.15
      z += Math.sin(a) * 0.15
    }
    m.morph(2, 'grow', { at: start, phase: crack() * 0.8 }, () => taper(m, path, 0.036, 0.006, '#1d0f06', { id: 70, n: 14, sides: 4, flatten: 0.5 }))
  }
  for (const [i, [x, z]] of [[0.2, -0.46], [0.46, -0.5], [0.33, -0.72], [2.75, -0.42]].entries()) {
    born(x, z, 0.2 + i * 0.1, () => {
      const y = deck(x, z)
      m.add(cyl(0.11, 0.11, 0.27, x, y + 0.14, z, 16), '#d8cf2c', { id: 71 })
      for (const dy of [0.07, 0.21]) m.add(cyl(0.115, 0.115, 0.028, x, y + dy, z, 16), '#2a2a22', { id: 72 })
    }, 2)
  }
  const inner = (x, z) => x > -4.9 && x < 3.2 && Math.abs(z) < 3.2
  const salt = (x, z) => fbm(x * 1.9 + 11, z * 1.9 + 4) > 0.605 - smooth(1.5, 0.2, Math.abs(z - CANAL(x))) * 0.1
  const when = (x, z) => noise(x * 1.3, z * 1.3) * 0.75
  m.paint(2, '#6f7432', (x, y, z, id) => (id === 27 && inner(x, z) && Math.abs(z - CANAL(x)) < 0.23 ? 0.1 : -1))
  m.paint(2, '#eee8da', (x, y, z, id) => (id === 27 && inner(x, z) && salt(x, z) ? when(x, z) : -1), { vary: 0.1 })
  m.paint(2, '#a98a55', (x, y, z, id) => (id === 27 && inner(x, z) && !PLOW(x, z) && !WHEAT(x, z) && !ROWS(x, z) ? when(x, z) : -1))
  m.paint(2, '#a9793a', (x, y, z, id) => (id === 60 ? when(x, z) : -1), { vary: 0.35 })
  m.paint(2, '#b0903c', (x, y, z, id) => (id === 2 || id === 1 ? when(x, z) : -1), { vary: 0.35 })
  // пыльные вихри уносят верхний слой почвы
  for (const [n, [z, y]] of [[-1.2, 0.55], [-2.35, 0.8], [2.2, 0.65], [0.9, 1.0]].entries()) {
    ctx.mover((s) => {
      const q = rng(60 + n)
      for (let i = 0; i < 16; i++) s.add(ball(0.09 + q() * 0.17, (q() - 0.5) * 1.5, (q() - 0.5) * 0.35 + (i % 5) * 0.05, (q() - 0.5) * 0.6, 1.25, 0.75, 1, 2), q() > 0.5 ? '#c8a877' : '#b29062', { id: 73, mat: 'dust' })
    }, (g, t, ch) => {
      const k = (t * 0.13 + n * 0.27) % 1, x = lerp(-1.2, -5.4, k)
      g.position.set(x, deck(Math.max(x, X0), z) + y + k * 0.7, z)
      g.rotation.y = Math.sin(t * 0.8 + n) * 0.4
      g.visible = ch[2] > 0.05
      g.scale.setScalar(Math.max(0.001, ch[2] * smooth(0, 0.2, k) * smooth(1, 0.7, k) * (0.8 + k * 0.5)))
    }, { ao: false })
  }
  // облако ядохимикатов над грядками
  for (const [n, [x, z]] of [[0.5, 1.3], [2.1, 2.3]].entries()) {
    ctx.mover((s) => {
      const q = rng(80 + n)
      for (let i = 0; i < 20; i++) s.add(ball(0.06 + q() * 0.12, (q() - 0.5) * 1.3, (q() - 0.5) * 0.3, (q() - 0.5) * 1.0, 1.1, 0.8, 1.1, 2), q() > 0.5 ? '#b9d646' : '#d6e27a', { id: 74, mat: 'dust' })
    }, (g, t, ch) => {
      g.position.set(x + Math.sin(t * 0.5 + n * 3) * 0.25, deck(x, z) + 0.62 + Math.sin(t * 0.9 + n) * 0.07, z)
      g.rotation.y = t * 0.18
      g.visible = ch[2] > 0.05
      g.scale.setScalar(Math.max(0.001, smooth(0.25, 1, ch[2])))
    }, { ao: false })
  }

  // ── разумный путь (канал 3): севооборот полосами, капельный полив, лесополоса ──
  const crops = [
    // [z полосы, шаг, рисунок растения]
    [-0.68, 0.2, (x, y, z) => { // подсолнух
      m.add(cyl(0.012, 0.016, 0.24, x, y + 0.12, z, 5), '#5f8a2c', { id: 75 })
      m.add(new THREE.CylinderGeometry(0.085, 0.085, 0.025, 12).rotateX(1.15).translate(x, y + 0.25, z + 0.02), '#f7c21c', { id: 76 })
      m.add(ball(0.036, x, y + 0.262, z + 0.04, 1, 0.8, 1, 1), '#5a3a16', { id: 76 })
    }],
    [-1.12, 0.17, (x, y, z) => m.add(stone(0.082, x * 31 + z, 0, 1.2, 0.55, 1.2).translate(x, y + 0.035, z), '#4fa03c', { id: 77, vary: 0.4 })],
    [-2.42, 0.24, (x, y, z) => m.add(ball(0.092, x, y + 0.06, z, 1, 0.82, 1, 1), '#7fb7a0', { id: 78, vary: 0.25 })],
    [-2.8, 0.17, (x, y, z) => m.add(new THREE.ConeGeometry(0.058, 0.19, 5).translate(x, y + 0.09, z), '#2f6b3a', { id: 79, vary: 0.35 })],
  ]
  crops.forEach(([z, step, plant], n) => {
    for (const dz of [-0.09, 0.09]) {
      for (let x = -4.72 + (dz > 0 ? step / 2 : 0); x < -1.35; x += step) born(x, z + dz, n * 0.14 + (x + 4.8) / 12, () => plant(x, deck(x, z + dz), z + dz), 3)
    }
  })
  for (let x = -4.72; x < -2.45; x += 0.17) {
    for (let z = 1.36; z < 3.12; z += 0.26) born(x, z, 0.2 + (-2.4 - x) / 5, () => m.add(stone(0.055, x * 17 + z * 5, 0, 1, 0.8, 1).translate(x, deck(x, z) + 0.045, z), '#74b23c', { id: 80, vary: 0.4 }), 3)
  }
  for (let x = -0.47, k = 0; x < 3.2; x += 0.469, k++) {
    const line = []
    for (let z = 0.4; z <= 3.17; z += 0.23) line.push(V(x + 0.13, deck(x + 0.13, z) + 0.07, z))
    born(x + 0.13, 0.4, k / 11, () => taper(m, line, 0.019, 0.019, '#22242a', { id: 81, n: 36, sides: 5 }), 3)
    for (let z = 0.52; z < 3.15; z += 0.43) born(x + 0.13, z, 0.3 + z / 7, () => m.add(ball(0.036, x + 0.13, deck(x + 0.13, z) + 0.05, z + 0.07, 1, 1.35, 1, 1), '#63d9ff', { id: 82, mat: 'emit' }), 3)
  }
  for (let i = 0; i < 7; i++) {
    const x = -0.93 + (i % 2) * 0.08, z = 0.55 + i * 0.41
    born(x, z, i / 9, () => broadleaf(m, x, deck(x, z) - 0.03, z, 0.19, r, ['#5f8c30', '#7da23a']), 3)
  }
  for (let i = 0; i < 20; i++) {
    const x = -4.6 + i * 0.4
    born(x, 3.24, 0.15 + i / 28, () => bush(m, x, deck(x, 3.24) - 0.02, 3.24, 0.095, r, i % 2 ? '#4f7f2c' : '#678f30'), 3)
  }

  // над ковром — клок облаков
  for (const [x, y, z, k, phase] of [[-4.3, -2.15, 4.2, 1.05, 0], [3.9, -1.75, 4.0, 0.85, 2.4], [-0.4, -2.75, 2.2, 1.3, 4.2]]) {
    ctx.mover((s) => {
      for (const [dx, dy, dz, rr] of [[0, 0, 0, 0.55], [0.55, -0.06, 0.1, 0.4], [-0.55, -0.08, -0.05, 0.38], [0.2, 0.22, -0.08, 0.36], [-0.22, 0.15, 0.12, 0.3], [1.0, -0.14, 0, 0.24], [-0.96, -0.16, 0.05, 0.22]]) {
        s.add(ball(rr * k, dx * k, dy * k, dz * k, 1.12, 0.7, 1, 3), '#fbfaf5', { id: 36, mat: 'cloud', vary: 0.02 })
      }
    }, (g, t) => g.position.set(x + Math.sin(t * 0.24 + phase) * 0.42, y + Math.sin(t * 0.61 + phase) * 0.1, z))
  }

  // подробности для крупных планов
  fields(m, ctx, { deck, CANAL, salt, when, combineX, slope })

  return { foot: [6.45, 4.8, -0.4] }
}
