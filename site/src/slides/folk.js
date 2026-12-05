// Люди с инструментом и мелочи, которые движутся на крупных планах.
import { box, cyl, rod, V, lerp, smooth, clamp } from './geo.js'
import { ball } from './props.js'
import { worker, arms } from './diggings.js'

const lit = (id) => ({ id, mat: 'lit' })

/** Точка инструмента (в координатах рук) в координатах объекта. */
export function reach({ x, y, z, ry = 0, s = 1.2 }, a, [tx, ty, tz = 0]) {
  const lx = 0.004 + tx * Math.cos(a) - ty * Math.sin(a), ly = 0.405 + tx * Math.sin(a) + ty * Math.cos(a)
  return V(x + (lx * Math.cos(ry) + tz * Math.sin(ry)) * s, y + ly * s, z + (-lx * Math.sin(ry) + tz * Math.cos(ry)) * s)
}

/**
 * Человек за делом на канале ch: фигура вырастает вместе с каналом, руки с инструментом ходят.
 * angle(t) — наклон рук; body — добавка к фигуре (ранец, сумка).
 */
export function hand(m, ctx, spot, { ch = 1, phase = 0.4, vest, hat, stride = 0.05, tool, body, angle = () => 0 } = {}) {
  const { x, y, z, ry = 0, s = 1.2 } = spot
  m.morph(ch, 'grow', { at: [x, y, z], phase }, () => m.at(x, y, z, { ry, s }, () => { worker(m, { vest, hat, stride }); body?.(m) }))
  const fx = Math.cos(ry), fz = -Math.sin(ry)
  ctx.mover((sub) => { arms(sub, { pick: false, vest }); tool?.(sub) }, (g, t, c) => {
    const k = smooth(0.82, 1, clamp((c[ch] - phase * 0.65) / 0.35, 0, 1))
    g.visible = k > 0.01
    g.position.set(x + fx * 0.004 * s, y + 0.405 * s, z + fz * 0.004 * s)
    g.rotation.set(0, ry, angle(t), 'YXZ')
    g.scale.setScalar(Math.max(0.001, k * s))
  }, { ao: false })
}

export const TOOL = {
  shovel: (m) => {
    m.add(rod(V(0.12, -0.02, 0), V(0.31, -0.24, 0), 0.012, 6), '#b07c45', lit(87))
    m.add(box(0.07, 0.085, 0.07, 0.33, -0.28, 0, 0.012), '#aeb6bf', lit(88))
  },
  saw: (m) => {
    m.add(box(0.13, 0.1, 0.1, 0.19, -0.05, 0, 0.025), '#ef5a1a', lit(89))
    m.add(box(0.05, 0.035, 0.12, 0.17, 0.02, 0, 0.012), '#26282e', lit(81))
    m.add(box(0.28, 0.052, 0.016, 0.39, -0.068, 0, 0.007), '#dbe2e8', lit(88))
    for (let i = 0; i < 8; i++) for (const s of [-1, 1]) m.add(box(0.016, 0.014, 0.022, 0.27 + i * 0.033, -0.068 + s * 0.031, 0), '#2a2d33', lit(81))
  },
  plank: (m) => m.add(box(0.1, 0.038, 0.74, 0.2, -0.058, 0, 0.008), '#ecc584', lit(90)),
  can: (m) => {
    m.add(cyl(0.062, 0.068, 0.115, 0.2, -0.11, 0, 16), '#3d93b6', lit(89))
    m.add(rod(V(0.24, -0.12, 0), V(0.35, -0.065, 0), 0.014, 7), '#3d93b6', lit(89))
    m.add(ball(0.024, 0.36, -0.06, 0, 0.7, 1, 1), '#bfe6f2', lit(88))
  },
  fork: (m) => {
    m.add(rod(V(0.05, -0.095, 0), V(0.36, 0.03, 0), 0.012, 6), '#a8763f', lit(87))
    m.add(box(0.016, 0.016, 0.12, 0.365, 0.033, 0), '#c9ced4', lit(88))
    for (const z of [-0.05, 0, 0.05]) m.add(rod(V(0.365, 0.033, z), V(0.47, 0.085, z), 0.007, 4), '#c9ced4', lit(88))
    for (let i = 0; i < 9; i++) m.add(ball(0.038, 0.44 + (i % 3) * 0.03, 0.09 + (i % 2) * 0.035, ((i * 5) % 7) * 0.022 - 0.066, 1.4, 0.7, 1, 1), i % 2 ? '#ecc656' : '#d6ab3e', lit(90))
  },
  wand: (m) => {
    m.add(rod(V(0.14, -0.045, 0), V(0.42, -0.085, 0), 0.011, 6), '#30343c', lit(87))
    m.add(ball(0.022, 0.43, -0.087, 0, 1.4, 1, 1), '#e8c21c', lit(89))
  },
  paper: (m) => {
    m.add(box(0.016, 0.135, 0.11, 0.2, -0.005, 0, 0.006), '#f6f1e2', lit(90))
    m.add(box(0.022, 0.022, 0.05, 0.2, 0.062, 0), '#5a6270', lit(81))
    for (let i = 0; i < 4; i++) m.add(box(0.004, 0.008, 0.07, 0.19, 0.035 - i * 0.026, 0), '#5a6270', lit(81))
  },
  angling: (m) => {
    m.add(rod(V(0.12, -0.05, 0), V(0.66, 0.36, 0), 0.01, 6), '#7a5532', lit(87))
    m.add(rod(V(0.66, 0.36, 0), V(0.68, -0.24, 0), 0.0035, 4), '#e8eef2', { id: 88, mat: 'emit' })
    m.add(ball(0.022, 0.68, -0.25, 0), '#d8392a', lit(89))
  },
}

/**
 * Струйка: крупинки по прямой от a до b, непрерывно текущие. Рисуется одной живой частью,
 * at(ch) возвращает насколько струя открыта (0…1) и смещение всей струи.
 */
export function stream(ctx, a, b, { n = 10, r = 0.022, colour, mat = 'lit', id = 91, speed = 1.6, wobble = 0.012, at }) {
  const step = V(b.x - a.x, b.y - a.y, b.z - a.z).multiplyScalar(1 / n)
  ctx.mover((sub) => {
    for (let i = 0; i < n; i++) {
      sub.add(ball(r * (0.75 + ((i * 7) % 5) * 0.13), a.x + step.x * i + Math.sin(i * 5.1) * wobble, a.y + step.y * i, a.z + step.z * i + Math.cos(i * 3.7) * wobble, 1, 1.25, 1, 1), colour, { id, mat, vary: 0.2 })
    }
  }, (g, t, ch) => {
    const { k, dx = 0, dy = 0, dz = 0 } = at(ch)
    const u = (t * speed) % 1
    g.visible = k > 0.5
    g.position.set(dx + step.x * u, dy + step.y * u, dz + step.z * u)
  }, { ao: false })
}

/** Крошки, летящие по кругу: у каждой своя жизнь u = 0…1, путь задаёт place(g, u, i). */
export function crumbs(ctx, n, { make, place, rate = 1, ch = 1, from = 0.85 }) {
  for (let i = 0; i < n; i++) {
    ctx.mover((sub) => make(sub, i), (g, t, c) => {
      g.visible = c[ch] > from
      if (g.visible) place(g, (t * rate + i / n) % 1, i, t)
    }, { ao: false })
  }
}

/** Зверь, удирающий по прямой из a в b вприпрыжку. */
export function runner(ctx, make, ground, a, b, { off = 0, rate = 0.2, hop = 8, high = 0.2, size = 1, ch = 4 } = {}) {
  const heading = Math.atan2(-(b[1] - a[1]), b[0] - a[0])
  ctx.mover(make, (g, t, c) => {
    const u = (t * rate + off) % 1, x = lerp(a[0], b[0], u), z = lerp(a[1], b[1], u)
    const p = t * hop + off * 11, s = Math.sin(p)
    g.position.set(x, ground(x, z) + Math.abs(s) * high, z)
    g.rotation.set(0, heading, Math.cos(p) * Math.sign(s) * 0.24, 'YXZ')
    const k = smooth(0.5, 0.9, c[ch]) * smooth(0, 0.1, u) * smooth(1, 0.86, u)
    g.visible = k > 0.01
    g.scale.setScalar(Math.max(0.001, k * size))
  }, { ao: false })
}

export function hare(m) {
  const coat = '#b8a68c', o = { id: 38, mat: 'lit' }
  m.add(ball(0.085, 0, 0.11, 0, 1.55, 1, 0.85), coat, o)
  m.add(ball(0.056, 0.14, 0.18, 0, 1.15, 1, 0.9), coat, o)
  m.add(ball(0.034, -0.14, 0.14, 0), '#f7f2e6', o)
  for (const s of [-1, 1]) {
    m.add(ball(0.018, 0.115, 0.285, s * 0.026, 0.9, 4.2, 0.7).translate(0, 0, 0), coat, o)
    m.add(ball(0.009, 0.18, 0.2, s * 0.04), '#1c1612', o)
    m.add(rod(V(0.08, 0.09, s * 0.04), V(0.13, 0.0, s * 0.045), 0.018, 6), coat, o)
    m.add(ball(0.035, -0.07, 0.06, s * 0.055, 1.7, 0.8, 0.7), coat, o)
  }
}
