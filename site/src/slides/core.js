// Жер қойнауы: кусок земли, который расходится на пласты (канал 1); в пластах видны находки (канал 2).
import * as THREE from 'three'
import { noise, fbm, col, mix, lerp, rng, V, spruce, bush, tuft, stone, box, cyl } from './geo.js'
import { TAU, disc, surface, taper, crystals, band, scatterIn, fringe } from './shapes.js'
import { ball } from './props.js'
import { depths } from './depths.js'

export const HX = 3.5, HZ = 2.7
// скруглённый прямоугольник с живым краем
const rim = (a) => {
  const c = Math.abs(Math.cos(a)) / HX, s = Math.abs(Math.sin(a)) / HZ
  return (c ** 5 + s ** 5) ** -0.2 * (1 + (noise(Math.cos(a) * 5 + 3, Math.sin(a) * 5) - 0.5) * 0.07)
}
// имя, толщина, цвета
export const LAYERS = [
  ['Топырақ', 0.5, '#47301f', '#6f4a2c'], ['Саз', 0.62, '#b57a43', '#dca566'], ['Сулы құм', 0.62, '#3f8ea0', '#a9cfb0'], ['Құмтас', 0.68, '#a04f36', '#d08655'],
  ['Көмір', 0.52, '#0f0e11', '#3a353d'], ['Әктас', 0.7, '#a99d86', '#dbd0b6'], ['Тақтатас', 0.58, '#343c47', '#626e78'], ['Түпкі тау жынысы', 0.86, '#4b414b', '#7b6a6e'],
]
const TOPS = LAYERS.reduce((a, l) => [...a, a[a.length - 1] - l[1]], [0])
/** Насколько пласт i уезжает, когда колода раскрывается. */
export const spread = (i) => (3.4 - i) * 0.56
export const middle = (i) => (TOPS[i] + TOPS[i + 1]) / 2
const edge = (i) => (x, z) => TOPS[i] + (i === 0 ? (fbm(x * 0.9, z * 0.9) - 0.5) * 0.34 : (fbm(x * 0.8 + i * 7, z * 0.8) - 0.5) * 0.26)

const under = (i) => (i < LAYERS.length - 1 ? edge(i + 1) : () => TOPS[LAYERS.length])
/** Точка на передней стенке пласта i в раскрытой колоде; depth — доля толщины сверху вниз. */
export function face(i, x, depth = 0.5) {
  let z = HZ
  for (let k = 0; k < 3; k++) z = Math.sqrt(Math.max(0, rim(Math.atan2(z, x)) ** 2 - x * x))
  return V(x, lerp(edge(i)(x, z), under(i)(x, z), depth) + spread(i), z)
}
/** Высота луга в точке (x, z) в раскрытой колоде. */
export const meadow = (x, z) => edge(0)(x, z) + spread(0)

export function core(m, ctx) {
  const r = rng(163)
  LAYERS.forEach(([, , light, dark], i) => {
    const top = edge(i), low = i < LAYERS.length - 1 ? edge(i + 1) : () => TOPS[LAYERS.length]
    const lift = spread(i)
    // геометрия стоит уже раскрытой (так честно ложатся тени), а до щелчка собрана в колоду
    m.morph(1, 'arrive', { at: [0, -lift, 0], phase: i * 0.075 }, () => m.at(0, lift, 0, {}, () => {
      const side = (u, v) => {
        const a = u * TAU, d = rim(a), x = Math.cos(a) * d, z = Math.sin(a) * d
        const bulge = 1 + Math.sin(v * Math.PI) * (noise(a * 9, i * 3 + v * 4) - 0.45) * 0.05
        return V(x * bulge, lerp(top(x, z), low(x, z), v), z * bulge)
      }
      surface(m, 260, 12, side, (p) => band(light, dark, Math.atan2(p.z, p.x) * 4.6, p.y * 1.5).multiplyScalar(0.9 + noise(p.x * 4 + p.z, p.y * 9) * 0.22), { id: 20 + i, mat: 'rock', out: (p) => V(p.x, 0, p.z) })
      disc(m, rim, top, (x, z) => (i === 0 ? mix(col('#5f8128'), col('#97a842'), fbm(x * 1.6, z * 1.6) * 1.6 - 0.35) : mix(col(light), col(dark), fbm(x * 2.4, z * 2.4) * 1.5 - 0.2)), { rings: 30, spokes: 130, flat: true, id: i === 0 ? 1 : 20 + i })
      // камешки в боках
      for (let k = 0; k < 46; k++) {
        const a = r() * TAU, d = rim(a), x = Math.cos(a) * d, z = Math.sin(a) * d, y = lerp(top(x, z) - 0.08, low(x, z) + 0.08, r())
        m.add(stone(0.03 + r() * r() * 0.1, k + i * 53, 0, 1.2, 0.7, 1).translate(x * 0.995, y, z * 0.995), i === 4 ? '#221f26' : mix(col(light), col(dark), r() * 1.4).getStyle(), { id: 30, vary: 0.3 })
      }
      decorate(m, r, i, top, low)
    }))
  })
  depths(m, ctx, { face, meadow })
  return { foot: [4.1, 3.3, 0], shadeAll: true, float: 0.06, low: TOPS[LAYERS.length] + spread(7) - 0.3, high: spread(0) + 1.7 }
}

// у каждого пласта своя примета: деревья, корни, капли, блеск угля, ракушки, находки
function decorate(m, r, i, top, low) {
  const front = (u, depth = 0.5) => {
    const x = lerp(-HX * 0.82, HX * 0.82, u), a = Math.atan2(HZ, x)
    let z = HZ
    for (let k = 0; k < 3; k++) z = Math.sqrt(Math.max(0, rim(Math.atan2(z, x)) ** 2 - x * x))
    return V(x, lerp(top(x, z), low(x, z), depth), z || Math.sin(a) * rim(a))
  }
  const find = (phase, at, fn) => m.morph(2, 'grow', { at: [at.x, at.y, at.z], phase }, fn)
  if (i === 0) {
    fringe(m, rim, top, r, () => true, 230)
    const free = (x, z) => !(x > 0.4 && z > 0.1)
    for (const [x, z] of scatterIn(r, rim, 17, 0.8, (x, z) => free(x, z) && z < 0.6, 0.45)) spruce(m, x, top(x, z) - 0.05, z, 0.65 + r() * 0.6, r, { tone: r() })
    for (const [x, z] of scatterIn(r, rim, 18, 0.5, free, 0.25)) bush(m, x, top(x, z) - 0.03, z, 0.07 + r() * 0.07, r)
    for (const [x, z] of scatterIn(r, rim, 110, 0.2, () => true, 0.15)) tuft(m, x, top(x, z), z, r)
    // буровая вышка на лугу
    const y = top(1.9, 0.9)
    for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.add(box(0.05, 1.5, 0.05).applyMatrix4(new THREE.Matrix4().makeShear(0, 0, -dx * 0.2, -dz * 0.2, 0, 0)).translate(1.9 + dx * 0.34, y + 0.72, 0.9 + dz * 0.34), '#b9422f', { id: 97 })
    for (const h of [0.35, 0.8, 1.2]) m.add(box(0.66 - h * 0.4, 0.035, 0.66 - h * 0.4, 1.9, y + h, 0.9), '#e0a01c', { id: 98 })
    m.add(box(0.3, 0.16, 0.3, 1.9, y + 1.52, 0.9, 0.03), '#3f5d78', { id: 99 })
    m.add(cyl(0.035, 0.035, 1.5, 1.9, y + 0.7, 0.9, 8), '#8d949c', { id: 8, mat: 'metal' })
  }
  if (i === 1) for (let k = 0; k < 14; k++) {
    const p = front((k + r()) / 14, 0.02)
    taper(m, [p.clone().add(V(0, 0.04, 0.02)), p.clone().add(V((r() - 0.5) * 0.2, -0.16 - r() * 0.1, 0.07)), p.clone().add(V((r() - 0.5) * 0.35, -0.34 - r() * 0.2, 0.05))], 0.028, 0.004, '#caa37a', { id: 4, n: 12, sides: 5 })
  }
  if (i === 2) {
    for (let k = 0; k < 90; k++) {
      const p = front(r(), 0.2 + r() * 0.65)
      m.add(ball(0.025 + r() * 0.035, p.x, p.y, p.z + 0.015, 1, 1.45, 0.7, 1), r() > 0.3 ? '#7fe0ff' : '#2fa6dd', { id: 29, mat: 'lit' })
    }
  }
  if (i === 4) for (let k = 0; k < 70; k++) {
    const p = front(r(), 0.12 + r() * 0.76)
    m.add(stone(0.03 + r() * 0.06, k * 3.3, 0, 1.3, 0.8, 0.5).translate(p.x, p.y, p.z), r() > 0.82 ? '#b9b3c6' : '#17151b', { id: 13, mat: r() > 0.82 ? 'crystal' : 'glass', vary: 0.35 })
  }
  if (i === 5) for (let k = 0; k < 9; k++) {
    const p = front((k + 0.5) / 9 + (r() - 0.5) * 0.05, 0.25 + r() * 0.5)
    for (let j = 0; j < 3; j++) m.add(new THREE.TorusGeometry(0.1 - j * 0.032, 0.014, 5, 16, TAU * 0.86).rotateZ(r() * 6 + j).translate(p.x, p.y, p.z + 0.02), '#f6efdc', { id: 31 })
  }
  // находки второго щелчка
  if (i === 3) {
    const at = front(0.7, 0.5)
    find(0.1, at, () => {
      m.add(ball(0.5, at.x, at.y - 0.07, at.z - 0.06, 1.7, 0.4, 0.42), '#100c0a', { id: 33, mat: 'glass' })
      m.add(ball(0.36, at.x + 0.06, at.y + 0.13, at.z - 0.04, 1.7, 0.36, 0.45), '#ffd75c', { id: 34, mat: 'lit' })
      for (let k = 0; k < 9; k++) m.add(ball(0.025 + r() * 0.03, at.x - 0.55 + r() * 1.2, at.y + 0.1 + r() * 0.12, at.z + 0.14, 1, 1, 1, 1), '#fff2b0', { id: 34, mat: 'emit' })
    })
  }
  if (i === 7) {
    for (const [u, size, phase] of [[0.2, 0.42, 0.3], [0.29, 0.28, 0.45], [0.12, 0.24, 0.55]]) {
      const at = front(u, 0.45)
      find(phase, at, () => crystals(m, V(at.x, at.y, at.z - 0.05), V((u - 0.2) * 2, 0.25, 1), size, '#ffb52e', r, { count: 7 }))
    }
    for (const [u, c] of [[0.6, '#4fe0cc'], [0.84, '#a98bff']]) {
      const at = front(u, 0.55)
      find(0.65, at, () => crystals(m, V(at.x, at.y, at.z - 0.05), V((u - 0.7) * 2, 0.1, 1), 0.3, c, r, { count: 6 }))
    }
  }
}
