// Лист, над которым парят объекты: каждый — то карандашный контур, то «настоящий».
import * as THREE from 'three'
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js'
import { RING_GLSL } from './rings.js'
import { MORPH_PARS } from './morph.js'

export const COUNT = 10 // сколько объектов одновременно может быть на листе
const N = COUNT

const VERT = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }'
const pass = (fragmentShader, uniforms) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader, uniforms, depthTest: false, depthWrite: false })

const OCT = /* glsl */ `
vec3 octDecode(vec2 e) {
  vec3 n = vec3(e.xy, 1.0 - abs(e.x) - abs(e.y));
  if (n.z < 0.0) n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
  return normalize(n);
}`

/** Материал чертёжного прохода: нормаль и номер детали вместе с местом объекта на листе. */
export const gBuffer = (side, slot, channels) => new THREE.ShaderMaterial({
  side,
  uniforms: channels ? { uSlot: slot, uCh: channels } : { uSlot: slot },
  vertexShader: /* glsl */ `
    attribute float aId;
    uniform float uSlot;
    ${channels ? MORPH_PARS : ''}
    varying vec3 vN; varying float vId;
    void main() {
      vec3 p = position, n = normal;
      ${channels ? 'morphIt(p, n);' : ''}
      vN = normalize(normalMatrix * n);
      vId = uSlot * 100.0 + aId;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,
  fragmentShader: /* glsl */ `
    varying vec3 vN; varying float vId;
    void main() {
      vec3 n = normalize(vN) * (gl_FrontFacing ? 1.0 : -1.0);
      n /= abs(n.x) + abs(n.y) + abs(n.z);
      vec2 e = n.z >= 0.0 ? n.xy : (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
      gl_FragColor = vec4(e, floor(vId + 0.5), 1.0);
    }`,
})

const aoShader = /* glsl */ `
uniform sampler2D tG, tDepth; uniform mat4 uProj, uProjInv; uniform vec2 uRes; uniform float uRadius;
varying vec2 vUv;
${OCT}
vec3 viewPos(vec2 uv) {
  vec4 p = uProjInv * vec4(uv * 2.0 - 1.0, texture2D(tDepth, uv).x * 2.0 - 1.0, 1.0);
  return p.xyz / p.w;
}
void main() {
  if (texture2D(tDepth, vUv).x >= 0.99999) { gl_FragColor = vec4(1.0); return; }
  vec3 P = viewPos(vUv);
  vec3 n = octDecode(texture2D(tG, vUv).xy);
  float rpx = clamp(uRadius * uProj[1][1] * 0.5 * uRes.y / -P.z, 3.0, 90.0);
  float rot = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831853;
  float occ = 0.0;
  for (int i = 0; i < 18; i++) {
    float fi = float(i) + 0.5, a = fi * 2.3999632 + rot;
    vec3 v = viewPos(vUv + vec2(cos(a), sin(a)) * sqrt(fi / 18.0) * rpx / uRes) - P;
    float vv = dot(v, v);
    occ += max(0.0, dot(v, n) - 0.02) / (vv + 0.02) * max(0.0, 1.0 - vv / (uRadius * uRadius * 1.8));
  }
  gl_FragColor = vec4(vec3(clamp(1.0 - occ * uRadius * 0.95 / 18.0, 0.0, 1.0)), 1.0);
}`

const blurShader = /* glsl */ `
uniform sampler2D tAO, tDepth; uniform vec2 uTexel; uniform float uNear, uFar; varying vec2 vUv;
float linZ(float d) { float z = d * 2.0 - 1.0; return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear)); }
void main() {
  float zc = linZ(texture2D(tDepth, vUv).x), sum = 0.0, w = 0.0;
  for (int x = -2; x <= 2; x++) for (int y = -2; y <= 2; y++) {
    vec2 uv = vUv + vec2(float(x), float(y)) * uTexel;
    float k = exp(-abs(linZ(texture2D(tDepth, uv).x) - zc) * 3.0);
    sum += texture2D(tAO, uv).r * k; w += k;
  }
  gl_FragColor = vec4(vec3(sum / w), 1.0);
}`

const composite = /* glsl */ `
uniform sampler2D tG, tDepth, tReal, tAO;
uniform vec2 uRes;
uniform float uLine, uCss, uNear, uFar, uTime, uExposure;
uniform mat4 uProjInv, uViewInv;
uniform vec3 uCam;
uniform vec4 uSpot[${N}];   // x, z, поворот, —
uniform vec4 uBox[${N}];    // низ и верх объекта по высоте, —, —
uniform vec4 uFoot[${N}];   // полуоси следа, сдвиг центра вдоль объекта, —
uniform vec4 uState[${N}];  // оживление 0…1, —, место на экране по x, присутствие 0…1
uniform float uTable, uGrid;
uniform vec4 uFocus;  // прожектор крупного плана: центр и сила 0…1
uniform vec3 uFocusR; // его полуоси
varying vec2 vUv;
${OCT}
${RING_GLSL}
float linZ(float d) { float z = d * 2.0 - 1.0; return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear)); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float gridLine(float c, float w) {
  float fw = max(fwidth(c), 1e-5), d = abs(fract(c - 0.5) - 0.5);
  return 1.0 - smoothstep(w * fw * 0.5, w * fw * 0.5 + fw, d);
}
vec3 worldPos(vec2 uv, float d) {
  vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
  v /= v.w;
  return (uViewInv * v).xyz;
}
vec2 local(vec2 xz, vec4 s) {
  vec2 p = xz - s.xy;
  float c = cos(s.z), n = sin(s.z);
  return vec2(c * p.x - n * p.y, n * p.x + c * p.y);
}
// расстояние до овального следа объекта
float sdFoot(vec2 xz, int i, float grow) {
  vec2 q = local(xz, uSpot[i]) - vec2(uFoot[i].z, 0.0) + 1e-3, r = uFoot[i].xy + grow;
  float a = length(q / r), b = length(q / (r * r));
  return a * (a - 1.0) / max(b, 1e-6);
}
float frontY(int i, vec2 xz) {
  return mix(uBox[i].x - 0.4, uBox[i].y + 0.35, uState[i].x) + (noise(xz * 1.6 + uTime * 0.6) - 0.5) * 0.3;
}

// условные знаки пластов на боковой грани
float strataInk(float l, vec2 q) {
  if (l < 20.5) { vec2 c = fract(q * vec2(4.2, 4.6)) - 0.5; return (1.0 - smoothstep(0.06, 0.13, abs(c.x))) * step(abs(c.y), 0.3) * 0.62; }
  if (l < 21.5) { vec2 c = vec2(fract(q.x * 1.8 + step(0.5, fract(q.y * 2.0)) * 0.5), fract(q.y * 4.0)) - 0.5; return gridLine(q.y * 4.0, 1.0) * step(abs(c.x), 0.3) * 0.55; }
  if (l < 22.5) { vec2 c = fract(q * 4.0 + vec2(step(0.5, fract(q.y * 2.0)) * 0.5, 0.0)) - 0.5; return smoothstep(0.17, 0.08, length(c)) * 0.7; }
  if (l < 23.5) { float row = floor(q.y * 3.2); return max(gridLine(q.y * 3.2, 1.0), gridLine(q.x * 1.6 + mod(row, 2.0) * 0.5, 1.0)) * 0.46; }
  vec2 c = abs(fract(q * 2.6) - 0.5); return max((1.0 - smoothstep(0.03, 0.08, c.x)) * step(c.y, 0.22), (1.0 - smoothstep(0.03, 0.08, c.y)) * step(c.x, 0.22)) * 0.66;
}

float edgeAt(vec2 uv, float wc, vec3 nc, float idc) {
  vec2 dirs[4] = vec2[4](vec2(1.0, 0.0), vec2(0.0, 1.0), vec2(0.7071, 0.7071), vec2(0.7071, -0.7071));
  float e = 0.0;
  for (int k = 0; k < 4; k++) {
    vec2 off = dirs[k] * uLine / uRes;
    float wa = 1.0 / linZ(texture2D(tDepth, uv + off).x), wb = 1.0 / linZ(texture2D(tDepth, uv - off).x);
    vec4 ga = texture2D(tG, uv + off), gb = texture2D(tG, uv - off);
    e = max(e, smoothstep(0.0012, 0.003, abs(wa + wb - 2.0 * wc) / wc));
    e = max(e, smoothstep(0.2, 0.5, max(1.0 - dot(octDecode(ga.xy), nc), 1.0 - dot(octDecode(gb.xy), nc))) * 0.75);
    e = max(e, max(step(0.5, idc - ga.b), step(0.5, idc - gb.b)));
  }
  return clamp(e, 0.0, 1.0);
}

const mat3 ACES_IN = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777);
const mat3 ACES_OUT = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602);
vec3 aces(vec3 c) {
  vec3 v = ACES_IN * (c / 0.6);
  v = (v * (v + 0.0245786) - 0.000090537) / (v * (0.983729 * v + 0.4329510) + 0.238081);
  return clamp(ACES_OUT * v, 0.0, 1.0);
}
vec3 toSRGB(vec3 c) { return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }

void main() {
  float d = texture2D(tDepth, vUv).x;
  vec4 g = texture2D(tG, vUv);
  float id = floor(g.b + 0.5);
  vec3 P = worldPos(vUv, min(d, 0.99999));
  vec3 rd = normalize(worldPos(vUv, 0.5) - uCam);
  vec2 css = gl_FragCoord.xy / uCss;

  // какому объекту принадлежит точка
  int k = 0;
  if (id > 0.5) k = int(floor(id / 100.0));
  else {
    float best = 1e3;
    for (int i = 0; i < ${N}; i++) {
      float far = abs(vUv.x - uState[i].z) + (uState[i].w > 0.001 ? 0.0 : 10.0);
      if (far < best) { best = far; k = i; }
    }
  }
  float l = id - float(k) * 100.0;
  float alive = uState[k].x;

  // ── бумага: сетка стола и тени ──
  float fiber = noise(css * 0.85) * 0.55 + noise(css * 0.21) * 0.45;
  vec3 paper = vec3(0.953, 0.936, 0.898) - (fiber - 0.5) * 0.026;
  vec3 table = paper;
  if (rd.y < -0.01) {
    vec3 H = uCam + rd * ((uTable - uCam.y) / rd.y);
    float near = 1e3, shade = 0.0, glow = 0.0, rings = 0.0;
    vec3 ringTone = vec3(0.30, 0.47, 0.60);
    for (int i = 0; i < ${N}; i++) {
      float seen = uState[i].w;
      if (seen <= 0.001) continue;
      float sd = sdFoot(H.xz, i, -0.9);
      float shadow = sdFoot(H.xz - vec2(1.3, -0.9), i, -1.5);
      float a = uState[i].x;
      near = min(near, sd + (1.0 - seen) * 6.0);
      shade = max(shade, (1.0 - smoothstep(-2.6, 1.5, shadow)) * mix(0.08, 0.25, a) * seen);
      // пунктирный след под объектом
      vec2 q = local(H.xz, uSpot[i]) - vec2(uFoot[i].z, 0.0);
      float line = 1.0 - smoothstep(0.022, 0.022 + fwidth(sd) * 1.6, abs(sd - 0.5));
      float dash = step(0.44, fract(atan(q.y / uFoot[i].y, q.x / uFoot[i].x) * 8.9));
      float on = line * dash * 0.55 * seen * (1.0 - 0.8 * smoothstep(0.7, 1.0, a));
      if (on > rings) { rings = on; ringTone = mix(vec3(0.30, 0.47, 0.60), vec3(0.07, 0.62, 0.36), a); }
      if (a > 0.001 && a < 0.999) glow = max(glow, exp(-abs(sd - 0.5) / 0.35) * seen);
    }
    float fade = max(1.0 - smoothstep(0.4, 4.4, near), uGrid * (1.0 - smoothstep(4.0, 30.0, length(H.xz * vec2(0.62, 1.0)))));
    float g1 = max(gridLine(H.x, 0.7), gridLine(H.z, 0.7));
    table = mix(table, vec3(0.30, 0.47, 0.60), g1 * 0.13 * fade);
    table = mix(table, ringTone, rings);
    table *= mix(vec3(1.0), vec3(0.42, 0.40, 0.38), shade);
    table = mix(table, vec3(0.42, 1.0, 0.68), glow * 0.55);
  }
  vec3 col = table;

  vec4 rs = texture2D(tReal, vUv);
  vec3 real = table;
  if (rs.a > 0.002) {
    vec3 hdr = rs.rgb / rs.a;
    hdr *= mix(1.0, texture2D(tAO, vUv).r, 0.8);
    vec3 c = toSRGB(aces(hdr * uExposure));
    float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(vec3(lum), c, 1.12);
    c = mix(c, c * c * (3.0 - 2.0 * c), 0.2);
    real = mix(table, c, min(rs.a, 1.0));
  }

  float m = alive >= 0.999 ? 1.0 : 0.0;
  float front = 0.0;
  if (alive > 0.001 && alive < 0.999) {
    if (id > 0.5) {
      float fy = frontY(k, P.xz);
      m = smoothstep(fy + 0.025, fy - 0.025, P.y);
      front = exp(-abs(P.y - fy) / 0.085);
    } else m = smoothstep(0.3, 0.7, alive);
  }

  if (id > 0.5) {
    float ao = texture2D(tAO, vUv).r;
    vec3 nW = normalize((uViewInv * vec4(octDecode(g.xy), 0.0)).xyz);
    float ndl = max(dot(nW, normalize(vec3(-0.42, 0.78, 0.46))), 0.0);
    vec3 draw = paper + 0.018;
    draw -= (1.0 - ndl) * vec3(0.1, 0.098, 0.084);
    draw -= (1.0 - ao) * vec3(0.2, 0.2, 0.19);
    vec3 ink = vec3(0.115, 0.135, 0.165);
    float hatch = smoothstep(0.34, 0.06, ndl) * smoothstep(0.62, 0.92, abs(fract((css.x + css.y) / 4.4) - 0.5) * 2.0);
    draw = mix(draw, ink, hatch * 0.17);
    if (l < 1.5) {
      float steep = 1.0 - abs(nW.y);
      float minor = gridLine(P.y / 0.26, 0.8) * smoothstep(0.01, 0.06, steep) * (1.0 - smoothstep(0.2, 0.5, fwidth(P.y / 0.26)));
      draw = mix(draw, vec3(0.50, 0.33, 0.19), minor * 0.5);
    }
    if (l > 2.5 && l < 3.5) {
      draw = mix(draw, vec3(0.78, 0.87, 0.9), 0.85);
      draw = mix(draw, vec3(0.19, 0.44, 0.60), gridLine(P.z * 4.2 + sin(P.x * 3.4) * 0.22 + uTime * 0.25, 1.0) * 0.55);
    }
    if (l > 11.5 && l < 12.5) draw = mix(draw, vec3(0.19, 0.44, 0.60), gridLine((P.x + sin(P.y * 7.0) * 0.03) * 9.0, 0.9) * 0.4);
    vec2 own = local(P.xz, uSpot[k]);
    if (l > 24.5 && l < 25.5) {
      float ang = atan(own.y, own.x);
      draw = mix(draw * vec3(0.95, 0.9, 0.83), vec3(0.42, 0.28, 0.17), gridLine(ang * 17.0 + noise(vec2(P.y * 2.6, ang * 9.0)) * 1.3, 0.9) * 0.4);
    }
    if (l > 25.5 && l < 26.5) {
      float t = ringPhase(ringDist(own)) * 0.5;
      draw = mix(draw * vec3(1.0, 0.95, 0.86), vec3(0.50, 0.31, 0.15), gridLine(t, 0.9) * 0.62 * (1.0 - smoothstep(0.25, 0.55, fwidth(t))));
    }
    if (l > 26.5 && l < 27.5) draw = mix(draw, vec3(0.93, 0.83, 0.76), 0.4);
    if (l > 27.5 && l < 28.5) draw = mix(draw, vec3(0.78, 0.76, 0.93), 0.6);
    if (l > 28.5 && l < 29.5) {
      float t = P.y * 1.9 + sin(P.x * 1.7 + uTime * 0.5) * 0.3 + sin(P.z * 2.3) * 0.2;
      draw = mix(paper, vec3(0.76, 0.88, 0.92), 0.85) - (1.0 - ao) * 0.08;
      draw = mix(draw, vec3(0.19, 0.44, 0.60), gridLine(t, 0.9) * 0.3);
    }
    if (l > 19.5 && l < 24.5) {
      vec2 p = own;
      vec3 tone = l < 20.5 ? vec3(0.82, 0.71, 0.58) : l < 21.5 ? vec3(0.96, 0.85, 0.66) : l < 22.5 ? vec3(0.95, 0.77, 0.66) : l < 23.5 ? vec3(0.92, 0.89, 0.80) : vec3(0.83, 0.79, 0.82);
      draw = paper * tone - (1.0 - ao) * 0.12;
      draw = mix(draw, ink, strataInk(l, vec2(p.x + p.y * 0.58, P.y)));
    }
    vec2 wob = (vec2(noise(css * 0.07), noise(css * 0.07 + 31.0)) - 0.5) * uCss * 0.8 / uRes;
    float edge = edgeAt(vUv + wob, 1.0 / linZ(d), octDecode(g.xy), id);
    if (l > 1.5 && l < 2.5) edge *= 0.6;
    if (l > 9.5 && l < 10.5) edge *= 0.3;
    if (l > 59.5 && l < 60.5) edge *= 0.45;
    if (l < 1.5) edge *= 0.55;
    draw = mix(draw, ink, edge * 0.9);
    if (uFocus.w > 0.001) {
      // пятно сжимается к месту, пока подлетает камера; на кромке — тонкая зелёная черта
      float far = length((P - uFocus.xyz) / (uFocusR * mix(4.0, 1.0, uFocus.w))) + (noise(P.xy * 2.3 + P.z) - 0.5) * 0.05;
      float on = smoothstep(0.0, 0.2, uFocus.w), px = clamp(fwidth(far), 0.0005, 0.012);
      m *= mix(1.0, 1.0 - smoothstep(0.995, 1.025, far), on);
      col = mix(draw, real, m);
      col = mix(col, vec3(0.06, 0.52, 0.32), (1.0 - smoothstep(px * 0.7, px * 1.9, abs(far - 1.028))) * on * 0.75);
    } else col = mix(draw, real, m);
  } else {
    col = mix(table, real, m);
  }

  vec3 mint = vec3(0.30, 1.0, 0.63);
  col = mix(col, vec3(0.80, 1.0, 0.88), front * 0.92);
  col += mint * front * 0.22;

  // кольцо сканера вокруг оживающего объекта
  for (int i = 0; i < ${N}; i++) {
    float a = uState[i].x;
    if (a <= 0.001 || a >= 0.999 || uState[i].w <= 0.001) continue;
    float fy = mix(uBox[i].x - 0.4, uBox[i].y + 0.35, a);
    float t = (fy - uCam.y) / rd.y;
    if (t <= 0.0 || (id > 0.5 && t > distance(P, uCam))) continue;
    float sd = sdFoot((uCam + rd * t).xz, i, 0.36);
    float line = 1.0 - smoothstep(0.025, 0.025 + fwidth(sd) * 1.5, abs(sd));
    float ends = smoothstep(0.0, 0.06, a) * smoothstep(1.0, 0.9, a);
    col = mix(col, vec3(0.05, 0.72, 0.4), line * 0.85 * ends);
    col += mint * (exp(-abs(sd) / 0.16) * 0.3 + (1.0 - smoothstep(-0.1, 0.05, sd)) * 0.045) * ends;
  }

  vec2 q = vUv - 0.5;
  col *= 1.0 - smoothstep(0.45, 0.9, length(q)) * 0.09;
  col += (hash(gl_FragCoord.xy + fract(uTime) * 91.0) - 0.5) * 0.012;
  gl_FragColor = vec4(col, 1.0);
}`

export function createPipeline(renderer, scene, camera) {
  const quad = new FullScreenQuad()
  let T = null
  const ao = pass(aoShader, { tG: { value: null }, tDepth: { value: null }, uProj: { value: new THREE.Matrix4() }, uProjInv: { value: new THREE.Matrix4() }, uRes: { value: new THREE.Vector2() }, uRadius: { value: 0.42 } })
  const blur = pass(blurShader, { tAO: { value: null }, tDepth: { value: null }, uTexel: { value: new THREE.Vector2() }, uNear: { value: 1 }, uFar: { value: 100 } })
  const vec4s = () => ({ value: Array.from({ length: N }, () => new THREE.Vector4()) })
  const final = pass(composite, {
    tG: { value: null }, tDepth: { value: null }, tReal: { value: null }, tAO: { value: null }, uRes: { value: new THREE.Vector2() },
    uLine: { value: 1.2 }, uCss: { value: 1 }, uNear: { value: 1 }, uFar: { value: 100 }, uTime: { value: 0 }, uExposure: { value: 0.9 },
    uProjInv: { value: new THREE.Matrix4() }, uViewInv: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() },
    uSpot: vec4s(), uBox: vec4s(), uFoot: vec4s(), uState: vec4s(), uTable: { value: -9 }, uGrid: { value: 0 },
    uFocus: { value: new THREE.Vector4() }, uFocusR: { value: new THREE.Vector3(1, 1, 1) },
  })

  function setSize(w, h, css) {
    if (T) for (const t of T.all) t.dispose()
    const rt = (a, b, o = {}) => new THREE.WebGLRenderTarget(a, b, { depthBuffer: false, ...o })
    const g = rt(w, h, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: true })
    g.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType)
    const real = rt(w, h, { type: THREE.HalfFloatType, samples: 4, depthBuffer: true })
    const a = rt(w >> 1, h >> 1), b = rt(w >> 1, h >> 1)
    T = { g, real, a, b, w, h, all: [g, real, a, b] }
    final.uniforms.uCss.value = css
    final.uniforms.uLine.value = Math.max(0.9, css * 0.62)
  }

  const draw = (m, target) => {
    quad.material = m
    renderer.setRenderTarget(target)
    quad.render(renderer)
  }
  const swapped = []

  function render(time) {
    const { g, real, a, b, w, h } = T
    camera.updateMatrixWorld()
    renderer.setClearColor(0x000000, 0)
    renderer.shadowMap.needsUpdate = true
    renderer.setRenderTarget(real)
    renderer.render(scene, camera)

    // чертёжный проход: у каждой сетки на время подменяется материал; брызги и плёнки не чертятся
    swapped.length = 0
    scene.traverseVisible((o) => {
      if (!o.isMesh) return
      swapped.push(o, o.material)
      if (!o.userData.g) o.visible = false
      else o.material = o.userData.g
    })
    renderer.setRenderTarget(g)
    renderer.render(scene, camera)
    for (let i = 0; i < swapped.length; i += 2) {
      swapped[i].visible = true
      swapped[i].material = swapped[i + 1]
    }

    ao.uniforms.tG.value = g.texture
    ao.uniforms.tDepth.value = g.depthTexture
    ao.uniforms.uProj.value.copy(camera.projectionMatrix)
    ao.uniforms.uProjInv.value.copy(camera.projectionMatrixInverse)
    ao.uniforms.uRes.value.set(w, h)
    draw(ao, a)
    blur.uniforms.tAO.value = a.texture
    blur.uniforms.tDepth.value = g.depthTexture
    blur.uniforms.uTexel.value.set(1 / a.width, 1 / a.height)
    blur.uniforms.uNear.value = camera.near
    blur.uniforms.uFar.value = camera.far
    draw(blur, b)

    const u = final.uniforms
    u.tG.value = g.texture
    u.tDepth.value = g.depthTexture
    u.tReal.value = real.texture
    u.tAO.value = b.texture
    u.uRes.value.set(w, h)
    u.uTime.value = time
    u.uNear.value = camera.near
    u.uFar.value = camera.far
    u.uProjInv.value.copy(camera.projectionMatrixInverse)
    u.uViewInv.value.copy(camera.matrixWorld)
    u.uCam.value.copy(camera.position)
    draw(final, null)
  }

  const u = final.uniforms
  return { setSize, render, spot: u.uSpot.value, box: u.uBox.value, foot: u.uFoot.value, state: u.uState.value, table: u.uTable, grid: u.uGrid, focus: u.uFocus, focusR: u.uFocusR }
}
