// Тау-кен өндіру: летящая скала в разрезе. Сверху карьер и копёр, внутри ствол, штреки и шахтёры.
import * as THREE from 'three'
import { noise, fbm, col, mix, smooth, lerp, clamp, rng, V, spruce, bush, tuft, stone, box, cyl, rod, wheelGeo } from './geo.js'
import { TAU, rimOf, disc, surface, crystals, boulder, scatterIn, fringe, band, taper } from './shapes.js'
import { haulTruck, house, fence } from './machines.js'
import { headframe, sheave, cart, ball } from './props.js'
import { worker, arms, digger, pusher, loader, levelMark, lakeLife } from './diggings.js'

const R = rimOf(5.2, 0.55, 12)
export const FZ = 2.7                 // плоскость переднего разреза
const DEPTH = 7.1
const clipped = (a) => (Math.sin(a) > 0 ? Math.min(R(a), FZ / Math.sin(a)) : R(a))

// ── карьер ─────────────────────────────────────────────────────────────────────
const C = [2.05, -1.35], OUT = 2.55, STEP = 0.48, DROP = 0.4, FLOOR = -1.6
const POND = [-3.35, 1.75], LAKE = -0.68
const pitR = (x, z) => {
  const dx = (x - C[0]) * 0.92, dz = (z - C[1]) * 1.08, a = Math.atan2(dz, dx)
  return Math.hypot(dx, dz) + (noise(Math.cos(a) * 2.4 + 5, Math.sin(a) * 2.4 + 5) - 0.5) * 0.45
}
function ground(x, z) {
  const rr = pitR(x, z), t = (OUT - rr) / STEP
  if (t > 0) {
    const i = Math.floor(t)
    const h = i >= 4 ? FLOOR : -(i + smooth(0, 0.2, t - i)) * DROP
    return h + (noise(x * 4.6, z * 4.6) - 0.5) * 0.08
  }
  const calm = smooth(0, 0.7, FZ - z) * smooth(0, 0.4, rr - OUT)
  const mound = 1.35 * Math.exp(-((x + 3.1) ** 2 + (z + 2.9) ** 2) / 2.1) * (0.72 + fbm(x * 2.2, z * 2.2) * 0.6)
  const h = ((fbm(x * 0.9, z * 0.9) - 0.5) * 0.2 + mound) * calm
  return lerp(h, -0.1, smooth(0.78, 0.5, Math.hypot(x - POND[0], (z - POND[1]) * 1.25)))
}

// ── штольни на передней грани ──────────────────────────────────────────────────
const SHAFT = { x0: -0.57, x1: 0.27, y0: -4.25, y1: -0.14 }
const HOLES = [
  SHAFT,
  { x0: -3.3, x1: -0.57, y0: -3.02, y1: -2.14 },
  { x0: 0.27, x1: 2.4, y0: -4.25, y1: -3.42 },
  { x0: 0.27, x1: 3.0, y0: -2.06, y1: -1.26 },
]
const LAMPS = [[-2.45, -2.29], [-1.15, -2.29], [0.9, -3.57], [1.9, -3.57], [1.05, -1.41], [2.35, -1.41], [-0.38, -0.7], [-0.38, -3.7]]
const DEEP = 0.82

// ── скала ──────────────────────────────────────────────────────────────────────
const PROFILE = [[0, 1], [0.08, 1.0], [0.22, 0.95], [0.42, 0.87], [0.62, 0.73], [0.78, 0.54], [0.9, 0.31], [1, 0.015]]
const profile = (v) => {
  for (let i = 1; i < PROFILE.length; i++) if (v <= PROFILE[i][0]) return lerp(PROFILE[i - 1][1], PROFILE[i][1], (v - PROFILE[i - 1][0]) / (PROFILE[i][0] - PROFILE[i - 1][0]))
  return 0
}
function radius(a, v) {
  const c = Math.cos(a), s = Math.sin(a)
  const jag = (noise(c * 3.2 + v * 6, s * 3.2 - v * 5) - 0.5) * 1.05 * smooth(0.03, 0.2, v) + (noise(c * 8.5 + v * 15, s * 8.5 + v * 11) - 0.5) * 0.55 * smooth(0.015, 0.1, v)
  return Math.max(0, R(a) * profile(v) + jag * (1 - v * 0.72))
}
const level = (v) => -v * DEPTH

/** Где контур скалы на глубине v пересекает плоскость разреза: [левый x, правый x]. */
function chord(v) {
  let first = null, last = null
  const N = 720
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI, r = radius(a, v)
    if (Math.sin(a) * r < FZ) continue
    const x = Math.cos(a) * r
    if (first === null) first = x
    last = x
  }
  return first === null ? null : [last, first]
}

const layerAt = (x, y) => {
  if (y > -0.34 + (noise(x * 1.7, 2) - 0.5) * 0.16) return 0
  if (y > -1.16 + (noise(x * 0.7, 5) - 0.5) * 0.45) return 1
  if (y > -2.16 + Math.sin(x * 0.9) * 0.09 + (noise(x * 0.8, 11) - 0.5) * 0.25) return 2
  if (y > -3.04 + Math.sin(x * 0.9 + 0.4) * 0.12 + (noise(x * 0.9, 17) - 0.5) * 0.28) return 3
  return 4
}
const TONES = [['#47301f', '#6f4a2c'], ['#c48e50', '#e6b977'], ['#9a4c36', '#c8784e'], ['#121015', '#3c353e'], ['#575d72', '#8b8fa2']]
const tint = (n, along, y) => {
  const c = band(TONES[n][0], TONES[n][1], along, y)
  if (n === 4 && noise(along * 1.9, y * 3.4) > 0.68) c.lerp(col('#b9a78e'), 0.45)
  return c
}

export function mine(m, ctx) {
  const r = rng(67)

  // ── верх ──
  disc(m, clipped, ground, (x, z, y, ny) => {
    const n = fbm(x * 2.4, z * 2.4), rr = pitR(x, z)
    if (rr < OUT) {
      const wall = y > -0.3 ? ['#5a3a22', '#7c522f'] : y > -0.72 ? ['#b97c3c', '#e6b365'] : y > -1.15 ? ['#96482f', '#c46e44'] : ['#17141a', '#38323b']
      let c = mix(col(wall[0]), col(wall[1]), fbm(x * 1.9 + y * 3, y * 9 + z * 1.9) * 1.5 - 0.25)
      if (ny > 0.8) {
        const dust = y > -0.55 ? ['#c29964', '#dcba88'] : y > -1.35 ? ['#a98365', '#cca98a'] : ['#77706c', '#a29890']
        c = mix(col(dust[0]), col(dust[1]), n * 1.6 - 0.3)
        if (y < FLOOR + 0.2) c = mix(c, col('#2a262a'), smooth(0.54, 0.68, fbm(x * 1.6 + 4, z * 1.6)))
      }
      return c
    }
    const grass = mix(col('#66822c'), col('#93a542'), fbm(x * 1.6, z * 1.6) * 1.6 - 0.35)
    if (y < -0.045 && Math.hypot(x - POND[0], (z - POND[1]) * 1.25) < 0.8) return mix(col('#6b5236'), col('#93744c'), n)
    let c = mix(mix(col('#ac8a5c'), col('#caaa78'), n), grass, smooth(0.15, 0.62, rr - OUT + (n - 0.5) * 0.5))
    c = mix(c, mix(col('#7d7068'), col('#b4a494'), n), smooth(0.2, 0.46, 1 - ny) + smooth(0.65, 0.95, y))
    return c
  }, { rings: 92, spokes: 280, flat: true })
  fringe(m, clipped, ground, r, (x, z) => z < FZ - 0.05, 300)

  // ── рваные бока ──
  const side = (u, v) => {
    const a = u * TAU, rr = radius(a, v), x = Math.cos(a) * rr, z = Math.min(FZ, Math.sin(a) * rr)
    const top = ground(Math.cos(a) * clipped(a), Math.sin(a) * clipped(a))
    return V(x, level(v) + top * (1 - smooth(0, 0.09, v)), z)
  }
  const flatOnCut = (p) => p.every((q) => q.z >= FZ - 1e-6)
  const mid = (p) => [(p[0].x + p[1].x + p[2].x) / 3, (p[0].y + p[1].y + p[2].y) / 3, (p[0].z + p[1].z + p[2].z) / 3]
  for (let n = 0; n < 5; n++) {
    surface(m, 230, 74, side, (p) => {
      const along = Math.atan2(p.z, p.x) * 5.2
      return tint(n, along, p.y).multiplyScalar(0.8 + noise(p.x * 2.6 + p.z, p.y * 2.2 + p.z * 1.7) * 0.4)
    }, { id: 20 + n, mat: 'rock', out: (p) => V(p.x, -0.4, p.z), skip: (p) => { if (flatOnCut(p)) return true; const c = mid(p); return layerAt(c[0] + c[2], c[1]) !== n } })
  }

  // ── передний разрез ──
  let bottom = 0.4
  while (bottom < 1 && chord(bottom + 0.004)) bottom += 0.004
  // контур на высоте y спрашивают тысячи раз подряд — считаем один раз
  const seen = new Map()
  const edgeAt = (y) => {
    const key = Math.round(y * 1e5)
    if (!seen.has(key)) seen.set(key, chord(clamp(-y / DEPTH, 0, bottom)) ?? [0, 0])
    return seen.get(key)
  }
  const cuts = [0, ...HOLES.flatMap((h) => [h.y0, h.y1]), -bottom * DEPTH].filter((y) => y >= -bottom * DEPTH - 1e-6)
  const rows = [...new Set(cuts)].sort((a, b) => b - a)
  for (let i = 1; i < rows.length; i++) {
    const hi = rows[i - 1], lo = rows[i], middle = (hi + lo) / 2
    const open = HOLES.filter((h) => middle < h.y1 && middle > h.y0).sort((a, b) => a.x0 - b.x0)
    const spans = []
    let from = (y) => edgeAt(y)[0]
    for (const h of open) {
      const x0 = h.x0
      if (x0 - from(middle) > 0.02) spans.push([from, () => x0])
      const x1 = h.x1
      from = () => x1
    }
    spans.push([from, (y) => edgeAt(y)[1]])
    for (const [left, right] of spans) {
      const width = right(middle) - left(middle)
      if (width < 0.02) continue
      const nu = Math.ceil(width / 0.065), nv = Math.max(1, Math.ceil((hi - lo) / 0.055))
      for (let n = 0; n < 5; n++) {
        surface(m, nu, nv, (u, v) => {
          const y = lerp(hi, lo, v), x = lerp(left(y), right(y), u)
          return V(x, y > -0.02 ? ground(x, FZ) : y, FZ)
        }, (p) => tint(n, p.x, p.y), { id: 20 + n, out: () => V(0, 0, 1), skip: (p) => { const c = mid(p); return layerAt(c[0], c[1]) !== n } })
      }
    }
  }

  // ── внутренность штолен: свет ламп уже запечён в цвет ──
  const lit = (p, dim = 1) => {
    let glow = 0
    for (const [x, y] of LAMPS) glow += Math.exp(-(((p.x - x) ** 2 + (p.y - y + 0.22) ** 2) / 0.3 + (p.z - (FZ - 0.5)) ** 2 / 0.6))
    const rock = 0.75 + noise(p.x * 6 + p.z * 5, p.y * 7) * 0.55
    return mix(col('#2a1c15'), col('#e09a48'), Math.min(1, glow * 0.9)).multiplyScalar(rock * dim)
  }
  const wall = (nu, nv, P, normal, dim) => surface(m, nu, nv, P, (p) => lit(p, dim), { id: 24, mat: 'cave', out: () => normal })
  const cells = (len) => Math.max(1, Math.ceil(len / 0.09))
  for (const h of HOLES) {
    const w = h.x1 - h.x0, tall = h.y1 - h.y0, z0 = FZ - DEEP
    wall(cells(w), cells(tall), (u, v) => V(h.x0 + u * w, h.y0 + v * tall, z0), V(0, 0, 1), 1)
    wall(cells(w), cells(DEEP), (u, v) => V(h.x0 + u * w, h.y0, z0 + v * DEEP), V(0, 1, 0), 0.9)
    wall(cells(w), cells(DEEP), (u, v) => V(h.x0 + u * w, h.y1, z0 + v * DEEP), V(0, -1, 0), 0.55)
    for (const [x, dir] of [[h.x0, 1], [h.x1, -1]]) {
      // там, где штрек выходит в ствол, стены нет
      const gaps = HOLES.filter((o) => o !== h && (Math.abs(o.x0 - x) < 0.01 || Math.abs(o.x1 - x) < 0.01))
      const ys = [h.y0, h.y1, ...gaps.flatMap((o) => [o.y0, o.y1]).filter((y) => y > h.y0 && y < h.y1)].sort((a, b) => a - b)
      for (let i = 1; i < ys.length; i++) {
        const a = ys[i - 1], b = ys[i], c = (a + b) / 2
        if (b - a < 0.01 || gaps.some((o) => c > o.y0 && c < o.y1)) continue
        wall(cells(DEEP), cells(b - a), (u, v) => V(x, a + v * (b - a), z0 + u * DEEP), V(dir, 0, 0), 0.75)
      }
    }
  }

  const wood = (x) => ({ id: 52, mat: 'lit', vary: 0.28, ...x })
  const BEAM = '#b87f45'
  for (const h of HOLES.slice(1)) {
    const n = Math.max(2, Math.round((h.x1 - h.x0) / 0.95))
    for (let i = 0; i <= n; i++) {
      const x = lerp(h.x0 + 0.05, h.x1 - 0.05, i / n)
      for (const z of [FZ - 0.045, FZ - DEEP + 0.07]) m.add(box(0.07, h.y1 - h.y0, 0.07, x, (h.y0 + h.y1) / 2, z), BEAM, wood())
      m.add(box(0.075, 0.07, DEEP, x, h.y1 - 0.035, FZ - DEEP / 2), BEAM, wood())
    }
    for (const z of [FZ - 0.02, FZ - DEEP + 0.07]) m.add(box(h.x1 - h.x0, 0.075, 0.085, (h.x0 + h.x1) / 2, h.y1 + 0.005, z), '#c89055', wood())
    for (const z of [FZ - 0.24, FZ - 0.5]) m.add(box(h.x1 - h.x0, 0.025, 0.03, (h.x0 + h.x1) / 2, h.y0 + 0.045, z), '#b9c0c8', { id: 61, mat: 'lit' })
    for (let x = h.x0 + 0.09; x < h.x1; x += 0.17) m.add(box(0.07, 0.025, 0.42, x, h.y0 + 0.018, FZ - 0.37), '#6b472c', wood())
  }
  // ствол: оклад, направляющие, лестница, тросы
  for (const x of [SHAFT.x0 + 0.035, SHAFT.x1 - 0.035]) m.add(box(0.07, SHAFT.y1 - SHAFT.y0, 0.08, x, (SHAFT.y0 + SHAFT.y1) / 2, FZ - 0.03), '#c89055', wood())
  for (let y = SHAFT.y1; y > SHAFT.y0; y -= 0.66) m.add(box(SHAFT.x1 - SHAFT.x0, 0.06, 0.06, -0.15, y, FZ - DEEP + 0.05), BEAM, wood())
  for (const x of [0.04, 0.16]) m.add(box(0.022, SHAFT.y1 - SHAFT.y0, 0.022, x, (SHAFT.y0 + SHAFT.y1) / 2, FZ - DEEP + 0.1), '#c9ced4', { id: 61, mat: 'lit' })
  for (let y = SHAFT.y0 + 0.1; y < SHAFT.y1; y += 0.14) m.add(box(0.12, 0.018, 0.018, 0.1, y, FZ - DEEP + 0.1), '#c9ced4', { id: 61, mat: 'lit' })
  for (const x of [-0.31, -0.15]) m.add(rod(V(x, 2.85, FZ - 0.36), V(x, SHAFT.y0 + 0.1, FZ - 0.36), 0.011, 5), '#9aa1aa', { id: 62, mat: 'lit' })
  for (const [x, y] of LAMPS) {
    m.add(box(0.015, 0.09, 0.015, x, y + 0.075, FZ - 0.55), '#555c64', { id: 62, mat: 'lit' })
    m.add(ball(0.052, x, y, FZ - 0.55, 1, 1.15, 1), '#ffd27a', { id: 11, mat: 'emit' })
  }

  // забой: люди и вагонетки
  const [, A, B, Cg] = HOLES
  m.at(1.38, B.y0 + 0.055, FZ - 0.37, { s: 1.2 }, () => cart(m, '#f0b92c', { seed: 9 }))
  digger(m, ctx, { x: -2.74, y: A.y0 + 0.01, z: FZ - 0.24, ry: Math.PI, s: 1.22, off: 0.15 })
  digger(m, ctx, { x: 1.9, y: B.y0 + 0.01, z: FZ - 0.22, ry: 0.06, s: 1.22, off: 0.55, chips: '#d9a42c' })
  digger(m, ctx, { x: 2.5, y: Cg.y0 + 0.01, z: FZ - 0.22, ry: -0.08, s: 1.2, off: 0 })
  pusher(m, ctx, { x: 0.82, y: Cg.y0, z: FZ - 0.37, span: 0.27 })
  for (const [x, y] of [[-3.2, A.y0], [2.33, B.y0], [2.93, Cg.y0]]) for (let i = 0; i < 12; i++) m.add(stone(0.04 + r() * 0.05, i + x * 9, 0).translate(x + (r() - 0.5) * 0.2, y + 0.04 + r() * 0.06, FZ - 0.2 - r() * 0.4), x < 0 ? '#1d1a20' : '#d9a42c', { id: 91, mat: 'lit' })

  ctx.mover((s) => s.at(0, 0, 0, { s: 1.28 }, () => cart(s, '#1b181d', { seed: 2 })), (g, t) => g.position.set(-1.7 + Math.sin(t * 0.5) * 0.68, A.y0 + 0.06, FZ - 0.37))
  ctx.mover((s) => {
    for (const x of [-0.31, 0.31]) for (const z of [-0.24, 0.24]) s.add(box(0.045, 0.66, 0.045, x, 0.33, z), '#f0b323', { id: 71, mat: 'lit' })
    for (const y of [0.02, 0.66]) s.add(box(0.68, 0.055, 0.54, 0, y, 0), '#c98a18', { id: 72, mat: 'lit' })
    s.at(-0.12, 0.045, 0.03, { ry: -1.25, s: 0.9 }, () => {
      worker(s)
      s.at(0, 0.4, 0, { rz: -0.75 }, () => arms(s, { pick: false }))
    })
    s.at(0.15, 0.04, -0.04, { s: 0.52 }, () => cart(s, '#17151a', { seed: 33 }))
    s.add(box(0.07, 0.08, 0.07, 0, 0.73, 0), '#555c64', { id: 62, mat: 'lit' })
  }, (g, t) => {
    const k = 0.5 - 0.5 * Math.cos(t * 0.42)
    g.position.set(-0.16, lerp(-0.92, SHAFT.y0 + 0.02, smooth(0.08, 0.92, k)), FZ - 0.33)
  })

  // жилы и самоцветы на разрезе
  for (const [x, y, c, s] of [[-1.7, -3.75, '#ffc233', 0.2], [-1.3, -3.98, '#ffd766', 0.13], [-2.25, -3.55, '#ffb21f', 0.12], [2.75, -3.05, '#ffc233', 0.14], [-2.9, -1.55, '#4fe0cc', 0.13], [3.35, -2.55, '#a98bff', 0.15], [-1.05, -4.55, '#a98bff', 0.2], [1.15, -4.65, '#4fe0cc', 0.17]]) {
    const e = edgeAt(y)
    if (x < e[0] + 0.2 || x > e[1] - 0.2) continue
    crystals(m, V(x, y, FZ - 0.03), V((r() - 0.5) * 0.8, (r() - 0.3) * 0.6, 1), s, c, r, { count: 5 })
  }
  for (let i = 0; i < 150; i++) {
    const t = r(), x = lerp(-3.4, 3.2, t), y = -3.62 - Math.sin(t * 7) * 0.22 + (r() - 0.5) * 0.14
    const e = edgeAt(y)
    if (x < e[0] + 0.15 || x > e[1] - 0.15 || HOLES.some((h) => x > h.x0 - 0.08 && x < h.x1 + 0.08 && y > h.y0 - 0.08 && y < h.y1 + 0.08)) continue
    m.add(stone(0.022 + r() * r() * 0.055, i * 3.7, 0, 1.4, 0.7, 0.6).translate(x, y, FZ), r() > 0.35 ? '#ffc233' : '#ffe28a', { id: 28, mat: 'crystal', vary: 0.4 })
  }
  for (let i = 0; i < 90; i++) {
    const x = lerp(-4.3, 4.3, r()), y = lerp(-0.45, -4.9, r())
    const e = edgeAt(y)
    if (x < e[0] + 0.15 || x > e[1] - 0.15 || HOLES.some((h) => x > h.x0 - 0.12 && x < h.x1 + 0.12 && y > h.y0 - 0.12 && y < h.y1 + 0.12)) continue
    const n = layerAt(x, y)
    m.add(stone(0.035 + r() * r() * 0.11, i * 2.1, 0, 1.2, 0.75, 0.5).translate(x, y, FZ), ['#9a7650', '#e8c084', '#d0926a', '#2d2831', '#a3a8ba'][n], { id: 30, vary: 0.3 })
  }
  // друзы под скалой
  for (const [a, v, c, s] of [[0.25, 0.68, '#4fe0cc', 0.42], [2.9, 0.7, '#a98bff', 0.5], [1.25, 0.83, '#ffbe38', 0.55], [2.05, 0.9, '#4fe0cc', 0.62], [0.65, 0.92, '#a98bff', 0.5], [1.62, 0.975, '#a98bff', 0.9], [3.5, 0.82, '#ffbe38', 0.4], [5.9, 0.76, '#4fe0cc', 0.45]]) {
    const rr = radius(a, v) * 0.93
    crystals(m, V(Math.cos(a) * rr, level(v), Math.min(FZ - 0.1, Math.sin(a) * rr)), V(Math.cos(a) * 0.65, -1, Math.sin(a) * 0.65), s, c, r, { count: 7 })
  }

  // ── копёр и машины наверху ──
  const hz = FZ - 0.52
  m.at(-0.23, 0.0, hz, {}, () => headframe(m, 2.3))
  for (const [x, dir] of [[-0.36, 1], [-0.1, -1]]) {
    ctx.mover((s) => sheave(s, 0.25), (g, t) => {
      g.position.set(x, 2.67, hz + 0.16 + (dir > 0 ? 0 : -0.1))
      g.rotation.z = Math.sin(t * 0.42) * 7 * dir
    })
  }
  m.at(-2.45, ground(-2.45, 1.15), 1.1, { ry: 0.16, s: 0.92 }, () => house(m, { w: 1.2, h: 0.62, d: 0.8, wall: '#d6c9ac', roof: '#3f5d78', chimney: false, rise: 0.28 }))
  m.add(rod(V(-1.9, 0.6, 1.15), V(-0.45, 2.6, hz), 0.012, 4), '#2b2f36', { id: 53 })
  m.at(-4.0, ground(-4.0, 0.2), 0.25, {}, () => {
    m.add(cyl(0.15, 0.19, 1.45, 0, 0.72, 0, 14), '#b5563f', { id: 79, vary: 0.18 })
    m.add(cyl(0.18, 0.18, 0.1, 0, 1.47, 0, 14), '#4a4650', { id: 80 })
  })
  for (let n = 0; n < 3; n++) {
    ctx.mover((s) => {
      for (const [dx, dy, dz, rr] of [[0, 0, 0, 0.15], [0.13, 0.06, 0.04, 0.1], [-0.1, 0.07, -0.03, 0.09]]) s.add(ball(rr, dx, dy, dz, 1, 0.85, 1, 2), '#d9d8d4', { id: 36, mat: 'mist' })
    }, (g, t) => {
      const k = (t * 0.19 + n / 3) % 1
      g.position.set(-4.0 + k * k * 1.05, ground(-4.0, 0.2) + 1.6 + k * 1.5, 0.25)
      g.scale.setScalar(0.35 + Math.sin(k * Math.PI) * 0.95)
    })
  }
  loader(m, ctx, { x: 1.7, y: FLOOR, z: -1.1, s: 0.75 })
  m.morph(3, 'vanish', { at: [2.95, FLOOR, -0.72] }, () => m.at(2.95, FLOOR, -0.72, { ry: 2.55, s: 0.76 }, () => haulTruck(m, { load: true, seed: 8 })))
  const haul = (ch) => lerp(3.4, 4.05, smooth(0, 1, ch[2]))
  ctx.mover((s) => s.at(0, 0, 0, { ry: 3.45, s: 0.8 }, () => haulTruck(s, { load: true, seed: 22 })), (g, t, ch) => g.position.set(haul(ch), ground(3.4, 1.75) + Math.abs(Math.sin(t * 13)) * 0.004, 1.72))
  for (let n = 0; n < 5; n++) {
    ctx.mover((s) => {
      const q = rng(190 + n)
      for (let i = 0; i < 9; i++) s.add(ball(0.05 + q() * 0.09, (q() - 0.5) * 0.34, (q() - 0.5) * 0.18, (q() - 0.5) * 0.36, 1.2, 0.85, 1.1, 2), q() > 0.5 ? '#c4ae8f' : '#9c8873', { id: 73, mat: 'dust' })
    }, (g, t, ch) => {
      const u = (t * 0.5 + n / 5) % 1
      g.position.set(haul(ch) + 0.72 + u * 0.75, ground(3.4, 1.75) + 0.12 + u * u * 0.6, 1.72 - u * 0.25)
      g.visible = ch[2] > 0.05
      g.scale.setScalar(Math.max(0.001, ch[2] * (0.35 + u * 1.15) * smooth(0, 0.12, u) * smooth(1, 0.65, u)))
    }, { ao: false })
  }
  const heap = (x, y, z, s, a, b) => {
    const g = new THREE.ConeGeometry(s, s * 0.84, 34, 9, true)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const k = 1 + (noise(p.getX(i) * 9 + x, (p.getY(i) + p.getZ(i)) * 9 + z) - 0.5) * 0.34
      p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k)
    }
    const flat = g.toNonIndexed()
    flat.computeVertexNormals()
    m.add(flat.translate(x, y + s * 0.4, z), a, { id: 13, vary: 0.45 })
    for (let i = 0; i < s * 55; i++) {
      const t = r(), ang = r() * 6.28, rad = s * (0.25 + t * 0.9)
      m.add(stone(0.03 + r() * 0.05, i + x * 7, 0).translate(x + Math.cos(ang) * rad, y + Math.max(0.02, s * 0.82 * (1 - rad / s)), z + Math.sin(ang) * rad), b, { id: 13, vary: 0.4 })
    }
  }
  heap(-2.3, -0.03, -0.75, 0.68, '#161419', '#3b353f')
  const spoil = (x, y, z, s, a, b) => {
    m.morph(3, 'vanish', { at: [x, y, z] }, () => heap(x, y, z, s, a, b))
    // на месте отвала поднимается зелёный холм
    m.morph(3, 'grow', { at: [x, y, z], phase: 0.35 }, () => {
      m.add(stone(s * 0.95, x * 13, 3, 1, 0.46, 1).translate(x, y + s * 0.1, z), '#6f9434', { id: 14, vary: 0.35 })
      for (let i = 0; i < 6; i++) spruce(m, x + (r() - 0.5) * s * 1.1, y + s * 0.34, z + (r() - 0.5) * s * 1.1, 0.24 + r() * 0.2, r, { young: true })
    })
  }
  spoil(-3.35, 0, -0.95, 0.46, '#161419', '#3b353f')
  spoil(2.55, FLOOR - 0.02, -2.4, 0.36, '#18161b', '#37323c')
  spoil(4.35, 0, 0.35, 0.4, '#9b6a40', '#cfa06a')

  // ── добыча идёт (канал 1): новые отвалы, гружёные самосвалы, вагонетки с углём ──
  const grown = (x, y, z, phase, fn, ch = 1) => m.morph(ch, 'grow', { at: [x, y, z], phase }, fn)
  grown(-1.3, 0, -1.85, 0.5, () => heap(-1.3, -0.02, -1.85, 0.52, '#161419', '#413a45'))
  grown(-2.95, 0, 0.12, 0.66, () => heap(-2.95, -0.02, 0.12, 0.34, '#161419', '#413a45'))
  grown(-1.4, 0, 1.9, 0.3, () => m.at(-1.4, ground(-1.4, 1.9), 1.9, { ry: 0.18, s: 0.74 }, () => haulTruck(m, { load: true, seed: 31 })))
  for (let i = 0; i < 3; i++) {
    const x = -1.55 + i * 0.1, z = 0.55 - i * 0.5
    grown(x, 0, z, 0.2 + i * 0.16, () => m.at(x, ground(x, z), z, { ry: 1.77, s: 0.9 }, () => cart(m, '#1b181d', { seed: 40 + i, mat: 'matte' })))
  }
  // транспортёр от копра к большому отвалу
  const belt = [V(-0.62, 0.95, hz - 0.2), V(-2.12, 0.82, -0.42)]
  grown(belt[0].x, belt[0].y, belt[0].z, 0.05, () => {
    const d = belt[1].clone().sub(belt[0]), len = d.length(), ry = Math.atan2(-d.z, d.x), rz = Math.atan2(d.y, Math.hypot(d.x, d.z))
    const mid = belt[0].clone().lerp(belt[1], 0.5)
    m.at(mid.x, mid.y, mid.z, { ry, rz }, () => {
      m.add(box(len, 0.05, 0.22), '#2a2c31', { id: 15 })
      for (const k of [-1, 1]) m.add(box(len, 0.07, 0.035, 0, 0.03, k * 0.125), '#e0a01c', { id: 16 })
    })
    for (const t of [0.22, 0.55, 0.85]) {
      const p = belt[0].clone().lerp(belt[1], t)
      for (const k of [-0.09, 0.09]) m.add(rod(V(p.x + k, ground(p.x, p.z), p.z + k), V(p.x, p.y - 0.03, p.z), 0.018, 5), '#6b7079', { id: 8, mat: 'metal' })
    }
  })
  for (let n = 0; n < 6; n++) {
    ctx.mover((s) => { for (let i = 0; i < 3; i++) s.add(stone(0.055, n * 7 + i, 0).translate((i - 1) * 0.07, 0.065, (i % 2) * 0.05 - 0.025), '#141217', { id: 13, vary: 0.4 }) }, (g, t, ch) => {
      const k = (t * 0.24 + n / 6) % 1
      g.position.copy(belt[0]).lerp(belt[1], k)
      g.visible = ch[1] > 0.7
    }, { ao: false })
  }

  fence(m, [[-4.15, FZ - 0.07], [-1.05, FZ - 0.07]], ground, 0.31)
  fence(m, [[0.62, FZ - 0.07], [4.15, FZ - 0.07]], ground, 0.31)

  // ── пруд, колодец и водоносный слой на срезе: при добыче вода уходит (канал 2) ──
  const oval = (a) => 0.66 / Math.hypot(Math.cos(a), Math.sin(a) * 1.25)
  m.morph(2, 'vanish', { at: [POND[0], -0.11, POND[1]] }, () => m.at(POND[0], 0, POND[1], {}, () => disc(m, oval, () => -0.045, () => col('#1d6f86'), { rings: 8, spokes: 48, id: 3, mat: 'water' })))
  const well = [-3.95, FZ - 0.16]
  m.add(cyl(0.15, 0.16, 0.2, well[0], 0.1, well[1], 16), '#b9aa90', { id: 52 })
  m.add(cyl(0.11, 0.11, 0.02, well[0], 0.205, well[1], 16), '#14232b', { id: 53 })
  for (const k of [-0.12, 0.12]) m.add(box(0.03, 0.34, 0.03, well[0] + k, 0.37, well[1]), '#7a5532', { id: 52 })
  m.add(new THREE.ConeGeometry(0.23, 0.14, 4).rotateY(Math.PI / 4).translate(well[0], 0.6, well[1]), '#a8483a', { id: 41 })
  const water = rng(131)
  const TOP = -0.62, LOWEST = -1.98, CELL = 0.1
  for (let y = TOP; y > LOWEST; y -= CELL) {
    const row = Math.round((TOP - y) / CELL), rows = Math.round((TOP - LOWEST) / CELL)
    const e = edgeAt(y - CELL)
    for (const [a, b] of [[e[0] + 0.04, SHAFT.x0 - 0.02], [3.02, e[1] - 0.04]]) {
      for (let x = a; x < b - 0.03; x += 0.24) {
        const w = Math.min(0.245, b - x), cx = x + w / 2, cy = y - CELL / 2
        if (row === 0 && Math.sin(x * 4.1) > 0.35) continue // кромка волной
        const shade = mix(col('#1f8fc4'), col('#0d3f74'), row / rows).multiplyScalar(0.9 + water() * 0.2)
        const cell = () => {
          m.add(box(w, CELL + 0.004, 0.012, cx, cy, FZ + 0.014), shade, { id: 3, mat: 'lit', vary: 0.04 })
          if (row === 1 || water() > 0.93) m.add(box(w * 0.5, 0.012, 0.012, cx, cy + (water() - 0.5) * 0.06, FZ + 0.024), '#c8f4ff', { id: 3, mat: 'emit' })
        }
        // нижние два ряда остаются: уровень упал, но вода не пропала совсем
        if (row >= rows - 3) cell()
        else m.morph(2, 'vanish', { at: [cx, cy - 0.05, FZ + 0.014], phase: (row / rows) * 0.9 + water() * 0.06 }, cell)
      }
    }
  }
  levelMark(m, { x0: 3.06, x1: edgeAt(TOP - CELL)[1] - 0.06, y: TOP + 0.005, z: FZ + 0.05, drop: 0.78 })
  levelMark(m, { x0: edgeAt(TOP - CELL)[0] + 0.08, x1: SHAFT.x0 - 0.04, y: TOP + 0.005, z: FZ + 0.05, drop: 0.78 })
  m.add(box(0.07, 1.95, 0.05, well[0], -0.92, FZ + 0.03, 0.02), '#8f98a2', { id: 8, mat: 'metal' })
  m.morph(2, 'vanish', { at: [well[0], -1.9, FZ + 0.062] }, () => m.add(box(0.035, 1.3, 0.016, well[0], -1.26, FZ + 0.062), '#4fd0ff', { id: 11, mat: 'emit' }))

  // трещины по краю карьера и у дома, пыль и увядшая зелень (канал 2)
  const crack = rng(211)
  for (let i = 0; i < 26; i++) {
    const a0 = (i / 26) * Math.PI * 2 + crack() * 0.2
    let x = C[0] + Math.cos(a0) * (OUT + 0.08) / 0.92, z = C[1] + Math.sin(a0) * (OUT + 0.08) / 1.08, a = a0 + (crack() - 0.5)
    if (z > FZ - 0.35 || Math.hypot(x, z) > clipped(Math.atan2(z, x)) - 0.4) { x = lerp(-3.4, -0.9, crack()); z = lerp(-0.2, 2.2, crack()); a = crack() * 6.28 }
    const start = [x, ground(x, z), z], path = []
    for (let k = 0; k < 5; k++) {
      if (z > FZ - 0.08 || Math.hypot(x, z) > clipped(Math.atan2(z, x)) - 0.12) break
      path.push(V(x, ground(x, z) + 0.025, z))
      a += (crack() - 0.5) * 1.5
      x += Math.cos(a) * 0.19
      z += Math.sin(a) * 0.19
    }
    if (path.length > 2) m.morph(2, 'grow', { at: start, phase: crack() * 0.75 }, () => taper(m, path, 0.045, 0.008, '#160d07', { id: 70, n: 14, sides: 4, flatten: 0.55 }))
  }
  for (let i = 0; i < 5; i++) {
    const y0 = -0.03, x0 = [0.75, 1.9, 3.25, -1.2, -2.35][i]
    const path = [V(x0, y0, FZ + 0.035)]
    for (let k = 1; k < 6; k++) path.push(V(x0 + (crack() - 0.5) * 0.34, y0 - k * 0.2, FZ + 0.035))
    m.morph(2, 'grow', { at: [x0, y0, FZ + 0.035], phase: 0.2 + crack() * 0.5 }, () => taper(m, path, 0.034, 0.004, '#0d0705', { id: 70, n: 18, sides: 4, flatten: 0.6 }))
  }

  const free = (x, z) => z < FZ - 0.45 && pitR(x, z) > OUT + 0.42 && Math.hypot(x - POND[0], z - POND[1]) > 0.85 && Math.hypot(x + 2.45, z - 1.1) > 1.05 && Math.hypot(x + 4.0, z - 0.2) > 0.5 && Math.hypot(x + 2.7, z + 0.85) > 1.2 && Math.hypot(x - 3.4, z - 1.75) > 1.0 && Math.hypot(x + 0.2, z - hz) > 1.0 && Math.hypot(x - 4.35, z - 0.35) > 0.6
  for (const [i, [x, z]] of scatterIn(r, clipped, 34, 0.47, (x, z) => free(x, z) && (z < -1.9 || x < -3.9 || x > 4.2), 0.25).entries()) {
    const y = ground(x, z) - 0.05, tree = () => spruce(m, x, y, z, 0.55 + r() * 0.6, r, { tone: r() })
    if (i % 3 === 0 || pitR(x, z) < OUT + 0.85) m.morph(2, 'vanish', { at: [x, y, z], phase: r() * 0.8 }, tree)
    else tree()
  }
  for (const [x, z] of scatterIn(r, clipped, 40, 0.3, free, 0.15)) bush(m, x, ground(x, z) - 0.03, z, 0.06 + r() * 0.07, r)
  for (const [x, z] of scatterIn(r, clipped, 170, 0.17, free, 0.08)) tuft(m, x, ground(x, z), z, r)
  for (const [x, z] of scatterIn(r, clipped, 26, 0.3, (x, z) => free(x, z) && Math.hypot(x + 3.1, z + 2.9) < 1.9, 0.2)) m.add(stone(0.07 + r() * 0.17, x * 7 + z, 0).translate(x, ground(x, z) + 0.05, z), r() > 0.5 ? '#9a8e82' : '#bcb0a0', { id: 30, vary: 0.25 })

  const dusty = (x, z) => noise(x * 1.4, z * 1.4) * 0.75
  m.paint(2, '#8d866c', (x, y, z, id) => (id === 2 ? dusty(x, z) : -1), { mat: 'leaf' })
  m.paint(2, '#94896a', (x, y, z, id) => ((id === 2 || id === 1) && y > -0.1 && pitR(x, z) > OUT + 0.55 ? dusty(x, z) : -1), { vary: 0.22 })
  m.paint(2, '#8a6f52', (x, y, z, id) => (id === 1 && y > -0.1 && z < FZ - 0.01 && pitR(x, z) > OUT && pitR(x, z) < OUT + 0.55 ? dusty(x, z) : -1), { vary: 0.22 })
  // пыль поднимается над карьером, отвалами и дорогой
  for (const [n, [x, y, z, k]] of [[1.6, -0.5, -1.4, 1.35], [3.2, 0.2, -2.1, 1.1], [0.5, 0.35, -0.4, 0.9], [-2.2, 0.75, -0.9, 1.05], [3.35, 0.45, 1.65, 0.8], [-1.0, 0.6, -2.4, 1.0]].entries()) {
    ctx.mover((s) => {
      const q = rng(140 + n)
      for (let i = 0; i < 18; i++) s.add(ball(0.12 + q() * 0.24, (q() - 0.5) * 1.5, (q() - 0.5) * 0.45 + (i % 4) * 0.09, (q() - 0.5) * 1.0, 1.2, 0.8, 1.1, 2), q() > 0.5 ? '#b6a28a' : '#8f7f6e', { id: 73, mat: 'dust' })
    }, (g, t, ch) => {
      const u = (t * 0.1 + n * 0.173) % 1
      g.position.set(x - u * 0.9, y + u * 1.5, z + Math.sin(t * 0.4 + n) * 0.2)
      g.rotation.y = t * 0.11 + n
      g.visible = ch[2] > 0.05
      g.scale.setScalar(Math.max(0.001, ch[2] * k * (0.45 + u * 0.85) * smooth(0, 0.18, u) * smooth(1, 0.72, u)))
    }, { ao: false })
  }

  // ── рекультивация (канал 3): в чаше озеро, уступы зеленеют, встают саженцы; пыль прибивает водовоз ──
  const rise = LAKE - FLOOR + 0.22
  m.morph(3, 'arrive', { at: [0, -rise, 0] }, () => disc(m, clipped, () => LAKE, () => col('#0e4450'), { rings: 84, spokes: 250, id: 3, mat: 'water', skip: (a, b, c) => { const x = (a[0] + b[0] + c[0]) / 3, z = (a[1] + b[1] + c[1]) / 3; return pitR(x, z) > OUT - 0.2 || Math.min(ground(...a), ground(...b), ground(...c)) > LAKE } }))
  m.paint(3, '#7a9c38', (x, y, z, id) => (id === 1 && pitR(x, z) < OUT && y > LAKE - 0.06 && y < 0.1 && z < FZ - 0.01 ? clamp(0.15 + (y - LAKE) * 0.5 + noise(x * 2.2, z * 2.2) * 0.35, 0, 0.99) : -1), { vary: 0.4 })
  const green = rng(251)
  for (let i = 0; i < 95; i++) {
    const a = green() * 6.283, rr = OUT - 0.14 - Math.floor(green() * 2) * STEP - green() * 0.16
    const x = C[0] + Math.cos(a) * rr / 0.92, z = C[1] + Math.sin(a) * rr / 1.08
    const y = ground(x, z)
    if (z > FZ - 0.25 || y < LAKE + 0.04 || Math.hypot(x, z) > clipped(Math.atan2(z, x)) - 0.2) continue
    m.morph(3, 'grow', { at: [x, y, z], phase: 0.25 + green() * 0.7 }, () => spruce(m, x, y - 0.03, z, 0.2 + green() * 0.2, green, { young: true }))
  }
  for (const [x, z] of scatterIn(green, clipped, 34, 0.3, (x, z) => free(x, z) && (x < -0.9 || x > 3.4), 0.2)) {
    const y = ground(x, z)
    m.morph(3, 'grow', { at: [x, y, z], phase: 0.2 + green() * 0.75 }, () => spruce(m, x, y - 0.03, z, 0.24 + green() * 0.2, green, { young: true }))
  }
  lakeLife(m, ctx, { centre: C, level: LAKE, ground, pitR })

  ctx.mover((s) => {
    for (const k of [-1, 1]) for (const x of [-0.42, 0.02, 0.5]) s.add(wheelGeo(0.17, 0.14, x, 0.17, k * 0.27, 18), '#1b1c20', { id: 7 })
    s.add(box(1.3, 0.1, 0.36, 0.02, 0.27, 0), '#33373e', { id: 7 })
    s.add(box(0.34, 0.4, 0.48, 0.5, 0.53, 0, 0.07), '#f4f1e8', { id: 5 })
    s.add(box(0.02, 0.17, 0.4, 0.675, 0.62, 0), '#223a52', { id: 9, mat: 'glass' })
    s.add(new THREE.CylinderGeometry(0.24, 0.24, 0.82, 22).rotateZ(Math.PI / 2).translate(-0.18, 0.57, 0), '#2f8fd0', { id: 10, mat: 'metal' })
    for (const x of [-0.45, 0.09]) s.add(new THREE.TorusGeometry(0.245, 0.02, 6, 26).rotateY(Math.PI / 2).translate(x, 0.57, 0), '#f4f1e8', { id: 12 })
    const q = rng(305)
    for (let i = 0; i < 90; i++) {
      const u = q(), side = (q() - 0.5) * 2
      s.add(ball(0.018 + q() * 0.028, -0.66 - u * 0.75, 0.33 + Math.sin(u * 2.6) * 0.16 - u * u * 0.34, side * (0.12 + u * 0.5), 1, 1, 1, 1), '#bfeaff', { id: 29, mat: 'mist' })
    }
  }, (g, t, ch) => {
    const k = Math.sin(t * 0.33)
    const x = 1.3 + k * 0.85
    g.position.set(x, ground(x, 1.82) + 0.01, 1.82)
    g.rotation.y = Math.cos(t * 0.33) >= 0 ? 0 : Math.PI
    g.visible = ch[3] > 0.05
    g.scale.setScalar(Math.max(0.001, smooth(0, 0.6, ch[3]) * 0.82))
  }, { ao: false })

  // летающие обломки
  for (const [x, y, z, s, phase] of [[-5.55, -3.5, 0.9, 0.5, 0], [5.35, -2.9, 0.4, 0.38, 2.1], [-3.9, -5.7, 0.2, 0.3, 3.9], [3.7, -5.35, 1.0, 0.46, 5.2]]) {
    ctx.mover((s2) => boulder(s2, 0, 0, 0, s, 7 + phase), (g, t) => {
      g.position.set(x, y + Math.sin(t * 0.75 + phase) * 0.19, z)
      g.rotation.y = Math.sin(t * 0.3 + phase) * 0.35
    })
  }

  return { foot: [5.85, 5.2, 0] }
}
