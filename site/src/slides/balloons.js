// Три воздушных шара для рефлексии «3-2-1».
import * as THREE from 'three'
import { noise, col, mix, V, box, cyl, rod } from './geo.js'
import { TAU, surface } from './shapes.js'
import { ball } from './props.js'

const PAINT = [['#d8483a', '#f7efd9'], ['#2b8fc0', '#f6c94c'], ['#3f8a46', '#f3a24a']]

const balloon = (which) => (m) => {
  const [a, b] = PAINT[which]
  // оболочка: тело вращения с долями
  const shape = (v) => {
    if (v < 0.62) return Math.sin((v / 0.62) * Math.PI * 0.5) * 2.55
    const k = (v - 0.62) / 0.38
    return 2.55 * Math.cos(k * Math.PI * 0.5) ** 0.85 * (1 - k * 0.2) + 0.5 * k
  }
  const TOP = 8.3, MOUTH = 2.55
  const gore = (a2) => 1 + Math.abs(Math.sin(a2 * 7)) * 0.055
  surface(m, 168, 60, (u, v) => {
    const q = u * TAU, rr = shape(v) * gore(q)
    return V(Math.cos(q) * rr, TOP - v * (TOP - MOUTH), Math.sin(q) * rr)
  }, (p) => {
    const q = (Math.atan2(p.z, p.x) / TAU + 1) % 1
    const stripe = Math.floor(q * 14) % 2 === 0
    const waist = p.y > 5.05 && p.y < 5.75
    return col(waist ? '#fbf6e6' : stripe ? a : b).multiplyScalar(0.95 + noise(q * 60, p.y * 5) * 0.1)
  }, { id: 40, mat: 'lit', out: (p) => V(p.x, p.y - 5.6, p.z) })
  m.add(new THREE.TorusGeometry(0.52, 0.08, 8, 32).rotateX(Math.PI / 2).translate(0, MOUTH, 0), '#7a4a2c', { id: 41 })
  m.add(ball(0.2, 0, TOP + 0.08, 0), a, { id: 42 })
  for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.add(rod(V(dx * 0.37, MOUTH, dz * 0.37), V(dx * 0.58, 1.0, dz * 0.58), 0.025, 5), '#6b4a2c', { id: 43 })
  m.add(cyl(0.11, 0.17, 0.3, 0, 1.85, 0, 10), '#ffb43a', { id: 44, mat: 'emit' })
  // корзина
  for (let k = 0; k < 5; k++) m.add(box(1.28 - k * 0.025, 0.19, 1.28 - k * 0.025, 0, 0.12 + k * 0.19, 0, 0.07), k % 2 ? '#a8743f' : '#8a5a30', { id: 45 + (k % 2) })
  m.add(box(1.38, 0.09, 1.38, 0, 1.05, 0, 0.04), '#5f3b1f', { id: 47 })
  for (const [dx, dz, c] of [[-0.8, 0.2, '#c9a56a'], [0.8, -0.1, '#c9a56a']]) {
    m.add(rod(V(dx * 0.78, 0.9, dz), V(dx, 0.55, dz), 0.012, 4), '#6b4a2c', { id: 43 })
    m.add(ball(0.17, dx, 0.42, dz, 0.85, 1.15, 0.85), c, { id: 48 })
  }
  return { foot: [2.9, 2.9, 0], float: 0.34, low: -0.2, high: 8.8 }
}

export const balloon3 = balloon(0)
export const balloon2 = balloon(1)
export const balloon1 = balloon(2)
