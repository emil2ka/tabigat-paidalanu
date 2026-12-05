// Спил пня: годовые кольца. Одна и та же формула рисует их и «вживую», и на чертеже.
import { RING_CENTER } from './stump.js'

export const RING_GLSL = /* glsl */ `
float rHash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float rNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(rHash(i), rHash(i + vec2(1, 0)), f.x), mix(rHash(i + vec2(0, 1)), rHash(i + vec2(1, 1)), f.x), f.y);
}
const vec2 RING_C = vec2(${RING_CENTER[0].toFixed(3)}, ${RING_CENTER[1].toFixed(3)});
float ringDist(vec2 xz) {
  vec2 p = xz - RING_C;
  float a = atan(p.y, p.x), len = length(p);
  return length(p * vec2(1.0, 1.07)) + (rNoise(vec2(cos(a), sin(a)) * 2.4 + 5.0) - 0.5) * 0.68 * smoothstep(0.1, 2.2, len) + (rNoise(xz * 1.35) - 0.5) * 0.14;
}
float ringPhase(float d) { return d * 3.0 + rNoise(vec2(d * 1.9, 0.7)) * 1.25; }`

const srgb = (hex) => {
  const n = parseInt(hex.slice(1), 16)
  const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return `vec3(${[16, 8, 0].map((s) => lin(((n >> s) & 255) / 255).toFixed(4)).join(', ')})`
}

export const RINGS = `
${RING_GLSL}
vec3 sawnWood(vec2 xz) {
  vec2 p = xz - RING_C;
  float len = length(p), a = atan(p.y, p.x);
  float d = ringDist(xz), t = ringPhase(d), f = fract(t);
  float late = smoothstep(0.45, 0.9, f) * (1.0 - smoothstep(0.92, 1.0, f));
  vec3 c = mix(${srgb('#eac78c')}, ${srgb('#a96e32')}, late * (0.55 + 0.45 * rNoise(vec2(floor(t), 3.0))));
  c = mix(c, c * ${srgb('#d9a57a')}, smoothstep(1.9, 0.3, d) * 0.85);
  c = mix(c, ${srgb('#f1d6a4')}, smoothstep(4.0, 4.9, length(xz)) * 0.45 * (1.0 - late));
  float crack = 0.0;
  for (int k = 0; k < 5; k++) {
    float at = float(k) * 1.31 + 0.55 + rHash(vec2(float(k), 2.0)) * 0.5;
    float off = abs(atan(sin(a - at), cos(a - at))) * len + (rNoise(vec2(len * 3.4, at * 7.0)) - 0.5) * 0.09;
    float reach = 1.1 + rHash(vec2(float(k), 9.0)) * 2.4;
    crack = max(crack, (1.0 - smoothstep(0.006, 0.012 + 0.03 * (1.0 - len / reach), off)) * step(len, reach) * smoothstep(0.02, 0.2, len));
  }
  c *= 0.9 + rNoise(vec2((xz.x * 0.82 + xz.y * 0.57) * 23.0, (xz.y * 0.82 - xz.x * 0.57) * 1.7)) * 0.2;
  return mix(c, ${srgb('#5a3820')}, crack * 0.9);
}`
