// Перемены на сцене: части объекта вырастают, падают, уезжают или перекрашиваются по каналам.
// В aMorph лежит опорная точка (или смещение, или новый цвет) и код: канал·10 + вид + фаза·0.9.
export const CHANNELS = 12
export const KIND = { grow: 0, vanish: 1, fall: 2, arrive: 3, depart: 4, paint: 5 }

export const MORPH_PARS = /* glsl */ `
attribute vec4 aMorph;
uniform float uCh[${CHANNELS}];
float morphAt() {
  int c = int(floor(aMorph.w / 10.0 + 0.0001));
  float ph = fract(aMorph.w) / 0.9;
  float t = clamp((uCh[c] - ph * 0.65) / 0.35, 0.0, 1.0);
  return t;
}
void morphIt(inout vec3 p, inout vec3 n) {
  if (aMorph.w < 9.5) return;
  float k = floor(mod(aMorph.w, 10.0) + 0.0001);
  if (k > 4.5) return;
  float t = morphAt(), e = t * t * (3.0 - 2.0 * t);
  vec3 q = aMorph.xyz;
  if (k < 0.5) {
    float u = t - 1.0;
    float s = t <= 0.0 ? 0.0 : 1.0 + 2.2 * u * u * u + 1.2 * u * u;
    p = q + (p - q) * s;
  } else if (k < 1.5) {
    p = q + (p - q) * (1.0 - e);
  } else if (k < 2.5) {
    float a = smoothstep(0.0, 0.74, t);
    a *= a * 1.52;
    float d = fract(sin(dot(q.xz, vec2(12.9898, 78.233))) * 43758.5453) * 6.2832;
    vec3 ax = vec3(cos(d), 0.0, sin(d));
    vec3 r = p - q;
    r = r * cos(a) + cross(ax, r) * sin(a) + ax * dot(ax, r) * (1.0 - cos(a));
    n = n * cos(a) + cross(ax, n) * sin(a) + ax * dot(ax, n) * (1.0 - cos(a));
    p = q + r * (1.0 - smoothstep(0.74, 1.0, t));
  } else if (k < 3.5) {
    p += q * (1.0 - e);
  } else {
    p += q * e;
  }
}
void morphColor(inout vec3 c) {
  if (aMorph.w < 9.5 || floor(mod(aMorph.w, 10.0) + 0.0001) < 4.5) return;
  float t = morphAt();
  c = mix(c, aMorph.xyz, t * t * (3.0 - 2.0 * t));
}`

export function patchVertex(sh, channels) {
  sh.uniforms.uCh = channels
  sh.vertexShader = sh.vertexShader
    .replace('#include <common>', `#include <common>\n${MORPH_PARS}`)
    .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n{ vec3 mp = position; morphIt(mp, objectNormal); }')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\n{ vec3 mn = vec3(0.0, 1.0, 0.0); morphIt(transformed, mn); }')
    .replace('#include <color_vertex>', '#include <color_vertex>\n#ifdef USE_COLOR\nmorphColor(vColor.rgb);\n#endif')
}

/** Часть, которой не видно в начале: растёт из точки или приезжает издалека. Тени неба она не бросает. */
export const hiddenAtStart = (code) => code >= 9.5 && [KIND.grow, KIND.arrive].includes(Math.floor((code % 10) + 0.0001))
