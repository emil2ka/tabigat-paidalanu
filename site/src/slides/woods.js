// Подробности орман шаруашылығы для крупных планов:
// пайдасы (канал 1) — вальщик, пилорама, доски; зияны (канал 4) — бегство зверей, промоина, пал по земле;
// ұтымды жол (канал 3) — посадки, полив, санитарная рубка.
import * as THREE from 'three'
import { box, cyl, rod, stone, spruce, rng, V, col, lerp, smooth, clamp } from './geo.js'
import { taper, TAU } from './shapes.js'
import { logOne } from './machines.js'
import { ball, deer } from './props.js'
import { hand, TOOL, reach, stream, crumbs, runner, hare } from './folk.js'

const lit = (id) => ({ id, mat: 'lit' })

// ── пайдасы: из бревна — доска ─────────────────────────────────────────────────
function sawmill(m, ctx, x, z) {
  const grow = (phase, fn) => m.morph(1, 'grow', { at: [x, 0, z], phase }, fn)
  grow(0.1, () => m.at(x, 0, z, {}, () => {
    for (const s of [-1, 1]) m.add(box(1.7, 0.05, 0.055, 0, 0.3, s * 0.13, 0.012), '#8d96a0', { id: 80, mat: 'metal' })
    for (const px of [-0.76, -0.27, 0.27, 0.76]) m.add(box(0.075, 0.29, 0.34, px, 0.145, 0, 0.012), '#74512f', { id: 81 })
    m.add(box(0.34, 0.2, 0.2, 0, 0.11, -0.3, 0.04), '#2f6f9a', lit(82))
    m.add(new THREE.TorusGeometry(0.3, 0.026, 8, 24, Math.PI).translate(0, 0.33, -0.005), '#d8442e', lit(83))
    m.add(new THREE.ConeGeometry(0.23, 0.16, 20).translate(0.02, 0.075, 0.3), '#f0d49c', { id: 84, vary: 0.25 })
    // уже распиленный конец: две половины за диском
    for (const s of [-1, 1]) {
      m.add(box(0.46, 0.085, 0.055, -0.5, 0.39, s * 0.052, 0.012), '#efcd90', { id: 85 })
      m.add(box(0.46, 0.09, 0.02, -0.5, 0.39, s * 0.09, 0.008), '#74502f', { id: 86 })
    }
  }))
  ctx.mover((sub) => {
    sub.add(new THREE.CylinderGeometry(0.255, 0.255, 0.014, 36).rotateX(Math.PI / 2), '#e6ecf1', lit(87))
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * TAU
      sub.add(new THREE.ConeGeometry(0.024, 0.06, 3).translate(0, 0.275, 0).rotateZ(a), '#aab3bc', lit(88))
    }
    sub.add(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 16).rotateX(Math.PI / 2), '#d8442e', lit(83))
    for (let i = 0; i < 3; i++) sub.add(box(0.012, 0.38, 0.022).rotateZ((i / 3) * Math.PI), '#9aa4ae', lit(88))
  }, (g, t, ch) => {
    const k = smooth(0.4, 0.75, ch[1])
    g.visible = k > 0.01
    g.position.set(x, 0.34, z)
    g.rotation.z = t * 13
    g.scale.setScalar(Math.max(0.001, k))
  }, { ao: false })
  // бревно едет на диск
  ctx.mover((sub) => logOne(sub, 0, 0, 0, 0.098, 0.66), (g, t, ch) => {
    const u = (t * 0.17) % 1
    g.visible = ch[1] > 0.9
    g.position.set(x + lerp(0.8, 0.32, u), 0.425, z)
    g.scale.setScalar(Math.max(0.001, smooth(0, 0.08, u) * smooth(1, 0.94, u)))
  }, { ao: false })
  const q = rng(311)
  crumbs(ctx, 14, {
    rate: 1.5,
    make: (sub, i) => sub.add(box(0.022, 0.012, 0.016), i % 3 ? '#f7dc9e' : '#dcb26a', lit(89)),
    place: (g, u, i) => {
      const side = 0.25 + ((i * 7) % 11) / 18
      g.position.set(x + (((i * 5) % 9) / 9 - 0.35) * u * 0.55, 0.14 + u * 0.5 - u * u * 0.62, z + 0.05 + side * u * 0.75)
      g.rotation.set(u * 9 + i, u * 6, 0)
    },
  })
  q()
}

function timber(m, ctx) {
  sawmill(m, ctx, -0.32, 1.44)
  // пильщик подаёт бревно
  hand(m, ctx, { x: 0.82, y: 0, z: 1.46, ry: Math.PI, s: 1.15 }, { phase: 0.3, vest: '#2f7fb0', angle: (t) => -0.12 + Math.sin(t * 1.4) * 0.1 })
  // штабель досок и тот, кто его складывает
  m.at(-0.08, 0.02, 0.36, { ry: -0.08 }, () => {
    for (const s of [-1, 1]) m.add(box(0.08, 0.05, 0.5, s * 0.28, 0.02, 0), '#6d4c2d', { id: 81 })
    for (let row = 0; row < 5; row++) {
      for (let i = 0; i < 4; i++) {
        const y = 0.062 + row * 0.052, z = (i - 1.5) * 0.105, dx = ((row * 3 + i) % 3 - 1) * 0.022
        m.morph(1, 'grow', { at: [dx, y, z], phase: 0.2 + row * 0.14 + i * 0.02 }, () => m.add(box(0.86, 0.042, 0.092, dx, y, z, 0.008), (row + i) % 2 ? '#efcb8c' : '#dfb070', { id: 85 + ((row + i) % 2) }))
      }
    }
  })
  hand(m, ctx, { x: 0.7, y: 0, z: 0.36, ry: Math.PI, s: 1.12 }, { phase: 0.45, tool: TOOL.plank, angle: (t) => -0.06 + Math.sin(t * 1.7) * 0.2 })
  // вальщик раскряжёвывает свежие брёвна
  const feller = { x: 1.2, y: 0, z: 2.12, ry: -Math.PI / 2, s: 1.22 }
  hand(m, ctx, feller, { phase: 0.35, tool: TOOL.saw, angle: (t) => -0.24 + Math.sin(t * 2.1) * 0.05 + Math.sin(t * 43) * 0.008 })
  const bite = reach(feller, -0.24, [0.46, -0.075])
  crumbs(ctx, 14, {
    rate: 1.35,
    make: (sub, i) => sub.add(box(0.024, 0.014, 0.018), i % 3 ? '#f6d898' : '#d3a45e', lit(89)),
    place: (g, u, i) => {
      const side = ((i * 7) % 11) / 11 - 0.5
      g.position.set(bite.x + side * u * 0.75, bite.y + 0.03 + u * 0.55 - u * u * 0.72, bite.z + (0.1 + ((i * 3) % 5) / 12) * u)
      g.rotation.set(u * 8 + i, u * 5, 0)
    },
  })
}

// ── зияны: пал по земле, промоина, бегущие звери, лесоруб у самой стены леса ───
/** Промоина по склону: рыжие рваные края и тёмное русло, растут от верха к краю. */
export function ravine(m, curve, ground, { ch, w0, w1, edge, core, from = 0, span = 0.7, N = 16, seed = 1 }) {
  const q = rng(seed)
  for (let i = 0; i < N; i++) {
    const pts = [0, 0.5, 1].map((k) => curve.getPoint((i + k) / N))
    const at = (lift) => pts.map((p) => V(p.x, ground(p.x, p.z) + lift, p.z))
    const a = lerp(w0, w1, i / N), b = lerp(w0, w1, (i + 1) / N)
    const start = at(0)[0]
    m.morph(ch, 'grow', { at: start.toArray(), phase: from + (i / N) * span }, () => {
      taper(m, at(0.012), a, b, edge, { id: 62, n: 8, sides: 10, flatten: 0.24, vary: 0.2 })
      taper(m, at(0.036), a * 0.46, b * 0.46, core, { id: 63, n: 8, sides: 8, flatten: 0.34, vary: 0.12 })
      for (let k = 0; k < 3; k++) {
        const p = curve.getPoint((i + q()) / N), t = curve.getTangent((i + 0.5) / N), s = q() > 0.5 ? 1 : -1
        const x = p.x - t.z * s * b * (0.8 + q() * 0.7), z = p.z + t.x * s * b * (0.8 + q() * 0.7)
        m.add(stone(0.025 + q() * 0.045, i * 3 + k, 0).translate(x, ground(x, z) + 0.025, z), q() > 0.5 ? '#9a6e42' : '#bc8f5c', { id: 61, vary: 0.3 })
      }
    })
  }
}

function blaze(m, ctx, { ground, R }) {
  const rim = V(Math.cos(3.04) * (R(3.04) + 0.03), 0, Math.sin(3.04) * (R(3.04) + 0.03))
  const main = new THREE.CatmullRomCurve3([[1.72, -1.72], [1.02, -1.5], [0.28, -1.22], [-0.34, -0.68], [-1.12, -0.62], [-1.9, -0.14], [-2.82, -0.2], [-3.66, 0.2], [rim.x, rim.z]].map(([x, z]) => V(x, 0, z)))
  ravine(m, main, ground, { ch: 4, w0: 0.075, w1: 0.22, edge: '#b98a55', core: '#2f1a0c', N: 22, seed: 4 })
  for (const [pts, seed] of [[[[0.15, -2.15], [-0.1, -1.7], [-0.36, -0.74]], 5], [[[-0.95, 0.12], [-1.45, -0.18], [-1.86, -0.18]], 6], [[[-2.2, -1.1], [-2.55, -0.65], [-2.82, -0.22]], 7]]) {
    ravine(m, new THREE.CatmullRomCurve3(pts.map(([x, z]) => V(x, 0, z))), ground, { ch: 4, w0: 0.035, w1: 0.1, edge: '#b98a55', core: '#3a2210', N: 7, from: 0.25, span: 0.45, seed })
  }
  // мутная вода бежит по руслу и срывается с края
  for (let i = 0; i < 12; i++) {
    ctx.mover((sub) => { for (let k = 0; k < 3; k++) sub.add(ball(0.052 - k * 0.01, -k * 0.075, 0, Math.sin(k * 2 + i) * 0.025, 1.5, 0.45, 1, 1), k % 2 ? '#a9773f' : '#c99a5c', { id: 64, mat: 'lit' }) }, (g, t, ch) => {
      const u = (t * 0.16 + i / 12) % 1, p = main.getPointAt(u), d = main.getTangentAt(u)
      g.visible = ch[4] > 0.75
      g.position.set(p.x, ground(p.x, p.z) + 0.068, p.z)
      g.rotation.y = Math.atan2(-d.z, d.x)
      g.scale.setScalar(Math.max(0.001, smooth(0, 0.1, u) * smooth(1, 0.94, u) * (0.7 + u * 0.5)))
    }, { ao: false })
  }
  const out = V(Math.cos(3.04), 0, Math.sin(3.04))
  crumbs(ctx, 16, {
    ch: 4, rate: 0.62,
    make: (sub, i) => sub.add(stone(0.04 + (i % 4) * 0.012, i * 2.9, 0), i % 3 ? '#8f6034' : '#b98a55', lit(64)),
    place: (g, u, i) => {
      const side = ((i * 7) % 9) / 9 - 0.5, y = ground(rim.x, rim.z)
      g.position.set(rim.x + out.x * (0.12 + u * 0.5) - out.z * side * 0.3, y + 0.05 + u * 0.2 - u * u * 2.5, rim.z + out.z * (0.12 + u * 0.5) + out.x * side * 0.3)
      g.rotation.set(u * 7 + i, u * 4, 0)
    },
  })
  // пал ползёт по земле от горящих елей
  for (let n = 0; n < 17; n++) {
    const a = -0.35 + (n / 16) * 3.9, rr = 1.12 + Math.sin(n * 4.7) * 0.2
    const x = 1.0 + Math.cos(a) * rr, z = -3.0 + Math.sin(a) * rr * 0.92
    if (Math.hypot(x, z) > R(Math.atan2(z, x)) - 0.25) continue
    ctx.mover((s) => {
      for (const [dx, dz, k, c] of [[0, 0, 1, '#ff6a12'], [0.085, 0.04, 0.7, '#ffae1c'], [-0.075, 0.025, 0.55, '#e23a14'], [0.01, 0.07, 0.4, '#ffe05a']]) s.add(new THREE.ConeGeometry(0.075 * k, 0.32 * k, 7, 3).translate(dx, 0.15 * k, dz), c, { id: 11, mat: 'emit', vary: 0.3 })
    }, (g, t, ch) => {
      const k = smooth(0.45 + (n % 5) * 0.08, 1, ch[4]) * (0.82 + Math.sin(t * 12 + n * 2.1) * 0.18)
      g.visible = k > 0.01
      g.position.set(x, ground(x, z) + 0.01, z)
      g.scale.set(Math.max(0.001, k), Math.max(0.001, k * (1 + Math.sin(t * 8 + n * 5) * 0.28)), Math.max(0.001, k))
    }, { ao: false })
  }
  crumbs(ctx, 18, {
    ch: 4, rate: 0.34,
    make: (sub, i) => sub.add(ball(0.016 + (i % 3) * 0.006, 0, 0, 0, 1, 1, 1, 0), i % 3 ? '#ffb327' : '#ff5a1e', { id: 11, mat: 'emit' }),
    place: (g, u, i) => {
      const a = i * 2.4, d = 0.2 + ((i * 5) % 9) / 10
      g.position.set(1.0 + Math.cos(a) * d + u * 0.8 + Math.sin(u * 14 + i) * 0.1, 0.8 + u * 2.4, -3.0 + Math.sin(a) * d * 0.8)
      g.scale.setScalar(Math.max(0.001, 1 - u))
    },
  })
  // звери уходят от огня и топоров
  const flee = (make, a, b, o) => runner(ctx, make, ground, a, b, o)
  flee((s) => deer(s, { mat: 'lit' }), [0.9, -2.05], [-2.9, 0.42], { off: 0.12, rate: 0.17, hop: 7.5, high: 0.3, size: 1.12 })
  flee((s) => deer(s, { antlers: false, mat: 'lit' }), [1.75, -1.2], [-1.55, 1.15], { off: 0.58, rate: 0.19, hop: 8.2, high: 0.26, size: 0.96 })
  flee((s) => deer(s, { antlers: false, mat: 'lit' }), [0.15, -2.4], [-3.4, -0.35], { off: 0.84, rate: 0.18, hop: 8.6, high: 0.22, size: 0.74 })
  flee(hare, [0.75, -1.5], [-1.7, 0.45], { off: 0.3, rate: 0.27, hop: 11, high: 0.2, size: 1.15 })
  flee(hare, [1.4, -1.85], [-2.2, -0.75], { off: 0.74, rate: 0.24, hop: 12, high: 0.18, size: 1 })
  // а на вырубке всё ещё пилят
  const x = -1.66, z = 0.55
  const lumber = { x, y: ground(x, z) - 0.02, z, ry: 0.12, s: 1.25 }
  hand(m, ctx, lumber, { ch: 4, phase: 0.25, vest: '#d8342a', hat: '#f4f1e8', tool: TOOL.saw, angle: (t) => -0.3 + Math.sin(t * 2.6) * 0.05 + Math.sin(t * 41) * 0.009 })
  const lx = x + 0.64, lz = z - 0.06, ly = ground(lx, lz)
  m.morph(4, 'grow', { at: [lx, ly, lz], phase: 0.15 }, () => m.at(lx, ly + 0.12, lz, { ry: Math.PI / 2 + 0.16 }, () => logOne(m, 0, 0, 0, 0.115, 1.15)))
  const bite = reach(lumber, -0.3, [0.46, -0.075])
  crumbs(ctx, 10, {
    ch: 4, rate: 1.4,
    make: (sub, i) => sub.add(box(0.026, 0.016, 0.02), i % 3 ? '#f6d898' : '#d3a45e', lit(89)),
    place: (g, u, i) => {
      const side = ((i * 7) % 11) / 11 - 0.5
      g.position.set(bite.x + (0.05 + side * 0.2) * u, bite.y + 0.02 + u * 0.55 - u * u * 0.7, bite.z + side * u * 0.7)
      g.rotation.set(u * 8 + i, u * 5, 0)
    },
  })
}

// ── ұтымды жол: посадки, полив и санитарная рубка ──────────────────────────────
function nursery(m, ctx, { ground }) {
  const q = rng(631)
  const sapling = (x, z, phase) => {
    const y = ground(x, z)
    m.morph(3, 'grow', { at: [x, y, z], phase }, () => {
      m.add(new THREE.SphereGeometry(0.18, 14, 7, 0, TAU, 0, Math.PI / 2).scale(1, 0.4, 1).translate(x, y - 0.01, z), '#5c3a20', { id: 15 })
      spruce(m, x, y + 0.035, z, 0.4, q, { young: true })
    })
  }
  const plant = (x, z, ry, off, vest = '#4a9a4c') => {
    sapling(x + Math.cos(ry) * 0.45, z - Math.sin(ry) * 0.45, 0.5)
    hand(m, ctx, { x, y: ground(x, z) - 0.015, z, ry, s: 1.15 }, { ch: 3, phase: 0.4, vest, hat: '#f4f1e8', tool: TOOL.shovel, angle: (t) => Math.sin(t * 2.2 + off) * 0.24 - 0.06 })
  }
  plant(-1.62, 0.42, 2.75, 0)
  plant(-1.02, 1.62, Math.PI - 0.12, 2.2, '#d9892a')
  // поливает молодые ели из лейки
  const water = { x: -3.18, y: ground(-3.18, 0.32) - 0.015, z: 0.32, ry: -1.75, s: 1.15 }
  hand(m, ctx, water, { ch: 3, phase: 0.45, vest: '#2f7fb0', hat: '#f4f1e8', tool: TOOL.can, angle: (t) => -0.06 + Math.sin(t * 0.9) * 0.05 })
  const spout = reach(water, -0.06, [0.37, -0.065])
  const fx = Math.cos(water.ry), fz = -Math.sin(water.ry)
  stream(ctx, spout, V(spout.x + fx * 0.22, spout.y - 0.42, spout.z + fz * 0.22), { n: 8, r: 0.02, colour: '#8fe2ff', mat: 'emit', id: 92, speed: 3.2, at: (ch) => ({ k: smooth(0.9, 1, ch[3]) }) })
  // ящик с саженцами и ведро
  const cx = -0.42, cz = 1.3, cy = ground(cx, cz)
  m.morph(3, 'grow', { at: [cx, cy, cz], phase: 0.25 }, () => m.at(cx, cy, cz, { ry: 0.35 }, () => {
    m.add(box(0.56, 0.14, 0.36, 0, 0.07, 0, 0.015), '#a9763e', { id: 82 })
    m.add(box(0.5, 0.012, 0.3, 0, 0.142, 0), '#4d3320', { id: 83 })
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) spruce(m, -0.16 + i * 0.16, 0.14, -0.07 + j * 0.14, 0.22 + q() * 0.05, q, { young: true })
    m.add(cyl(0.09, 0.075, 0.15, 0.46, 0.075, 0.08, 16, true), '#8f9aa6', { id: 84, mat: 'metal' })
  }))
  // сухостой с красной меткой убирают выборочно
  const tx = -2.72, tz = -0.52, ty = ground(tx, tz)
  m.morph(3, 'grow', { at: [tx, ty, tz], phase: 0.12 }, () => {
    m.add(cyl(0.035, 0.095, 1.15, tx, ty + 0.56, tz, 9), '#9c8a74', { id: 85, vary: 0.25 })
    for (let i = 0; i < 8; i++) {
      const a = i * 2.3, h = 0.5 + (i % 5) * 0.14
      const end = V(tx + Math.cos(a) * 0.3, ty + h + 0.14, tz + Math.sin(a) * 0.3)
      m.add(rod(V(tx, ty + h, tz), end, 0.014, 5), '#8a7862', { id: 85 })
      if (i % 2) m.add(ball(0.05, end.x, end.y, end.z, 1.3, 0.6, 1.3, 0), '#c07a30', { id: 86, vary: 0.35 })
    }
    m.add(new THREE.TorusGeometry(0.088, 0.024, 8, 20).rotateX(Math.PI / 2).translate(tx, ty + 0.46, tz), '#ff3b24', { id: 87, mat: 'emit' })
  })
  const cut = { x: -2.14, y: ground(-2.14, -0.34) - 0.015, z: -0.34, ry: 2.84, s: 1.15 }
  hand(m, ctx, cut, { ch: 3, phase: 0.5, vest: '#d9892a', tool: TOOL.saw, angle: (t) => -0.26 + Math.sin(t * 2.3) * 0.05 + Math.sin(t * 42) * 0.008 })
  for (const [x, z, a, up] of [[-2.5, -1.12, 0.3, 0.09], [-2.52, -0.93, 0.24, 0.09], [-2.51, -1.02, 0.27, 0.23]]) {
    m.morph(3, 'grow', { at: [x, ground(x, z), z], phase: 0.6 }, () => m.at(x, ground(x, z) + up, z, { ry: a }, () => logOne(m, 0, 0, 0, 0.085, 0.62)))
  }
}

export function forestry(m, ctx, land) {
  timber(m, ctx)
  blaze(m, ctx, land)
  nursery(m, ctx, land)
}
