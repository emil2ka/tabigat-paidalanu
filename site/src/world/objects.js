// Всё, что стоит на макете: плотина, карьер с техникой, поля, юрты и стада, лес, город, ветряки, ЛЭП.
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { Kit, tag, box, cyl, ball, bar, rod, rng, v } from '../kit.js'
import { steam } from '../atmosphere.js'
import { foamMaterial, waterMaterial } from '../materials.js'
import {
  height, regionAt, riverCurve, downCurve, riverInfo, riverLevel, riverLevelUp, fieldAt, pitK, roads, fbm,
  outside, farForest, farField,
  DAM, WATER, LAKE, PIT, X0, Z0, FOREST,
} from './terrain.js'

const lerp = THREE.MathUtils.lerp
const UP = new THREE.Vector3(0, 1, 0)

// копия геометрии-заготовки на месте: поворот, размер, сдвиг
function put(geo, x, y, z, ry = 0, s = 1, sy = s) {
  const g = geo.clone()
  g.scale(s, sy, s)
  g.rotateY(ry)
  return g.translate(x, y, z)
}
const group = (parent, x, y, z, ry = 0) => {
  const g = new THREE.Group()
  g.position.set(x, y, z)
  g.rotation.y = ry
  parent.add(g)
  return g
}

// ── вода ───────────────────────────────────────────────────────────────────────
export function water(scene) {
  const mat = waterMaterial()
  const add = (geo) => {
    tag(geo, 3)
    const m = new THREE.Mesh(geo, mat)
    m.receiveShadow = true
    scene.add(m)
    return m
  }
  const flat = (verts) => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3))
    const n = new Float32Array(verts.length)
    for (let i = 1; i < n.length; i += 3) n[i] = 1
    geo.setAttribute('normal', new THREE.BufferAttribute(n, 3))
    return geo
  }
  // водохранилище: клетки выше плотины, где земля ниже уровня
  const verts = []
  const c = 0.22
  const below = (x, z) => (x - DAM.x) * Math.sin(DAM.angle) + (z - DAM.z) * Math.cos(DAM.angle)
  for (let x = LAKE.x - LAKE.rx * 1.2; x < LAKE.x + LAKE.rx * 1.2; x += c) {
    for (let z = LAKE.z - LAKE.rz * 1.2; z < LAKE.z + LAKE.rz * 1.25; z += c) {
      const mx = x + c / 2, mz = z + c / 2
      if (below(mx, mz) > -0.18) continue
      if (Math.hypot((mx - LAKE.x) / LAKE.rx, (mz - LAKE.z) / LAKE.rz) > 1.16) continue
      if (height(mx, mz) > WATER + 0.12) continue
      verts.push(x, WATER, z, x, WATER, z + c, x + c, WATER, z, x + c, WATER, z, x, WATER, z + c, x + c, WATER, z + c)
    }
  }
  add(flat(verts))

  // река: лента по руслу
  const ribbon = (curve, s0, s1, width, level, steps) => {
    const out = []
    let prev = null
    for (let i = 0; i <= steps; i++) {
      const s = lerp(s0, s1, i / steps)
      const p = curve.getPointAt(s), t = curve.getTangentAt(s)
      const w = typeof width === 'function' ? width(s) : width
      const y = level(s)
      const a = [p.x - t.z * w, y, p.z + t.x * w], b = [p.x + t.z * w, y, p.z - t.x * w]
      if (prev) out.push(...prev[0], ...a, ...prev[1], ...prev[1], ...a, ...b)
      prev = [a, b]
    }
    return flat(out)
  }
  let sDam = 0.36
  for (let s = 0.2; s < 0.6; s += 0.004) {
    const p = riverCurve.getPointAt(s)
    if (below(p.x, p.z) > 0.7) { sDam = s; break }
  }
  add(ribbon(riverCurve, sDam, 1, (s) => 0.98 + fbm(s * 22, 3) * 0.34, riverLevel, 150))
  add(ribbon(downCurve, 0, 1, (s) => 1.14 + fbm(s * 30, 7) * 0.4 + s * 0.45, () => riverLevel(1), 170))
  add(ribbon(riverCurve, 0.0, 0.2, (s) => 0.2 + s * 1.9, (s) => Math.max(WATER - 0.02, riverLevelUp(s) - 0.12), 50))
  return { sDam, mat, ticks: [] }
}

// ── плотина и электростанция ───────────────────────────────────────────────────
export function dam(scene, M) {
  const g = group(scene, DAM.x, 0, DAM.z, DAM.angle)
  const top = WATER + 0.55, L = 9.6
  const wall = new Kit(g, 20)
  // тело плотины: трапеция в разрезе
  const shape = new THREE.Shape()
  shape.moveTo(-0.42, -0.9)
  shape.lineTo(1.5, -0.9)
  shape.lineTo(0.36, top)
  shape.lineTo(-0.42, top)
  const body = new THREE.ExtrudeGeometry(shape, { depth: L, bevelEnabled: false })
  body.rotateY(-Math.PI / 2).translate(L / 2, 0, 0)
  wall.add(body, M.concrete)
  wall.add(box(L + 0.2, 0.14, 0.98, 0, top + 0.07, -0.03), M.concreteDark)
  wall.add(box(L, 0.05, 0.5, 0, top + 0.17, -0.03), M.asphalt)
  for (const z of [-0.45, 0.4]) {
    wall.add(box(L, 0.04, 0.04, 0, top + 0.46, z), M.steel)
    for (let x = -L / 2 + 0.2; x <= L / 2; x += 0.6) wall.add(box(0.035, 0.32, 0.035, x, top + 0.3, z), M.steel)
  }
  // быки водосброса
  for (let i = 0; i <= 4; i++) {
    const x = -1.9 + i * 0.95
    wall.add(box(0.17, top + 0.75, 0.62, x, top / 2 - 0.2, 0.86), M.concreteDark)
    wall.add(box(0.17, 0.72, 0.34, x, top + 0.5, 0.3), M.concrete)
  }
  wall.add(box(4.1, 0.16, 0.3, 0, top + 0.9, 0.3), M.steelDark)
  for (let i = 0; i < 4; i++) wall.add(box(0.7, 0.5, 0.1, -1.43 + i * 0.95, top - 0.2, 0.52), M.red)
  wall.build()
  // потоки через водосброс
  for (let i = 0; i < 4; i++) {
    const f = new THREE.PlaneGeometry(0.74, 1, 4, 12)
    const p = f.attributes.position
    for (let k = 0; k < p.count; k++) {
      const t = 0.5 - p.getY(k)
      const y = lerp(top - 0.42, 0.42, t)
      p.setXYZ(k, -1.43 + i * 0.95 + p.getX(k) * (1 + t * 0.25), y, 0.62 + t * t * 0.55 + t * 0.55)
    }
    f.computeVertexNormals()
    const m = new THREE.Mesh(tag(f, 20), foamMaterial(2.4 + i * 0.12, 0.96))
    m.renderOrder = 3
    g.add(m)
  }
  // здание станции
  const house = new Kit(g, 21)
  house.add(box(2.5, 1.25, 1.35, 3.55, 1.1, 1.75), M.wallWhite)
  house.add(box(2.66, 0.14, 1.5, 3.55, 1.8, 1.75), M.roofBlue)
  for (let i = 0; i < 5; i++) house.add(box(0.26, 0.5, 0.05, 2.65 + i * 0.45, 1.18, 2.44), M.window)
  for (let i = 0; i < 3; i++) {
    house.add(cyl(0.17, 0.17, 0.34, 2.9 + i * 0.65, 2.04, 1.6, 12), M.steelDark)
    house.add(rod(v(2.9 + i * 0.65, 1.2, 1.1), v(2.9 + i * 0.65, top - 0.2, 0.2), 0.14), M.steel)
  }
  house.build()
  const spray = steam(scene, v(DAM.x + Math.sin(DAM.angle) * 1.9, 0.35, DAM.z + Math.cos(DAM.angle) * 1.9), { count: 14, rate: 0.2, size: 0.8, rise: 1.1, wind: [0.2, 0.2], opacity: 0.5, color: '#eef7fa' })
  return { ticks: [spray] }
}

// ── линии электропередачи ──────────────────────────────────────────────────────
export function powerLine(scene, M) {
  const pts = [[-8.6, 1.9], [-5.6, -4.4], [1.2, -9.2], [8.6, -9.9]]
  const kit = new Kit(scene, 22)
  const heads = pts.map(([x, z], i) => {
    const y = height(x, z)
    const next = pts[Math.min(pts.length - 1, i + 1)], prev = pts[Math.max(0, i - 1)]
    const yaw = Math.atan2(next[0] - prev[0], next[1] - prev[1])
    const H = 3.9
    const at = (sx, sy, sz) => v(sx, sy, sz).applyAxisAngle(UP, yaw).add(v(x, y, z))
    const legs = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
    const corner = (k, t) => at(legs[k][0] * lerp(0.55, 0.13, t), t * H, legs[k][1] * lerp(0.55, 0.13, t))
    for (let k = 0; k < 4; k++) {
      kit.add(bar(corner(k, 0), corner(k, 1), 0.07), M.steel)
      for (let s = 0; s < 3; s++) {
        kit.add(bar(corner(k, s / 3), corner((k + 1) % 4, (s + 1) / 3), 0.035), M.steel)
        kit.add(bar(corner(k, (s + 1) / 3), corner((k + 1) % 4, (s + 1) / 3), 0.035), M.steel)
      }
    }
    const arms = [H * 0.86, H]
    for (const ay of arms) kit.add(bar(at(-0.85, ay, 0), at(0.85, ay, 0), 0.07), M.steel)
    return [at(-0.82, arms[0], 0), at(0.82, arms[0], 0), at(0, H + 0.12, 0)]
  })
  for (let i = 0; i < heads.length - 1; i++) {
    for (let w = 0; w < 3; w++) {
      const a = heads[i][w], b = heads[i + 1][w]
      const mid = a.clone().lerp(b, 0.5)
      mid.y -= 0.65
      kit.add(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, mid, b), 22, 0.022, 4), M.wire, { noCast: true })
    }
  }
  kit.build()
}

// ── карьер ─────────────────────────────────────────────────────────────────────
const benchK = (n) => 1 - (0.8 * (n + 0.27)) / PIT.benches
function pitPoint(k, a) {
  // точка на уступе: уточняем радиус с учётом неровности края
  let r = k
  for (let i = 0; i < 4; i++) {
    const x = PIT.x + Math.cos(a) * PIT.rx * r, z = PIT.z + Math.sin(a) * PIT.rz * r
    r += (k - pitK(x, z)) * 0.8
  }
  const x = PIT.x + Math.cos(a) * PIT.rx * r, z = PIT.z + Math.sin(a) * PIT.rz * r
  return v(x, height(x, z), z)
}

function haulTruck(M, load) {
  const g = new THREE.Group()
  const k = new Kit(g, 31)
  k.add(box(0.62, 0.16, 1.4, 0, 0.34, 0), M.steelDark)
  const bed = new THREE.BoxGeometry(0.86, 0.46, 0.95)
  const p = bed.attributes.position
  for (let i = 0; i < p.count; i++) if (p.getY(i) < 0) p.setX(i, p.getX(i) * 0.68)
  bed.computeVertexNormals()
  k.add(bed.translate(0, 0.68, -0.23), M.yellow)
  if (load) k.add(new THREE.ConeGeometry(0.4, 0.34, 9).translate(0, 1.04, -0.23), M.coal)
  k.add(box(0.4, 0.4, 0.34, -0.2, 0.62, 0.52), M.yellow)
  k.add(box(0.34, 0.17, 0.03, -0.2, 0.71, 0.7), M.glassDark)
  k.add(box(0.7, 0.14, 0.08, 0, 0.36, 0.74), M.yellow)
  k.add(box(0.1, 0.07, 0.03, 0.22, 0.38, 0.79), M.lamp)
  for (const x of [-0.4, 0.4]) {
    for (const z of [-0.42, 0.46]) k.add(new THREE.CylinderGeometry(0.25, 0.25, 0.22, 14).rotateZ(Math.PI / 2).translate(x, 0.25, z), M.tyre)
  }
  k.build()
  g.scale.setScalar(0.95)
  return g
}

export function quarry(scene, M) {
  const trucks = [
    { k: 1.075, a: 3.4, speed: 0.05, load: true },
    { k: benchK(1), a: 1.2, speed: -0.075, load: true },
    { k: benchK(3), a: 4.4, speed: 0.1, load: false },
  ].map((t) => {
    const mesh = haulTruck(M, t.load)
    scene.add(mesh)
    // путь по уступу считаем один раз
    const path = Array.from({ length: 129 }, (_, i) => pitPoint(t.k, (i / 128) * Math.PI * 2))
    return { ...t, mesh, path }
  })
  const drive = (time) => {
    for (const t of trucks) {
      const u = (((t.a + time * t.speed) / (Math.PI * 2)) % 1 + 1) % 1 * 128
      const i = Math.floor(u), f = u - i
      const a = t.path[i], b = t.path[i + 1]
      t.mesh.position.lerpVectors(a, b, f)
      const dir = t.speed > 0 ? 1 : -1
      t.mesh.rotation.y = Math.atan2((b.x - a.x) * dir, (b.z - a.z) * dir)
    }
  }
  drive(0)

  // экскаватор на дне
  const fy = height(PIT.x - 0.5, PIT.z + 0.3)
  const ex = group(scene, PIT.x - 0.6, fy, PIT.z + 0.4, -0.7)
  ex.scale.setScalar(1.15)
  const base = new Kit(ex, 30)
  for (const x of [-0.42, 0.42]) base.add(box(0.26, 0.28, 1.3, x, 0.14, 0), M.tyre)
  base.build()
  const turn = group(ex, 0, 0.3, 0)
  const body = new Kit(turn, 30)
  body.add(box(0.95, 0.46, 0.95, 0, 0.23, -0.12), M.orange)
  body.add(box(0.36, 0.42, 0.4, -0.27, 0.66, 0.1), M.orange)
  body.add(box(0.3, 0.24, 0.03, -0.27, 0.7, 0.31), M.glassDark)
  body.add(bar(v(0.18, 0.4, 0.28), v(0.18, 1.45, 1.05), 0.15, 0.2), M.orange)
  body.add(bar(v(0.18, 1.45, 1.05), v(0.18, 0.46, 1.7), 0.12, 0.15), M.orange)
  const bucket = new THREE.CylinderGeometry(0.22, 0.22, 0.42, 10, 1, false, 0, Math.PI).rotateZ(Math.PI / 2)
  body.add(bucket.translate(0.18, 0.4, 1.75), M.steelDark)
  body.build()

  // отвал угля и конвейер наверх
  const kit = new Kit(scene, 32)
  const heap = (x, z, r, h, mat) => kit.add(new THREE.ConeGeometry(r, h, 16).translate(x, height(x, z) + h / 2 - 0.12, z), mat)
  heap(31.2, 1.7, 1.5, 1.35, M.coal)
  heap(29.5, 0.5, 1.0, 0.9, M.coal)
  heap(31.7, 18.8, 1.7, 1.2, M.dirt)
  heap(29.4, 19.4, 1.2, 0.8, M.dirt)
  for (let i = 0; i < 4; i++) heap(PIT.x + 0.9 + i * 0.35, PIT.z - 0.9 + (i % 2) * 0.4, 0.42, 0.4, M.coal)
  kit.build()
  const belt = new Kit(scene, 33)
  const a = v(PIT.x + 1.6, height(PIT.x + 1.6, PIT.z - 1) + 0.5, PIT.z - 1)
  const b = v(29.9, height(29.9, 1.4) + 1.75, 1.4)
  belt.add(bar(a, b, 0.42, 0.1), M.steelDark)
  belt.add(bar(a.clone().add(v(0, 0.08, 0)), b.clone().add(v(0, 0.08, 0)), 0.26, 0.05), M.coal)
  for (let i = 1; i < 7; i++) {
    const p = a.clone().lerp(b, i / 7)
    const g = height(p.x, p.z)
    if (p.y - g > 0.3) belt.add(rod(v(p.x, g - 0.1, p.z), p, 0.07, 6), M.steel)
  }
  belt.add(box(0.75, 0.5, 0.75, b.x, b.y + 0.12, b.z, 0.5), M.yellow)
  belt.build()
  return {
    ticks: [drive, (t) => (turn.rotation.y = Math.sin(t * 0.5) * 0.55)],
  }
}

// ── поля, комбайн, трактор, усадьба ────────────────────────────────────────────
export function farm(scene, M) {
  const combine = group(scene, 0, 0, 0)
  const c = new Kit(combine, 40)
  c.add(box(0.8, 0.55, 1.2, 0, 0.62, -0.1), M.green)
  c.add(box(0.68, 0.3, 0.55, 0, 1.02, -0.42), M.green)
  c.add(box(0.52, 0.42, 0.46, 0, 1.12, 0.22), M.glassDark)
  c.add(box(0.58, 0.07, 0.52, 0, 1.37, 0.22), M.yellow)
  c.add(box(1.75, 0.2, 0.36, 0, 0.25, 0.82), M.yellow)
  c.add(new THREE.CylinderGeometry(0.17, 0.17, 1.68, 8).rotateZ(Math.PI / 2).translate(0, 0.38, 1.04), M.red)
  c.add(bar(v(0.25, 1.05, -0.4), v(0.95, 1.38, -0.7), 0.1), M.green)
  for (const x of [-0.47, 0.47]) {
    c.add(new THREE.CylinderGeometry(0.34, 0.34, 0.2, 16).rotateZ(Math.PI / 2).translate(x, 0.34, 0.24), M.tyre)
    c.add(new THREE.CylinderGeometry(0.2, 0.2, 0.18, 12).rotateZ(Math.PI / 2).translate(x, 0.2, -0.56), M.tyre)
  }
  c.build()
  combine.scale.setScalar(1.12)
  const work = (t) => {
    const u = (t * 0.035) % 2
    const k = u < 1 ? u : 2 - u
    const x = lerp(-4.2, 0.9, k), z = 14.2
    combine.position.set(x, height(x, z), z)
    combine.rotation.y = u < 1 ? Math.PI / 2 : -Math.PI / 2
  }
  work(9)

  const tractor = group(scene, -27.6, height(-27.6, 16), 16, 1.4)
  const tr = new Kit(tractor, 41)
  tr.add(box(0.42, 0.32, 0.85, 0, 0.45, 0.06), M.red)
  tr.add(box(0.46, 0.4, 0.36, 0, 0.78, -0.2), M.glassDark)
  tr.add(box(0.52, 0.06, 0.42, 0, 1.01, -0.2), M.red)
  tr.add(cyl(0.035, 0.035, 0.34, 0.13, 0.76, 0.34, 6), M.steelDark)
  for (const x of [-0.3, 0.3]) {
    tr.add(new THREE.CylinderGeometry(0.33, 0.33, 0.15, 16).rotateZ(Math.PI / 2).translate(x, 0.33, -0.24), M.tyre)
    tr.add(new THREE.CylinderGeometry(0.19, 0.19, 0.12, 12).rotateZ(Math.PI / 2).translate(x, 0.19, 0.4), M.tyre)
  }
  tr.add(box(1.1, 0.08, 0.1, 0, 0.18, -0.86), M.steelDark)
  for (let i = -2; i <= 2; i++) tr.add(box(0.05, 0.22, 0.12, i * 0.24, 0.1, -0.9), M.steelDark)
  tr.build()

  // усадьба и элеватор
  const h = new Kit(scene, 42)
  const gable = (w, ht, d) => {
    const s = new THREE.Shape()
    s.moveTo(-w / 2, 0)
    s.lineTo(w / 2, 0)
    s.lineTo(0, ht)
    return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2)
  }
  const house = (x, z, w, ht, d, ry, wall, roof) => {
    const y = height(x, z)
    h.add(put(box(w, ht, d, 0, ht / 2, 0), x, y, z, ry), wall)
    h.add(put(gable(w * 1.16, w * 0.46, d * 1.1).translate(0, ht, 0), x, y, z, ry), roof)
    h.add(put(box(0.16, 0.22, 0.04, -w * 0.22, ht * 0.52, d / 2 + 0.01), x, y, z, ry), M.window)
    h.add(put(box(0.16, 0.22, 0.04, w * 0.22, ht * 0.52, d / 2 + 0.01), x, y, z, ry), M.window)
  }
  house(-19.7, 5.55, 1.15, 0.72, 1.0, 0.1, M.wallWhite, M.roofRed)
  house(-17.6, 5.4, 0.85, 0.6, 0.8, -0.15, M.wallOchre, M.roofDark)
  house(-27.5, 5.5, 2.0, 0.85, 1.05, 0.05, M.wallBrick, M.roofDark)
  for (const [x, z] of [[-30.4, 5.5], [-31.8, 5.6]]) {
    const y = height(x, z)
    h.add(cyl(0.55, 0.55, 1.9, x, y + 0.95, z, 18), M.steel)
    h.add(new THREE.ConeGeometry(0.62, 0.45, 18).translate(x, y + 2.12, z), M.steelDark)
  }
  h.build()

  const bales = new Kit(scene, 43)
  const r = rng(5)
  for (let i = 0; i < 22; i++) {
    const x = -23 + r() * 5.6, z = 13.6 + r() * 4.8
    bales.add(new THREE.CylinderGeometry(0.27, 0.27, 0.42, 12).rotateZ(Math.PI / 2).rotateY(r() * 0.5).translate(x, height(x, z) + 0.26, z), M.straw)
  }
  bales.build()
  return { ticks: [work] }
}

// ── юрты и стада ───────────────────────────────────────────────────────────────
export function pasture(scene, M) {
  const yurt = (x, z, s, ry) => {
    const g = group(scene, x, height(x, z) - 0.05, z, ry)
    g.scale.setScalar(s)
    const k = new Kit(g, 50)
    k.add(cyl(1.0, 1.04, 0.72, 0, 0.36, 0, 36), M.felt)
    k.add(new THREE.LatheGeometry([[1.1, 0], [0.98, 0.22], [0.72, 0.45], [0.4, 0.62], [0.2, 0.68]].map(([a, b]) => new THREE.Vector2(a, b)), 36).translate(0, 0.72, 0), M.feltShade)
    k.add(cyl(0.2, 0.22, 0.14, 0, 1.45, 0, 20), M.wood)
    k.add(cyl(1.055, 1.055, 0.15, 0, 0.66, 0, 36, true), M.ornament)
    k.add(cyl(1.062, 1.066, 0.06, 0, 0.18, 0, 36, true), M.ornament)
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2
      k.add(rod(v(Math.sin(a) * 1.09, 0.73, Math.cos(a) * 1.09), v(Math.sin(a) * 0.24, 1.4, Math.cos(a) * 0.24), 0.017, 4), M.ornament)
    }
    k.add(box(0.46, 0.62, 0.1, 0, 0.31, 1.02), M.door)
    k.add(box(0.58, 0.08, 0.14, 0, 0.66, 1.02), M.woodLight)
    k.build()
  }
  yurt(3.9, 1.5, 1.25, 0.45)
  yurt(7.0, -1.1, 0.98, -0.15)

  const merge = (list) => mergeGeometries(list.map((g) => (g.index ? g.toNonIndexed() : g)), false)
  const herd = (geo, mat, id, places) => {
    tag(geo, id)
    const m = new THREE.InstancedMesh(geo, mat, places.length)
    const d = new THREE.Object3D()
    places.forEach(([x, z, ry, s], i) => {
      d.position.set(x, height(x, z), z)
      d.rotation.y = ry
      d.scale.setScalar(s)
      d.updateMatrix()
      m.setMatrixAt(i, d.matrix)
    })
    m.castShadow = true
    m.receiveShadow = true
    scene.add(m)
  }
  const r = rng(19)
  const flock = []
  for (const [cx, cz, n, sp] of [[0.2, 5.4, 26, 2.1], [8.2, 4.4, 17, 1.6], [-2.8, 0.4, 12, 1.4]]) {
    for (let i = 0; i < n; i++) {
      const x = cx + (r() - 0.5) * sp * 2.4, z = cz + (r() - 0.5) * sp * 1.4
      if (riverInfo(x, z).d < 2) continue
      flock.push([x, z, 1.1 + (r() - 0.5) * 1.8, 0.86 + r() * 0.28])
    }
  }
  const wool = ball(0.2, 0, 0.27, 0, 10, 8)
  wool.scale(1, 1, 1.3)
  herd(wool, M.wool, 51, flock)
  herd(merge([
    ball(0.095, 0, 0.35, 0.3, 8, 6),
    ...[[-0.1, -0.15], [0.1, -0.15], [-0.1, 0.15], [0.1, 0.15]].map(([x, z]) => box(0.05, 0.17, 0.05, x, 0.08, z)),
  ]), M.sheepDark, 51, flock)

  const horses = [[-1.6, -3.6, 0.8, 1], [0.1, -4.3, 1.3, 1.08], [1.5, -3.3, 0.4, 0.94], [-0.4, -2.1, 2.5, 0.8], [9.6, 1.6, -1.2, 1], [10.6, 0.2, -0.8, 0.92]]
  const horse = merge([
    ball(0.25, 0, 0.62, 0, 12, 9).scale(0.85, 1, 1.65),
    bar(v(0, 0.68, 0.3), v(0, 1.05, 0.54), 0.15, 0.2),
    bar(v(0, 1.05, 0.5), v(0, 0.93, 0.82), 0.13, 0.15),
    ...[[-0.13, -0.28], [0.13, -0.28], [-0.13, 0.28], [0.13, 0.28]].map(([x, z]) => box(0.08, 0.56, 0.08, x, 0.28, z)),
  ])
  herd(horse, M.horse, 52, horses)
  herd(merge([bar(v(0, 0.78, 0.28), v(0, 1.14, 0.5), 0.05, 0.1), bar(v(0, 0.7, -0.4), v(0, 0.3, -0.56), 0.07)]), M.horseDark, 52, horses)

  // загон из жердей
  const k = new Kit(scene, 53)
  const ring = Array.from({ length: 25 }, (_, i) => {
    const a = (i / 24) * Math.PI * 1.72 + 0.5
    const x = 8.2 + Math.cos(a) * 2.7, z = 4.4 + Math.sin(a) * 2.1
    return v(x, height(x, z), z)
  })
  ring.forEach((p, i) => {
    k.add(box(0.09, 0.55, 0.09, p.x, p.y + 0.27, p.z), M.wood)
    if (!i) return
    const q = ring[i - 1]
    for (const y of [0.24, 0.45]) k.add(bar(v(q.x, q.y + y, q.z), v(p.x, p.y + y, p.z), 0.045), M.wood)
  })
  k.build()
}

// ── лес ────────────────────────────────────────────────────────────────────────
export function forest(scene, M) {
  const merge = (list) => mergeGeometries(list.map((g) => (g.index ? g.toNonIndexed() : g)), false)
  const spruce = merge([
    new THREE.ConeGeometry(0.34, 0.62, 8).translate(0, 0.52, 0),
    new THREE.ConeGeometry(0.27, 0.55, 8).translate(0, 0.84, 0),
    new THREE.ConeGeometry(0.18, 0.46, 8).translate(0, 1.14, 0),
  ])
  const trunk = cyl(0.045, 0.065, 0.3, 0, 0.13, 0, 6)
  const r = rng(101)
  const places = [], light = []
  const free = (x, z, h) => {
    if (riverInfo(x, z).d < 1.55) return false
    if (h < WATER + 0.18 && Math.hypot((x - LAKE.x) / LAKE.rx, (z - LAKE.z) / LAKE.rz) < 1.35) return false
    if (Math.hypot(x - DAM.x, z - DAM.z) < 5.2) return false
    if (fieldAt(x, z)) return false
    for (const road of roads) for (const p of road.getSpacedPoints(30)) if (Math.hypot(p.x - x, p.z - z) < 0.75) return false
    return true
  }
  let tries = 0
  while (places.length + light.length < 760 && tries++ < 16000) {
    const x = X0 + 0.5 + r() * 34, z = Z0 + 0.5 + r() * 26.5
    const h = height(x, z)
    const slope = Math.hypot(height(x + 0.2, z) - h, height(x, z + 0.2) - h) / 0.2
    if (h > 5.0 + r() * 0.7 || slope > 1.25) continue
    const inside = Math.hypot((x - FOREST.x) / FOREST.rx, (z - FOREST.z) / FOREST.rz) < 1.05
    const foothill = x < -3 && h > 1.75
    if (!inside && !foothill && r() > 0.018) continue
    if (fbm(x * 0.42 + 60, z * 0.42) < 0.42) continue
    // вырубка: пустое пятно у края леса
    if (Math.hypot(x + 21.8, (z - 1.9) * 1.25) < 2.5) continue
    if (!free(x, z, h)) continue
    ;(r() > 0.64 ? light : places).push([x, h - 0.06, z, r() * 6.28, 0.62 + r() * 0.62])
  }
  const plant = (geo, mat, list, id, tilt = 0) => {
    tag(geo, id)
    const m = new THREE.InstancedMesh(geo, mat, list.length)
    const d = new THREE.Object3D()
    list.forEach(([x, y, z, ry, s], i) => {
      d.position.set(x, y, z)
      d.rotation.set(0, ry, tilt)
      d.scale.setScalar(s)
      d.updateMatrix()
      m.setMatrixAt(i, d.matrix)
    })
    m.castShadow = true
    m.receiveShadow = true
    scene.add(m)
    return m
  }
  const trees = [
    [plant(spruce.clone(), M.spruce, places, 60), places],
    [plant(spruce.clone(), M.spruceLight, light, 60), light],
    [plant(trunk, M.trunk, [...places, ...light], 60), [...places, ...light]],
  ]

  // кусты вдоль реки и деревья по степи
  const bushes = [], gold = []
  let n = 0
  while (bushes.length + gold.length < 190 && n++ < 4000) {
    const s = r()
    const p = riverCurve.getPointAt(0.4 + r() * 0.58)
    const x = p.x + (r() < 0.5 ? -1 : 1) * (1.55 + s * 1.5), z = p.z + (r() - 0.5) * 1.6
    if (riverInfo(x, z).d < 1.45 || fieldAt(x, z)) continue
    ;(r() > 0.74 ? gold : bushes).push([x, height(x, z) + 0.12, z, r() * 6.28, 0.5 + r() * 0.75])
  }
  const crown = new THREE.IcosahedronGeometry(0.34, 1)
  const q = crown.attributes.position
  for (let i = 0; i < q.count; i++) {
    const k = 0.82 + ((Math.sin(q.getX(i) * 37 + q.getY(i) * 19 + q.getZ(i) * 29) + 1) / 2) * 0.36
    q.setXYZ(i, q.getX(i) * k, q.getY(i) * k, q.getZ(i) * k)
  }
  crown.computeVertexNormals()
  plant(crown.clone(), M.bush, bushes, 61)
  plant(crown.clone(), M.bushGold, gold, 61)

  // вырубка: пни и штабель брёвен
  const k = new Kit(scene, 62)
  for (let i = 0; i < 24; i++) {
    const a = r() * 6.28, d = Math.sqrt(r()) * 2.2
    const x = -21.8 + Math.cos(a) * d, z = 1.9 + Math.sin(a) * d * 0.8
    k.add(cyl(0.11, 0.14, 0.2, x, height(x, z) + 0.08, z, 9), M.woodLight)
  }
  const ly = height(-20.2, 3.5)
  for (const [dx, dy] of [[-0.42, 0], [-0.14, 0], [0.14, 0], [0.42, 0], [-0.28, 0.24], [0, 0.24], [0.28, 0.24], [-0.14, 0.48], [0.14, 0.48]]) {
    k.add(new THREE.CylinderGeometry(0.14, 0.14, 1.7, 10).rotateX(Math.PI / 2).translate(-20.2 + dx, ly + 0.15 + dy, 3.5), M.wood)
    for (const e of [-0.86, 0.86]) k.add(new THREE.CylinderGeometry(0.12, 0.12, 0.02, 10).rotateX(Math.PI / 2).translate(-20.2 + dx, ly + 0.15 + dy, 3.5 + e), M.woodLight)
  }
  k.build()
  return { trees }
}

// ── город и завод ──────────────────────────────────────────────────────────────
export function city(scene, M) {
  const k = new Kit(scene, 70)
  const r = rng(61)
  const block = (x, z, w, h, d, ry, wall, roof) => {
    const y = height(x, z) - 0.05
    k.add(put(box(w, h, d, 0, h / 2, 0), x, y, z, ry), wall)
    k.add(put(box(w + 0.08, 0.1, d + 0.08, 0, h + 0.03, 0), x, y, z, ry), roof)
    k.add(put(box(w * 0.3, 0.2, d * 0.35, w * 0.14, h + 0.16, 0), x, y, z, ry), M.concreteDark)
    const floors = Math.floor((h - 0.22) / 0.34)
    for (let f = 0; f < floors; f++) {
      for (const [len, depth, rot] of [[w, d, 0], [d, w, Math.PI / 2], [d, w, -Math.PI / 2]]) {
        const cols = Math.max(2, Math.round(len / 0.34))
        for (let c = 0; c < cols; c++) {
          const wx = -len / 2 + (c + 0.5) * (len / cols)
          const pane = box(0.15, 0.17, 0.03, wx, 0.32 + f * 0.34, depth / 2 + 0.006)
          pane.rotateY(rot)
          k.add(put(pane, x, y, z, ry), r() > 0.8 ? M.window : M.glassDark, { noCast: true })
        }
      }
    }
  }
  const walls = [M.wallWhite, M.wallOchre, M.wallBlue, M.wallWhite, M.wallBrick]
  ;[
    [13.2, -8.4, 2.1, 2.1, 1.0], [15.9, -8.5, 1.1, 3.2, 1.1], [13.4, -11.4, 1.2, 3.9, 1.2], [16.2, -11.6, 2.3, 2.3, 1.0],
    [19.4, -9.2, 1.9, 1.7, 1.0], [19.3, -12.4, 1.2, 4.7, 1.2], [12.6, -14.8, 2.2, 1.9, 1.0], [15.8, -14.9, 1.1, 3.4, 1.1],
    [19.2, -15.8, 2.4, 2.2, 1.0], [22.4, -15.4, 1.1, 2.9, 1.1], [10.4, -12.4, 1.0, 1.8, 1.0],
  ].forEach(([x, z, w, h, d], i) => block(x, z, w, h, d, (r() - 0.5) * 0.12, walls[i % walls.length], i % 3 ? M.roofDark : M.roofBlue))
  k.build()

  // частные дома у дороги
  const small = new Kit(scene, 71)
  const gable = (w, ht, d) => {
    const s = new THREE.Shape()
    s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, ht)
    return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2)
  }
  for (const [x, z] of [[11.6, -4.9], [13.4, -4.7], [15.4, -5.1], [19.6, -4.6], [22.9, -6.3], [9.7, -6.4], [10, -9.2], [24.4, -4.4]]) {
    const y = height(x, z) - 0.04, ry = (r() - 0.5) * 0.5
    small.add(put(box(0.86, 0.55, 0.76, 0, 0.27, 0), x, y, z, ry), r() > 0.5 ? M.wallWhite : M.wallOchre)
    small.add(put(gable(1.02, 0.4, 0.88).translate(0, 0.55, 0), x, y, z, ry), r() > 0.45 ? M.roofRed : M.roofBlue)
    small.add(put(box(0.15, 0.2, 0.03, 0.18, 0.28, 0.39), x, y, z, ry), M.window)
  }
  const green = mergeGeometries([new THREE.IcosahedronGeometry(0.34, 1).translate(0, 0.52, 0), cyl(0.05, 0.06, 0.4, 0, 0.18, 0, 6).toNonIndexed()], false)
  for (let i = 0; i < 70; i++) {
    const x = 9.5 + r() * 16, z = -17.5 + r() * 14
    if (regionAt(x, z) !== 'city') continue
    if ((x > 11 && x < 23.6 && z < -7.4 && z > -16.8 && r() < 0.62) || x > 23.4) continue
    small.add(put(green, x, height(x, z), z, r() * 6, 0.55 + r() * 0.35), M.bush)
  }
  small.build()

  // мечеть
  const my = height(17.4, -4.4) - 0.04
  const m = new Kit(scene, 72)
  m.add(box(1.9, 0.82, 1.35, 17.4, my + 0.41, -4.3), M.wallWhite)
  m.add(box(2.02, 0.1, 1.47, 17.4, my + 0.86, -4.3), M.gold)
  m.add(cyl(0.52, 0.52, 0.36, 17.4, my + 1.07, -4.3, 24), M.wallWhite)
  m.add(new THREE.SphereGeometry(0.56, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 1.15, 1).translate(17.4, my + 1.24, -4.3), M.dome)
  m.add(cyl(0.02, 0.02, 0.3, 17.4, my + 1.99, -4.3, 6), M.gold)
  m.add(ball(0.08, 17.4, my + 2.14, -4.3, 10, 8), M.gold)
  for (const x of [16.15, 18.65]) {
    m.add(cyl(0.12, 0.15, 2.2, x, my + 1.1, -3.8, 12), M.wallWhite)
    m.add(cyl(0.2, 0.2, 0.09, x, my + 1.9, -3.8, 12), M.gold)
    m.add(new THREE.ConeGeometry(0.16, 0.5, 12).translate(x, my + 2.46, -3.8), M.dome)
  }
  for (let i = -1; i <= 1; i++) m.add(box(0.24, 0.46, 0.03, 17.4 + i * 0.52, my + 0.3, -3.62), M.window)
  m.build()

  // завод с трубами
  const f = new Kit(scene, 73)
  const fy = height(27.6, -11) - 0.05
  f.add(box(4.2, 1.35, 2.5, 27.6, fy + 0.67, -10.4), M.wallBrick)
  for (let i = 0; i < 4; i++) {
    const s = new THREE.Shape()
    s.moveTo(0, 0); s.lineTo(1.0, 0); s.lineTo(1.0, 0.48)
    f.add(new THREE.ExtrudeGeometry(s, { depth: 2.5, bevelEnabled: false }).translate(25.55 + i * 1.03, fy + 1.35, -11.65), M.roofDark)
  }
  for (let i = 0; i < 7; i++) f.add(box(0.3, 0.42, 0.04, 25.9 + i * 0.56, fy + 0.72, -9.13), M.window)
  f.add(cyl(0.72, 0.72, 1.55, 31.1, fy + 0.77, -9.2, 22), M.steel)
  f.add(ball(0.72, 31.1, fy + 1.55, -9.2, 22, 10), M.steel)
  f.add(rod(v(29.6, fy + 1.1, -9.8), v(30.6, fy + 1.1, -9.3), 0.12), M.steel)
  f.build()
  const ch = new Kit(scene, 74)
  const smokes = [[26.6, -13.1, 5.4], [29.4, -13.4, 4.4]].map(([x, z, h]) => {
    const y = height(x, z) - 0.1
    const n = 6
    for (let i = 0; i < n; i++) {
      const a = lerp(0.36, 0.25, i / n), b = lerp(0.36, 0.25, (i + 1) / n)
      ch.add(cyl(b, a, h / n, x, y + (i + 0.5) * (h / n), z, 18), i % 2 ? M.white : M.red)
    }
    ch.add(cyl(0.29, 0.29, 0.14, x, y + h + 0.05, z, 18), M.steelDark)
    return steam(scene, v(x, y + h + 0.25, z), { count: 26, rate: 0.055, size: 0.85, rise: 4.6, wind: [2.2, -0.5], opacity: 0.5, color: '#cfc3c2' })
  })
  ch.build()
  return { ticks: smokes, smokes }
}

// ── ветряки на гряде ───────────────────────────────────────────────────────────
export function turbines(scene, M) {
  const ticks = [[-1.2, -15.1, 0.2], [3.7, -16.5, 1.4], [8.3, -17.3, 2.7]].map(([x, z, phase], i) => {
    const y = height(x, z) - 0.1
    const id = 80 + i
    const k = new Kit(scene, id)
    const H = 5.6
    k.add(cyl(0.11, 0.24, H, x, y + H / 2, z, 16), M.turbine)
    k.add(box(0.32, 0.3, 0.7, x, y + H + 0.08, z + 0.06), M.turbine)
    k.add(cyl(0.34, 0.4, 0.12, x, y + 0.08, z, 16), M.concrete)
    k.build()
    const hub = group(scene, x, y + H + 0.08, z + 0.46)
    const blades = new Kit(hub, id)
    blades.add(ball(0.15, 0, 0, 0, 14, 10), M.turbine)
    for (let b = 0; b < 3; b++) {
      const s = new THREE.Shape()
      s.moveTo(-0.07, 0.1); s.lineTo(0.17, 0.5); s.quadraticCurveTo(0.14, 1.6, 0.02, 2.75)
      s.lineTo(-0.04, 2.75); s.quadraticCurveTo(-0.1, 1.2, -0.07, 0.1)
      blades.add(new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: false }).rotateZ((b / 3) * Math.PI * 2), M.turbine)
    }
    blades.build()
    return (t) => (hub.rotation.z = -t * 0.9 - phase)
  })
  return { ticks }
}

// ── пейзаж за пределами долины: леса, сёла, опоры, прибрежные рощи ─────────────
export function farland(scene, M) {
  const merge = (list) => mergeGeometries(list.map((g) => (g.index ? g.toNonIndexed() : g)), false)
  const r = rng(303)
  const plant = (geo, mat, list, id) => {
    tag(geo, id)
    const m = new THREE.InstancedMesh(geo, mat, list.length)
    const d = new THREE.Object3D()
    list.forEach(([x, y, z, ry, s], i) => {
      d.position.set(x, y, z)
      d.rotation.set(0, ry, 0)
      d.scale.setScalar(s)
      d.updateMatrix()
      m.setMatrixAt(i, d.matrix)
    })
    m.receiveShadow = true
    m.frustumCulled = false
    scene.add(m)
    return m
  }
  // дальние ельники
  const woods = []
  let n = 0
  while (woods.length < 3200 && n++ < 90000) {
    const x = -105 + r() * 210, z = -92 + r() * 150
    const d = outside(x, z)
    if (d < 1.2 || d > 100 || farForest(x, z) < 0.57 || (z > 11 && Math.abs(x) < 54)) continue
    const h = height(x, z)
    if (h > 9.5 + r() * 3 || riverInfo(x, z).d < 2.4) continue
    if (Math.abs(height(x + 0.5, z) - h) + Math.abs(height(x, z + 0.5) - h) > 0.95) continue
    if (roads.slice(-3).some((road) => road.getSpacedPoints(40).some((p) => Math.hypot(p.x - x, p.z - z) < 1.3))) continue
    woods.push([x, h - 0.08, z, r() * 6.28, 0.7 + r() * 0.75])
  }
  const cone = merge([new THREE.ConeGeometry(0.34, 0.8, 6).translate(0, 0.62, 0), new THREE.ConeGeometry(0.22, 0.62, 6).translate(0, 1.05, 0)])
  plant(cone, M.spruce, woods, 90)

  // рощи по берегам ниже по течению и деревья у дорог
  const crown = new THREE.IcosahedronGeometry(0.36, 1)
  const q = crown.attributes.position
  for (let i = 0; i < q.count; i++) {
    const k = 0.82 + ((Math.sin(q.getX(i) * 37 + q.getY(i) * 19 + q.getZ(i) * 29) + 1) / 2) * 0.36
    q.setXYZ(i, q.getX(i) * k, q.getY(i) * k, q.getZ(i) * k)
  }
  crown.computeVertexNormals()
  const green = [], gold = []
  n = 0
  while (green.length + gold.length < 330 && n++ < 9000) {
    const p = downCurve.getPointAt(r())
    const x = p.x + (r() < 0.5 ? -1 : 1) * (1.8 + r() ** 2 * 5), z = p.z + (r() - 0.5) * 3
    if (riverInfo(x, z).d < 1.75 || outside(x, z) < 0.4) continue
    ;(r() > 0.72 ? gold : green).push([x, height(x, z) + 0.14, z, r() * 6.28, 0.55 + r() * 0.8])
  }
  for (const road of roads.slice(-3)) {
    for (let i = 3; i < 60; i++) {
      const p = road.getPointAt(i / 90), t = road.getTangentAt(i / 90)
      const side = i % 2 ? 1 : -1
      const x = p.x - t.z * side * 1.1, z = p.z + t.x * side * 1.1
      if (outside(x, z) < 1 || r() < 0.45 || riverInfo(x, z).d < 2) continue
      green.push([x, height(x, z) + 0.2, z, r() * 6.28, 0.7 + r() * 0.5])
    }
  }
  plant(crown.clone(), M.bush, green, 90)
  plant(crown.clone(), M.bushGold, gold, 90)

  // сёла
  const k = new Kit(scene, 91)
  const gable = (w, ht, d) => {
    const s = new THREE.Shape()
    s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, ht)
    return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2)
  }
  for (const [cx, cz, count, spread] of [[15.5, 29, 5, 3.4], [51, -26, 11, 6], [-52, 13, 9, 5.5], [41, 34, 6, 4], [63, -78, 12, 8], [-24, 33, 4, 3]]) {
    for (let i = 0; i < count; i++) {
      const x = cx + (r() - 0.5) * spread * 2, z = cz + (r() - 0.5) * spread * 1.4
      const h = height(x, z)
      if (h > 5 || riverInfo(x, z).d < 2.6 || roads.some((road) => road.getSpacedPoints(60).some((p) => Math.hypot(p.x - x, p.z - z) < 0.9))) continue
      const w = 0.8 + r() * 0.5, ry = (r() - 0.5) * 0.9, y = h - 0.05
      k.add(put(box(w, 0.55, 0.72, 0, 0.27, 0), x, y, z, ry), r() > 0.5 ? M.wallWhite : M.wallOchre)
      k.add(put(gable(w * 1.16, 0.4, 0.86).translate(0, 0.55, 0), x, y, z, ry), r() > 0.5 ? M.roofRed : r() > 0.5 ? M.roofBlue : M.roofDark)
      k.add(put(box(0.15, 0.2, 0.03, 0.18, 0.28, 0.37), x, y, z, ry), M.window, { noCast: true })
    }
  }
  k.build()

  // дальние опоры вдоль дороги в степь
  const line = new Kit(scene, 92)
  const road = roads[roads.length - 3]
  let prev = null
  for (let i = 0; i <= 11; i++) {
    const u = 0.16 + (i / 11) * 0.82
    const p = road.getPointAt(u), t = road.getTangentAt(u)
    const x = p.x - t.z * 3.2, z = p.z + t.x * 3.2
    const y = height(x, z) - 0.1
    const top = v(x, y + 3.3, z)
    line.add(rod(v(x - 0.35, y, z), top, 0.06, 5), M.steel, { noCast: true })
    line.add(rod(v(x + 0.35, y, z), top, 0.06, 5), M.steel, { noCast: true })
    line.add(box(1.3, 0.07, 0.07, x, y + 3.0, z), M.steel, { noCast: true })
    if (prev) for (const dx of [-0.62, 0.62]) line.add(bar(v(prev.x + dx, prev.y - 0.3, prev.z), v(top.x + dx, top.y - 0.3, top.z), 0.035), M.wire, { noCast: true })
    prev = top
  }
  line.build()

  // отара и тюки на переднем плане
  const flock = []
  for (let i = 0; i < 30; i++) {
    const x = 1.5 + (r() - 0.5) * 9, z = 28.5 + (r() - 0.5) * 6
    if (farField(x, z) && r() < 0.5) continue
    flock.push([x, height(x, z), z, r() * 6.28, 0.9 + r() * 0.3])
  }
  const wool = ball(0.2, 0, 0.27, 0, 10, 8)
  wool.scale(1, 1, 1.3)
  plant(wool, M.wool, flock, 90)
  plant(ball(0.095, 0, 0.35, 0.3, 8, 6), M.sheepDark, flock, 90)
  const bales = []
  for (let i = 0; i < 26; i++) {
    const x = -22 + r() * 12, z = 25 + r() * 9
    if (riverInfo(x, z).d < 2.4) continue
    bales.push([x, height(x, z) + 0.26, z, r() * 0.5, 1])
  }
  plant(new THREE.CylinderGeometry(0.27, 0.27, 0.42, 12).rotateZ(Math.PI / 2), M.straw, bales, 90)
}
