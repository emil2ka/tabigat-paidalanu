// Живые подробности тау-кена для крупных планов: шахтёры с кирками, вагонетка, экскаватор, жизнь на озере.
import * as THREE from 'three'
import { box, cyl, rod, stone, rng, V, smooth, lerp, clamp, col } from './geo.js'
import { taper, TAU } from './shapes.js'
import { excavator } from './machines.js'
import { ball, cart } from './props.js'

const SKIN = '#dfa87c', SHIRT = '#e8752a', JEANS = '#34486e', BOOT = '#2a2320', HAT = '#f6c322'

/** Рабочий ростом 0.57, смотрит вдоль +x. Руки отдаются отдельно, чтобы махать киркой. */
export function worker(m, { vest = SHIRT, hat = HAT, mat = 'lit', stride = 0.035 } = {}) {
  const o = (id) => ({ id, mat })
  for (const s of [-1, 1]) {
    const foot = V(s * stride, 0.035, s * 0.046), knee = V(s * stride * 0.6 + 0.014, 0.135, s * 0.046), hip = V(-0.004, 0.23, s * 0.04)
    m.add(box(0.1, 0.05, 0.062, foot.x + 0.016, 0.026, foot.z, 0.018), BOOT, o(80))
    m.add(rod(foot, knee, 0.027, 8), JEANS, o(82))
    m.add(rod(knee, hip, 0.033, 8), JEANS, o(82))
    m.add(ball(0.033, knee.x, knee.y, knee.z), '#27385a', o(82))
  }
  m.add(ball(0.064, 0, 0.236, 0, 0.9, 0.72, 1.18), JEANS, o(82))
  m.add(cyl(0.068, 0.068, 0.028, 0, 0.262, 0, 16), '#4a3524', o(81))
  m.add(box(0.035, 0.048, 0.055, -0.072, 0.262, 0.02, 0.008), '#26282e', o(81))
  m.add(cyl(0.084, 0.068, 0.145, 0, 0.343, 0, 18), vest, o(83))
  m.add(ball(0.084, 0, 0.408, 0, 0.86, 0.62, 1.12), vest, o(83))
  for (const y of [0.318, 0.37]) m.add(cyl(0.08 + (y - 0.3) * 0.12, 0.078 + (y - 0.3) * 0.12, 0.014, 0, y, 0, 18, true), '#fff6c8', { id: 79, mat: 'emit' })
  m.add(box(0.05, 0.105, 0.098, -0.09, 0.358, 0, 0.018), '#5a4632', o(81))
  m.add(cyl(0.025, 0.027, 0.04, 0.004, 0.45, 0, 10), SKIN, o(84))
  m.add(ball(0.064, 0.008, 0.497, 0, 0.96, 1.04, 0.94), SKIN, o(84))
  for (const s of [-1, 1]) {
    m.add(ball(0.0095, 0.067, 0.503, s * 0.023), '#241a16', o(85))
    m.add(box(0.008, 0.006, 0.024, 0.067, 0.519, s * 0.023), '#5a3a28', o(85))
    m.add(ball(0.016, 0.005, 0.495, s * 0.061, 0.8, 1.1, 0.6), SKIN, o(84))
  }
  m.add(ball(0.014, 0.073, 0.486, 0, 1, 1, 1), '#d4966c', o(84))
  m.add(box(0.008, 0.007, 0.028, 0.065, 0.463, 0), '#8a4a38', o(85))
  m.add(new THREE.SphereGeometry(0.075, 20, 10, 0, TAU, 0, Math.PI / 2).translate(0.006, 0.521, 0), hat, o(86))
  m.add(cyl(0.087, 0.089, 0.012, 0.012, 0.523, 0, 22), hat, o(86))
  m.add(box(0.15, 0.012, 0.016, 0.006, 0.594, 0, 0.005), '#e0a912', o(86))
  m.add(box(0.024, 0.028, 0.034, 0.082, 0.548, 0, 0.006), '#6b7079', o(81))
  m.add(ball(0.0145, 0.098, 0.548, 0), '#fffbe0', { id: 11, mat: 'emit' })
}

/** Руки от плеч (начало координат) вперёд; с киркой или просто вытянутые. */
export function arms(m, { pick = true, vest = SHIRT, mat = 'lit' } = {}) {
  const o = (id) => ({ id, mat })
  for (const s of [-1, 1]) {
    const a = V(0, 0, s * 0.092), elbow = V(0.062, -0.075, s * 0.086), hand = V(0.168, -0.036, s * 0.032)
    m.add(ball(0.033, a.x, a.y, a.z), vest, o(83))
    m.add(rod(a, elbow, 0.027, 8), vest, o(83))
    m.add(rod(elbow, hand, 0.022, 8), SKIN, o(84))
    m.add(ball(0.029, hand.x, hand.y, hand.z), '#3b2f26', o(80))
  }
  if (!pick) return
  const grip = V(0.13, -0.052, 0), tip = V(0.37, 0.075, 0)
  m.add(rod(grip, tip, 0.021, 8), '#5e3418', o(87))
  const d = tip.clone().sub(grip).normalize(), n = V(-d.y, d.x, 0)
  taper(m, [tip.clone().addScaledVector(n, 0.165).addScaledVector(d, -0.045), tip, tip.clone().addScaledVector(n, -0.13).addScaledVector(d, -0.025)], 0.032, 0.011, '#eef3f8', { id: 88, mat, n: 12, sides: 6 })
}

// замах медленный, удар резкий
const swingAt = (p) => (p < 0.6 ? lerp(-0.5, 0.95, smooth(0, 0.6, p)) : p < 0.74 ? lerp(0.95, -0.5, ((p - 0.6) / 0.14) ** 2) : -0.5 + Math.sin((p - 0.74) * 24) * 0.04 * (1 - p))

/** Шахтёр, который долбит стену: тело стоит, руки с киркой ходят, от удара летят осколки. */
export function digger(m, ctx, { x, y, z, ry = 0, s = 1.25, speed = 0.62, off = 0, chips = '#1d1a20' }) {
  m.at(x, y, z, { ry, s }, () => worker(m))
  const fx = Math.cos(ry), fz = -Math.sin(ry)
  ctx.mover((sub) => arms(sub), (g, t) => {
    const p = (t * speed + off) % 1
    g.position.set(x + fx * 0.004 * s, y + 0.405 * s, z + fz * 0.004 * s)
    g.rotation.set(0, ry, swingAt(p), 'YXZ')
    g.scale.setScalar(s)
  })
  const hit = V(x + fx * 0.4 * s, y + 0.3 * s, z + fz * 0.4 * s)
  const q = rng(Math.round((x + 7) * 91))
  for (let i = 0; i < 7; i++) {
    const vx = -fx * (0.1 + q() * 0.3), vy = 0.1 + q() * 0.45, vz = (q() - 0.35) * 0.4
    ctx.mover((sub) => sub.add(stone(0.018 + q() * 0.022, i * 5.3, 0), i % 3 ? chips : '#ffd766', { id: 91, mat: 'lit', vary: 0.3 }), (g, t) => {
      const p = (t * speed + off) % 1, u = (p - 0.73) / 0.25
      g.visible = u > 0 && u < 1
      g.position.set(hit.x + vx * u, hit.y + vy * u - 0.75 * u * u, hit.z + vz * u)
      g.rotation.set(u * 7 + i, u * 5, 0)
    }, { ao: false })
  }
}

/** Вагонетка, которую катят по штреку: толкает рабочий, переступая. */
export function pusher(m, ctx, { x, y, z, span = 0.34 }) {
  ctx.mover((sub) => sub.at(0, 0, 0, { s: 1.18 }, () => cart(sub, '#17151a', { seed: 12 })), (g, t) => g.position.set(x + Math.sin(t * 0.45) * span, y + 0.065, z))
  for (const step of [0, 1]) {
    ctx.mover((sub) => sub.at(0, 0, 0, { ry: Math.PI, s: 1.2 }, () => {
      worker(sub, { stride: step ? 0.055 : -0.012, hat: '#f4f1e8' })
      sub.at(0.004, 0.395, 0, { rz: -0.04 }, () => arms(sub, { pick: false }))
    }), (g, t) => {
      g.visible = (Math.floor(t * 3.2) & 1) === step
      g.position.set(x + Math.sin(t * 0.45) * span + 0.5, y + 0.012 + Math.abs(Math.sin(t * 10)) * 0.006, z + 0.02)
    })
  }
}

// ── экскаватор грузит самосвал ─────────────────────────────────────────────────
const PIVOT = V(0.34, 0.64, -0.07)
const DIG = Math.PI / 2, DUMP = -0.35
function cycle(t) {
  const p = (t / 7.5) % 1
  const k = (a, b) => smooth(a, b, p)
  const yaw = lerp(lerp(DIG, DUMP, k(0.32, 0.5)), DIG, k(0.64, 0.86))
  const pitch = p < 0.22 ? lerp(0.55, 0.24, k(0.04, 0.22)) : p < 0.5 ? lerp(0.24, 0.72, k(0.22, 0.34)) : p < 0.86 ? lerp(0.72, 0.52, k(0.5, 0.6)) : 0.55
  return { p, yaw, pitch }
}

export function loader(m, ctx, { x, y, z, s = 0.75 }) {
  m.morph(3, 'vanish', { at: [x, y, z] }, () => m.at(x, y, z, { ry: 0.9, s }, () => excavator(m, 'base')))
  const gone = (ch) => 1 - smooth(0, 0.45, ch[3])
  const turn = (g, ch, c) => {
    g.visible = gone(ch) > 0.02
    g.scale.setScalar(Math.max(0.001, s * gone(ch)))
    g.position.set(x, y, z)
    g.rotation.set(0, c.yaw, 0, 'YXZ')
  }
  const armPose = (g, ch, c) => {
    turn(g, ch, c)
    const off = PIVOT.clone().multiplyScalar(s * gone(ch)).applyAxisAngle(V(0, 1, 0), c.yaw)
    g.position.add(off)
    g.rotation.set(0, c.yaw, c.pitch, 'YXZ')
  }
  ctx.mover((sub) => excavator(sub, 'top'), (g, t, ch) => turn(g, ch, cycle(t)))
  const rel = (fn) => (sub) => sub.at(-PIVOT.x, -PIVOT.y, -PIVOT.z, {}, () => fn(sub))
  ctx.mover(rel((sub) => excavator(sub, 'arm')), (g, t, ch) => armPose(g, ch, cycle(t)))
  const q = rng(417)
  ctx.mover(rel((sub) => { for (let i = 0; i < 22; i++) sub.add(stone(0.07 + q() * 0.07, i * 2.3, 0).translate(2.08 + (q() - 0.5) * 0.34, 0.36 + q() * 0.2, -0.07 + (q() - 0.5) * 0.36), q() > 0.7 ? '#3b353f' : '#17151a', { id: 13, vary: 0.4 }) }), (g, t, ch) => {
    const c = cycle(t)
    armPose(g, ch, c)
    g.visible = g.visible && c.p > 0.23 && c.p < 0.54
  }, { ao: false })
  // ковш в момент выгрузки: оттуда камни и сыплются в кузов
  const mouth = (() => {
    const c = { yaw: DUMP, pitch: 0.58 }
    const tip = V(1.78, -0.42, 0.07).applyAxisAngle(V(0, 0, 1), c.pitch)
    return PIVOT.clone().add(tip).multiplyScalar(s).applyAxisAngle(V(0, 1, 0), c.yaw).add(V(x, y, z))
  })()
  for (let i = 0; i < 16; i++) {
    const dx = (q() - 0.5) * 0.3, dz = (q() - 0.5) * 0.3, late = q() * 0.07
    ctx.mover((sub) => sub.add(stone(0.04 + q() * 0.045, i * 4.1, 0), q() > 0.7 ? '#3b353f' : '#17151a', { id: 13, vary: 0.4 }), (g, t, ch) => {
      const u = (cycle(t).p - 0.52 - late) / 0.09
      g.visible = u > 0 && u < 1 && ch[3] < 0.05
      g.position.set(mouth.x + dx * u, mouth.y - 0.48 * u * u - 0.04 * u, mouth.z + dz * u)
      g.rotation.set(u * 9 + i, u * 4, 0)
    }, { ao: false })
  }
  // клубы там, где копают, и там, где высыпают
  const bite = V(x, y + 0.55, z - 1.35 * (s / 0.75))
  for (const [at, from, to] of [[bite, 0.16, 0.42], [V(mouth.x, mouth.y - 0.4, mouth.z), 0.54, 0.84]]) {
    ctx.mover((sub) => { for (let i = 0; i < 12; i++) sub.add(ball(0.07 + q() * 0.12, (q() - 0.5) * 0.6, (q() - 0.5) * 0.25, (q() - 0.5) * 0.5, 1.2, 0.85, 1.1, 2), q() > 0.5 ? '#c2ad90' : '#9a8672', { id: 73, mat: 'dust' }) }, (g, t, ch) => {
      const u = (cycle(t).p - from) / (to - from)
      g.visible = u > 0 && u < 1 && ch[2] > 0.05
      g.position.set(at.x - u * 0.15, at.y + u * 0.4, at.z)
      g.scale.setScalar(Math.max(0.001, ch[2] * Math.sin(clamp(u, 0, 1) * Math.PI) * (0.6 + u * 0.6)))
    }, { ao: false })
  }
}

/** Прежний уровень воды: красный пунктир по срезу и стрелка вниз (растут вместе с бедой, канал 2). */
export function levelMark(m, { x0, x1, y, z, drop }) {
  const o = { id: 79, mat: 'emit' }
  for (let x = x0, i = 0; x < x1 - 0.05; x += 0.2, i++) {
    m.morph(2, 'grow', { at: [x + 0.06, y, z], phase: 0.2 + i * 0.05 }, () => m.add(box(Math.min(0.13, x1 - x), 0.034, 0.02, x + 0.065, y, z), '#ff4a2e', o))
  }
  const x = lerp(x0, x1, 0.52)
  m.morph(2, 'grow', { at: [x, y, z], phase: 0.55 }, () => m.add(box(0.05, drop, 0.02, x, y - 0.05 - drop / 2, z + 0.012), '#ff4a2e', o))
  m.morph(2, 'grow', { at: [x, y - drop, z], phase: 0.72 }, () => m.add(new THREE.ConeGeometry(0.13, 0.2, 4).rotateX(Math.PI).scale(1, 1, 0.25).translate(x, y - drop - 0.12, z + 0.014), '#ff4a2e', o))
}

// ── на восстановленном карьере: камыш, утки и люди с саженцами (канал 3) ────────
export function lakeLife(m, ctx, { centre, level, ground, pitR }) {
  const q = rng(523)
  // берег: идём из середины озера по лучу, пока не выйдем из воды
  const shore = (a) => {
    for (let d = 0.2; d < 2.4; d += 0.03) {
      const x = centre[0] + Math.cos(a) * d, z = centre[1] + Math.sin(a) * d
      if (ground(x, z) > level - 0.02) return { x, z, d }
    }
    return null
  }
  for (let i = 0; i < 34; i++) {
    const p = shore(q() * TAU)
    if (!p || p.z > 2.3) continue
    const y = Math.max(level - 0.02, ground(p.x, p.z) - 0.04)
    m.morph(3, 'grow', { at: [p.x, y, p.z], phase: 0.45 + q() * 0.5 }, () => {
      for (let k = 0; k < 5; k++) {
        const dx = (q() - 0.5) * 0.12, dz = (q() - 0.5) * 0.12, h = 0.14 + q() * 0.12
        m.add(rod(V(p.x + dx, y, p.z + dz), V(p.x + dx * 1.5, y + h, p.z + dz * 1.5), 0.007, 4), '#7f9c35', { id: 14, mat: 'lit', vary: 0.2 })
        if (k < 2) m.add(ball(0.017, p.x + dx * 1.5, y + h, p.z + dz * 1.5, 1, 2.4, 1, 1), '#7a4a24', { id: 15, mat: 'lit' })
      }
    })
  }
  const duck = (sub, body) => {
    sub.add(ball(0.085, 0, 0.045, 0, 1.45, 0.72, 0.95), body, { id: 41, mat: 'lit' })
    sub.add(new THREE.ConeGeometry(0.035, 0.09, 6).rotateZ(0.9).translate(-0.13, 0.08, 0), body, { id: 41, mat: 'lit' })
    sub.add(ball(0.048, 0.1, 0.13, 0), '#2f7a4e', { id: 42, mat: 'lit' })
    sub.add(rod(V(0.075, 0.06, 0), V(0.1, 0.12, 0), 0.025, 8), '#f4f1e4', { id: 42, mat: 'lit' })
    sub.add(new THREE.ConeGeometry(0.019, 0.055, 6).rotateZ(-Math.PI / 2).translate(0.165, 0.122, 0), '#f5a21c', { id: 43, mat: 'lit' })
    for (const k of [-1, 1]) sub.add(ball(0.008, 0.125, 0.145, k * 0.036), '#15131a', { id: 43, mat: 'lit' })
    for (const d of [0.14, 0.24]) sub.add(new THREE.TorusGeometry(d, 0.006, 4, 20, Math.PI * 0.7).rotateX(Math.PI / 2).rotateY(Math.PI * 0.15 + Math.PI / 2).translate(-0.02, 0.004, 0), '#9fdcef', { id: 3, mat: 'emit' })
  }
  ;[['#b98a5a', 0], ['#e9e2d0', 2.2], ['#a8764a', 4.1]].forEach(([c, off], n) => {
    ctx.mover((sub) => sub.at(0, 0, 0, { s: 1.15 }, () => duck(sub, c)), (g, t, ch) => {
      const a = t * (0.23 + n * 0.03) + off, rr = 0.42 + n * 0.17
      g.position.set(centre[0] + Math.cos(a) * rr * 1.2, level + 0.012 + Math.sin(t * 3 + n) * 0.006, centre[1] + Math.sin(a) * rr * 0.8)
      g.rotation.y = Math.atan2(-Math.cos(a) * 0.8, -Math.sin(a) * 1.2)
      const k = smooth(0.7, 1, ch[3])
      g.visible = k > 0.01
      g.scale.setScalar(Math.max(0.001, k))
    }, { ao: false })
  })
  // двое сажают деревца на бровке у воды
  for (const [x, z, ry, off] of [[0.12, 0.62, 0.2, 0], [1.05, 0.95, Math.PI - 0.3, 0.45]]) {
    const y = ground(x, z) - 0.01, fx = Math.cos(ry), fz = -Math.sin(ry)
    const at = [x, y, z]
    m.morph(3, 'grow', { at, phase: 0.55 }, () => {
      m.at(x, y, z, { ry, s: 0.95 }, () => worker(m, { vest: '#4a9a4c', hat: '#f4f1e8', stride: 0.05 }))
      const px = x + fx * 0.36, pz = z + fz * 0.36, py = ground(px, pz)
      m.add(ball(0.1, px, py, pz, 1.2, 0.35, 1.2), '#5a3d28', { id: 14, mat: 'lit', vary: 0.3 })
      m.add(rod(V(px, py, pz), V(px, py + 0.22, pz), 0.012, 5), '#7a5532', { id: 15, mat: 'lit' })
      for (const [dy, r] of [[0.13, 0.085], [0.2, 0.062], [0.27, 0.04]]) m.add(new THREE.ConeGeometry(r, 0.11, 9).translate(px, py + dy, pz), '#4f9a3c', { id: 16, mat: 'lit', vary: 0.25 })
    })
    ctx.mover((sub) => {
      arms(sub, { pick: false, vest: '#4a9a4c' })
      sub.add(rod(V(0.14, -0.02, 0), V(0.31, -0.24, 0), 0.012, 6), '#b07c45', { id: 87, mat: 'lit' })
      sub.add(box(0.07, 0.085, 0.07, 0.33, -0.28, 0, 0.012), '#aeb6bf', { id: 88, mat: 'lit' })
    }, (g, t, ch) => {
      const k = smooth(0.75, 1, ch[3])
      g.position.set(x, y + 0.385, z)
      g.rotation.set(0, ry, Math.sin(t * 2.1 + off * 6) * 0.22 - 0.05, 'YXZ')
      g.visible = k > 0.01
      g.scale.setScalar(Math.max(0.001, k * 0.95))
    }, { ao: false })
  }
}
