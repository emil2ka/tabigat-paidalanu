// Подробности егіншілік для крупных планов:
// пайдасы (канал 1) — зерно сыплется из комбайна в прицеп; зияны (канал 2) — промоина, соль, опрыскиватель,
// мёртвая рыба в арыке; ұтымды жол (канал 3) — насос, капли на грядках, севооборот.
import * as THREE from 'three'
import { box, cyl, rod, wheelGeo, stone, rng, V, smooth, lerp } from './geo.js'
import { taper, TAU } from './shapes.js'
import { tractor } from './machines.js'
import { ball, fish } from './props.js'
import { hand, TOOL, reach, stream, crumbs } from './folk.js'
import { ravine } from './woods.js'

const lit = (id) => ({ id, mat: 'lit' })
const GRAIN = ['#f2c23a', '#e5a926', '#ffd75c']

// ── пайдасы: уборка ────────────────────────────────────────────────────────────
function harvest(m, ctx, { deck, combineX, slope }) {
  // конец трубы выгрузки там, где комбайн встанет: прицеп держится под ним
  const end = -3.7
  const tilt = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI + 0.05, -slope(end, 1.8), 'YZX'))
  const mouth = V(-1.0, 1.36, -1.06).multiplyScalar(1.06).applyQuaternion(tilt).add(V(end, deck(end, 1.8) + 0.01, 1.8))
  const TZ = mouth.z, DX = mouth.x - end
  const ride = (g, ch) => {
    const x = combineX(ch) + DX, k = smooth(0.02, 0.4, ch[1])
    g.visible = k > 0.01
    g.position.set(x, deck(x, TZ) + 0.005, TZ)
    g.rotation.z = slope(x, TZ)
    return k
  }
  // прицеп и трактор, который его тянет вровень с комбайном
  ctx.mover((s) => {
    s.add(box(0.76, 0.05, 0.4, 0, 0.2, 0), '#2c5f8a', { id: 83 })
    for (const z of [-0.2, 0.2]) s.add(box(0.78, 0.18, 0.035, 0, 0.31, z, 0.01), '#3d86bd', { id: 84 })
    for (const x of [-0.38, 0.38]) s.add(box(0.035, 0.18, 0.43, x, 0.31, 0, 0.01), '#3d86bd', { id: 85 })
    for (const x of [-0.2, 0.2]) for (const z of [-0.23, 0.23]) {
      s.add(wheelGeo(0.1, 0.075, x, 0.1, z, 18), '#1b1c20', { id: 7 })
      s.add(wheelGeo(0.045, 0.085, x, 0.1, z, 10), '#e7b21d', { id: 8 })
    }
    s.add(rod(V(-0.38, 0.2, 0), V(-0.6, 0.22, 0), 0.022, 6), '#2b2f36', { id: 7 })
    s.at(-0.94, 0, 0, { ry: Math.PI, s: 0.78 }, () => tractor(s, '#2f7d4a'))
  }, (g, t, ch) => g.scale.setScalar(Math.max(0.001, ride(g, ch))))
  ctx.mover((s) => {
    s.add(new THREE.SphereGeometry(0.34, 24, 10, 0, TAU, 0, Math.PI / 2).scale(1, 0.55, 0.53), '#eab52e', lit(86))
    const q = rng(61)
    for (let i = 0; i < 40; i++) {
      const a = q() * TAU, d = q() * 0.3
      s.add(ball(0.022, Math.cos(a) * d, (1 - d / 0.34) * 0.19, Math.sin(a) * d * 0.55, 1, 0.8, 1, 0), GRAIN[i % 3], lit(87))
    }
  }, (g, t, ch) => {
    const k = ride(g, ch)
    g.position.y += 0.26
    g.scale.set(Math.max(0.001, k), Math.max(0.001, smooth(0.5, 1, ch[1]) * (0.92 + Math.sin(t * 0.7) * 0.08)), Math.max(0.001, k))
  }, { ao: false })
  // струя зерна из трубы
  const top = mouth, low = V(mouth.x + 0.02, deck(mouth.x, TZ) + 0.4, TZ)
  const open = (ch) => ({ k: smooth(0.9, 1, ch[1]) })
  stream(ctx, top, low, { n: 17, r: 0.034, colour: '#f6c53a', id: 88, speed: 4.6, wobble: 0.018, at: open })
  stream(ctx, V(top.x + 0.03, top.y - 0.02, top.z + 0.025), V(low.x + 0.07, low.y, low.z + 0.04), { n: 14, r: 0.024, colour: '#ffdc6a', id: 87, speed: 5.4, wobble: 0.03, at: open })
  // солома и пыль из-под мотовила
  crumbs(ctx, 18, {
    rate: 1.25, from: 0.93,
    make: (s, i) => s.add(box(0.09, 0.012, 0.016), i % 3 ? '#f0d074' : '#cfa845', lit(89)),
    place: (g, u, i) => {
      const side = ((i * 7) % 13) / 13 - 0.5
      g.position.set(-5.08 + u * (0.1 + ((i * 3) % 5) / 8), deck(-5.0, 1.8) + 0.32 + u * 0.95 - u * u * 0.85, 1.8 + side * 1.55 + side * u * 0.4)
      g.rotation.set(u * 6 + i, u * 8 + i, u * 5)
    },
  })
  // крестьяне: с вилами у тюка и с поднятой рукой у края поля
  const fx = -1.72, fz = 0.9
  hand(m, ctx, { x: fx, y: deck(fx, fz) - 0.015, z: fz, ry: Math.PI + 0.12, s: 1.18 }, { phase: 0.5, vest: '#c23a2a', hat: '#e8c86a', tool: TOOL.fork, angle: (t) => 0.12 + Math.sin(t * 2.1) * 0.34 })
  const wx = -1.38, wz = 2.18
  hand(m, ctx, { x: wx, y: deck(wx, wz) - 0.015, z: wz, ry: Math.PI - 0.55, s: 1.14 }, { phase: 0.65, vest: '#2f7fb0', hat: '#e8c86a', angle: (t) => 1.85 + Math.sin(t * 4.2) * 0.3 })
  // мешки с зерном
  for (const [x, z, a, n] of [[-1.28, 0.62, 0.3, 0], [-1.36, 0.92, 1.2, 1], [-1.45, 1.66, 2.2, 2]]) {
    const y = deck(x, z)
    m.morph(1, 'grow', { at: [x, y, z], phase: 0.55 + n * 0.12 }, () => m.at(x, y, z, { ry: a }, () => {
      m.add(ball(0.12, 0, 0.12, 0, 1, 1.2, 0.85), '#d8c497', { id: 82 })
      m.add(cyl(0.032, 0.058, 0.07, 0, 0.27, 0, 10), '#c3ac7c', { id: 82 })
      m.add(new THREE.TorusGeometry(0.043, 0.01, 5, 16).rotateX(Math.PI / 2).translate(0, 0.255, 0), '#8a4a2a', { id: 81 })
    }))
  }
}

// ── зияны: почву уносит, соль выступает, химия течёт в арык ────────────────────
function damage(m, ctx, { deck, CANAL, salt, when }) {
  const path = (pts) => new THREE.CatmullRomCurve3(pts.map(([x, z]) => V(x, 0, z)))
  const main = path([[-1.42, -1.9], [-2.15, -2.4], [-3.0, -2.5], [-3.85, -2.3], [-4.7, -2.66], [-5.35, -2.5], [-5.9, -2.66]])
  const high = (x, z) => deck(x, z) + 0.012
  ravine(m, main, high, { ch: 2, w0: 0.07, w1: 0.21, edge: '#c89c64', core: '#1c0f07', N: 18, from: 0.15, seed: 14 })
  ravine(m, path([[-1.95, -0.8], [-1.78, -1.55], [-2.05, -2.0], [-2.3, -2.4]]), high, { ch: 2, w0: 0.035, w1: 0.1, edge: '#c89c64', core: '#251409', N: 8, from: 0.35, span: 0.35, seed: 15 })
  ravine(m, path([[-4.25, -0.75], [-3.95, -1.35], [-4.4, -1.85], [-4.62, -2.6]]), high, { ch: 2, w0: 0.035, w1: 0.11, edge: '#c89c64', core: '#251409', N: 9, from: 0.4, span: 0.35, seed: 16 })
  // почва ссыпается с края ковра
  const ex = -5.93, ez = -2.66
  crumbs(ctx, 26, {
    ch: 2, rate: 0.55, from: 0.7,
    make: (s, i) => s.add(stone(0.04 + (i % 4) * 0.016, i * 3.1, 0), ['#7a4e28', '#9c6c3c', '#c89c64'][i % 3], lit(81)),
    place: (g, u, i) => {
      const side = ((i * 7) % 11) / 11 - 0.5
      g.position.set(ex - 0.08 - u * (0.35 + ((i * 3) % 5) / 14), deck(ex, ez) + 0.04 - u * u * 2.3, ez + side * (0.22 + u * 0.55))
      g.rotation.set(u * 7 + i, u * 5, 0)
    },
  })
  // кристаллы соли на белых пятнах
  const q = rng(149)
  for (let i = 0, n = 0; i < 700 && n < 85; i++) {
    const x = lerp(-4.85, -1.2, q()), z = i % 4 === 0 ? CANAL(x) + (q() > 0.5 ? 1 : -1) * (0.25 + q() * 0.3) : lerp(-3.05, -0.45, q())
    if (!salt(x, z)) continue
    n++
    const y = deck(x, z)
    m.morph(2, 'grow', { at: [x, y, z], phase: when(x, z) }, () => {
      for (let k = 0; k < 3; k++) {
        const s = 0.022 + q() * 0.032
        m.add(new THREE.OctahedronGeometry(s, 0).scale(0.8, 1.5, 0.8).rotateZ((q() - 0.5) * 1.1).translate(x + (q() - 0.5) * 0.13, y + s * 0.8, z + (q() - 0.5) * 0.13), k ? '#f6f2e8' : '#ffffff', { id: 80 })
      }
    })
  }
  // опрыскиватель в белом комбинезоне
  const spot = { x: -1.42, y: deck(-1.42, -0.7) - 0.015, z: -0.7, ry: Math.PI + 0.2, s: 1.2 }
  hand(m, ctx, spot, {
    ch: 2, phase: 0.35, vest: '#f2f0e6', hat: '#f2f0e6', tool: TOOL.wand, angle: (t) => -0.04 + Math.sin(t * 1.3) * 0.12,
    body: () => {
      m.add(cyl(0.07, 0.07, 0.21, -0.14, 0.36, 0, 14), '#e8cf1c', { id: 78, mat: 'lit' })
      m.add(cyl(0.028, 0.028, 0.03, -0.14, 0.48, 0, 10), '#30343c', { id: 79, mat: 'lit' })
      m.add(box(0.07, 0.04, 0.075, 0.066, 0.473, 0, 0.012), '#3a4048', { id: 79, mat: 'lit' })
    },
  })
  const nozzle = reach(spot, -0.04, [0.45, -0.087]), fx = Math.cos(spot.ry), fz = -Math.sin(spot.ry)
  crumbs(ctx, 14, {
    ch: 2, rate: 0.75, from: 0.75,
    make: (s, i) => s.add(ball(0.055 + (i % 3) * 0.012, 0, 0, 0, 1.2, 0.85, 1.2, 1), i % 2 ? '#bfe04a' : '#dcee86', { id: 74, mat: 'dust' }),
    place: (g, u, i) => {
      const side = (((i * 5) % 9) / 9 - 0.5) * u * 0.7
      g.position.set(nozzle.x + fx * u * 0.95 - fz * side, nozzle.y - u * u * 0.42 + Math.sin(i * 3) * u * 0.1, nozzle.z + fz * u * 0.95 + fx * side)
      g.scale.setScalar(Math.max(0.001, (0.25 + u * 1.35) * smooth(1, 0.75, u)))
    },
  })
  // лужа из бочек стекает в арык, рыба всплывает брюхом вверх
  m.morph(2, 'grow', { at: [0.32, deck(0.32, -0.66), -0.66], phase: 0.55 }, () => {
    const pts = [[0.34, -0.66], [0.22, -0.5], [0.24, -0.33], [0.1, -0.2], [0.04, -0.06]].map(([x, z]) => V(x, deck(x, z) + 0.016, z))
    taper(m, pts, 0.105, 0.05, '#9cc21e', { id: 77, n: 20, sides: 10, flatten: 0.16 })
    m.add(new THREE.SphereGeometry(0.19, 20, 8, 0, TAU, 0, Math.PI / 2).scale(1.3, 0.09, 1).translate(0.35, deck(0.35, -0.66), -0.64), '#9cc21e', { id: 77 })
  })
  ;[-3.45, -2.5, -1.62, -0.35, 0.72].forEach((x0, n) => {
    ctx.mover((s) => fish(s, ['#d6dac4', '#c2cbb0', '#e2dccb'][n % 3], { s: 0.62, stripe: '#9aa682' }), (g, t, ch) => {
      const x = x0 - ((t * 0.025 + n * 0.07) % 0.5), k = smooth(0.65, 1, ch[2])
      g.visible = k > 0.01
      g.position.set(x, deck(x, CANAL(x)) + 0.045 + Math.sin(t * 1.8 + n) * 0.008, CANAL(x))
      g.rotation.set(Math.PI * 0.62 + Math.sin(t + n) * 0.06, 0.15 * Math.sin(n * 2.7) + n * Math.PI, 0, 'YXZ')
      g.scale.setScalar(Math.max(0.001, k))
    }, { ao: false })
  })
}

// ── ұтымды жол: вода по капле и поля по очереди ────────────────────────────────
function care(m, ctx, { deck, CANAL }) {
  const px = -0.5, pz = 0.36, py = deck(px, pz)
  m.morph(3, 'grow', { at: [px, py, pz], phase: 0.1 }, () => {
    m.add(box(0.27, 0.19, 0.22, px, py + 0.1, pz, 0.03), '#2f86b8', { id: 76 })
    m.add(cyl(0.055, 0.055, 0.09, px + 0.06, py + 0.23, pz, 12), '#d9dee3', { id: 75, mat: 'metal' })
    m.add(rod(V(px - 0.06, py + 0.08, pz - 0.1), V(px - 0.08, deck(px, CANAL(px)) + 0.01, CANAL(px) + 0.06), 0.035, 8), '#25272d', { id: 74 })
  })
  // раздающая труба вдоль всех грядок
  const head = []
  for (let x = -0.4; x <= 3.12; x += 0.22) head.push(V(x, deck(x, 0.43) + 0.085, 0.43))
  m.morph(3, 'grow', { at: head[0].toArray(), phase: 0.2 }, () => taper(m, head, 0.036, 0.036, '#2f86b8', { id: 73, n: 60, sides: 8, vary: 0.05 }))
  ctx.mover((s) => {
    s.add(new THREE.TorusGeometry(0.105, 0.018, 7, 28), '#e8392a', lit(72))
    for (let i = 0; i < 3; i++) s.add(box(0.21, 0.016, 0.016).rotateZ((i / 3) * Math.PI), '#e8392a', lit(72))
  }, (g, t, ch) => {
    const k = smooth(0.4, 0.75, ch[3])
    g.visible = k > 0.01
    g.position.set(px - 0.06, py + 0.17, pz + 0.135)
    g.rotation.z = -t * 3.2
    g.scale.setScalar(Math.max(0.001, k))
  }, { ao: false })
  // мокрые пятна и капли под каждой капельницей
  const drips = []
  for (let x = -0.47; x < 3.1; x += 0.469) for (let z = 0.52, j = 0; z < 3.15; z += 0.43, j++) drips.push([x + 0.13, z + 0.07, j])
  for (const [x, z] of drips) m.morph(3, 'grow', { at: [x, deck(x, z), z], phase: 0.45 + z / 9 }, () => m.add(new THREE.CircleGeometry(0.095, 14).rotateX(-Math.PI / 2).translate(x, deck(x, z) + 0.016, z), '#2a180d', { id: 71, vary: 0.2 }))
  for (let n = 0; n < 3; n++) {
    ctx.mover((s) => {
      for (const [x, z, j] of drips) if (j % 3 === n) s.add(ball(0.024, x, deck(x, z), z, 1, 1.7, 1, 1), '#aeeeff', { id: 70, mat: 'emit' })
    }, (g, t, ch) => {
      const u = (t * 1.2 + n / 3) % 1
      g.visible = ch[3] > 0.85
      g.position.y = 0.2 - u * u * 0.18
    }, { ao: false })
  }
  // агроном с планшетом и датчик влажности
  const ax = 1.31, az = 2.8
  hand(m, ctx, { x: ax, y: deck(ax, az) - 0.015, z: az, ry: -0.5, s: 1.22 }, { ch: 3, phase: 0.45, vest: '#d9892a', hat: '#e8c86a', tool: TOOL.paper, angle: (t) => 0.1 + Math.sin(t * 1.2) * 0.07 })
  const sx = 2.24, sz = 2.55, sy = deck(sx, sz)
  m.morph(3, 'grow', { at: [sx, sy, sz], phase: 0.6 }, () => {
    m.add(cyl(0.014, 0.014, 0.46, sx, sy + 0.23, sz, 8), '#d9dee3', { id: 69, mat: 'metal' })
    m.add(box(0.13, 0.1, 0.06, sx, sy + 0.5, sz, 0.015), '#f2efe4', { id: 68 })
    m.add(ball(0.025, sx, sy + 0.51, sz + 0.036), '#4dff8a', { id: 67, mat: 'emit' })
    m.add(box(0.19, 0.012, 0.12).rotateX(-0.5).translate(sx, sy + 0.62, sz - 0.01), '#24405e', { id: 66, mat: 'glass' })
  })
  // таблички у полос: что растёт в этом году
  for (const [i, [z, c]] of [[-0.68, '#f7c21c'], [-1.12, '#4fa03c'], [-2.42, '#7fb7a0'], [-2.8, '#2f6b3a']].entries()) {
    const x = -1.2, y = deck(x, z)
    m.morph(3, 'grow', { at: [x, y, z], phase: 0.3 + i * 0.12 }, () => m.at(x, y, z, { ry: 0.25 }, () => {
      m.add(box(0.035, 0.3, 0.035, 0, 0.14, 0), '#8a6238', { id: 65 })
      m.add(box(0.24, 0.17, 0.035, 0, 0.35, 0, 0.012), '#f4ecd6', { id: 64 })
      m.add(ball(0.052, 0, 0.35, 0.02, 1, 1, 0.45), c, { id: 63 })
    }))
  }
  // круг севооборота над полем: четыре стрелки по цветам культур
  const cx = -2.55, cz = -1.5
  ctx.mover((s) => {
    const R = 0.66
    ;['#f7c21c', '#4fa03c', '#58bfa0', '#2f6b3a'].forEach((c, i) => {
      const a = (i / 4) * TAU
      s.add(new THREE.TorusGeometry(R, 0.062, 10, 30, TAU / 4 - 0.42).rotateZ(a).rotateX(-Math.PI / 2), c, lit(62 - i))
      const e = a + TAU / 4 - 0.34
      s.add(new THREE.ConeGeometry(0.15, 0.24, 12).rotateZ(e).rotateX(-Math.PI / 2).translate(Math.cos(e) * R, 0, -Math.sin(e) * R), c, lit(62 - i))
    })
  }, (g, t, ch) => {
    const k = smooth(0.8, 1, ch[3])
    g.visible = k > 0.01
    g.position.set(cx, deck(cx, cz) + 1.24 + Math.sin(t * 1.1) * 0.05, cz)
    g.rotation.set(0.16, t * 0.55, 0, 'XYZ')
    g.scale.setScalar(Math.max(0.001, k))
  }, { ao: false })
}

export function fields(m, ctx, land) {
  harvest(m, ctx, land)
  damage(m, ctx, land)
  care(m, ctx, land)
}
