// Неравномерная сетка земли: в середине долины мелко, к горизонту всё крупнее.
// Одна и та же формула строит сетку, красит текстуры и ищет значки в шейдере.
const AX = 36, LX = 24
const AZ = 24, LB = 28.8, LF = 19.2
export const FAR = { x0: -185, x1: 185, z0: -215, z1: 92 }

export function tx(x) {
  const s = Math.abs(x) - AX
  if (s <= 0) return 0.5 + (x / AX) * 0.3
  const u = (0.2 * s) / (s + LX)
  return x > 0 ? 0.8 + u : 0.2 - u
}
export function xt(t) {
  if (t >= 0.2 && t <= 0.8) return ((t - 0.5) / 0.3) * AX
  const u = t > 0.8 ? (t - 0.8) / 0.2 : (0.2 - t) / 0.2
  const s = (LX * u) / (1 - u)
  return t > 0.8 ? AX + s : -AX - s
}
export function tz(z) {
  if (z < -AZ) { const s = -AZ - z; return 0.3 - (0.3 * s) / (s + LB) }
  if (z > AZ) { const s = z - AZ; return 0.8 + (0.2 * s) / (s + LF) }
  return 0.55 + (z / (2 * AZ)) * 0.5
}
export function zt(t) {
  if (t < 0.3) { const u = (0.3 - t) / 0.3; return -AZ - (LB * u) / (1 - u) }
  if (t > 0.8) { const u = (t - 0.8) / 0.2; return AZ + (LF * u) / (1 - u) }
  return (t - 0.55) * 4 * AZ
}

export const U0 = tx(FAR.x0), U1 = tx(FAR.x1), V0 = tz(FAR.z0), V1 = tz(FAR.z1)
export const mapU = (x) => (tx(x) - U0) / (U1 - U0)
export const mapV = (z) => (tz(z) - V0) / (V1 - V0)
export const mapX = (u) => xt(U0 + (U1 - U0) * u)
export const mapZ = (v) => zt(V0 + (V1 - V0) * v)

const f = (n) => n.toFixed(7)
export const MAP_GLSL = /* glsl */ `
float gridU(float x) {
  float s = abs(x) - ${AX}.0;
  float t = 0.5 + x / ${AX}.0 * 0.3;
  if (s > 0.0) { float u = 0.2 * s / (s + ${LX}.0); t = x > 0.0 ? 0.8 + u : 0.2 - u; }
  return (t - ${f(U0)}) / ${f(U1 - U0)};
}
float gridV(float z) {
  float t = 0.55 + z / ${2 * AZ}.0 * 0.5;
  if (z < -${AZ}.0) { float s = -${AZ}.0 - z; t = 0.3 - 0.3 * s / (s + ${LB}); }
  if (z > ${AZ}.0) { float s = z - ${AZ}.0; t = 0.8 + 0.2 * s / (s + ${LF}); }
  return (t - ${f(V0)}) / ${f(V1 - V0)};
}`
