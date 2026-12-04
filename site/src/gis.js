// ГАЖ: карта той же долины расслаивается на прозрачные листы и поднимается над землёй.
import * as THREE from 'three'
import { canvasTexture, rng } from './kit.js'
import { height, regionAt, riverCurve, downCurve, riverInfo, roads, FIELDS, PIT, DAM, LAKE, WATER, X0, X1, Z0, Z1 } from './world/terrain.js'

const W = 1020, H = 630
const u = (x) => ((x - X0) / (X1 - X0)) * W
const w = (z) => ((z - Z0) / (Z1 - Z0)) * H
const ink = '#1b2128'

function frame(g) {
  g.strokeStyle = ink
  g.lineWidth = 7
  g.strokeRect(4, 4, W - 8, H - 8)
}
function path(g, pts, color, width) {
  g.strokeStyle = color
  g.lineWidth = width
  g.lineCap = g.lineJoin = 'round'
  g.beginPath()
  pts.forEach((p, i) => (i ? g.lineTo(u(p.x), w(p.z)) : g.moveTo(u(p.x), w(p.z))))
  g.stroke()
}

// жер бедері: цвет по высоте и горизонтали
function relief(g) {
  const cw = 255, ch = 158
  const grid = []
  for (let j = 0; j <= ch; j++) {
    for (let i = 0; i <= cw; i++) grid.push(height(X0 + ((X1 - X0) * i) / cw, Z0 + ((Z1 - Z0) * j) / ch))
  }
  const at = (x, y) => {
    const fx = (x / W) * cw, fy = (y / H) * ch
    const i = Math.min(cw - 1, Math.floor(fx)), j = Math.min(ch - 1, Math.floor(fy))
    const a = fx - i, b = fy - j, k = j * (cw + 1) + i
    return grid[k] * (1 - a) * (1 - b) + grid[k + 1] * a * (1 - b) + grid[k + cw + 1] * (1 - a) * b + grid[k + cw + 2] * a * b
  }
  const stops = [[-5, [150, 120, 92]], [0, [170, 204, 150]], [1.4, [214, 222, 160]], [3, [232, 204, 140]], [5.5, [200, 154, 112]], [8, [168, 130, 112]], [10, [244, 244, 248]]]
  const img = g.createImageData(W, H)
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const h = at(x, y)
      let i = 1
      while (i < stops.length - 1 && h > stops[i][0]) i++
      const [h0, c0] = stops[i - 1], [h1, c1] = stops[i]
      const t = Math.max(0, Math.min(1, (h - h0) / (h1 - h0)))
      const band = (v) => Math.floor(v / 0.75)
      const line = band(h) !== band(at(Math.min(W - 1, x + 1.4), y)) || band(h) !== band(at(x, Math.min(H - 1, y + 1.4)))
      const o = (y * W + x) * 4
      for (let k = 0; k < 3; k++) img.data[o + k] = line ? [110, 74, 46][k] : c0[k] + (c1[k] - c0[k]) * t
      img.data[o + 3] = line ? 240 : 214
    }
  }
  g.putImageData(img, 0, 0)
  frame(g)
}

function paper(g) {
  g.fillStyle = 'rgba(244,240,232,0.62)'
  g.fillRect(0, 0, W, H)
}

function hydro(g) {
  paper(g)
  g.fillStyle = '#2a86b5'
  for (let y = 0; y < H; y += 3) {
    for (let x = 0; x < W; x += 3) {
      const wx = X0 + ((x + 1.5) / W) * (X1 - X0), wz = Z0 + ((y + 1.5) / H) * (Z1 - Z0)
      const below = (wx - DAM.x) * Math.sin(DAM.angle) + (wz - DAM.z) * Math.cos(DAM.angle)
      if (below < -0.18 && Math.hypot((wx - LAKE.x) / LAKE.rx, (wz - LAKE.z) / LAKE.rz) < 1.16 && height(wx, wz) < WATER) g.fillRect(x, y, 3, 3)
    }
  }
  path(g, riverCurve.getSpacedPoints(160), '#2a86b5', 24)
  path(g, downCurve.getSpacedPoints(10), '#2a86b5', 24)
  // притоки с гор
  for (const t of [[[-33, -11], [-28, -9.5], [-23, -10.5], [-19.6, -9.8]], [[-6, -15], [-10, -12], [-13, -8], [-16, -6]]]) {
    path(g, t.map(([x, z]) => ({ x, z })), '#4aa0c8', 8)
  }
  frame(g)
}

function green(g) {
  paper(g)
  const r = rng(12)
  for (let i = 0; i < 4200; i++) {
    const x = X0 + r() * (X1 - X0), z = Z0 + r() * (Z1 - Z0)
    const where = regionAt(x, z)
    if (where === 'forest' && height(x, z) < 6.4 && riverInfo(x, z).d > 1.6) {
      g.fillStyle = r() > 0.5 ? '#2f5c33' : '#46773a'
      g.beginPath()
      g.arc(u(x), w(z), 6 + r() * 5, 0, 7)
      g.fill()
    } else if (where === 'pasture' && i % 3 === 0) {
      g.strokeStyle = '#8a9a34'
      g.lineWidth = 2.6
      g.beginPath()
      g.moveTo(u(x) - 5, w(z) - 7); g.lineTo(u(x), w(z)); g.lineTo(u(x) + 5, w(z) - 7)
      g.stroke()
    }
  }
  const fill = { wheat: '#e0b445', gold: '#eac666', green: '#78a844', plow: '#9a6f4e' }
  for (const [x0, x1, z0, z1, , kind] of FIELDS) {
    g.fillStyle = fill[kind]
    g.fillRect(u(x0), w(z0), u(x1) - u(x0), w(z1) - w(z0))
    g.strokeStyle = ink
    g.lineWidth = 2.5
    g.strokeRect(u(x0), w(z0), u(x1) - u(x0), w(z1) - w(z0))
  }
  frame(g)
}

function infra(g) {
  paper(g)
  for (const road of roads) {
    const pts = road.getSpacedPoints(110).filter((p) => p.x > X0 && p.x < X1 && p.z > Z0 && p.z < Z1)
    path(g, pts, ink, 11)
    path(g, pts, '#f6c24a', 5)
  }
  const block = (x, z, bw, bd, color) => {
    g.fillStyle = color
    g.fillRect(u(x - bw / 2), w(z - bd / 2), u(x + bw / 2) - u(x - bw / 2), w(z + bd / 2) - w(z - bd / 2))
    g.strokeStyle = ink
    g.lineWidth = 2
    g.strokeRect(u(x - bw / 2), w(z - bd / 2), u(x + bw / 2) - u(x - bw / 2), w(z + bd / 2) - w(z - bd / 2))
  }
  for (const [x, z] of [[13.2, -8.4], [15.9, -8.5], [13.4, -11.4], [16.2, -11.6], [19.4, -9.2], [19.3, -12.4], [12.6, -14.8], [15.8, -14.9], [19.2, -15.8], [22.4, -15.4], [10.4, -12.4]]) block(x, z, 1.9, 1.3, '#d9603f')
  for (const [x, z] of [[11.6, -4.9], [13.4, -4.7], [15.4, -5.1], [19.6, -4.6], [22.9, -6.3], [9.7, -6.4], [10, -9.2], [24.4, -4.4], [-19.7, 5.5], [-17.6, 5.4], [-27.5, 5.5]]) block(x, z, 1.1, 0.9, '#e89a58')
  block(27.6, -10.4, 4.4, 2.7, '#8f3f34')
  block(3.9, 1.5, 1.7, 1.7, '#f8f1e2')
  block(7, -1.1, 1.4, 1.4, '#f8f1e2')
  g.strokeStyle = ink
  g.lineWidth = 3.5
  for (let k = 0; k < 5; k++) {
    g.beginPath()
    g.ellipse(u(PIT.x), w(PIT.z), (u(PIT.rx) - u(0)) * (1 - k * 0.19), (w(PIT.rz) - w(0)) * (1 - k * 0.19), 0, 0, 7)
    g.stroke()
  }
  path(g, [[-8.6, 1.9], [-5.6, -4.4], [1.2, -9.2], [8.6, -9.9]].map(([x, z]) => ({ x, z })), '#6b2f8a', 5)
  const dx = Math.cos(DAM.angle) * 4.8, dz = -Math.sin(DAM.angle) * 4.8
  path(g, [{ x: DAM.x - dx, z: DAM.z - dz }, { x: DAM.x + dx, z: DAM.z + dz }], ink, 17)
  g.lineWidth = 5
  for (const [x, z] of [[-1.2, -15.1], [3.7, -16.5], [8.3, -17.3]]) {
    for (let b = 0; b < 3; b++) {
      g.beginPath()
      g.moveTo(u(x), w(z))
      g.lineTo(u(x) + Math.cos(b * 2.094 - 1.57) * 24, w(z) + Math.sin(b * 2.094 - 1.57) * 24)
      g.stroke()
    }
  }
  frame(g)
}

export const GIS_Y = [11.5, 17, 22.5, 28]

export function createGis() {
  const scene = new THREE.Scene()
  let layers = null
  const t = [0, 0, 0, 0]
  function build() {
    layers = [relief, hydro, green, infra].map((paint, i) => {
      const map = canvasTexture(W, H, paint)
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(-Math.PI / 2),
        new THREE.MeshBasicMaterial({ map, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }),
      )
      m.renderOrder = i
      scene.add(m)
      return m
    })
  }
  let clock = 0
  return {
    scene,
    /** want — сколько листов должно быть поднято; возвращает, видно ли хоть что-то. */
    update(dt, want) {
      if (!layers) {
        if (!want) return false
        build()
      }
      clock = want ? clock + dt : 0
      let any = false
      layers.forEach((m, i) => {
        const up = want > i && clock > 0.5 + i * 0.42
        t[i] = Math.max(0, Math.min(1, t[i] + (up ? dt / 1.3 : -dt / 0.6)))
        const k = t[i] * t[i] * (3 - 2 * t[i])
        m.position.y = 2 + (GIS_Y[i] - 2) * k
        m.material.opacity = Math.min(1, t[i] * 2.4)
        m.visible = t[i] > 0.001
        any ||= m.visible
      })
      return any
    },
  }
}
