// Подробности су шаруашылығы для крупных планов:
// пайдасы (каналы 1 и 5) — раскрытая ГЭС с турбинами и водоводами; зияны (канал 2) — затопленные дома,
// рыба на обмелевшем дне; ұтымды жол (канал 3) — рыбоход под присмотром и капельный полив.
import * as THREE from 'three'
import { box, cyl, rod, prism, rng, V, smooth, lerp } from './geo.js'
import { taper, TAU } from './shapes.js'
import { house } from './machines.js'
import { spray, sheet } from './dam.js'
import { ball, fish } from './props.js'
import { worker } from './diggings.js'
import { hand, TOOL } from './folk.js'

const lit = (id) => ({ id, mat: 'lit' })
const TURN = -0.14
const UNITS = [-0.47, 0, 0.47]

// ── ГЭС: крыша и стены поднимаются, внутри крутятся турбины ────────────────────
function station(m, ctx, { power: [px, pz], damZ }) {
  const c = Math.cos(TURN), s = Math.sin(TURN)
  const put = (x, y, z) => V(px + x * c + z * s, 0.02 + y, pz - x * s + z * c)

  // то, что видно, когда дом раскрыт
  m.at(px, 0.02, pz, { ry: TURN }, () => {
    m.add(box(1.46, 0.045, 0.79, 0, 0.024, 0), '#b9b2a4', { id: 40 })
    m.add(box(1.44, 0.5, 0.035, 0, 0.29, -0.37), '#58707f', { id: 41, vary: 0.05 })
    for (const x of [-0.715, 0.715]) m.add(box(0.035, 0.2, 0.76, x, 0.14, -0.01), '#8c9aa4', { id: 42 })
    for (const x of UNITS) {
      m.add(new THREE.CircleGeometry(0.17, 32).translate(x, 0.235, 0.085), '#146d8c', lit(43))
      m.add(new THREE.TorusGeometry(0.172, 0.043, 12, 36).translate(x, 0.235, 0.12), '#2f86b8', lit(44))
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * TAU
        m.add(ball(0.014, x + Math.cos(a) * 0.205, 0.235 + Math.sin(a) * 0.205, 0.15), '#dfe8ee', lit(45))
      }
      m.add(box(0.22, 0.04, 0.2, x, 0.055, 0.11), '#59636d', { id: 46 })
      // вал и генератор над турбиной
      m.add(cyl(0.022, 0.022, 0.16, x, 0.44, -0.02, 8), '#dde3e8', { id: 47, mat: 'metal' })
      m.add(cyl(0.125, 0.125, 0.14, x, 0.56, -0.07, 24), '#e08a2a', lit(48))
      for (const y of [0.52, 0.6]) m.add(new THREE.TorusGeometry(0.128, 0.012, 6, 28).rotateX(Math.PI / 2).translate(x, y, -0.07), '#7a3f16', lit(49))
      m.add(cyl(0.05, 0.095, 0.045, x, 0.655, -0.07, 18), '#cfd6dc', lit(45))
      m.morph(1, 'grow', { at: [x, 0.56, -0.07], phase: 0.5 }, () => m.add(new THREE.TorusGeometry(0.133, 0.013, 6, 28).rotateX(Math.PI / 2).translate(x, 0.56, -0.07), '#ffe36a', { id: 50, mat: 'emit' }))
    }
    // пунктиром остаётся контур снятой крыши и стен
    const dash = (a, b) => {
      const n = Math.max(2, Math.round(a.distanceTo(b) / 0.115))
      for (let i = 0; i < n; i += 1) m.morph(5, 'grow', { at: a.clone().lerp(b, (i + 0.3) / n).toArray(), phase: 0.55 + (i / n) * 0.35 }, () => m.add(rod(a.clone().lerp(b, i / n), a.clone().lerp(b, (i + 0.6) / n), 0.0085, 4), '#25c47e', { id: 51, mat: 'emit' }))
    }
    for (const x of [-0.75, 0.75]) {
      for (const z of [-0.41, 0.41]) dash(V(x, 0.03, z), V(x, 0.62, z))
      dash(V(x, 0.62, -0.41), V(x, 0.86, 0))
      dash(V(x, 0.86, 0), V(x, 0.62, 0.41))
    }
    dash(V(-0.75, 0.86, 0), V(0.75, 0.86, 0))
    dash(V(-0.75, 0.03, 0.41), V(0.75, 0.03, 0.41))
  })

  // колёса турбин
  UNITS.forEach((x, n) => {
    const at = put(x, 0.235, 0.15)
    ctx.mover((sub) => {
      sub.add(ball(0.043, 0, 0, 0.012, 1, 1, 0.9), '#e8492e', lit(53))
      for (let i = 0; i < 8; i++) sub.add(box(0.034, 0.11, 0.028, 0.012, 0.083, 0, 0.009).rotateZ((i / 8) * TAU), '#f4f8fa', lit(54))
      sub.add(new THREE.TorusGeometry(0.137, 0.008, 5, 32), '#bfe9f6', lit(55))
    }, (g, t, ch) => {
      g.position.copy(at)
      g.rotation.set(0, TURN, -t * (0.35 + 4.6 * smooth(0.2, 1, ch[1])) - n, 'YXZ')
    }, { ao: false })
    // искра над генератором
    const top = put(x, 0.84, -0.07)
    ctx.mover((sub) => sub.add(prism([[0.012, 0.12], [-0.062, -0.008], [-0.008, -0.004], [-0.03, -0.12], [0.064, 0.026], [0.006, 0.022], [0.05, 0.12]], 0.026, 0.004), '#ffdc2e', { id: 56, mat: 'emit' }), (g, t, ch) => {
      const k = smooth(0.75, 1, ch[5]) * (0.82 + Math.sin(t * 7 + n * 2.2) * 0.22)
      g.visible = k > 0.01
      g.position.copy(top).add(V(0, Math.sin(t * 2.4 + n) * 0.03, 0))
      g.rotation.y = Math.sin(t * 1.7 + n) * 0.5
      g.scale.setScalar(Math.max(0.001, k))
    }, { ao: false })
  })

  // крыша и стены: поднимаются и тают
  ctx.mover((sub) => {
    house(sub, { w: 1.5, h: 0.62, d: 0.82, wall: '#ece3cf', roof: '#a8483a', chimney: false, rise: 0.24, lit: false })
    const light = (w, h, d, x, y, z, i) => sub.morph(1, 'grow', { at: [x, y, z], phase: i * 0.14 }, () => sub.add(box(w, h, d, x, y, z), '#ffc56e', { id: 45, mat: 'emit' }))
    for (const [i, x] of [-0.52, -0.17, 0.17, 0.52].entries()) {
      sub.add(box(0.09, 0.34, 0.03, x, 0.28, -0.42), '#33414f', { id: 9, mat: 'glass' })
      light(0.095, 0.345, 0.036, x, 0.28, -0.423, i)
    }
    for (const [i, x] of [-0.45, 0.45].entries()) light(0.152, 0.172, 0.042, x, 0.36, 0.41, i)
    light(0.042, 0.172, 0.152, 0.75, 0.36, 0, 2)
  }, (g, t, ch) => {
    const k = smooth(0, 1, ch[5])
    g.visible = k < 0.97
    g.position.set(px, 0.02 + k * 1.5, pz)
    g.rotation.y = TURN
    g.scale.setScalar(Math.max(0.001, 1 - smooth(0.3, 0.97, k)))
  })

  // водоводы от плотины к турбинам и бегущая по ним вода
  UNITS.forEach((x, n) => {
    const end = put(x, 0.235, -0.36), wx = end.x - 0.02
    const top = V(wx, 0.86, damZ(wx) + 0.2)
    const pts = [top, V(wx, 0.8, damZ(wx) + 0.4), V(lerp(wx, end.x, 0.7), 0.42, lerp(top.z, end.z, 0.72)), end]
    m.morph(1, 'grow', { at: top.toArray(), phase: n * 0.12 }, () => {
      taper(m, pts, 0.064, 0.064, '#7fa6c4', { id: 57, n: 28, sides: 12, vary: 0.05 })
      const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.4)
      for (const u of [0.05, 0.34, 0.66, 0.94]) {
        const p = curve.getPointAt(u), d = curve.getTangentAt(u)
        m.add(new THREE.TorusGeometry(0.068, 0.014, 6, 20).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), d)).translate(p.x, p.y, p.z), '#46647c', { id: 58 })
      }
    })
    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.4)
    for (let i = 0; i < 3; i++) {
      ctx.mover((sub) => sub.add(new THREE.TorusGeometry(0.071, 0.016, 6, 20), '#8ff0ff', { id: 59, mat: 'emit' }), (g, t, ch) => {
        const u = (t * 0.55 + i / 3 + n * 0.13) % 1
        g.visible = ch[1] > 0.9 && ch[2] < 0.5
        g.position.copy(curve.getPointAt(u))
        g.quaternion.setFromUnitVectors(V(0, 0, 1), curve.getTangentAt(u))
        g.scale.setScalar(Math.max(0.001, smooth(0, 0.08, u) * smooth(1, 0.9, u)))
      }, { ao: false })
    }
  })

  // отработавшая вода уходит по лотку обратно в реку
  const a = put(-0.75, 0.1, 0.2)
  m.morph(1, 'grow', { at: a.toArray(), phase: 0.55 }, () => {
    m.add(rod(V(a.x, 0.08, a.z - 0.11), V(0.86, -0.16, a.z + 0.03), 0.024, 6), '#a99e8a', { id: 60 })
    m.add(rod(V(a.x, 0.08, a.z + 0.11), V(0.86, -0.16, a.z + 0.25), 0.024, 6), '#a99e8a', { id: 60 })
    sheet(m, [[a.x, 0.085, a.z - 0.09], [a.x, 0.085, a.z + 0.09]], [[0.82, -0.2, a.z + 0.05], [0.82, -0.2, a.z + 0.23]], 1, 0.35, 4)
    spray(m, rng(77), 34, (q) => [0.7 + q() * 0.22, -0.42 + q() * 0.08, a.z + 0.02 + q() * 0.3], 0.05)
  })
  // инженер сверяет показания
  hand(m, ctx, { x: 1.2, y: 0.03, z: 1.5, ry: 0.85, s: 1.08 }, { phase: 0.4, vest: '#2f9a6a', hat: '#f4f1e8', tool: TOOL.paper, angle: (t) => 0.06 + Math.sin(t * 1.1) * 0.05 })
}

// ── зияны: дома в воде и рыба на мели ──────────────────────────────────────────
function harm(m, ctx, { ground, axis, damZ, top, DOWN }) {
  // человек на крыше затопленного дома машет руками
  const roof = { x: 2.9, y: 1.18, z: -2.64, ry: -Math.PI / 2 - 0.3, s: 0.92 }
  hand(m, ctx, roof, { ch: 2, phase: 0.55, vest: '#e8c21c', hat: '#d8483a', angle: (t) => 2.05 + Math.sin(t * 6) * 0.35 })
  // лодка увозит людей и пожитки
  ctx.mover((s) => {
    s.add(prism([[-0.46, 0.13], [0.54, 0.13], [0.36, -0.04], [-0.38, -0.04]], 0.34, 0.035), '#8a5a2e', lit(61))
    s.add(box(0.2, 0.17, 0.22, 0.02, 0.2, 0, 0.025), '#c0432f', lit(62))
    s.add(box(0.14, 0.12, 0.16, 0.06, 0.34, 0, 0.02), '#e8d9b0', lit(63))
    s.add(ball(0.09, 0.28, 0.2, 0.03, 1, 0.85, 1), '#d8caa4', lit(63))
    s.at(-0.28, 0.09, 0, { s: 0.74 }, () => worker(s, { vest: '#3d6fb0', hat: '#7a4a24' }))
    s.add(rod(V(-0.2, 0.36, 0.1), V(-0.62, -0.02, 0.36), 0.014, 6), '#b07c45', lit(64))
  }, (g, t, ch) => {
    const k = smooth(0.55, 0.9, ch[2])
    g.visible = k > 0.01
    g.position.set(1.7 + Math.sin(t * 0.24) * 0.32, top + 0.045 + Math.sin(t * 1.9) * 0.014, -2.14 + Math.cos(t * 0.24) * 0.1)
    g.rotation.set(Math.sin(t * 1.6) * 0.05, 0.3 + Math.sin(t * 0.24) * 0.2, 0, 'YXZ')
    g.scale.setScalar(Math.max(0.001, k))
  })
  // всё, что смыло
  ;[[2.62, -1.7, 0], [3.35, -1.55, 1], [2.35, -2.75, 2], [0.9, -1.9, 3]].forEach(([x, z, n]) => {
    ctx.mover((s) => {
      if (n === 1) s.add(cyl(0.09, 0.09, 0.2, 0, 0, 0, 14).rotateZ(1.45), '#9a6a38', lit(65))
      else for (let i = 0; i < 3; i++) s.add(box(0.34 - i * 0.05, 0.03, 0.062, i * 0.04, 0, i * 0.082 - 0.08, 0.008), i % 2 ? '#c79558' : '#a9763e', lit(65))
    }, (g, t, ch) => {
      const k = smooth(0.7, 1, ch[2])
      g.visible = k > 0.01
      g.position.set(x + Math.sin(t * 0.3 + n) * 0.1, top + 0.022 + Math.sin(t * 2 + n * 2) * 0.012, z + Math.cos(t * 0.23 + n) * 0.08)
      g.rotation.set(Math.sin(t * 1.4 + n) * 0.07, n * 1.3 + t * 0.07, 0, 'YXZ')
      g.scale.setScalar(Math.max(0.001, k))
    }, { ao: false })
  })
  // рыба бьётся на обнажившемся дне, дно трескается
  const q = rng(907)
  ;[[1, 1.3], [-1, 1.62], [1, 2.05], [-1, 2.45], [1, 2.7], [-1, 3.3], [1, 3.5]].forEach(([side, z], n) => {
    const x = axis(z) + side * 0.99
    const y = Math.max(ground(x, z), DOWN - 0.2) + 0.065
    const heading = q() * TAU
    ctx.mover((s) => fish(s, ['#d9a05a', '#c98a8a', '#d8b86a'][n % 3], { s: 0.86, stripe: '#e8e0cc' }), (g, t, ch) => {
      const burst = Math.max(0, Math.sin(t * 1.5 + n * 2.3)) ** 3
      g.visible = ch[2] > 0.6
      g.position.set(x, y + burst * Math.abs(Math.sin(t * 17 + n)) * 0.13, z)
      g.rotation.set(Math.PI / 2 + Math.sin(t * 19 + n) * burst * 0.6, heading + Math.sin(t * 11) * burst * 0.4, 0, 'YXZ')
      g.scale.setScalar(Math.max(0.001, smooth(0.6, 1, ch[2])))
    }, { ao: false })
  })
  for (let i = 0; i < 30; i++) {
    const side = i % 2 ? 1 : -1
    let z = 0.9 + q() * 3.1, x = axis(z) + side * (0.9 + q() * 0.26), a = q() * TAU
    const start = [x, ground(x, z), z], path = []
    for (let k = 0; k < 4; k++) {
      path.push(V(x, Math.max(ground(x, z), DOWN - 0.22) + 0.018, z))
      a += (q() - 0.5) * 1.8
      x += Math.cos(a) * 0.085
      z += Math.sin(a) * 0.085
    }
    m.morph(2, 'grow', { at: start, phase: 0.35 + q() * 0.55 }, () => taper(m, path, 0.019, 0.004, '#2a1c10', { id: 66, n: 10, sides: 4, flatten: 0.5 }))
  }
  // рыбак стоит над пересохшей кромкой
  const fz = 2.9, fx = axis(fz) + 1.34
  hand(m, ctx, { x: fx, y: ground(fx, fz) - 0.02, z: fz, ry: Math.PI - 0.25, s: 1.16 }, { ch: 2, phase: 0.5, vest: '#7a6a4a', hat: '#c9b48a', tool: TOOL.angling, angle: (t) => -0.12 + Math.sin(t * 0.8) * 0.05 })
}

// ── ұтымды жол: за рыбоходом следят, а поле пьёт по капле ──────────────────────
function care(m, ctx, { ground, DOWN }) {
  const on = (x, z) => ground(x, z) - 0.02
  // ихтиолог считает рыбу у лестницы
  hand(m, ctx, { x: -2.28, y: on(-2.28, 0.28), z: 0.28, ry: 0.12, s: 1.16 }, { ch: 3, phase: 0.4, vest: '#2f9a6a', hat: '#f4f1e8', tool: TOOL.paper, angle: (t) => 0.08 + Math.sin(t * 1.3) * 0.06 })
  // щит с рыбой
  const sx = -2.78, sz = 0.72, sy = on(sx, sz)
  m.morph(3, 'grow', { at: [sx, sy, sz], phase: 0.3 }, () => m.at(sx, sy, sz, { ry: 0.28 }, () => {
    for (const x of [-0.2, 0.2]) m.add(box(0.04, 0.42, 0.04, x, 0.2, 0), '#7a5532', { id: 61 })
    m.add(box(0.56, 0.32, 0.04, 0, 0.5, 0, 0.012), '#1f6fa8', lit(62))
    m.at(0.02, 0.5, 0.04, {}, () => fish(m, '#ffb12e', { s: 0.92 }))
  }))
  // рыба прыгает из реки на нижнюю ступень
  for (let n = 0; n < 3; n++) {
    ctx.mover((s) => fish(s, ['#ff8a1e', '#ffd02e', '#f2452e'][n], { s: 0.9 }), (g, t, ch) => {
      const u = (t * 0.45 + n / 3) % 1
      g.visible = ch[3] > 0.75 && u < 0.72
      const k = u / 0.72
      g.position.set(lerp(-0.38 + n * 0.08, -0.9, k), lerp(DOWN - 0.12, DOWN + 0.1, k) + Math.sin(Math.PI * k) * 0.34, lerp(1.32 - n * 0.12, 0.82, k))
      g.rotation.set(0, Math.atan2(0.5, -0.52), Math.cos(Math.PI * k) * 0.8, 'YXZ')
      g.scale.setScalar(Math.max(0.001, smooth(0, 0.12, k) * smooth(1, 0.86, k)))
    }, { ao: false })
  }
  // капли срываются с трубок
  for (let row = 0; row < 6; row++) {
    const x = -2.3 + row * 0.205 + 0.08
    ctx.mover((s) => {
      for (let k = 0; k < 9; k++) s.add(ball(0.019, x, 0, 1.42 + k * 0.23, 1, 1.6, 1, 1), '#b5f0ff', { id: 59, mat: 'emit' })
    }, (g, t, ch) => {
      const u = (t * 1.25 + row * 0.37) % 1
      g.visible = ch[3] > 0.85
      g.position.y = 0.215 - u * u * 0.13
    }, { ao: false })
  }
  // крестьянин с тяпкой и вентиль
  const gx = -1.96, gz = 3.68
  hand(m, ctx, { x: gx, y: on(gx, gz), z: gz, ry: Math.PI / 2 - 0.2, s: 1.14 }, { ch: 3, phase: 0.45, vest: '#d9892a', hat: '#e8c86a', tool: TOOL.shovel, angle: (t) => -0.05 + Math.sin(t * 2) * 0.2 })
  const vx = -2.36, vz = 1.24, vy = on(vx, vz)
  m.morph(3, 'grow', { at: [vx, vy, vz], phase: 0.2 }, () => {
    m.add(cyl(0.045, 0.045, 0.34, vx, vy + 0.15, vz, 10), '#2f86b8', lit(63))
    m.add(rod(V(vx, 0.14, vz), V(-2.2, 0.14, 1.26), 0.022, 7), '#25272d', { id: 64 })
  })
  ctx.mover((s) => {
    s.add(new THREE.TorusGeometry(0.095, 0.017, 7, 26).rotateX(Math.PI / 2), '#e8392a', lit(65))
    for (let i = 0; i < 3; i++) s.add(box(0.19, 0.014, 0.014).rotateY((i / 3) * Math.PI), '#e8392a', lit(65))
  }, (g, t, ch) => {
    const k = smooth(0.5, 0.8, ch[3])
    g.visible = k > 0.01
    g.position.set(vx, vy + 0.345, vz)
    g.rotation.y = Math.sin(t * 1.2) * 1.4
    g.scale.setScalar(Math.max(0.001, k))
  }, { ao: false })
}

export function waterworks(m, ctx, land) {
  station(m, ctx, land)
  harm(m, ctx, land)
  care(m, ctx, land)
}
