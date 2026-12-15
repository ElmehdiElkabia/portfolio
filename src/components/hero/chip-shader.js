// Glass chip — a raymarched, fictional three-layer module (frosted glass lid, a dark die with
// light guides, a glass substrate with gold pads) lit by strip lights in a black studio.
// Grammar from the "Glass Product Render" style: dark field, strip reflections, rim dispersion,
// light travelling inside, an exploded view that snaps shut. No real product silhouette.

export const VERT = `#version 300 es
in vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

export const FRAG = `#version 300 es
precision highp float;
out vec4 outColor;

uniform vec2  u_res;
uniform float u_time;
uniform float u_yaw;
uniform float u_pitch;
uniform float u_explode;
uniform vec3  u_accent;

#define MAX_STEPS 72
#define MAX_DIST 12.0
#define EPS 0.0015

float sdRoundBox(vec3 p, vec3 b, float r) {
  vec3 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

mat3 rotY(float a) { float c = cos(a), s = sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }

float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }

// Layer offsets (exploded along Y).
float lidY()  { return 0.17 + u_explode * 0.62; }
float dieY()  { return 0.0; }
float subY()  { return -0.15 - u_explode * 0.48; }

// Returns (distance, material). 1 = lid glass, 2 = die, 3 = substrate glass.
vec2 mapScene(vec3 p, bool skipLid) {
  vec2 res = vec2(1e5, 0.0);
  if (!skipLid) {
    float dl = sdRoundBox(p - vec3(0., lidY(), 0.), vec3(0.78, 0.07, 0.78), 0.06);
    res = vec2(dl, 1.0);
  }
  float dd = sdRoundBox(p - vec3(0., dieY(), 0.), vec3(0.56, 0.045, 0.56), 0.02);
  if (dd < res.x) res = vec2(dd, 2.0);
  float ds = sdRoundBox(p - vec3(0., subY(), 0.), vec3(0.95, 0.05, 0.95), 0.04);
  if (ds < res.x) res = vec2(ds, 3.0);
  return res;
}

vec3 calcNormal(vec3 p, bool skipLid) {
  vec2 e = vec2(1.0, -1.0) * 0.0008;
  return normalize(
    e.xyy * mapScene(p + e.xyy, skipLid).x +
    e.yyx * mapScene(p + e.yyx, skipLid).x +
    e.yxy * mapScene(p + e.yxy, skipLid).x +
    e.xxx * mapScene(p + e.xxx, skipLid).x);
}

vec2 march(vec3 ro, vec3 rd, bool skipLid) {
  float t = 0.0;
  for (int i = 0; i < MAX_STEPS; i++) {
    vec2 h = mapScene(ro + rd * t, skipLid);
    if (h.x < EPS) return vec2(t, h.y);
    t += h.x;
    if (t > MAX_DIST) break;
  }
  return vec2(-1.0, 0.0);
}

// Strip-light studio, in world space: tall side strips, a wide far strip, a soft top box,
// and a sweep strip that travels across.
vec3 env(vec3 d) {
  vec3 c = vec3(0.012, 0.014, 0.02) + 0.03 * vec3(0.6, 0.7, 1.0) * smoothstep(-0.2, 1.0, d.y);
  float az = atan(d.x, -d.z);
  float strips = 0.0;
  strips += smoothstep(0.06, 0.0, abs(az - 1.9)) * smoothstep(-0.4, 0.2, d.y);
  strips += smoothstep(0.06, 0.0, abs(az + 1.9)) * smoothstep(-0.4, 0.2, d.y);
  strips += 0.5 * smoothstep(0.08, 0.0, abs(d.y - 0.12)) * smoothstep(1.6, 0.6, abs(az));
  strips += 0.7 * smoothstep(0.75, 0.97, d.y);
  float sweep = sin(u_time * 0.35) * 2.4;
  strips += 1.4 * smoothstep(0.09, 0.0, abs(az - sweep)) * smoothstep(-0.6, 0.4, d.y);
  return c + vec3(0.95, 0.97, 1.0) * strips;
}

// Light guides on the die: octilinear traces with comet pulses (Gaussian head, exponential tail).
vec3 dieEmission(vec2 q) {
  vec3 e = vec3(0.0);
  float lane = 0.11;
  // Horizontal lanes
  float k = floor(q.y / lane + 0.5);
  float dy = abs(q.y - k * lane);
  float line = smoothstep(0.009, 0.002, dy) * step(abs(k), 4.0);
  float speed = 0.25 + 0.25 * hash(k + 3.0);
  float head = fract(u_time * speed + hash(k)) * 1.6 - 0.8;
  float s = head - q.x;
  float pulse = (s > 0.0 ? exp(-s * 7.0) : exp(-s * s * 900.0));
  e += line * (0.05 + 1.6 * pulse) * u_accent;
  e += line * pulse * pulse * vec3(1.0, 0.9, 0.8) * 0.9;
  // Vertical lanes, offset
  float kx = floor(q.x / (lane * 2.0) + 0.5);
  float dx = abs(q.x - kx * lane * 2.0);
  float vline = smoothstep(0.008, 0.002, dx) * step(abs(kx), 2.0);
  float vhead = fract(u_time * 0.31 + hash(kx + 9.0)) * 1.6 - 0.8;
  float vs = vhead - q.y;
  float vp = (vs > 0.0 ? exp(-vs * 8.0) : exp(-vs * vs * 900.0));
  e += vline * (0.03 + 1.1 * vp) * u_accent * 0.8;
  // Core pad
  float core = smoothstep(0.13, 0.12, max(abs(q.x), abs(q.y)));
  float ring = core - smoothstep(0.11, 0.10, max(abs(q.x), abs(q.y)));
  e += ring * u_accent * (0.6 + 0.4 * sin(u_time * 1.4));
  return e;
}

vec3 shadeDie(vec3 p, vec3 n, vec3 rd) {
  vec3 base = vec3(0.025, 0.027, 0.032);
  vec3 r = reflect(rd, n);
  float fres = pow(1.0 - max(dot(-rd, n), 0.0), 5.0);
  vec3 col = base + env(r) * (0.04 + 0.5 * fres);
  if (n.y > 0.9) col += dieEmission(p.xz - vec2(0.0));
  return col;
}

vec3 shadeSubstrate(vec3 p, vec3 n, vec3 rd) {
  vec3 r = reflect(rd, n);
  float fres = 0.06 + 0.94 * pow(1.0 - max(dot(-rd, n), 0.0), 5.0);
  vec3 col = vec3(0.02, 0.022, 0.028) + env(r) * fres * 0.8;
  // Gold pads around the edge of the top face.
  if (n.y > 0.9) {
    vec2 q = p.xz;
    float edge = max(abs(q.x), abs(q.y));
    float band = smoothstep(0.92, 0.9, edge) * smoothstep(0.76, 0.78, edge);
    vec2 g = fract(q * 9.0) - 0.5;
    float pad = band * smoothstep(0.32, 0.28, max(abs(g.x), abs(g.y)));
    col = mix(col, vec3(0.85, 0.66, 0.32) * (0.25 + env(r).x * 0.9), pad);
  }
  return col;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;

  mat3 R = rotY(u_yaw) * rotX(u_pitch);
  vec3 ro = R * vec3(0.0, 0.0, 5.0);
  vec3 rd = R * normalize(vec3(uv, -1.9));

  // Background: dark field with a soft radial lift.
  vec3 bg = vec3(0.016, 0.018, 0.026) + 0.05 * vec3(0.5, 0.6, 0.9) * smoothstep(0.9, 0.0, length(uv - vec2(0.0, 0.25)));
  vec3 col = bg;

  vec2 h = march(ro, rd, false);
  if (h.x > 0.0) {
    vec3 p = ro + rd * h.x;
    vec3 n = calcNormal(p, false);

    if (h.y == 1.0) {
      // Frosted glass lid: reflection + rim dispersion + transmitted interior.
      float cosi = max(dot(-rd, n), 0.0);
      float fres = 0.04 + 0.96 * pow(1.0 - cosi, 5.0);
      vec3 refl = env(reflect(rd, n));
      // Slight lensing: bend the ray toward the normal, then look for what lies beneath.
      vec3 rd2 = normalize(refract(rd, n, 1.0 / 1.5) * 0.6 + rd * 0.4);
      vec2 h2 = march(p + rd2 * 0.02, rd2, true);
      vec3 trans = bg * 0.9;
      if (h2.x > 0.0) {
        vec3 p2 = p + rd2 * (0.02 + h2.x);
        vec3 n2 = calcNormal(p2, true);
        trans = h2.y == 2.0 ? shadeDie(p2, n2, rd2) : shadeSubstrate(p2, n2, rd2);
      }
      // Frost: lift and slightly milk the transmission.
      trans = trans * 0.85 + vec3(0.018, 0.02, 0.026);
      col = mix(trans, refl, fres);
      // Dispersion only at the thick rim.
      float rim = pow(1.0 - cosi, 3.0);
      col += rim * 0.35 * vec3(
        env(reflect(rd, normalize(n + vec3(0.03, 0.0, 0.0)))).x,
        env(reflect(rd, n)).y,
        env(reflect(rd, normalize(n - vec3(0.03, 0.0, 0.0)))).z);
    } else if (h.y == 2.0) {
      col = shadeDie(p, n, rd);
    } else {
      col = shadeSubstrate(p, n, rd);
    }
  } else {
    // Floor caustic: a soft accent ring under the object.
    if (rd.y < 0.0) {
      float t = (-0.62 - ro.y) / rd.y;
      vec2 fp = (ro + rd * t).xz;
      float r = length(fp);
      float ring = exp(-pow((r - 1.25 - 0.08 * sin(u_time * 0.8)) * 7.0, 2.0)) * 0.10;
      col += ring * u_accent * smoothstep(8.0, 2.0, t);
    }
  }

  // Tone map (neutral-ish) and vignette.
  col = col / (1.0 + col * 0.85);
  col *= 1.0 - 0.35 * dot(uv, uv);
  col = pow(col, vec3(0.4545));
  outColor = vec4(col, 1.0);
}
`;
