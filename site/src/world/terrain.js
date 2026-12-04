// Рельеф макета: высоты, русло реки, водохранилище, карьер, угодья и их краски.
import * as THREE from 'three'
import { rng, tag, canvasTexture } from '../kit.js'
import { mapU, mapV, mapX, mapZ } from './grid.js'

// середина долины: здесь стоят все хозяйства; дальше — только пейзаж
export const X0 = -34, X1 = 34, Z0 = -21, Z1 = 21
/** Насколько далеко точка от середины долины. */
export const outside = (x, z) => Math.hypot(Math.max(Math.abs(x) - 34, 0), Math.max(-22 - z, z - 22, 0))

const clamp = THREE.MathUtils.clamp
const lerp = THREE.MathUtils.lerp
export const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

// ── шум ────────────────────────────────────────────────────────────────────────
const hash = (x, y) => {
  let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}
export function noise(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y)
  let fx = x - ix, fy = y - iy
  fx = fx * fx * (3 - 2 * fx)
  fy = fy * fy * (3 - 2 * fy)
  return lerp(lerp(hash(ix, iy), hash(ix + 1, iy), fx), lerp(hash(ix, iy + 1), hash(ix + 1, iy + 1), fx), fy)
}
export const fbm = (x, y, n = 4) => {
  let s = 0, a = 0.5
  for (let i = 0; i < n; i++) {
    s += noise(x, y) * a
    x = x * 2.03 + 17.1
    y = y * 2.03 + 9.2
    a *= 0.5
  }
  return s / (1 - 0.5 ** n)
}

// ── река ───────────────────────────────────────────────────────────────────────
// от ледника в горах — через водохранилище и плотину — к переднему краю макета
const RIVER = [
  [-21, -13.5], [-19.5, -9.6], [-17.2, -6.4], [-15.4, -3.4], [-13.6, -0.6], [-12.8, 2.2],
  [-10.6, 4.6], [-10.9, 8.2], [-8.4, 11.6], [-8.9, 15.4], [-6.6, 18.4], [-6.2, 21.6],
]
export const riverCurve = new THREE.CatmullRomCurve3(RIVER.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', 0.5)
// ниже по течению река уходит к переднему краю кадра и дальше
export const downCurve = new THREE.CatmullRomCurve3(
  [[-6.2, 21.6], [-5.2, 26], [-8.8, 32.5], [-6, 41], [-11, 52], [-6.5, 67], [-13, 95]].map(([x, z]) => new THREE.Vector3(x, 0, z)),
  false, 'catmullrom', 0.5,
)
const samples = [
  ...riverCurve.getSpacedPoints(220).map((p, i) => [p.x, p.z, i / 220]),
  ...downCurve.getSpacedPoints(190).slice(1).map((p, i) => [p.x, p.z, 1 + (i + 1) / 190]),
]
const AWAY = { d: 40, s: 1 }

export function riverInfo(x, z) {
  if (x < -40 || x > 16 || z < -30) return AWAY
  let best = 1e9, at = 0
  const probe = (i) => {
    const dx = samples[i][0] - x, dz = samples[i][1] - z
    const d = dx * dx + dz * dz
    if (d < best) { best = d; at = i }
  }
  for (let i = 0; i < samples.length; i += 6) probe(i)
  const mid = at
  for (let i = Math.max(0, mid - 6); i <= Math.min(samples.length - 1, mid + 6); i++) probe(i)
  return { d: Math.sqrt(best), s: samples[at][2] }
}

export const DAM = { x: -13.05, z: 1.15, angle: 0.34 } // центр плотины и поворот поперёк русла
export const WATER = 2.05 // уровень водохранилища
export const LAKE = { x: -15.6, z: -3.3, rx: 5.4, rz: 4.5 }
export const riverLevel = (s) => lerp(0.55, -0.22, smooth(0.36, 1, s))

// ── карьер ─────────────────────────────────────────────────────────────────────
export const PIT = { x: 20.5, z: 9.2, rx: 10.4, rz: 8.4, benches: 5, step: 1.18 }
export function pitK(x, z) {
  const dx = (x - PIT.x) / PIT.rx, dz = (z - PIT.z) / PIT.rz
  const wob = (fbm(x * 0.34 + 3, z * 0.34) - 0.5) * 0.17
  return Math.hypot(dx, dz) + wob
}

// ── угодья ─────────────────────────────────────────────────────────────────────
export const FIELDS = [
  // x0, x1, z0, z1, поворот борозд, культура
  [-31, -23.2, 6.2, 12.4, 0.05, 'wheat'],
  [-22.6, -14.4, 6.6, 12.2, 1.57, 'green'],
  [-31, -24.4, 13.1, 19, 1.57, 'plow'],
  [-23.7, -16.8, 12.9, 19, 0.05, 'gold'],
  [-16.1, -11.8, 14.0, 19, 1.57, 'wheat'],
  [-5.4, 2.0, 11.2, 18.8, 0.02, 'gold'],
  [2.7, 8.0, 11.2, 14.7, 1.57, 'green'],
  [2.7, 8.0, 15.4, 18.8, 0.02, 'plow'],
]
export const fieldAt = (x, z) => FIELDS.find((f) => x > f[0] && x < f[1] && z > f[2] && z < f[3])
export const PASTURE = { x: 2.4, z: 1.2, rx: 9.2, rz: 7.2 }
export const CITY = { x: 20.5, z: -11.2, rx: 12.4, rz: 7.6 }
export const FOREST = { x: -26.5, z: -1.2, rx: 8.6, rz: 7.8 }

const ell = (o, x, z) => Math.hypot((x - o.x) / o.rx, (z - o.z) / o.rz)

// горы: несколько вершин, сложенных с гребнями
const PEAKS = [
  [-27.5, -15.5, 11.6, 9.4],
  [-18.2, -18.4, 9.2, 8.2],
  [-33, -7.2, 7.4, 7.2],
  [-8.6, -19.6, 6.6, 7.4],
  [-34.5, -19.5, 9.5, 8],
  [-0.5, -22, 4.2, 7],
  [-31, -31, 13.5, 13],
  [-46, -17, 10.5, 12],
  [-13, -33, 9.5, 11],
  [-50, -40, 17, 17],
]
function mountains(x, z) {
  if (x > 14 || z > 16) return 0
  const wx = x + (fbm(x * 0.16, z * 0.16) - 0.5) * 4.2
  const wz = z + (fbm(x * 0.16 + 40, z * 0.16) - 0.5) * 4.2
  let h = 0
  for (const [px, pz, ph, pr] of PEAKS) {
    const d = Math.hypot(wx - px, wz - pz) / pr
    if (d >= 1) continue
    const k = (1 - d) ** 1.55
    h = Math.max(h, ph * k) + Math.min(h, ph * k) * 0.14
  }
  if (h <= 0) return 0
  const ridge = 1 - Math.abs(fbm(x * 0.36 + 5, z * 0.36, 4) * 2 - 1)
  return h * (0.74 + ridge * 0.42) + (fbm(x * 1.1, z * 1.1, 3) - 0.5) * Math.min(1, h / 3) * 0.55
}

// горный венец вокруг долины; справа сзади оставлен проход в степь
function range(x, z) {
  const back = smooth(27, 58, -z)
  const side = smooth(50, 88, Math.abs(x)) * (z < 30 ? 1 : 0.55)
  const open = smooth(6, 34, x) * smooth(24, 46, -z) * (1 - smooth(96, 150, -z))
  const k = Math.max(back, side) * (1 - open * 0.86)
  if (k <= 0.001) return 0
  const wx = x + (fbm(x * 0.05, z * 0.05) - 0.5) * 11
  const ridge = 1 - Math.abs(fbm(wx * 0.052 + 9, z * 0.052 + 2, 4) * 2 - 1)
  const big = fbm(wx * 0.024 + 3, z * 0.024 + 5, 3)
  const m = ridge ** 3 * 7.5 + Math.max(0, big - 0.35) * 23 + 0.6
  const west = smooth(18, -50, x) // слева сзади горы выше: там ледник и исток реки
  return k * m * (0.74 + west * 0.42 + smooth(70, 140, -z) * 0.28) + (fbm(x * 0.5, z * 0.5, 3) - 0.5) * k * 0.9
}

/** Высота земли в точке макета. */
export function height(x, z) {
  let h = 0.85 + (fbm(x * 0.085 + 11, z * 0.085 + 4) - 0.5) * 1.5 + (fbm(x * 0.42, z * 0.42) - 0.5) * 0.2
  // предгорья и горы
  h += mountains(x, z)
  h += smooth(1.35, 0.35, ell(FOREST, x, z)) * 1.25
  // гряда под ветряками
  h += Math.exp(-(((x - 3.4) / 8.2) ** 2 + ((z + 15.6) / 3.6) ** 2)) * 3.1
  // ровные места: город, поля
  const flatCity = smooth(1.25, 0.8, ell(CITY, x, z))
  h = lerp(h, 0.9, flatCity)
  if (z > 4.6) {
    const flat = smooth(4.6, 7.6, z) * smooth(13, 8, x)
    h = lerp(h, 0.62 + (fbm(x * 0.12, z * 0.12) - 0.5) * 0.28, flat)
  }
  // долина реки и русло
  const far = outside(x, z)
  if (far > 0) h += smooth(0, 26, far) * (fbm(x * 0.045 + 3, z * 0.045 + 8) - 0.46) * 6
  h += range(x, z)
  const r = riverInfo(x, z)
  const lake = ell(LAKE, x, z) < 1.9 ? ell(LAKE, x + (fbm(x * 0.5, z * 0.5) - 0.5) * 1.4, z + (fbm(x * 0.5 + 9, z * 0.5) - 0.5) * 1.4) : 9
  const below = (x - DAM.x) * Math.sin(DAM.angle) + (z - DAM.z) * Math.cos(DAM.angle) // + ниже плотины
  if (r.s < 0.36) {
    const valley = smooth(3.4, 0.7, r.d)
    h = lerp(h, Math.min(h, lerp(3.4, 0.9, smooth(0, 0.2, r.s))), valley)
  }
  if (lake < 1.4 && below < 0.2) h = lerp(h, Math.min(h, WATER - 1.45), smooth(1.18, 0.72, lake))
  if (r.s > 0.36 || below > 0.2) {
    const bed = riverLevel(r.s) - 0.55
    h = lerp(h, Math.min(h, 0.75), smooth(3.8, 1.6, r.d))
    h = lerp(h, Math.min(h, bed), smooth(1.45, 0.65, r.d))
  } else if (r.d < 1) h = Math.min(h, lerp(riverLevelUp(r.s) - 0.4, h, smooth(0.45, 1, r.d)))
  // берега водохранилища не ниже уровня воды
  if (below < 0.1 && lake > 1.0 && lake < 1.75 && r.s > 0.12) h = Math.max(h, lerp(WATER + 0.34 * smooth(1.0, 1.16, lake), h, smooth(1.3, 1.75, lake)))
  // плечи плотины
  const across = Math.abs((x - DAM.x) * Math.cos(DAM.angle) - (z - DAM.z) * Math.sin(DAM.angle))
  if (Math.abs(below) < 2.2 && across > 3.3 && across < 7) {
    const k = smooth(2.2, 0.5, Math.abs(below)) * smooth(3.3, 4.1, across) * smooth(7, 4.8, across)
    h = lerp(h, Math.max(h, WATER + 0.75 + (fbm(x * 0.8, z * 0.8) - 0.5) * 0.4), k)
  }
  // карьер: уступы вниз
  const k = pitK(x, z)
  if (k < 1.12) {
    h = lerp(h, 0.9, smooth(1.12, 1.0, k))
    if (k < 1) {
      const t = clamp((1 - k) / 0.8, 0, 0.999) * PIT.benches
      const n = Math.floor(t)
      const depth = (n + smooth(0.52, 0.9, t - n)) * PIT.step
      h = 0.9 - depth + (fbm(x * 1.6, z * 1.6) - 0.5) * 0.09
    }
  }
  return h
}
// верхнее течение спускается с гор к водохранилищу
export const riverLevelUp = (s) => lerp(4.1, WATER, smooth(0.0, 0.2, s))

/** Что за место: по нему макет красится, а клик понимает, куда нажали. */
export function regionAt(x, z, h = height(x, z)) {
  if (pitK(x, z) < 1.06) return 'quarry'
  const r = riverInfo(x, z)
  if (r.d < 2.2 || ell(LAKE, x, z) < 1.1) return 'water'
  if (ell(CITY, x, z) < 1.0) return 'city'
  if (fieldAt(x, z)) return 'farm'
  if (ell(FOREST, x, z) < 1.08) return 'forest'
  if (h > 3.6 && x < -4) return 'forest'
  if (ell(PASTURE, x, z) < 1.15) return 'pasture'
  if (outside(x, z) > 1.5) return null
  if (z < -12 && x > -6 && x < 12) return 'wind'
  if (z > 5) return 'farm'
  if (x < -14) return 'forest'
  return 'pasture'
}

// ── краски и чертёжные значки ──────────────────────────────────────────────────
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const rgb = (hex) => {
  const n = parseInt(hex.slice(1), 16)
  return [n >> 16, (n >> 8) & 255, n & 255]
}
const P = Object.fromEntries(Object.entries({
  steppe: '#a99a52', steppeDry: '#c6ac66', grass: '#6f8a36', meadow: '#8b9a45',
  forest: '#3d5526', forestLight: '#566b2d', rock: '#7d7066', rockLight: '#a89a8c', rockDark: '#554b46',
  snow: '#f4f6fb', sand: '#c3a676', bank: '#9c8d64', bed: '#3f5148',
  wheat: '#d3a640', gold: '#e5bd55', green: '#5f8f2f', plow: '#6e4a31', hedge: '#4a6328',
  pitA: '#b08656', pitB: '#8f6844', pitC: '#6c5442', pitCoal: '#38302c', dirt: '#a8845c',
  paved: '#a49a8c',
}).map(([k, v]) => [k, rgb(v)]))

// дальние угодья: лоскуты пашни за пределами долины
export function farField(x, z) {
  const c = Math.cos(0.22), s = Math.sin(0.22)
  const u = x * c - z * s, v = x * s + z * c
  const i = Math.floor(u / 10.5), j = Math.floor(v / 7.5)
  const r = hash(i * 7 + 3, j * 13 + 1)
  if (r > 0.44) return null
  const edge = Math.min(Math.min(u / 10.5 - i, i + 1 - u / 10.5) * 10.5, Math.min(v / 7.5 - j, j + 1 - v / 7.5) * 7.5)
  const kind = ['wheat', 'gold', 'green', 'plow'][Math.min(3, Math.floor((r / 0.44) * 4))]
  return { i, j, edge, kind, across: r < 0.22 ? u : v }
}
export const farOk = (x, z, h) => {
  const d = outside(x, z)
  return d > 1.5 && d < 105 && h < 3.1 && riverInfo(x, z).d > 3.2
}
export const farForest = (x, z) => fbm(x * 0.052 + 21, z * 0.052 + 33, 3)

function colorAt(x, z, h, slope) {
  const far = outside(x, z)
  const n = fbm(x * 0.6, z * 0.6)
  const n2 = fbm(x * 2.3 + 31, z * 2.3)
  let c = mix(P.steppe, P.steppeDry, smooth(0.38, 0.66, fbm(x * 0.17, z * 0.17)))
  c = mix(c, P.meadow, smooth(0.55, 0.78, n) * 0.8)
  const r = riverInfo(x, z)
  c = mix(c, P.grass, smooth(6.2, 2.4, r.d))
  // лес и горы
  let fk = Math.max(smooth(1.2, 0.8, ell(FOREST, x, z)), x < -3 && z > -30 ? smooth(1.9, 3.2, h) : 0)
  if (far > 2 && (z < 12 || Math.abs(x) > 54)) fk = Math.max(fk, smooth(0.5, 0.62, farForest(x, z)) * smooth(2, 8, far) * (1 - smooth(9, 14, h)))
  c = mix(c, mix(P.forest, P.forestLight, n2), fk)
  const high = smooth(3, 24, far) // дальние хребты выше — и снег на них лежит выше
  const rockK = smooth(0.7, 1.15, slope + (n - 0.5) * 0.5) * smooth(1.4, 2.8, h) + smooth(lerp(5.1, 8.5, high), lerp(6.6, 13, high), h + (n - 0.5) * 2.2)
  c = mix(c, mix(mix(P.rockDark, P.rock, n2), P.rockLight, smooth(0.5, 0.8, fbm(x * 0.9, h * 2.4))), clamp(rockK, 0, 1))
  const snowK = smooth(lerp(6.5, 15, high), lerp(7.5, 18, high), h + (n2 - 0.5) * 2.6 - slope * lerp(0.55, 1.5, high))
  c = mix(c, P.snow, snowK)
  // поля
  const f = fieldAt(x, z)
  if (f) {
    const [fx0, fx1, fz0, fz1, dir, kind] = f
    const across = dir < 0.8 ? z : x
    const row = Math.sin(across * 9.2)
    c = mix(P[kind], kind === 'plow' ? rgb('#8a6040') : kind === 'green' ? rgb('#83ad3c') : rgb('#f0cf70'), smooth(-0.2, 0.7, row))
    c = mix(c, P.hedge, 1 - smooth(0.06, 0.3, Math.min(x - fx0, fx1 - x, z - fz0, fz1 - z)))
    c = mix(c, [0, 0, 0], (n2 - 0.5) * 0.16)
  }
  if (farOk(x, z, h) && slope < 0.4) {
    const q = farField(x, z)
    if (q) {
      let a = mix(P[q.kind], q.kind === 'plow' ? rgb('#8a6040') : q.kind === 'green' ? rgb('#83ad3c') : rgb('#f0cf70'), smooth(-0.4, 0.8, Math.sin(q.across * 4.4)))
      a = mix(a, P.hedge, 1 - smooth(0.1, 0.5, q.edge))
      c = mix(c, a, 0.82 * (1 - smooth(70, 105, far)))
    }
  }
  // берега и дно
  c = mix(c, P.bank, smooth(1.9, 1.25, r.d) * (h < 1.3 ? 1 : 0))
  const lake = ell(LAKE, x, z)
  if ((r.d < 1.15 && r.s > 0.2) || (lake < 0.95 && h < WATER)) c = P.bed
  if (r.s < 0.12 && r.d < 1.7 && h > 3.4) c = mix(c, P.snow, smooth(1.7, 0.6, r.d)) // ледник у истока
  if (lake > 0.9 && lake < 1.25 && h < WATER + 0.35 && h > WATER - 0.3) c = P.sand
  // площадка города
  c = mix(c, mix(P.paved, P.dirt, n * 0.5), smooth(1.08, 0.86, ell(CITY, x, z)) * 0.9)
  // карьер
  const k = pitK(x, z)
  if (k < 1.14) {
    let p = mix(P.pitA, P.pitB, smooth(0.35, 0.65, fbm(x * 0.8, z * 0.8)))
    const depth = 0.9 - h
    p = mix(p, P.pitC, smooth(1.5, 3.1, depth + (n - 0.5) * 0.7))
    p = mix(p, P.pitCoal, smooth(3.9, 4.5, depth + (n2 - 0.5) * 0.35))
    p = mix(p, rgb('#e0bc88'), smooth(0.5, 0.15, slope) * 0.3 * (depth < 4 ? 1 : 0))
    p = mix(p, rgb('#5b4433'), smooth(0.8, 1.6, slope) * 0.55)
    c = mix(c, p, smooth(1.14, 1.02, k))
  }
  return mix(c, [255, 255, 255], (n2 - 0.5) * 0.1)
}

const roadPaths = [
  // город → карьер, город → плотина, плотина → поля
  [[21, -6.4], [17.2, -3], [12.6, -0.4], [11.4, 3.6], [11.8, 7], [12.6, 9.6]],
  [[21, -6.4], [14, -6.2], [7.4, -7.8], [0.2, -6.6], [-5.6, -3.2], [-8.8, -0.2], [-11.4, 0.2]],
  [[11.8, 7], [10.2, 9.8], [4, 10], [-3, 9.4], [-8.4, 9.6]],
  [[-12.8, 10], [-17, 4.8], [-24, 5], [-32, 4.6]],
  [[3.4, -6.9], [3.1, -11.8], [-0.6, -15.2]],
  [[3.1, -11.8], [4.6, -15], [8.8, -16.4]],
  // дороги из долины к горизонту
  [[21, -6.4], [27, -6.6], [35, -9], [41, -16], [43, -30], [52, -48], [50, -70], [58, -98], [54, -140]],
  [[-32, 4.6], [-40, 6.4], [-52, 3], [-68, 7], [-96, 4]],
  [[10.2, 9.8], [8.8, 15], [10, 23], [16, 30], [27, 35], [41, 46], [58, 52], [88, 56]],
]
export const roads = roadPaths.map((pts) => new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', 0.4))

const TW = 2048, TH = 1600
const toU = (x) => mapU(x) * TW
const toV = (z) => mapV(z) * TH

function paintColor(g) {
  const w = 900, h = 700
  const img = new ImageData(w, h)
  const xs = Float64Array.from({ length: w + 1 }, (_, i) => mapX(i / w))
  const zs = Float64Array.from({ length: h + 1 }, (_, j) => mapZ(j / h))
  let prev = Float64Array.from(xs, (x) => height(x, zs[0]))
  for (let j = 0; j < h; j++) {
    const next = Float64Array.from(xs, (x) => height(x, zs[j + 1]))
    const z = (zs[j] + zs[j + 1]) / 2, dz = zs[j + 1] - zs[j]
    for (let i = 0; i < w; i++) {
      const x = (xs[i] + xs[i + 1]) / 2
      const y = (prev[i] + prev[i + 1] + next[i] + next[i + 1]) / 4
      const slope = Math.hypot((prev[i + 1] - prev[i]) / (xs[i + 1] - xs[i]), (next[i] - prev[i]) / dz)
      const c = colorAt(x, z, y, slope)
      const o = (j * w + i) * 4
      img.data[o] = c[0]
      img.data[o + 1] = c[1]
      img.data[o + 2] = c[2]
      img.data[o + 3] = 255
    }
    prev = next
  }
  const small = document.createElement('canvas')
  small.width = w
  small.height = h
  small.getContext('2d').putImageData(img, 0, 0)
  g.imageSmoothingQuality = 'high'
  g.drawImage(small, 0, 0, TW, TH)
  // дороги
  g.lineCap = 'round'
  g.lineJoin = 'round'
  for (const road of roads) {
    const pts = road.getSpacedPoints(Math.round(road.getLength() * 1.6))
    for (const [width, style] of [[0.62, 'rgba(190,168,128,.9)'], [0.37, '#8c8479']]) {
      g.strokeStyle = style
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i]
        g.lineWidth = width * (toU(a.x + 0.5) - toU(a.x - 0.5))
        g.beginPath()
        g.moveTo(toU(a.x), toV(a.z))
        g.lineTo(toU(b.x), toV(b.z))
        g.stroke()
      }
    }
  }
}

// значки топографической карты: пашня, лес, пастбище, дороги
function paintInk(g, w, h) {
  const u = (x) => mapU(x) * w, v = (z) => mapV(z) * h
  const px = (x) => u(x + 0.5) - u(x - 0.5) // пикселей в единице мира возле x
  g.clearRect(0, 0, w, h)
  g.strokeStyle = '#000'
  g.fillStyle = '#000'
  g.lineCap = 'round'
  const r = rng(41)
  const line = (a, b) => { g.moveTo(u(a[0]), v(a[1])); g.lineTo(u(b[0]), v(b[1])) }
  for (const [x0, x1, z0, z1, dir, kind] of FIELDS) {
    g.globalAlpha = 0.95
    g.lineWidth = 3
    g.strokeRect(u(x0), v(z0), u(x1) - u(x0), v(z1) - v(z0))
    g.globalAlpha = kind === 'plow' ? 0.65 : 0.42
    g.lineWidth = 1.7
    const gap = kind === 'plow' ? 0.4 : 0.64
    if (kind !== 'green') {
      g.beginPath()
      if (dir < 0.8) for (let z = z0 + gap; z < z1 - 0.15; z += gap) line([x0 + 0.2, z], [x1 - 0.2, z])
      else for (let x = x0 + gap; x < x1 - 0.15; x += gap) line([x, z0 + 0.2], [x, z1 - 0.2])
      g.stroke()
    } else {
      for (let z = z0 + 0.4; z < z1 - 0.2; z += 0.58) for (let x = x0 + 0.35; x < x1 - 0.2; x += 0.58) {
        g.beginPath()
        g.arc(u(x), v(z), 2.1, 0, 7)
        g.fill()
      }
    }
  }
  // межи дальних угодий
  const c = Math.cos(0.22), s = Math.sin(0.22)
  const seen = new Set()
  g.globalAlpha = 0.6
  g.lineWidth = 1.5
  for (let x = -130; x < 130; x += 3.5) {
    for (let z = -100; z < 90; z += 2.5) {
      const q = farField(x, z)
      if (!q || seen.has(`${q.i},${q.j}`)) continue
      const cu = (q.i + 0.5) * 10.5, cv = (q.j + 0.5) * 7.5
      const mx = cu * c + cv * s, mz = -cu * s + cv * c
      seen.add(`${q.i},${q.j}`)
      if (!farOk(mx, mz, height(mx, mz))) continue
      const at = (a, b) => {
        const uu = (q.i + a) * 10.5, vv = (q.j + b) * 7.5
        return [uu * c + vv * s, -uu * s + vv * c]
      }
      const ring = [[0.04, 0.05], [0.96, 0.05], [0.96, 0.95], [0.04, 0.95], [0.04, 0.05]]
      g.beginPath()
      for (let k = 0; k < 4; k++) {
        for (let n = 0; n <= 6; n++) {
          const [px0, pz0] = at(lerp(ring[k][0], ring[k + 1][0], n / 6), lerp(ring[k][1], ring[k + 1][1], n / 6))
          if (k || n) g.lineTo(u(px0), v(pz0))
          else g.moveTo(u(px0), v(pz0))
        }
      }
      if (q.kind !== 'green') for (let n = 1; n < 6; n++) line(at(0.08, n / 6), at(0.92, n / 6))
      g.stroke()
    }
  }
  // травяные пучки на пастбище и в степи
  g.globalAlpha = 0.6
  g.lineWidth = 1.6
  for (let i = 0; i < 2300; i++) {
    const core = i < 560
    const x = core ? X0 + r() * (X1 - X0) : -80 + r() * 160
    const z = core ? Z0 + r() * (Z1 - Z0) : -55 + r() * 125
    if (core ? regionAt(x, z) !== 'pasture' : !(outside(x, z) > 2 && height(x, z) < 2.6 && riverInfo(x, z).d > 3 && !farField(x, z))) continue
    const cx = u(x), cy = v(z), k = Math.max(0.6, px(x) / 18)
    g.beginPath()
    g.moveTo(cx - 5 * k, cy - 6 * k); g.lineTo(cx - 2 * k, cy)
    g.moveTo(cx, cy - 8 * k); g.lineTo(cx, cy)
    g.moveTo(cx + 5 * k, cy - 6 * k); g.lineTo(cx + 2 * k, cy)
    g.moveTo(cx - 7 * k, cy + k); g.lineTo(cx + 7 * k, cy + k)
    g.stroke()
  }
  // дороги двойной линией
  g.lineWidth = 1.9
  g.globalAlpha = 0.85
  for (const road of roads) {
    const n = Math.round(road.getLength() * 1.8)
    for (const side of [-0.28, 0.28]) {
      g.beginPath()
      for (let i = 0; i <= n; i++) {
        const p = road.getPointAt(i / n), t = road.getTangentAt(i / n)
        const x = u(p.x - t.z * side), y = v(p.z + t.x * side)
        if (i) g.lineTo(x, y)
        else g.moveTo(x, y)
      }
      g.stroke()
    }
  }
}

export function terrainTextures() {
  const color = canvasTexture(TW, TH, paintColor)
  color.flipY = false
  color.anisotropy = 12
  const ink = canvasTexture(TW, TH, paintInk)
  ink.flipY = false
  ink.colorSpace = THREE.NoColorSpace
  ink.anisotropy = 12
  return { color, ink }
}

/** Поверхность земли: от переднего края кадра до дальних хребтов. */
export function terrainMesh(map, id) {
  const nx = 480, nz = 380
  const pos = new Float32Array((nx + 1) * (nz + 1) * 3)
  const uv = new Float32Array((nx + 1) * (nz + 1) * 2)
  const xs = Float64Array.from({ length: nx + 1 }, (_, i) => mapX(i / nx))
  let o = 0
  for (let j = 0; j <= nz; j++) {
    const z = mapZ(j / nz)
    for (let i = 0; i <= nx; i++, o++) {
      pos.set([xs[i], height(xs[i], z), z], o * 3)
      uv.set([i / nx, j / nz], o * 2)
    }
  }
  const index = new Uint32Array(nx * nz * 6)
  let k = 0
  for (let j = 0; j < nz; j++) {
    for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1
      index.set([a, c, b, b, c, d], k)
      k += 6
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  geo.setIndex(new THREE.BufferAttribute(index, 1))
  geo.computeVertexNormals()
  tag(geo, id)
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map, roughness: 0.93 }))
  m.castShadow = true
  m.receiveShadow = true
  m.frustumCulled = false
  return m
}
