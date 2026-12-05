// ГАЖ: та же местность, разобранная на карты. Пока канал 1 пуст, всё лежит на рельефе;
// по щелчку воды, растительность и объекты поднимаются на свои прозрачные листы.
import * as THREE from 'three'
import { noise, fbm, col, mix, smooth, lerp, rng, V, spruce, broadleaf, bush, box, cyl, rod, tube, toPath } from './geo.js'
import { TAU, disc, surface, scatterIn } from './shapes.js'
import { house, pylon } from './machines.js'
import { yurt, block, chimney, turbineTower, turbineRotor } from './props.js'
import { R, ground, inner, pitR, UP, DOWN, MID, HALF, damZ, RIVER, ROAD, LANE, WHEAT, PLOW, CITY, FARM, PIT, OUT } from './island.js'

export const SQUASH = 0.74
/** Высоты листов в раскрытом виде: рельеф, воды, растительность, объекты. */
export const SHEETS = [0, 7.2, 11.9, 16.6]
const BASE = -2.3
const STEP = 0.34

// рельеф ступенями, как макет из слоёв картона
function terrace(x, z) {
  const k = ground(x, z) / STEP, i = Math.floor(k)
  return (i + smooth(0.72, 1, k - i)) * STEP
}
const TINTS = [[-6, '#6d5a44'], [-2, '#8d7a58'], [-1, '#6f9455'], [0, '#8cad5e'], [1, '#b6c368'], [2, '#d9cb72'], [3, '#d7ae5c'], [5, '#bd8548'], [7, '#9c6440'], [9, '#82584a'], [10, '#b6aaa2'], [11, '#f4f6f8']]
const tint = (y) => {
  const level = Math.floor(y / STEP + 0.12)
  let c = TINTS[0][1]
  for (const [from, v] of TINTS) if (level >= from) c = v
  return col(c)
}

/** Высота рельефа на карте (в координатах до сжатия по z). */
export const relief = (x, z) => terrace(x, z)

/** Вся стопка карт (only = null) или один лист, вынутый из неё и положенный как карта (only = 0…3). */
export function gis(m, ctx, only = null) {
  const flat = only !== null
  const r = rng(419)
  const top = m.stack[m.stack.length - 1]
  m.stack.push(top.clone().multiply(new THREE.Matrix4().makeScale(1, 1, SQUASH)))

  // лежит на рельефе, пока лист не поднят
  const lift = (sheet, x, z, phase, fn, y = terrace(x, z)) => {
    if (flat) { if (sheet === only) fn(); return }
    m.morph(1, 'arrive', { at: [0, y - SHEETS[sheet], 0], phase }, () => m.at(0, SHEETS[sheet], 0, {}, fn))
  }
  const stagger = (sheet, x) => (sheet - 1) * 0.16 + noise(x * 0.35, sheet * 5) * 0.12

  if (!flat || only === 0) {
    // ── 1. рельеф ──
    disc(m, R, terrace, (x, z, y, ny) => {
      const c = tint(ground(x, z)).multiplyScalar(0.94 + noise(x * 5, z * 5) * 0.12)
      return ny < 0.82 ? c.multiplyScalar(0.58) : c
    }, { rings: 190, spokes: 520, flat: true, id: 1 })
    surface(m, 300, 6, (u, v) => {
      const a = u * TAU, d = R(a), x = Math.cos(a) * d, z = Math.sin(a) * d
      return V(x, lerp(terrace(x, z), BASE, v), z)
    }, (p) => (p.y > BASE + 0.55 ? mix(col('#8a5f3a'), col('#c08e5a'), noise(p.x * 2 + p.z, p.y * 4)) : col('#54443a')), { id: 21, mat: 'rock', out: (p) => V(p.x, 0, p.z) })
    disc(m, R, () => BASE, () => col('#3e332c'), { rings: 4, spokes: 160, flat: true, id: 22 })
  }

  // ── прозрачные листы с кантом и пунктиры между ними ──
  const rimAt = (a, y, k = 1.012) => V(Math.cos(a) * R(a) * k, y, Math.sin(a) * R(a) * k)
  const EDGE = ['#a9713c', '#1789b8', '#4f8a2c', '#c4532f']
  const hoop = (y, color, radius) => {
    const pts = Array.from({ length: 121 }, (_, i) => rimAt((i / 120) * TAU, y))
    m.add(tube(pts, radius, 360, 7), color, { id: 40 + Math.round(y), mat: 'lit', vary: 0.04 })
  }
  if (!flat || only === 0) hoop(BASE + 0.5, EDGE[0], 0.1)
  if (only > 0) card(only, EDGE[only])
  for (let s = 1; s < 4 && !flat; s++) {
    m.morph(1, 'grow', { at: [0, SHEETS[s], 0], phase: stagger(s, 0) }, () => {
      disc(m, (a) => R(a) * 1.012, () => SHEETS[s] - 0.04, () => col(['', '#bfe9ff', '#e2f4c4', '#ffe6d2'][s]), { rings: 10, spokes: 140, flat: true, mat: 'bell' })
      hoop(SHEETS[s] - 0.04, EDGE[s], 0.085)
    })
  }
  for (const a of flat ? [] : [0.12, 0.98, 2.16, 3.02]) {
    for (let s = 1; s < 4; s++) {
      const from = s === 1 ? terrace(Math.cos(a) * R(a), Math.sin(a) * R(a)) : SHEETS[s - 1]
      m.morph(1, 'grow', { at: rimAt(a, from).toArray(), phase: 0.45 + s * 0.12 }, () => {
        for (let y = from + 0.3; y < SHEETS[s] - 0.3; y += 0.52) m.add(rod(rimAt(a, y), rimAt(a, y + 0.26), 0.035, 5), '#5d6670', { id: 60 })
      })
    }
  }

  if (flat) gear(m, only ? 0 : 0.35)

  // ── 2. гидрография ──
  const lake = (x, z) => z < damZ(x) - 0.05 && Math.abs(x - MID) < 3.05 && z > -6.1 && ground(x, z) < UP
  const river = (x, z) => z >= damZ(x) + 0.3 && toPath(x, z, RIVER) < 0.56 && inner(x, z) > 0.02
  const sheetOfWater = (where, color) => disc(m, R, () => 0.05, () => col(color), {
    rings: 130, spokes: 360, flat: true, id: 3, mat: 'lit',
    skip: (a, b, c) => !where((a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3),
  })
  lift(1, 0, 0, 0, () => sheetOfWater(lake, '#1f7fb4'), UP)
  lift(1, 0, 0, 0.06, () => sheetOfWater(river, '#2596c9'), DOWN)
  const stream = (pts, width, color = '#35aee0') => {
    const curve = new THREE.CatmullRomCurve3(pts.map(([x, z]) => V(x, 0, z)))
    const n = Math.ceil(curve.getLength() / 0.42)
    for (let i = 0; i < n; i++) {
      const a = curve.getPoint(i / n), b = curve.getPoint((i + 1) / n), w = width * (0.45 + (i / n) * 0.55)
      lift(1, a.x, a.z, stagger(1, a.x), () => m.add(rod(V(a.x, 0.08, a.z), V(b.x, 0.08, b.z), w, 7), color, { id: 3, mat: 'lit', vary: 0.05 }), terrace((a.x + b.x) / 2, (a.z + b.z) / 2) + 0.04)
    }
  }
  stream([[-5.2, -6.6], [-4.1, -5.4], [-3.4, -4.4], [-2.5, -3.7]], 0.17)
  stream([[1.9, -7.9], [1.1, -6.5], [1.3, -5.4], [0.7, -4.5]], 0.15)
  stream([[-8.2, -3.3], [-6.4, -2.7], [-5.1, -1.2], [-3.1, -0.4], [-0.6, 0.2]], 0.17)
  stream([[7.6, -1.4], [6.1, -0.9], [4.4, -1.2], [2.4, -0.4], [0.2, 0.9]], 0.13)
  stream([[0.35, 2.5], [-1.5, 3.25], [-3.2, 3.1], [-4.5, 3.2], [-6.9, 3.0]], 0.08, '#6fd0f0')
  for (const [x, z, s] of [[-7.4, 0.2, 0.55], [6.9, -1.9, 0.42], [PIT[0] - 0.2, PIT[1] + 0.2, 0.75]]) {
    lift(1, x, z, stagger(1, x), () => m.add(cyl(s, s, 0.07, x, 0.06, z, 26), '#2a8fc4', { id: 3, mat: 'lit', vary: 0.03 }), terrace(x, z) + 0.06)
  }

  // ── 3. растительность и поля ──
  const clear = (x, z) => !(CITY(x, z) || WHEAT(x, z) || PLOW(x, z) || FARM(x, z)) && pitR(x, z) > OUT + 0.5 && toPath(x, z, RIVER) > 0.95 && toPath(x, z, ROAD) > 0.4 && toPath(x, z, LANE) > 0.35 && !(Math.abs(x - MID) < 3.2 && z < damZ(x) + 0.7 && z > -6.2)
  const woods = (x, z) => clear(x, z) && ground(x, z) < 2.7 && (x < -2.2 && z < 1.2 || z < -6.0 || fbm(x * 0.5 + 9, z * 0.5) > 0.6)
  for (const [x, z] of scatterIn(r, R, 330, 0.47, woods, 0.3, 30000)) {
    lift(2, x, z, stagger(2, x) + r() * 0.08, () => {
      if (r() > 0.86) broadleaf(m, x, 0, z, 0.22 + r() * 0.12, r, ['#8aa53a', '#d2a63a', '#c9752f'])
      else spruce(m, x, -0.02, z, 0.5 + r() * 0.5, r, { tone: r() })
    })
  }
  for (const [x, z] of scatterIn(r, R, 150, 0.5, (x, z) => clear(x, z) && !woods(x, z) && ground(x, z) < 1.2, 0.35, 20000)) {
    lift(2, x, z, stagger(2, x) + r() * 0.08, () => bush(m, x, 0, z, 0.08 + r() * 0.09, r, r() > 0.5 ? '#7d9c34' : '#98ac45'))
  }
  for (let x = -7.1; x < -4.65; x += 0.3) {
    for (let z = 3.45; z < 6.3; z += 0.32) {
      if (inner(x, z) < 0.25) continue
      lift(2, x, z, stagger(2, x), () => m.add(box(0.24, 0.18, 0.26, x, 0.09, z, 0.05), r() > 0.45 ? '#eec04f' : '#d9a335', { id: 10, vary: 0.2 }))
    }
  }
  for (let x = -4.05; x < -2.0; x += 0.34) {
    for (let z = 3.7; z < 7.05; z += 0.42) {
      if (inner(x, z) < 0.25) continue
      lift(2, x, z, stagger(2, x), () => {
        m.add(box(0.2, 0.08, 0.43, x, 0.04, z, 0.03), '#86542f', { id: 13, vary: 0.2 })
        if (r() > 0.45) bush(m, x, 0.07, z, 0.065, r, '#5f9a34')
      })
    }
  }

  // ── 4. дороги и объекты ──
  const road = (pts, width) => {
    const curve = new THREE.CatmullRomCurve3(pts.map(([x, z]) => V(x, 0, z)))
    const n = Math.ceil(curve.getLength() / 0.34)
    for (let i = 0; i < n; i++) {
      const a = curve.getPoint(i / n), b = curve.getPoint((i + 1) / n), x = (a.x + b.x) / 2, z = (a.z + b.z) / 2
      if (inner(x, z) < 0.15) continue
      const len = a.distanceTo(b), ry = Math.atan2(b.x - a.x, b.z - a.z)
      lift(3, x, z, stagger(3, x), () => m.at(x, 0, z, { ry }, () => {
        m.add(box(width, 0.08, len + 0.05, 0, 0.05, 0), '#4c5058', { id: 81, vary: 0.04 })
        if (i % 2 === 0) m.add(box(0.045, 0.02, len * 0.6, 0, 0.1, 0), '#f6efdc', { id: 82, mat: 'lit' })
      }), terrace(x, z) + 0.03)
    }
  }
  road(ROAD, 0.42)
  road(LANE, 0.34)
  road([[3.0, -2.15], [5.6, -2.2], [8.6, -2.35]], 0.3)
  road([[2.2, 2.2], [0.5, 1.5], [-2.2, 1.75], [-5.4, 2.2]], 0.28)

  const WALLS = ['#e9dcc0', '#c9573f', '#8fb0c4', '#d9a441', '#e7e4dc']
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 3; j++) {
      const x = 4.15 + i * 1.25 + (r() - 0.5) * 0.15, z = -5.9 + j * 1.35 + (r() - 0.5) * 0.15
      if (inner(x, z) < 0.5) continue
      const h = 0.5 + r() * r() * 1.25
      lift(3, x, z, stagger(3, x) + r() * 0.08, () => m.at(x, 0, z, {}, () => block(m, 0.6 + r() * 0.2, h, 0.55 + r() * 0.2, WALLS[(i + j * 2) % 5], { seed: 40 + i * 5 + j })))
    }
  }
  for (const [x, z, h] of [[8.75, -3.55, 2.1], [8.9, -2.55, 1.7]]) lift(3, x, z, stagger(3, x), () => m.at(x, 0, z, {}, () => chimney(m, h, 0.15)))
  for (const [x, z, ry, s] of [[-6.55, 1.25, 0.5, 0.95], [-5.45, 2.0, -0.4, 0.7], [1.45, -0.5, -0.28, 0.72]]) {
    lift(3, x, z, stagger(3, x), () => m.at(x, 0, z, { ry, s }, () => house(m, { w: 1.1, h: 0.6, d: 0.8, wall: '#e7d6b6', roof: '#a8483a' })))
  }
  for (const [x, z, s] of [[5.3, -0.35, 0.8], [6.55, 0.15, 0.7], [7.3, -0.7, 0.62]]) lift(3, x, z, stagger(3, x), () => m.at(x, 0, z, { ry: 0.4, s }, () => yurt(m)))
  // плотина и мост
  for (let i = 0; i < 18; i++) {
    const x0 = MID - HALF + (i / 18) * HALF * 2, x1 = MID - HALF + ((i + 1) / 18) * HALF * 2, x = (x0 + x1) / 2
    const ry = Math.atan2(x1 - x0, damZ(x1) - damZ(x0))
    lift(3, x, damZ(x), stagger(3, x), () => m.at(x, 0, damZ(x), { ry }, () => {
      m.add(box(0.34, 0.5, Math.hypot(x1 - x0, damZ(x1) - damZ(x0)) + 0.03, 0, 0.25, 0), '#d6cebb', { id: 11 })
      m.add(box(0.44, 0.07, 0.12, 0, 0.54, 0), i % 3 ? '#b9422f' : '#eef0f0', { id: 12 })
    }), UP + 0.05)
  }
  lift(3, 0.15, 1.75, stagger(3, 0), () => m.at(0.15, 0, 1.75, { ry: 0.45 }, () => {
    m.add(box(2.0, 0.1, 0.4, 0, 0.18, 0), '#a8744a', { id: 52 })
    for (const dx of [-0.95, -0.35, 0.35, 0.95]) for (const dz of [-0.17, 0.17]) m.add(cyl(0.025, 0.025, 0.26, dx, 0.28, dz, 6), '#7a5532', { id: 53 })
  }), 0.02)
  // уступы карьера
  for (let k = 0; k < 4; k++) {
    const rad = OUT - k * 0.56
    for (let i = 0; i < 26; i++) {
      const a0 = (i / 26) * TAU, a1 = ((i + 0.72) / 26) * TAU
      const P = (a) => V(PIT[0] + (Math.cos(a) * rad) / 0.95, 0.07, PIT[1] + (Math.sin(a) * rad) / 1.06)
      const c = P((a0 + a1) / 2)
      if (inner(c.x, c.z) < 0.2) continue
      lift(3, c.x, c.z, stagger(3, c.x), () => m.add(rod(P(a0), P(a1), 0.065, 6), k % 2 ? '#e2a23c' : '#c4532f', { id: 83 + k, mat: 'lit' }), terrace(c.x, c.z) + 0.05)
    }
  }
  for (const [x, z] of [[3.6, -0.9], [2.9, -3.7], [-2.3, 0.7]]) lift(3, x, z, stagger(3, x), () => m.at(x, 0, z, { s: 0.62 }, () => pylon(m, 2.4)))
  ;[[9.0, 1.9, 2.3], [7.9, 3.4, 1.8], [-8.4, -0.9, 2.0]].forEach(([x, z, h], n) => {
    lift(3, x, z, stagger(3, x), () => m.at(x, 0, z, { ry: -Math.PI / 2 }, () => turbineTower(m, h)))
    const phase = stagger(3, x)
    if (flat && only !== 3) return
    ctx.mover((s) => turbineRotor(s, h * 0.46), (g, t, ch) => {
      const k = Math.min(1, Math.max(0, (ch[1] - phase * 0.65) / 0.35)), u = k * k * (3 - 2 * k)
      const y = flat ? 0 : lerp(terrace(x, z), SHEETS[3], u)
      g.position.set(x, y + h + 0.03, (z + 0.24) * SQUASH)
      g.rotation.set(0, 0, -t * 1.1 - n * 2)
      g.visible = true
    }, { ao: false })
  })

  m.stack.pop()
  if (flat) return { foot: [11.4, 8.8, 0], shadeAll: true, float: 0.1, low: only ? -0.9 : BASE - 0.3, high: only === 0 ? 7 : 4 }
  return { foot: [11.4, 8.8, 0], shadeAll: true, float: 0.1, low: BASE - 0.3, high: SHEETS[3] + 3 }

  // бумажная подложка вынутой карты: кант цвета слоя, сетка, стрелка на север и масштаб
  function card(sheet, color) {
    const edge = (a) => R(a) * 1.045
    disc(m, edge, () => -0.06, () => col('#f1ead8'), { rings: 10, spokes: 160, flat: true, id: 61 })
    disc(m, edge, () => -0.52, () => col('#bdb29a'), { rings: 4, spokes: 160, flat: true, id: 62 })
    surface(m, 220, 2, (u, v) => {
      const a = u * TAU, d = edge(a)
      return V(Math.cos(a) * d, -0.06 - v * 0.46, Math.sin(a) * d)
    }, () => col(color), { id: 63, out: (p) => V(p.x, 0, p.z) })
    const rim = Array.from({ length: 121 }, (_, i) => { const a = (i / 120) * TAU; return V(Math.cos(a) * edge(a), -0.04, Math.sin(a) * edge(a)) })
    m.add(tube(rim, 0.11, 360, 7), color, { id: 64, mat: 'lit', vary: 0.04 })
    const inside = (x, z) => Math.hypot(x, z) < edge(Math.atan2(z, x)) - 0.35
    for (let g = -9; g <= 9; g += 3) {
      for (let t = -11.4; t < 11.4; t += 0.3) {
        if (inside(g, t) && inside(g, t + 0.3)) m.add(box(0.03, 0.012, 0.3, g, -0.045, t + 0.15), '#b7ab8c', { id: 61, mat: 'lit', vary: 0.02 })
        if (inside(t, g) && inside(t + 0.3, g)) m.add(box(0.3, 0.012, 0.03, t + 0.15, -0.045, g), '#b7ab8c', { id: 61, mat: 'lit', vary: 0.02 })
      }
    }
  }
}

/** Стрелка на север и масштабная линейка у края вынутой карты. */
function gear(m, y) {
  m.at(-3.0, y, 8.55, {}, () => {
    m.add(cyl(0.62, 0.62, 0.06, 0, 0.02, 0, 36), '#fbf6ea', { id: 65 })
    m.add(new THREE.TorusGeometry(0.62, 0.045, 6, 40).rotateX(Math.PI / 2).translate(0, 0.06, 0), '#2a2f36', { id: 66 })
    m.add(new THREE.ConeGeometry(0.17, 0.62, 4).rotateX(-Math.PI / 2).scale(1, 0.4, 1).translate(0, 0.12, -0.26), '#c4392a', { id: 67, mat: 'lit' })
    m.add(new THREE.ConeGeometry(0.17, 0.5, 4).rotateX(Math.PI / 2).scale(1, 0.4, 1).translate(0, 0.12, 0.26), '#3a414c', { id: 68, mat: 'lit' })
  })
  for (let i = 0; i < 6; i++) m.add(box(0.5, 0.12, 0.24, -7.25 + i * 0.5, y + 0.06, 7.15), i % 2 ? '#fbf6ea' : '#2a2f36', { id: 69 + (i % 2), mat: 'lit' })
}
