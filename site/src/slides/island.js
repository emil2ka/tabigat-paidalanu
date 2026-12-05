// Обложка: целый летающий остров — горы, водохранилище, лес, поля, кочевье, город и карьер.
import * as THREE from 'three'
import { noise, fbm, col, mix, smooth, lerp, clamp, rng, V, spruce, broadleaf, bush, tuft, stone, box, cyl, rod, tube, toPath, wheelGeo } from './geo.js'
import { TAU, rimOf, disc, pool, surface, taper, scatterIn, fringe, crystals, boulder, band } from './shapes.js'
import { haulTruck, excavator, logTruck, logOne, house, tractor, combine, pylon, fence } from './machines.js'
import { dam, sheet, spray } from './dam.js'
import { yurt, horse, sheep, turbineTower, turbineRotor, block, chimney, deer, ball } from './props.js'
import { fates } from './fates.js'

const R = rimOf(10.45, 1.15, 21)
const DEPTH = 13.2
const MID = -0.6, HALF = 2.6, UP = 0.5, DOWN = -0.5
const damZ = (x) => -1.65 - 0.62 * Math.sin(Math.PI * clamp((x - MID + HALF) / (2 * HALF), 0, 1))
const RIVER = [[-0.6, -1.5], [-0.35, 0.5], [0.5, 2.6], [-0.2, 4.8], [-1.0, 6.9], [-0.45, 8.8], [-0.75, 12]]
const ROAD = [[3.5, -4.35], [3.0, -2.2], [2.45, 0.15], [2.15, 2.3], [1.75, 4.6], [2.3, 7.1], [3.3, 9.9]]
const LANE = [[2.45, 0.2], [4.4, 1.25], [7.4, 1.1], [10.6, 0.6]]

const rect = (x0, x1, z0, z1) => (x, z, pad = 0) => x > x0 + pad && x < x1 - pad && z > z0 + pad && z < z1 - pad
const WHEAT = rect(-7.25, -4.55, 3.25, 6.45)
const PLOW = rect(-4.2, -1.95, 3.55, 7.2)
const CITY = rect(3.55, 8.55, -6.55, -2.0)
const FARM = (x, z) => Math.hypot(x + 6.2, z - 1.55) < 1.35

const PIT = [4.95, 4.35], OUT = 2.85, STEP = 0.55, DROP = 0.43, FLOOR = -1.72
const pitR = (x, z) => {
  const dx = (x - PIT[0]) * 0.95, dz = (z - PIT[1]) * 1.06, a = Math.atan2(dz, dx)
  return Math.hypot(dx, dz) + (noise(Math.cos(a) * 2.4 + 9, Math.sin(a) * 2.4 + 2) - 0.5) * 0.55
}

const inner = (x, z) => R(Math.atan2(z, x)) - Math.hypot(x, z)
const bump = (x, z, cx, cz, amp, w) => amp * Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / w)

function ground(x, z) {
  const rr = pitR(x, z), t = (OUT - rr) / STEP
  if (t > 0) {
    const i = Math.floor(t)
    return (i >= 4 ? FLOOR : -(i + smooth(0, 0.2, t - i)) * DROP) + (noise(x * 4.4, z * 4.4) - 0.5) * 0.09
  }
  let h = (fbm(x * 0.42, z * 0.42) - 0.5) * 0.42
  let peaks = bump(x, z, -4.7, -6.3, 4.5, 4.4) + bump(x, z, -1.7, -8.3, 3.3, 2.5) + bump(x, z, -7.5, -3.5, 2.4, 2.8) + bump(x, z, 1.9, -8.2, 2.1, 2.2) + bump(x, z, -2.9, -6.2, 1.2, 2.0)
  peaks *= 0.7 + fbm(x * 1.35 + 4, z * 1.35) * 0.62
  h += peaks + (noise(x * 3.1, z * 3.1) - 0.5) * 0.3 * smooth(0.5, 1.6, peaks)
  const flat = Math.max(WHEAT(x, z) || PLOW(x, z) || CITY(x, z) ? 1 : 0, FARM(x, z) ? 1 : 0)
  if (flat) h = 0.03
  // берега водохранилища и его чаша
  const dx = Math.abs(x - MID), behind = z < damZ(x)
  const bank = smooth(3.9, 3.0, dx) * smooth(-7.0, -6.0, z) * smooth(0.4, -1.0, z)
  h = Math.max(h, bank * (0.9 + (fbm(x * 2, z * 2) - 0.5) * 0.3))
  if (behind) h = lerp(h, -1.2, smooth(2.95, 2.35, dx + (noise(z * 1.7, 3) - 0.5) * 0.35) * smooth(-5.9, -5.0, z + (noise(x * 1.6, 8) - 0.5) * 0.5))
  else {
    const d = toPath(x, z, RIVER)
    h = lerp(-0.95, h, smooth(0.38, 1.02, d))
  }
  const cap = 0.22 + Math.max(0, inner(x, z)) * 1.15
  if (h > cap) h = cap + (h - cap) * 0.12
  return lerp(h, Math.min(h, 0), smooth(0.35, 0, rr - OUT))
}

// ── подземная часть ────────────────────────────────────────────────────────────
const PROFILE = [[0, 1], [0.06, 0.99], [0.17, 0.9], [0.31, 0.75], [0.46, 0.6], [0.61, 0.45], [0.75, 0.31], [0.88, 0.17], [1, 0.004]]
const profile = (v) => {
  for (let i = 1; i < PROFILE.length; i++) if (v <= PROFILE[i][0]) return lerp(PROFILE[i - 1][1], PROFILE[i][1], (v - PROFILE[i - 1][0]) / (PROFILE[i][0] - PROFILE[i - 1][0]))
  return 0
}
function underside(u, v) {
  const a = u * TAU, c = Math.cos(a), s = Math.sin(a)
  const jag = (noise(c * 4.2 + v * 9, s * 4.2 - v * 7) - 0.5) * 2.1 * smooth(0.03, 0.22, v) + (noise(c * 11 + v * 23, s * 11 + v * 17) - 0.5) * 0.95 * smooth(0.015, 0.1, v)
  const rr = Math.max(0, R(a) * profile(v) + jag * (1 - v * 0.68))
  const lift = (noise(c * 6 + 3, s * 6 + v * 13) - 0.5) * 1.05 * smooth(0.07, 0.28, v) * (1 - v * 0.5)
  const top = ground(c * R(a), s * R(a))
  return V(c * rr, top * (1 - smooth(0, 0.07, v)) - v * DEPTH + lift, s * rr)
}
const layer = (p) => {
  const k = noise(p.x * 0.55 + p.z * 0.4, 7) - 0.5, y = p.y
  if (y > -0.62 + k * 0.4) return 0
  if (y > -1.7 + k * 0.8) return 1
  if (y > -2.9 + k * 0.9) return 2
  if (y > -4.4 + k * 1.1) return 3
  return 4
}
const TONES = [['#47301f', '#6f4a2c'], ['#c48e50', '#e8bc7a'], ['#98482f', '#c8754c'], ['#a99b82', '#d4c6a8'], ['#4b4350', '#7d6f76']]

export { R, ground, inner, pitR, UP, DOWN, MID, HALF, damZ, RIVER, ROAD, LANE, WHEAT, PLOW, CITY, FARM, PIT, OUT }

export function island(m, ctx) {
  const r = rng(101)

  disc(m, R, ground, (x, z, y, ny) => {
    const rr = pitR(x, z), n = fbm(x * 2.2, z * 2.2)
    if (rr < OUT) {
      const wall = y > -0.3 ? ['#5a3a22', '#7c522f'] : y > -0.78 ? ['#b97c3c', '#e6b365'] : y > -1.22 ? ['#96482f', '#c46e44'] : ['#17141a', '#38323b']
      let c = mix(col(wall[0]), col(wall[1]), fbm(x * 1.9 + y * 3, y * 9 + z * 1.9) * 1.5 - 0.25)
      if (ny > 0.8) {
        const dust = y > -0.6 ? ['#c29964', '#dcba88'] : y > -1.45 ? ['#a98365', '#cca98a'] : ['#77706c', '#a29890']
        c = mix(col(dust[0]), col(dust[1]), n * 1.6 - 0.3)
        if (y < FLOOR + 0.2) c = mix(c, col('#2a262a'), smooth(0.54, 0.68, fbm(x * 1.6 + 4, z * 1.6)))
      }
      return c
    }
    let c = mix(col('#587a2a'), col('#8fa63c'), fbm(x * 1.2, z * 1.2) * 1.7 - 0.4)
    c = mix(c, col('#3f6022'), smooth(0.52, 0.74, fbm(x * 0.55 + 9, z * 0.55)))
    c = mix(c, col('#b7ab52'), smooth(0.55, 0.75, fbm(x * 0.5 + 31, z * 0.5 + 5)) * smooth(-1, 3, x))
    if (WHEAT(x, z)) c = x > -5.45 ? mix(col('#a97d2a'), col('#c99d3c'), noise(x * 6, z * 6)) : mix(col('#cda24a'), col('#f0cd7c'), smooth(0.35, 0.65, Math.sin(z * 13) * 0.5 + 0.5))
    if (PLOW(x, z)) c = mix(col('#3d2718'), col('#85572f'), Math.sin(x * 15 + Math.sin(z * 0.7) * 0.8) * 0.5 + 0.4)
    if (FARM(x, z)) c = mix(c, mix(col('#a98c5e'), col('#c4aa78'), noise(x * 6, z * 6)), 0.65)
    if (CITY(x, z)) {
      const street = Math.min(Math.abs(((x - 3.55) % 1.25) - 0.62), Math.abs(((z + 6.55) % 1.5) - 0.75))
      c = mix(col('#9d9a92'), col('#bdb9ae'), noise(x * 5, z * 5))
      if (street < 0.14) c = col('#55565c')
    }
    const way = Math.min(toPath(x, z, ROAD), toPath(x, z, LANE))
    c = mix(mix(col('#b39264'), col('#d3b684'), noise(x * 6, z * 6)), c, smooth(0.17, 0.3, way))
    c = mix(c, mix(col('#ac8a5c'), col('#caaa78'), n), 1 - smooth(0.1, 0.5, rr - OUT + (n - 0.5) * 0.4))
    const rock = mix(col('#74665c'), col('#b4a28c'), fbm(x * 2.1, y * 3.1 + z * 1.3))
    c = mix(c, rock, Math.max(smooth(0.25, 0.52, 1 - ny) * smooth(0.25, 0.8, y), smooth(2.0, 2.75, y + (fbm(x * 2.6, z * 2.6) - 0.5) * 1.0)))
    c = mix(c, mix(col('#e8eef4'), col('#ffffff'), n), smooth(2.95, 3.35, y + (noise(x * 3.4, z * 3.4) - 0.5) * 0.75))
    const d = toPath(x, z, RIVER)
    if (z >= damZ(x)) {
      c = mix(col('#bda97c'), c, smooth(0.7, 0.98, d))
      if (y < -0.3) c = mix(col('#4f5f52'), col('#b3a37e'), smooth(-0.75, -0.32, y))
    } else if (Math.abs(x - MID) < 3.1 && y < UP + 0.18 && z > -6.2) c = mix(col('#3f5148'), col('#b0a07c'), smooth(0.1, UP + 0.14, y))
    return c
  }, { rings: 165, spokes: 460, flat: true })
  pool(m, R, ground, UP, (x, z) => z < damZ(x) - 0.08 && Math.abs(x - MID) < 3.05 && z > -6.1, { rings: 120, spokes: 320 })
  pool(m, R, ground, DOWN, (x, z) => z >= damZ(x) + 0.45 && toPath(x, z, RIVER) < 1.0, { rings: 120, spokes: 320 })
  fringe(m, R, ground, r, (x, z) => ground(x, z) > -0.2 && ground(x, z) < 1.0, 820)

  // ── скала под островом ──
  const mid = (p) => V((p[0].x + p[1].x + p[2].x) / 3, (p[0].y + p[1].y + p[2].y) / 3, (p[0].z + p[1].z + p[2].z) / 3)
  for (let n = 0; n < 5; n++) {
    surface(m, 300, 100, underside, (p) => {
      const along = Math.atan2(p.z, p.x) * 10.4
      const c = band(TONES[n][0], TONES[n][1], along * 0.7, p.y * 0.62).multiplyScalar(0.78 + noise(p.x * 1.7 + p.z, p.y * 1.5 + p.z * 1.2) * 0.46)
      if (n === 4) c.lerp(col('#393046'), smooth(-6.5, -12, p.y) * 0.55)
      return c
    }, { id: 20 + n, mat: 'rock', out: (p) => V(p.x, -1.2, p.z), skip: (p) => layer(mid(p)) !== n })
  }
  // угольный пласт и рудные жилы выходят на поверхность скалы
  for (let i = 0; i < 520; i++) {
    const u = r(), v = r() < 0.55 ? 0.245 + (noise(u * 17, 3) - 0.5) * 0.05 + (r() - 0.5) * 0.018 : 0.1 + r() * 0.72
    const p = underside(u, v), coal = Math.abs(v - 0.245) < 0.05
    const s = coal ? 0.1 + r() * 0.17 : 0.07 + r() * r() * 0.3
    m.add(stone(s, i * 1.7, 0, 1.2, 0.8, 1).translate(p.x * 0.99, p.y, p.z * 0.99), coal ? '#1b181e' : ['#9a7650', '#d8a878', '#b0603f', '#c9bb9e', '#6c606a'][layer(p)], { id: coal ? 13 : 30, vary: 0.34 })
  }
  // корни ползут из-под дёрна по породе, а не торчат в воздух
  for (let i = 0; i < 46; i++) {
    const u = r(), v = 0.008 + r() * 0.022, deep = 0.05 + r() * 0.13, sway = (r() - 0.5) * 0.045, twist = 3 + r() * 5
    const path = Array.from({ length: 8 }, (_, k) => {
      const t = k / 7, p = underside(u + sway * Math.sin(t * twist), v + deep * t)
      return p.addScaledVector(V(p.x, 0, p.z).normalize(), 0.05 + t * 0.07)
    })
    taper(m, path, 0.05 + r() * 0.065, 0.008, ['#8a6440', '#a57c50', '#73523a'][i % 3], { id: 4, n: 26, sides: 6 })
  }
  for (const [a, v, c, s] of [[1.15, 0.5, '#4fe0cc', 0.75], [2.25, 0.6, '#a98bff', 0.9], [0.5, 0.62, '#ffbe38', 0.68], [1.75, 0.75, '#ffbe38', 0.6], [1.45, 0.9, '#a98bff', 1.1], [2.8, 0.42, '#4fe0cc', 0.6], [0.2, 0.4, '#a98bff', 0.55], [5.6, 0.55, '#4fe0cc', 0.7], [3.7, 0.5, '#ffbe38', 0.7]]) {
    const p = underside(a / TAU, v)
    crystals(m, p.multiply(V(0.95, 1, 0.95)), V(Math.cos(a) * 0.75, -0.9, Math.sin(a) * 0.75), s, c, r, { count: 7 })
  }

  // ── плотина, водохранилище, станция ──
  dam(m, r, { mid: MID, damZ, piers: 3, half: HALF, TOP: 0.95, LOW: -1.2, DOWN })
  m.at(-1.25, UP + 0.02, -3.75, { ry: 0.45, s: 1.1 }, () => {
    m.add(box(0.56, 0.1, 0.22, 0, 0.04, 0, 0.045), '#c8402f', { id: 59 })
    m.add(cyl(0.012, 0.012, 0.58, 0, 0.37, 0, 6), '#7a5532', { id: 52 })
    m.add(new THREE.ConeGeometry(0.17, 0.46, 3).scale(1, 1, 0.12).translate(0.14, 0.4, 0), '#fbf7ec', { id: 58 })
  })
  m.at(1.45, ground(1.45, -0.55) - 0.01, -0.5, { ry: -0.28, s: 0.84 }, () => house(m, { w: 1.5, h: 0.62, d: 0.82, wall: '#ece3cf', roof: '#a8483a', chimney: false, rise: 0.24 }))

  // водопад с переднего края
  const falls = []
  for (let a = 1.2; a < 2.1; a += 0.004) if (ground(Math.cos(a) * (R(a) - 0.015), Math.sin(a) * (R(a) - 0.015)) < DOWN - 0.27) falls.push(a)
  // у неразумного хозяйства река пересыхает, и водопада нет
  if (falls.length) m.morph(1, 'vanish', {}, () => {
    const a0 = falls[falls.length - 1], a1 = falls[0]
    const rows = [[DOWN, -0.04, 1], [DOWN - 0.16, 0.24, 0.88], [-1.35, 0.46, 0.68], [-2.35, 0.57, 0.48], [-3.4, 0.64, 0.3], [-4.5, 0.69, 0.14], [-5.5, 0.72, 0]]
    const at = (a, y, off, widen) => { const rr = R(a) + off; return [Math.cos(a) * rr + (a - (a0 + a1) / 2) * -widen, y, Math.sin(a) * rr] }
    for (let i = 1; i < rows.length; i++) {
      const [y0, o0, v0] = rows[i - 1], [y1, o1, v1] = rows[i]
      for (let k = 0; k < 6; k++) {
        const A = lerp(a0, a1, k / 6), B = lerp(a0, a1, (k + 1) / 6)
        sheet(m, [at(A, y0, o0, (i - 1) * 0.42), at(B, y0, o0, (i - 1) * 0.42)], [at(A, y1, o1, i * 0.42), at(B, y1, o1, i * 0.42)], v0, v1, 1)
      }
    }
    spray(m, r, 110, (r) => {
      const a = lerp(a0, a1, r()), t = r(), y = -5.5 + t * t * 2.0
      return at(a, y, 0.72 + (r() - 0.5) * 0.65, 2.3 + (r() - 0.5) * 2.4)
    }, 0.09)
  })

  // ── лес и ферма слева ──
  m.at(-6.55, 0.03, 1.25, { ry: 0.5 }, () => house(m, { w: 1.15, h: 0.64, d: 0.86, wall: '#b07c4c', roof: '#8a3c2a' }))
  m.at(-5.55, 0.03, 2.2, { ry: -0.5, s: 0.95 }, () => logTruck(m, 9))
  for (let row = 0; row < 3; row++) for (let i = 0; i < 4 - row; i++) logOne(m, -6.65 + (row * 0.12), 0.13 + row * 0.2, 2.28 + i * 0.23 + row * 0.11, 0.115, 1.0)

  // ── поля ──
  const stalk = new THREE.ConeGeometry(0.016, 0.34, 3, 1, true).translate(0, 0.17, 0)
  const ear = new THREE.OctahedronGeometry(0.042, 0).scale(0.8, 2.1, 0.8).translate(0, 0.37, 0)
  for (let x = -7.2; x < -5.45; x += 0.14) {
    for (let z = 3.32; z < 6.4; z += 0.14) {
      const px = x + (r() - 0.5) * 0.09, pz = z + (r() - 0.5) * 0.09
      if (inner(px, pz) < 0.25) continue
      m.at(px, ground(px, pz) - 0.02, pz, { s: 0.82 + r() * 0.32, rz: (r() - 0.5) * 0.28 + 0.07, rx: (r() - 0.5) * 0.22, ry: r() * 3 }, () => {
        m.add(stalk.clone(), '#cfa845', { id: 10, mat: 'leaf', vary: 0.25 })
        m.add(ear.clone(), r() > 0.35 ? '#efc35a' : '#dca83e', { id: 10, mat: 'leaf', vary: 0.3 })
      })
    }
  }
  m.at(-5.15, 0.05, 4.9, { ry: -Math.PI / 2 + 0.1, s: 0.95 }, () => combine(m))
  m.at(-3.05, 0.05, 5.1, { ry: -Math.PI / 2 - 0.06, s: 1.05 }, () => tractor(m))
  for (const [x, z, a] of [[-4.8, 3.6, 0.4], [-4.75, 6.1, -0.7], [-1.65, 3.75, 1.2]]) {
    m.at(x, ground(x, z) + 0.19, z, { ry: a }, () => {
      m.add(wheelGeo(0.2, 0.28, 0, 0, 0, 20), '#dcb250', { id: 18, vary: 0.2 })
      for (const k of [-1, 1]) m.add(new THREE.CircleGeometry(0.13, 18).rotateY(k > 0 ? 0 : Math.PI).translate(0, 0, k * 0.143), '#c99f43', { id: 19 })
    })
  }
  fence(m, [[-7.2, 3.1], [-1.95, 3.25]], ground, 0.36)
  const poplar = (x, z) => {
    const y = ground(x, z), h = 0.9 + r() * 0.45
    m.add(cyl(0.032, 0.055, h * 0.5, x, y + h * 0.22, z, 6), '#6b4b30', { id: 4 })
    for (let i = 0; i < 4; i++) m.add(stone(0.19 - i * 0.032, r() * 80, 2, 0.9, 1.75, 0.9).translate(x, y + h * 0.42 + i * h * 0.19, z), r() > 0.5 ? '#55782a' : '#74923a', { id: 2, vary: 0.45 })
  }
  for (let z = 3.7; z < 7.4; z += 0.58) poplar(-1.62, z + (r() - 0.5) * 0.08)

  // ── кочевье ──
  const stand = (x, z, opts, fn) => m.at(x, ground(x, z) - 0.015, z, opts, fn)
  stand(4.1, -0.35, { ry: -1.35, s: 1.15 }, () => yurt(m))
  stand(5.65, -0.7, { ry: -1.8, s: 0.92 }, () => yurt(m, { door: '#2f6f77' }))
  stand(6.9, 0.15, { ry: -2.1, s: 0.78 }, () => yurt(m))
  for (const [x, z, a, c, g] of [[3.45, 0.55, 0.3, '#8a4c26', true], [5.05, 0.5, 2.9, '#4a2f20', false], [7.75, -0.6, 1.9, '#d9c3a0', true], [6.1, 1.75, -0.4, '#6f3d20', false]]) stand(x, z, { ry: a, s: 0.82 }, () => horse(m, c, { graze: g }))
  for (const [x, z, a, k] of [[3.1, 1.55, 2.4, 1], [3.7, 1.95, 3.6, 2], [4.5, 1.85, 0.7, 3], [7.25, 0.65, 1.9, 4], [8.05, 0.25, 5.1, 5], [3.5, 1.15, 4.2, 6]]) {
    const flock = () => stand(x, z, { ry: a, s: 0.85 }, () => sheep(m, k, { graze: k % 2 === 0 }))
    if (k % 3) m.morph(1, 'vanish', { at: [x, ground(x, z), z], phase: k / 9 }, flock)
    else flock()
  }

  // ── город с монументом и трубами ──
  const walls = ['#e9e2d3', '#d9a574', '#b8cbd8', '#c8705a', '#f1ede2', '#9fb9a8']
  for (const [x, z, w, h, d] of [[4.15, -5.65, 0.7, 1.7, 0.7], [5.4, -5.9, 0.62, 2.45, 0.62], [6.65, -5.6, 0.74, 1.35, 0.6], [4.2, -4.2, 0.78, 0.72, 0.62], [6.65, -4.15, 0.7, 1.05, 0.74], [7.9, -4.3, 0.62, 1.55, 0.62], [7.85, -5.6, 0.55, 0.9, 0.55], [4.15, -2.75, 0.82, 0.55, 0.62], [6.7, -2.7, 0.9, 0.62, 0.6]]) {
    m.at(x, ground(x, z) - 0.02, z, {}, () => block(m, w, h, d, walls[Math.floor(r() * walls.length)], { seed: Math.floor(r() * 999) }))
  }
  // Бәйтерек: белые ветви держат золотой шар
  m.at(5.4, ground(5.4, -3.45), -3.45, { s: 1.12 }, () => {
    m.add(cyl(0.52, 0.6, 0.12, 0, 0.06, 0, 28), '#d8d2c6', { id: 72 })
    m.add(cyl(0.07, 0.1, 1.9, 0, 1.0, 0, 12), '#f4f3ee', { id: 70 })
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU, P = (d, y, tw) => V(Math.cos(a + tw) * d, y, Math.sin(a + tw) * d)
      taper(m, [P(0.34, 0.1, 0), P(0.15, 0.85, 0.12), P(0.15, 1.65, 0.26), P(0.3, 2.2, 0.34), P(0.34, 2.46, 0.36)], 0.032, 0.014, '#f8f7f2', { id: 70, n: 24, sides: 5, vary: 0.03 })
    }
    m.add(new THREE.IcosahedronGeometry(0.31, 3).translate(0, 2.52, 0), '#ffbe2e', { id: 71, mat: 'metal', vary: 0.22 })
  })
  const stacks = [[8.55, -2.85, 2.25], [9.0, -1.75, 1.8], [7.95, -2.25, 1.55]]
  for (const [x, z, h] of stacks) m.at(x, ground(x, z) - 0.03, z, {}, () => chimney(m, h, 0.19))
  stacks.forEach(([x, z, h], n) => {
    for (let j = 0; j < 3; j++) {
      ctx.mover((s) => {
        for (const [dx, dy, dz, rr] of [[0, 0, 0, 0.2], [0.17, 0.08, 0.05, 0.14], [-0.13, 0.1, -0.04, 0.12]]) s.add(ball(rr, dx, dy, dz, 1, 0.85, 1, 2), '#e2e0dc', { id: 36, mat: 'mist' })
      }, (g, t) => {
        const k = (t * 0.16 + j / 3 + n * 0.19) % 1
        g.position.set(x + k * k * 1.35, h + 0.12 + k * 1.7, z)
        g.scale.setScalar(0.35 + Math.sin(k * Math.PI) * 1.0)
      })
    }
  })

  // ── ветряки ──
  const mills = [[9.05, -0.35, 3.0, -0.18], [8.9, 2.15, 2.55, -0.14], [3.25, -8.55, 2.7, 0.0], [5.6, -7.8, 2.4, 0.06]]
  mills.forEach(([x, z, h, a], n) => {
    const y = ground(x, z) - 0.05
    m.at(x, y, z, { ry: -Math.PI / 2 + a }, () => turbineTower(m, h))
    const face = V(Math.sin(a), 0, Math.cos(a))
    ctx.mover((s) => turbineRotor(s, h * 0.46), (g, t) => {
      g.position.set(x + face.x * 0.24, y + h + 0.03, z + face.z * 0.24)
      g.rotation.set(0, a, -t * (0.9 + n * 0.13) - n)
    })
  })

  // ── ЛЭП от станции к городу ──
  const poles = [[2.0, 1.15, 1.7], [3.2, -1.65, 1.75]]
  for (const [x, z, h] of poles) m.at(x + 0.55, ground(x + 0.55, z) - 0.04, z, { ry: 0.4, s: 0.8 }, () => pylon(m, h))
  for (const off of [-0.3, 0.3]) {
    const pts = [V(1.55 + off * 0.3, 0.72, -0.3), V(2.55 + off * 0.35, 1.12, 1.15 + off * 0.3), V(3.75 + off * 0.35, 1.15, -1.65 + off * 0.3), V(4.4 + off * 0.3, 1.0, -2.6)]
    for (let i = 1; i < pts.length; i++) {
      const c = pts[i - 1].clone().lerp(pts[i], 0.5)
      c.y -= 0.16
      m.add(tube([pts[i - 1], c, pts[i]], 0.011, 20, 4), '#2b2f36', { id: 53 })
    }
  }

  // ── карьер ──
  m.morph(2, 'vanish', { at: [4.35, FLOOR, 4.05] }, () => m.at(4.35, FLOOR, 4.05, { ry: 0.25, s: 0.92 }, () => excavator(m)))
  m.morph(2, 'vanish', { at: [6.0, FLOOR, 4.75] }, () => m.at(6.0, FLOOR, 4.75, { ry: 2.3, s: 0.8 }, () => haulTruck(m, { load: true, seed: 8 })))
  m.at(3.0, ground(3.0, 7.55), 7.55, { ry: 2.75, s: 0.82 }, () => haulTruck(m, { load: true, seed: 22 }))
  m.at(7.75, ground(7.75, 5.6), 5.6, { ry: 1.25, s: 0.7 }, () => haulTruck(m, { load: false, seed: 31 }))
  for (const [x, y, z, s] of [[5.5, FLOOR, 3.2, 0.45], [4.7, FLOOR, 5.2, 0.34], [7.9, 0.0, 4.0, 0.5], [6.9, 0.0, 6.9, 0.42]]) {
    m.add(new THREE.ConeGeometry(s, s * 0.84, 18, 4, true).translate(x, y + s * 0.4, z), '#17151a', { id: 13, vary: 0.5 })
    for (let i = 0; i < s * 50; i++) {
      const t = r(), a = r() * 6.28, rad = s * (0.2 + t * 0.95)
      m.add(stone(0.035 + r() * 0.055, i + x * 7, 0).translate(x + Math.cos(a) * rad, y + Math.max(0.02, s * 0.82 * (1 - rad / s)), z + Math.sin(a) * rad), '#38323c', { id: 13, vary: 0.45 })
    }
  }

  // ── растительность и камни ──
  const clearOf = (x, z) => toPath(x, z, ROAD) > 0.45 && toPath(x, z, LANE) > 0.4 && !WHEAT(x, z, -0.2) && !PLOW(x, z, -0.2) && !CITY(x, z, -0.25) && !FARM(x, z)
    && pitR(x, z) > OUT + 0.4 && (z < damZ(x) ? !(Math.abs(x - MID) < 3.0 && z > -6.0 && ground(x, z) < UP + 0.15) : toPath(x, z, RIVER) > 0.95)
    && !(Math.abs(x - 1.45) < 1.0 && Math.abs(z + 0.5) < 0.75) && !(Math.abs(x + 6.0) < 1.5 && Math.abs(z - 2.2) < 0.85)
    && Math.abs(z - damZ(x)) + Math.max(0, Math.abs(x - MID) - HALF - 0.3) > 0.8
  const slope = (x, z) => Math.hypot(ground(x + 0.22, z) - ground(x, z), ground(x, z + 0.22) - ground(x, z))
  const woods = (x, z) => clearOf(x, z) && ground(x, z) < 2.35 && slope(x, z) < 0.42 && (x < -3.1 || z < -5.8 || (x < 1.5 && z < -4.6))
  for (const [x, z] of scatterIn(r, R, 300, 0.46, woods, 0.28, 40000)) {
    const h = 0.6 + r() * 0.62, y = ground(x, z)
    const tree = () => {
      if (r() < 0.07 && y < 0.7) broadleaf(m, x, y - 0.05, z, h * 0.44, r, ['#d29a2c', '#c9742a', '#8fa436'])
      else spruce(m, x, y - 0.08, z, h, r, { tone: r() })
    }
    // в неразумном варианте сплошная рубка: на месте деревьев пни
    if (noise(x * 0.55 + 4, z * 0.55) > 0.47 && y < 1.6) {
      m.morph(1, 'fall', { at: [x, y, z], phase: noise(x, z) * 0.8 }, tree)
      m.morph(1, 'grow', { at: [x, y, z], phase: 0.85 }, () => m.add(cyl(0.075, 0.095, 0.15, x, y + 0.06, z, 9), '#a8784a', { id: 4 }))
    } else tree()
  }
  const loose = (x, z) => clearOf(x, z) && ground(x, z) < 0.9 && x > -3.1 && !(x > 2.8 && x < 8.4 && z > -1.5 && z < 2.1) && !mills.some(([a, b]) => Math.hypot(x - a, z - b) < 0.55) && !stacks.some(([a, b]) => Math.hypot(x - a, z - b) < 0.5)
  for (const [x, z] of scatterIn(r, R, 62, 0.62, loose, 0.3, 20000)) {
    if (r() < 0.3) broadleaf(m, x, ground(x, z) - 0.05, z, 0.3 + r() * 0.16, r, ['#6f9234', '#8ca23a', '#b9a436'])
    else spruce(m, x, ground(x, z) - 0.06, z, 0.5 + r() * 0.5, r, { tone: r() })
  }
  for (const [x, z] of scatterIn(r, R, 190, 0.34, (x, z) => clearOf(x, z) && ground(x, z) < 1.5, 0.18, 20000)) bush(m, x, ground(x, z) - 0.04, z, 0.06 + r() * 0.08, r)
  for (const [x, z] of scatterIn(r, R, 650, 0.22, (x, z) => clearOf(x, z) && ground(x, z) < 0.8, 0.12, 30000)) tuft(m, x, ground(x, z), z, r)
  for (const [x, z] of scatterIn(r, R, 130, 0.3, (x, z) => clearOf(x, z) && ground(x, z) < 0.5, 0.2, 9000)) m.add(new THREE.OctahedronGeometry(0.034, 0).translate(x, ground(x, z) + 0.08, z), r() > 0.6 ? '#f6eeda' : r() > 0.5 ? '#f0be2e' : '#e06a5a', { id: 1 })
  for (let i = 0; i < 130; i++) {
    const k = 1 + Math.floor(r() * (RIVER.length - 1)), t = r()
    const x = lerp(RIVER[k - 1][0], RIVER[k][0], t) + (r() > 0.5 ? 1 : -1) * (0.6 + r() * 0.35), z = lerp(RIVER[k - 1][1], RIVER[k][1], t)
    if (inner(x, z) < 0.2 || z < damZ(x) + 0.6 || toPath(x, z, ROAD) < 0.25) continue
    const s = 0.045 + r() * r() * 0.17
    m.add(stone(s, i * 3.1, 0).translate(x, ground(x, z) + s * 0.25, z), r() > 0.5 ? '#9b968b' : '#bdb6a6', { id: 30, vary: 0.25 })
  }
  for (const [x, z, a] of [[-3.9, -0.4, 0.6], [-4.5, 0.2, 3.4]]) stand(x, z, { ry: a, s: 0.85 }, () => deer(m, { antlers: a < 1 }))
  // мостик
  m.at(0.46, DOWN + 0.28, 2.65, { ry: -0.08 }, () => {
    m.add(box(1.85, 0.08, 0.5, 0, 0.22, 0, 0.025), '#9a6c40', { id: 52 })
    for (const s of [-1, 1]) {
      m.add(box(1.85, 0.04, 0.04, 0, 0.42, s * 0.23), '#b88650', { id: 52 })
      for (let x = -0.85; x <= 0.86; x += 0.34) m.add(box(0.04, 0.2, 0.04, x, 0.33, s * 0.23), '#b88650', { id: 52 })
      for (const x of [-0.45, 0.45]) m.add(box(0.1, 0.44, 0.1, x, 0.0, s * 0.18), '#6e4a2c', { id: 52 })
    }
  })

  // ── воздушный шар ──
  ctx.mover((s) => {
    for (let i = 0; i < 12; i++) {
      const pts = [[0.02, 1.38], [0.36, 1.31], [0.62, 1.05], [0.68, 0.74], [0.54, 0.42], [0.3, 0.14], [0.16, 0.0]].map(([x, y]) => new THREE.Vector2(x, y)).reverse()
      s.add(new THREE.LatheGeometry(pts, 5, (i / 12) * TAU, TAU / 12), ['#d8402f', '#f6ead0', '#2f7277', '#f6ead0'][i % 4], { id: 40 + (i % 4), mat: 'lit', vary: 0.03 })
    }
    s.add(box(0.26, 0.2, 0.26, 0, -0.46, 0, 0.04), '#8a5a30', { id: 52, mat: 'lit' })
    for (const x of [-0.12, 0.12]) for (const z of [-0.12, 0.12]) s.add(rod(V(x, -0.37, z), V(x * 1.1, 0.03, z * 1.1), 0.008, 4), '#4a3524', { id: 53 })
    s.add(ball(0.055, 0, -0.14, 0, 1, 1.5, 1), '#ffb83a', { id: 11, mat: 'emit' })
  }, (g, t) => {
    g.position.set(-10.2 + Math.sin(t * 0.17) * 0.55, 3.2 + Math.sin(t * 0.52) * 0.3, 1.6)
    g.rotation.y = t * 0.12
  })
  // птицы
  for (const [rad, y, speed, phase] of [[3.4, 5.6, 0.3, 0], [4.3, 6.1, 0.24, 2.4], [2.7, 5.9, 0.37, 4.3]]) {
    ctx.mover((s) => {
      s.at(rad, 0, 0, { ry: Math.PI / 2 }, () => {
        for (const k of [-1, 1]) s.add(new THREE.ConeGeometry(0.075, 0.44, 4).rotateX(k * Math.PI / 2).scale(1, 0.22, 1).rotateX(-k * 0.34).translate(0, 0.07, k * 0.21), '#2c2a30', { id: 32 })
        s.add(ball(0.065, 0, 0, 0, 0.8, 0.7, 1.9, 1).rotateY(Math.PI / 2), '#34313a', { id: 32 })
      })
    }, (g, t) => {
      g.position.set(-3.6, y + Math.sin(t * 1.3 + phase) * 0.18, -4.6)
      g.rotation.y = t * speed + phase
    })
  }
  // летающие глыбы и облака вокруг скалы
  for (const [x, y, z, s, phase] of [[-10.4, -4.3, 3.0, 0.85, 0], [9.9, -3.4, 4.2, 0.62, 1.7], [-7.3, -8.5, 3.6, 0.52, 3.1], [6.9, -7.9, 4.0, 0.74, 4.4], [3.3, -11.3, 2.2, 0.36, 5.5], [11.3, -6.1, -2.0, 0.45, 2.6]]) {
    ctx.mover((s2) => boulder(s2, 0, 0, 0, s, 13 + phase), (g, t) => {
      g.position.set(x, y + Math.sin(t * 0.68 + phase) * 0.28, z)
      g.rotation.y = Math.sin(t * 0.27 + phase) * 0.4
    })
  }
  for (const [x, y, z, k, phase] of [[-9.0, -6.2, 5.0, 1.35, 0], [8.8, -9.4, 3.4, 1.15, 2.2], [11.2, 3.4, -4.0, 0.8, 4.1]]) {
    ctx.mover((s) => {
      for (const [dx, dy, dz, rr] of [[0, 0, 0, 0.55], [0.55, -0.06, 0.1, 0.4], [-0.55, -0.08, -0.05, 0.38], [0.2, 0.22, -0.08, 0.36], [-0.22, 0.15, 0.12, 0.3], [1.0, -0.14, 0, 0.24], [-0.96, -0.16, 0.05, 0.22]]) {
        s.add(ball(rr * k, dx * k, dy * k, dz * k, 1.12, 0.7, 1, 3), '#fbfaf5', { id: 36, mat: 'cloud', vary: 0.02 })
      }
    }, (g, t) => g.position.set(x + Math.sin(t * 0.19 + phase) * 0.6, y + Math.sin(t * 0.47 + phase) * 0.14, z))
  }

  fates(m, ctx, { R, ground, pitR, OUT, FLOOR, damZ, MID, UP, DOWN, RIVER, toPath, inner, clearOf })

  return { foot: [8.6, 8.6, 0], under: 1.2, over: 1.7 }
}
