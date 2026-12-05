// Подробности жер қойнауы для крупных планов, по каналу на ископаемое:
// 3 — вода (колодец и грядки), 4 — нефть и газ (качалка, факел), 5 — уголь (штрек, клеть), 6 — руда (забой с буровой).
// Всё стоит у передней стенки уже раскрытой колоды.
import * as THREE from 'three'
import { box, cyl, rod, stone, rng, V, lerp, smooth, clamp, wheelGeo, prism } from './geo.js'
import { taper, TAU } from './shapes.js'
import { house } from './machines.js'
import { ball, cart, headframe } from './props.js'
import { worker, arms } from './diggings.js'
import { hand, TOOL, stream, crumbs } from './folk.js'

const lit = (id) => ({ id, mat: 'lit' })
const grow = (m, ch, at, phase, fn) => m.morph(ch, 'grow', { at: at.toArray ? at.toArray() : at, phase }, fn)
const flowing = (ch) => (c) => ({ k: c[ch] > 0.9 ? 1 : 0 })

/** Труба по ломаной: колена шарами, на длинных прямых — фланцы. */
function pipe(m, pts, r, colour, id, ring = '#c9d2da') {
  pts.slice(1).forEach((b, i) => {
    const a = pts[i], len = a.distanceTo(b)
    m.add(rod(a, b, r, 12), colour, { id })
    for (let d = 0.3; d < len - 0.15; d += 0.4) {
      const at = a.clone().lerp(b, d / len), dir = b.clone().sub(a).normalize()
      m.add(rod(at, at.clone().addScaledVector(dir, 0.045), r * 1.32, 12), ring, { id: id + 1 })
    }
  })
  for (const p of pts) m.add(ball(r * 1.18, p.x, p.y, p.z), colour, { id })
}

function dashes(m, at, x0, x1, colour, id, step = 0.17) {
  for (let x = x0; x < x1 - step * 0.5; x += step) m.add(rod(at(x), at(x + step * 0.6), 0.016, 6), colour, { id, mat: 'emit' })
}

const pick = (m) => {
  const grip = V(0.13, -0.052, 0), tip = V(0.36, 0.07, 0)
  m.add(rod(grip, tip, 0.019, 8), '#8a5526', lit(87))
  const d = tip.clone().sub(grip).normalize(), n = V(-d.y, d.x, 0)
  taper(m, [tip.clone().addScaledVector(n, 0.15).addScaledVector(d, -0.04), tip, tip.clone().addScaledVector(n, -0.12).addScaledVector(d, -0.02)], 0.03, 0.011, '#f2f6fa', { id: 88, mat: 'lit', n: 12, sides: 6 })
}
const swing = (speed, off = 0) => (t) => {
  const p = (t * speed + off) % 1
  return p < 0.6 ? lerp(-0.5, 0.95, smooth(0, 0.6, p)) : p < 0.74 ? lerp(0.95, -0.5, ((p - 0.6) / 0.14) ** 2) : -0.5
}
/** Забойщик: тело вырастает по каналу, кирка ходит, от удара летят крошки. */
function hewer(m, ctx, spot, { ch, speed = 0.65, off = 0, chips }) {
  hand(m, ctx, spot, { ch, phase: 0.45, tool: pick, angle: swing(speed, off) })
  const s = spot.s, fx = Math.cos(spot.ry ?? 0), fz = -Math.sin(spot.ry ?? 0)
  const hit = V(spot.x + fx * 0.4 * s, spot.y + 0.31 * s, spot.z + fz * 0.4 * s)
  crumbs(ctx, 8, {
    ch, rate: 1, from: 0.9,
    make: (sub, i) => sub.add(stone(0.018 + (i % 3) * 0.008, i * 4.7, 0), chips[i % chips.length], lit(89)),
    place: (g, u, i, t) => {
      const p = (t * speed + off) % 1, k = (p - 0.73) / 0.24
      g.visible = k > 0 && k < 1
      g.position.set(hit.x - fx * k * (0.08 + (i % 4) * 0.07), hit.y + k * (0.12 + (i % 3) * 0.13) - k * k * 0.6, hit.z + ((i % 5) - 2) * 0.07 * k)
      g.rotation.set(k * 7 + i, k * 5, 0)
    },
  })
}

/** Выработка перед стенкой пласта: пол, тёмный проём, крепь, лампы и рельсы. */
function gallery(m, ch, { x0, x1, y, z, tall = 0.64, frames = 4, rails = true, seed = 3 }) {
  const r = rng(seed), mid = (x0 + x1) / 2, w = x1 - x0, from = V(mid, y, z)
  grow(m, ch, from, 0, () => {
    m.add(box(w, 0.09, 0.64, mid, y - 0.045, z + 0.27, 0.025), '#5b5158', { id: 71 })
    m.add(box(w, 0.035, 0.05, mid, y - 0.07, z + 0.59), '#2b262b', { id: 72 })
    m.add(box(w - 0.06, tall, 0.05, mid, y + tall / 2, z - 0.025), '#191418', { id: 73, vary: 0.06 })
    for (let x = x0 + 0.03; x < x1; x += 0.13) m.add(stone(0.07 + r() * 0.05, x * 31, 0, 1.2, 0.75, 0.7).translate(x, y + tall + (r() - 0.5) * 0.05, z + 0.01), r() > 0.5 ? '#2e292f' : '#46404a', { id: 74, vary: 0.3 })
    for (const x of [x0 + 0.02, x1 - 0.02]) for (let h = 0.06; h < tall; h += 0.14) m.add(stone(0.08 + r() * 0.04, h * 91 + x, 0).translate(x, y + h, z + 0.02), '#3a343c', { id: 74, vary: 0.3 })
  })
  for (let i = 0; i < frames; i++) {
    const x = x0 + 0.12 + (i / (frames - 1)) * (w - 0.24)
    grow(m, ch, V(x, y, z), 0.12 + i * 0.08, () => {
      m.add(box(0.07, tall, 0.07, x, y + tall / 2, z + 0.04), '#b07c45', { id: 75 })
      m.add(box(0.085, 0.075, 0.6, x, y + tall + 0.02, z + 0.27), '#c28d52', { id: 76 })
      if (i === 0 || i === frames - 1) m.add(box(0.065, tall, 0.065, x, y + tall / 2, z + 0.53), '#a8743f', { id: 75 })
      m.add(ball(0.034, x + 0.09, y + tall - 0.07, z + 0.09), '#fff2b8', { id: 11, mat: 'emit' })
    })
  }
  if (rails) grow(m, ch, from, 0.1, () => {
    for (let x = x0 + 0.1; x < x1 - 0.05; x += 0.17) m.add(box(0.06, 0.018, 0.3, x, y + 0.009, z + 0.37), '#7a5532', { id: 77 })
    for (const d of [0.27, 0.47]) m.add(rod(V(x0 + 0.06, y + 0.028, z + d), V(x1 - 0.06, y + 0.028, z + d), 0.012, 6), '#c9ced4', { id: 78, mat: 'metal' })
  })
}

const front = (face, layers, x0, x1) => {
  let z = 0
  for (const i of layers) for (let k = 0; k <= 6; k++) z = Math.max(z, face(i, lerp(x0, x1, k / 6)).z)
  return z
}

// ── 3. жер асты суы ────────────────────────────────────────────────────────────
function water(m, ctx, { face, meadow }) {
  const ch = 3, x = -1.3, zp = front(face, [0, 1, 2], x - 0.2, x + 0.2) + 0.15
  const y0 = meadow(x, 2.2), aq = face(2, x, 0.6).y
  grow(m, ch, V(x, y0, 2.2), 0, () => {
    m.add(cyl(0.3, 0.33, 0.07, x, y0 + 0.035, 2.2, 24), '#c3bcae', { id: 61 })
    pipe(m, [V(x, y0 + 0.06, 2.2), V(x, y0 + 0.55, 2.2), V(x + 0.22, y0 + 0.55, 2.2), V(x + 0.22, y0 + 0.45, 2.2)], 0.048, '#2b7fae', 62)
    m.add(box(0.56, 0.14, 0.28, x + 0.36, y0 + 0.08, 2.3, 0.02), '#a8743f', { id: 64 })
    m.add(box(0.48, 0.025, 0.2, x + 0.36, y0 + 0.158, 2.3), '#48bfe8', { id: 65, mat: 'lit' })
  })
  grow(m, ch, V(x - 0.62, y0, 1.9), 0.15, () => m.at(x - 0.62, y0 - 0.02, 1.9, { ry: 0.25 }, () => house(m, { w: 0.55, h: 0.34, d: 0.42, wall: '#efe6d0', roof: '#2b7fae', chimney: false, rise: 0.24 })))
  // грядки, которые поит колодец
  const r = rng(27)
  for (let j = 0; j < 4; j++) {
    const gx = x + 0.92 + j * 0.24
    grow(m, ch, V(gx, y0, 2.0), 0.25 + j * 0.1, () => {
      const gy = meadow(gx, 2.0)
      m.add(box(0.15, 0.06, 0.86, gx, gy + 0.02, 1.98, 0.025), '#7a4e2a', { id: 66, vary: 0.2 })
      for (let k = 0; k < 6; k++) m.add(ball(0.055 + r() * 0.015, gx, gy + 0.09, 1.62 + k * 0.145, 1, 0.9, 1, 1), r() > 0.4 ? '#6aa832' : '#8cc43c', { id: 67 })
    })
  }
  grow(m, ch, V(x + 0.62, y0, 2.3), 0.3, () => m.add(box(0.2, 0.025, 0.07, x + 0.74, meadow(x + 0.74, 2.3) + 0.05, 2.3), '#48bfe8', { id: 65, mat: 'lit' }))
  hand(m, ctx, { x: x + 1.18, y: meadow(x + 1.18, 2.52) - 0.02, z: 2.52, ry: 1.25, s: 0.86 }, { ch, phase: 0.55, vest: '#d9892a', hat: '#e8c86a', tool: TOOL.can, angle: (t) => -0.12 + Math.sin(t * 1.4) * 0.14 })
  ctx.mover((s) => {
    s.add(new THREE.TorusGeometry(0.085, 0.016, 7, 24), '#e8392a', lit(68))
    for (let i = 0; i < 3; i++) s.add(box(0.17, 0.014, 0.014).rotateZ((i / 3) * Math.PI), '#e8392a', lit(68))
  }, (g, t, c) => {
    const k = smooth(0.4, 0.7, c[ch])
    g.visible = k > 0.01
    g.position.set(x, y0 + 0.36, 2.275)
    g.rotation.z = -t * 2.6
    g.scale.setScalar(Math.max(0.001, k))
  }, { ao: false })
  stream(ctx, V(x + 0.22, y0 + 0.43, 2.2), V(x + 0.22, y0 + 0.17, 2.24), { n: 7, r: 0.028, colour: '#bdf0ff', mat: 'emit', id: 69, speed: 4, at: flowing(ch) })
  // скважина по передней стенке до водоносного песка
  grow(m, ch, V(x, y0, zp), 0.05, () => {
    pipe(m, [V(x, y0 + 0.06, 2.3), V(x, y0 + 0.04, zp), V(x, aq + 0.17, zp)], 0.062, '#4f5b66', 70)
    m.add(cyl(0.1, 0.1, 0.34, x, aq, zp, 16), '#9fb3c0', { id: 72 })
    for (let h = -0.12; h <= 0.13; h += 0.062) m.add(new THREE.TorusGeometry(0.102, 0.009, 5, 20).rotateX(Math.PI / 2).translate(x, aq + h, zp), '#27333d', { id: 73 })
  })
  stream(ctx, V(x, aq + 0.1, zp + 0.09), V(x, y0, zp + 0.09), { n: 22, r: 0.034, colour: '#d4f6ff', mat: 'emit', id: 74, speed: 2.6, wobble: 0.006, at: flowing(ch) })
  for (const s of [-1, 1]) {
    const far = V(x + s * 1.12, aq, front(face, [2], x + s * 1.12, x + s * 0.2) + 0.12)
    stream(ctx, far, V(x + s * 0.15, aq, zp + 0.03), { n: 9, r: 0.033, colour: '#8fe4ff', mat: 'emit', id: 75, speed: 2.2, wobble: 0.03, at: flowing(ch) })
    grow(m, ch, V(x + s * 0.6, aq, zp), 0.5, () => m.add(new THREE.ConeGeometry(0.085, 0.19, 12).rotateZ(s * Math.PI / 2).translate(x + s * 0.55, aq + 0.02, zp + 0.07), '#e8fbff', { id: 76, mat: 'emit' }))
  }
  // прежний уровень воды и воронка вокруг скважины
  const top = face(2, x, 0.1).y
  const line = (dip) => (px) => V(px, top - dip * Math.exp(-(((px - x) / 0.4) ** 2)), face(2, px).z + 0.14)
  grow(m, ch, V(x - 1.2, top, zp), 0.65, () => dashes(m, line(0), x - 1.2, x + 1.2, '#eafaff', 77))
  grow(m, ch, V(x, top, zp), 0.92, () => dashes(m, line(0.27), x - 0.85, x + 0.85, '#ff4a33', 78, 0.12))
}

// ── 4. мұнай мен газ ───────────────────────────────────────────────────────────
function oil(m, ctx, { face, meadow }) {
  const ch = 4, lens = face(3, 1.148, 0.5), x = lens.x, zp = lens.z + 0.2
  const y0 = meadow(x, 2.15), z = 2.17
  const pivot = V(x + 0.43, y0 + 0.66, z), crank = V(x + 0.82, y0 + 0.25, z)
  grow(m, ch, V(x + 0.45, y0, z), 0, () => {
    m.add(box(1.3, 0.07, 0.34, x + 0.45, y0 + 0.035, z, 0.02), '#6b7079', { id: 61 })
    m.add(cyl(0.07, 0.085, 0.16, x, y0 + 0.14, z, 14), '#c4392a', { id: 62 })
    m.add(wheelGeo(0.05, 0.2, x, y0 + 0.17, z, 12), '#e7b21d', { id: 63 })
    for (const dz of [-0.13, 0.13]) for (const dx of [-0.2, 0.2]) m.add(rod(V(pivot.x + dx, y0 + 0.06, z + dz), V(pivot.x, pivot.y, z + dz * 0.35), 0.025, 7), '#e7b21d', { id: 64 })
    m.add(box(0.3, 0.2, 0.24, x + 0.98, y0 + 0.17, z, 0.04), '#2f6b8a', { id: 65 })
  })
  const beam = (t) => Math.sin(t * 2.1) * 0.19
  const turn = (g, c) => { const k = smooth(0.35, 0.75, c[ch]); g.visible = k > 0.01; g.scale.setScalar(Math.max(0.001, k)); return k }
  // балансир с «головой лошади»
  ctx.mover((s) => {
    s.add(box(0.98, 0.075, 0.1, -0.03, 0.02, 0, 0.015), '#f0bc1c', lit(66))
    s.add(prism([[-0.04, 0.14], [-0.13, 0.08], [-0.16, -0.04], [-0.13, -0.17], [-0.05, -0.2], [0.05, 0.03], [0.05, 0.1]], 0.13, 0.015).translate(-0.47, 0, 0), '#c4392a', lit(67))
    s.add(ball(0.055, 0, 0, 0), '#2c2f36', lit(68))
  }, (g, t, c) => { turn(g, c); g.position.copy(pivot); g.rotation.z = beam(t) }, { ao: false })
  ctx.mover((s) => {
    s.add(wheelGeo(0.17, 0.05, 0, 0, 0, 22), '#2c2f36', lit(68))
    s.add(box(0.12, 0.2, 0.09, 0, -0.13, 0, 0.03), '#c4392a', lit(67))
  }, (g, t, c) => { turn(g, c); g.position.set(crank.x, crank.y, z + 0.09); g.rotation.z = t * 2.1 }, { ao: false })
  // шатун и полированный шток: палки между двумя движущимися точками
  const link = (from, to, r, colour) => ctx.mover((s) => s.add(cyl(r, r, 1, 0, 0, 0, 8), colour, lit(69)), (g, t, c) => {
    const k = turn(g, c), a = from(t), b = to(t), d = b.clone().sub(a)
    g.position.copy(a).addScaledVector(d, 0.5)
    g.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize())
    g.scale.set(k || 0.001, d.length(), k || 0.001)
  }, { ao: false })
  const arm = (t, px, py) => { const a = beam(t); return V(pivot.x + px * Math.cos(a) - py * Math.sin(a), pivot.y + px * Math.sin(a) + py * Math.cos(a), z) }
  link((t) => arm(t, 0.43, 0).setZ(z + 0.09), (t) => V(crank.x + Math.cos(t * 2.1) * 0.12, crank.y + Math.sin(t * 2.1) * 0.12, z + 0.09), 0.018, '#c9ced4')
  link((t) => V(x, arm(t, -0.6, -0.1).y, z), () => V(x, y0 + 0.2, z), 0.014, '#e8eef2')
  // нефтяной бак и факел
  grow(m, ch, V(x + 1.55, y0, 1.7), 0.3, () => {
    const bx = x + 1.5, by = meadow(bx, 1.7) - 0.02
    m.add(cyl(0.27, 0.27, 0.46, bx, by + 0.23, 1.7, 28), '#dfe3e6', { id: 70 })
    m.add(new THREE.ConeGeometry(0.29, 0.13, 28).translate(bx, by + 0.52, 1.7), '#b8bfc6', { id: 71 })
    m.add(new THREE.TorusGeometry(0.272, 0.022, 6, 32).rotateX(Math.PI / 2).translate(bx, by + 0.3, 1.7), '#c4392a', { id: 72 })
  })
  const fx = x - 0.72, fy = meadow(fx, z)
  grow(m, ch, V(fx, fy, z), 0.2, () => {
    m.add(rod(V(fx, fy, z), V(fx, fy + 0.86, z), 0.033, 10), '#8d949c', { id: 73, mat: 'metal' })
    m.add(cyl(0.055, 0.045, 0.07, fx, fy + 0.88, z, 12), '#4a5058', { id: 74 })
  })
  ;[['#ff7a1a', 0.1, 0.34, 0], ['#ffc233', 0.068, 0.25, 2.1], ['#fff0a0', 0.038, 0.15, 4.3]].forEach(([colour, r, h, off]) => {
    ctx.mover((s) => s.add(new THREE.ConeGeometry(r, h, 14).translate(0, h / 2, 0), colour, { id: 75, mat: 'emit' }), (g, t, c) => {
      const k = smooth(0.7, 1, c[ch])
      g.visible = k > 0.01
      g.position.set(fx + 0.008 * off, fy + 0.9, z + 0.012 * off)
      g.scale.set(k || 0.001, Math.max(0.001, k * (0.85 + Math.sin(t * 9 + off) * 0.18)), k || 0.001)
      g.rotation.z = -0.16 + Math.sin(t * 6.3 + off) * 0.13
    }, { ao: false })
  })
  // ствол к нефти и труба от газовой шапки к факелу
  grow(m, ch, V(x, y0, zp), 0.05, () => pipe(m, [V(x, y0 + 0.07, z), V(x, y0 + 0.04, zp), V(x, lens.y - 0.04, zp)], 0.062, '#3a3f47', 76))
  const gas = lens.y + 0.15
  grow(m, ch, V(x - 0.4, gas, zp), 0.25, () => pipe(m, [V(x - 0.36, gas, zp - 0.03), V(fx, gas, zp), V(fx, fy + 0.03, zp), V(fx, fy + 0.05, z)], 0.036, '#8f969e', 78, '#e2e6ea'))
  stream(ctx, V(x, lens.y, zp + 0.09), V(x, y0, zp + 0.09), { n: 20, r: 0.037, colour: '#ffa51e', mat: 'emit', id: 80, speed: 2.4, wobble: 0.006, at: flowing(ch) })
  stream(ctx, V(fx, gas, zp + 0.06), V(fx, fy, zp + 0.06), { n: 17, r: 0.024, colour: '#fff7b8', mat: 'emit', id: 81, speed: 3.6, wobble: 0.01, at: flowing(ch) })
  stream(ctx, V(x + 0.68, lens.y - 0.08, lens.z + 0.17), V(x + 0.08, lens.y - 0.05, zp + 0.04), { n: 7, r: 0.034, colour: '#ffa51e', mat: 'emit', id: 80, speed: 2.2, wobble: 0.02, at: flowing(ch) })
  hand(m, ctx, { x: x - 0.33, y: meadow(x - 0.33, 2.45) - 0.02, z: 2.45, ry: 0.25, s: 0.84 }, { ch, phase: 0.6, vest: '#c23a2a', hat: '#f4f1e8', tool: TOOL.paper, angle: (t) => 0.08 + Math.sin(t * 1.2) * 0.08 })
}

// ── 5. көмір ───────────────────────────────────────────────────────────────────
function coal(m, ctx, { face, meadow }) {
  const ch = 5, x0 = -2.3, x1 = 0.12, y = face(4, -1.1, 1).y - 0.03
  const z = front(face, [4], x0, x1) + 0.1
  gallery(m, ch, { x0, x1, y, z, tall: 0.62, frames: 4, seed: 51 })
  const r = rng(77)
  grow(m, ch, V(x0 + 0.2, y, z + 0.2), 0.35, () => {
    for (let i = 0; i < 22; i++) m.add(stone(0.04 + r() * 0.045, i * 3.9, 0).translate(x0 + 0.1 + r() * 0.2, y + 0.04 + r() * r() * 0.2, z + 0.1 + r() * 0.42), r() > 0.8 ? '#5d5668' : '#17151b', { id: 79, vary: 0.4 })
  })
  hewer(m, ctx, { x: x0 + 0.62, y, z: z + 0.19, ry: Math.PI, s: 0.86 }, { ch, chips: ['#17151b', '#2c2833', '#8d84a0'] })
  // вагонетка с углём и коногон
  const at = (t) => lerp(x0 + 1.35, x1 - 0.3, 0.5 - 0.5 * Math.cos(t * 0.62))
  const on = (g, c) => { const k = smooth(0.4, 0.75, c[ch]); g.visible = k > 0.01; return k }
  ctx.mover((s) => cart(s, '#17151b', { seed: 31 }), (g, t, c) => { const k = on(g, c); g.position.set(at(t), y + 0.03, z + 0.37); g.scale.setScalar(Math.max(0.001, k * 0.8)) }, { ao: false })
  for (const step of [0, 1]) {
    ctx.mover((s) => {
      worker(s, { stride: step ? 0.055 : -0.012, hat: '#f4f1e8' })
      s.at(0.004, 0.395, 0, { rz: -0.04 }, () => arms(s, { pick: false }))
    }, (g, t, c) => {
      const k = on(g, c)
      g.visible = k > 0.01 && (Math.floor(t * 3.4) & 1) === step
      g.position.set(at(t) - 0.36, y, z + 0.38)
      g.scale.setScalar(Math.max(0.001, k * 0.86))
    }, { ao: false })
  }
  // ствол с клетью на поверхность и копёр над ним
  const sx = x1 + 0.28, sz = front(face, [0, 1, 2, 3, 4], sx - 0.15, sx + 0.15) + 0.1, y0 = meadow(sx, 2.3)
  grow(m, ch, V(sx, y, sz), 0.1, () => {
    for (const d of [-0.16, 0.16]) {
      m.add(rod(V(sx + d, y - 0.04, sz), V(sx + d, y0 + 0.05, sz), 0.022, 8), '#c4573a', { id: 61 })
      m.add(rod(V(sx + d, y0 + 0.05, sz), V(sx + d, y0 + 0.04, 2.3), 0.022, 8), '#c4573a', { id: 61 })
    }
    for (let h = y + 0.1; h < y0; h += 0.34) m.add(box(0.34, 0.022, 0.022, sx, h, sz - 0.03), '#8d949c', { id: 62 })
    m.add(box(0.36, 0.08, 0.5, sx - 0.02, y - 0.04, z + 0.27, 0.02), '#5b5158', { id: 71 })
  })
  grow(m, ch, V(sx, y0, 2.3), 0.4, () => m.at(sx, y0 - 0.02, 2.25, { s: 0.46 }, () => headframe(m, 1.75)))
  ctx.mover((s) => {
    for (const h of [0, 0.34]) s.add(box(0.28, 0.035, 0.24, 0, h, 0), '#e7b21d', lit(63))
    for (const dx of [-0.125, 0.125]) for (const dz of [-0.105, 0.105]) s.add(box(0.025, 0.34, 0.025, dx, 0.17, dz), '#e7b21d', lit(63))
    for (let i = 0; i < 10; i++) s.add(stone(0.045 + (i % 3) * 0.012, i * 6.1, 0).translate(((i % 4) - 1.5) * 0.055, 0.07 + (i % 2) * 0.05, ((i % 3) - 1) * 0.06), '#17151b', { id: 64, vary: 0.4 })
  }, (g, t, c) => {
    const k = on(g, c)
    const u = (t / 7) % 1, h = u < 0.12 ? 0 : u < 0.55 ? smooth(0.12, 0.55, u) : u < 0.68 ? 1 : 1 - smooth(0.68, 1, u)
    g.position.set(sx, lerp(y + 0.01, y0 - 0.2, h), sz + 0.07)
    g.scale.setScalar(Math.max(0.001, k))
  }, { ao: false })
}

// ── 6. кен ─────────────────────────────────────────────────────────────────────
function ore(m, ctx, { face }) {
  const ch = 6, x0 = -1.05, x1 = 1.52, y = face(7, 0.2, 1).y - 0.03
  const z = front(face, [7], x0, x1) + 0.06
  gallery(m, ch, { x0, x1, y, z, tall: 0.68, frames: 3, rails: false, seed: 93 })
  const r = rng(131)
  // рудные жилы по стенке
  for (const [n, pts] of [[[-2.55, 0.3], [-2.05, 0.55], [-1.7, 0.2], [-1.2, 0.42]], [[1.5, 0.62], [1.95, 0.22], [2.3, 0.5], [2.7, 0.28]], [[-0.55, 0.62], [-0.2, 0.3], [0.2, 0.52], [0.55, 0.24], [0.95, 0.5]]].entries()) {
    const inside = n === 2
    const line = pts.map(([px, d]) => { const p = face(7, px, d); if (inside) p.z = z + 0.012; return inside ? p : p.setZ(p.z + 0.09) })
    grow(m, ch, line[0], 0.15 + n * 0.15, () => {
      taper(m, line, 0.045, 0.022, n === 1 ? '#e8853a' : '#f6c73a', { id: 61 + n, mat: 'lit', n: 40, sides: 6, vary: 0.35 })
      for (let i = 0; i < 16; i++) {
        const k = r() * (line.length - 1), a = line[Math.floor(k)], b = line[Math.min(line.length - 1, Math.floor(k) + 1)]
        const p = a.clone().lerp(b, k % 1)
        m.add(new THREE.OctahedronGeometry(0.022 + r() * 0.028, 0).translate(p.x + (r() - 0.5) * 0.09, p.y + (r() - 0.5) * 0.11, p.z + 0.035), r() > 0.5 ? '#fff0a8' : '#ffb52e', { id: 64, mat: r() > 0.7 ? 'emit' : 'crystal' })
      }
    })
  }
  // буровая на гусеницах: стрела упирается в кристаллы
  const bx = x0 + 0.55, bz = z + 0.33
  const tip = V(face(7, 0.34).x, y + 0.34, z + 0.19)
  grow(m, ch, V(bx, y, bz), 0.25, () => {
    for (const dz of [-0.17, 0.17]) {
      m.add(box(0.56, 0.11, 0.08, bx, y + 0.06, bz + dz, 0.045), '#2b2e35', { id: 66 })
      for (let i = -2; i <= 2; i++) m.add(wheelGeo(0.032, 0.095, bx + i * 0.11, y + 0.06, bz + dz, 10), '#9aa1aa', { id: 67 })
    }
    m.add(box(0.46, 0.15, 0.28, bx, y + 0.19, bz, 0.045), '#f0b81c', { id: 68 })
    m.add(box(0.19, 0.18, 0.24, bx - 0.13, y + 0.34, bz, 0.035), '#f6cc45', { id: 69 })
    m.add(box(0.012, 0.11, 0.18, bx - 0.032, y + 0.35, bz), '#8fd0f0', { id: 70, mat: 'glass' })
    m.add(ball(0.032, bx - 0.1, y + 0.455, bz + 0.07), '#fff6c0', { id: 11, mat: 'emit' })
    const elbow = V(bx + 0.4, y + 0.5, bz - 0.04)
    m.add(rod(V(bx + 0.13, y + 0.26, bz), elbow, 0.045, 9), '#f0b81c', { id: 71 })
    m.add(rod(elbow, V(tip.x - 0.27, tip.y, tip.z), 0.037, 9), '#e7a312', { id: 72 })
    m.add(ball(0.062, elbow.x, elbow.y, elbow.z), '#2b2e35', { id: 73 })
  })
  const k6 = (c) => smooth(0.5, 0.8, c[ch])
  ctx.mover((s) => {
    s.add(cyl(0.048, 0.048, 0.15, 0, 0, 0, 12).rotateZ(Math.PI / 2).translate(-0.19, 0, 0), '#5d646e', lit(74))
    s.add(cyl(0.018, 0.018, 0.14, 0, 0, 0, 8).rotateZ(Math.PI / 2).translate(-0.08, 0, 0), '#dbe2e8', lit(75))
    s.add(new THREE.ConeGeometry(0.052, 0.1, 6).rotateZ(-Math.PI / 2).translate(0.025, 0, 0), '#f2f6fa', lit(76))
    for (let i = 0; i < 4; i++) s.add(box(0.09, 0.012, 0.012, -0.06, Math.cos((i / 4) * TAU) * 0.024, Math.sin((i / 4) * TAU) * 0.024), '#9aa1aa', lit(77))
  }, (g, t, c) => {
    const k = k6(c)
    g.visible = k > 0.01
    g.position.set(tip.x + Math.sin(t * 26) * 0.008, tip.y, tip.z)
    g.rotation.x = t * 17
    g.scale.setScalar(Math.max(0.001, k))
  }, { ao: false })
  crumbs(ctx, 20, {
    ch, rate: 1.7, from: 0.9,
    make: (s, i) => (i % 2 ? s.add(ball(0.014, 0, 0, 0, 1, 1, 1, 0), i % 4 === 1 ? '#ffd24a' : '#ff8a1e', { id: 78, mat: 'emit' }) : s.add(stone(0.022, i * 8.3, 0), '#8a7880', lit(79))),
    place: (g, u, i, t) => {
      const a = (i * 2.4) % 1.9 - 0.7
      g.position.set(tip.x + 0.07 - u * (0.12 + ((i * 7) % 5) * 0.06), tip.y + Math.sin(a) * u * 0.5 - u * u * 0.42, tip.z + Math.cos(i * 3.1) * u * 0.22)
      g.rotation.set(u * 8 + i, u * 6, 0)
    },
  })
  hewer(m, ctx, { x: x1 - 0.3, y, z: z + 0.24, ry: Math.PI, s: 0.86 }, { ch, speed: 0.72, off: 0.35, chips: ['#6c5a62', '#4fe0cc', '#ffb52e'] })
  grow(m, ch, V(x0 + 0.06, y, bz), 0.6, () => {
    for (let i = 0; i < 20; i++) m.add(stone(0.038 + r() * 0.045, i * 2.7, 0).translate(x0 + 0.06 + r() * 0.2, y + 0.04 + r() * r() * 0.19, z + 0.2 + r() * 0.36), r() > 0.72 ? (r() > 0.5 ? '#ffb52e' : '#4fe0cc') : '#6c5a62', { id: 80, vary: 0.35 })
  })
}

export function depths(m, ctx, ground) {
  water(m, ctx, ground)
  oil(m, ctx, ground)
  coal(m, ctx, ground)
  ore(m, ctx, ground)
}
