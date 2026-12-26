// The Jesúsbrot family BV(t) and the cubes that go with it. Not from Mandelbulb3D.
//
//   square    z = r + a·i + b·j,  z² = r² − a² − b² + 2r(a·i + b·j) + t·ab·(j − i)
//             t = 2 is the Jesúsbrot, t = 1 the Bristorbrot, t = 0 the plain Mandelbrot set spun around its axis.
//   cube      the product isn't associative, so (z·z)·z and z·(z·z) are two different sets.
//
// The family is by Alejandro Jesús Bermejo Valdés (arXiv:2610.12483), the Bristorbrot by Doug Bristor (1995).
// Rules after github.com/dougbristor/jesusbrot (codetree/blocks/bv_product, bristor_product and bristor_cube):
// MIT License, Copyright (c) 2026 Doug Bristor. Full text in LICENSE-jesusbrot.txt.
// Same record layout as mb3d-lib.js; the GLSL and the JavaScript must stay in step (tests/browser.py compares them).

const DIAL = def => ({ label: 'Dial t', min: -4, max: 4, def }), SIDE = { label: 'Bracket (0 left, 1 right)', min: 0, max: 1, def: 0, int: true };

// product of p and q, written out for each rule
const GLSL_CUBE = cross => `vec3 $_mul(vec3 p, vec3 q) {
  ${cross}
}
void $_run(inout float x, inout float y, inout float z, inout float w, inout M3It it) {
  vec3 p = vec3(x, y, z), s = $_mul(p, p), q = $F1$ > 0.5 ? $_mul(p, s) : $_mul(s, p);
  x = q.x + it.J1; y = q.y + it.J2; z = q.z + it.J3;
}`;
const cube = mul => v => {
  const t = v[0], right = v[1] > 0.5;
  return { run(S, it) { const p = [S.x, S.y, S.z], s = mul(p, p, t), q = right ? mul(p, s, t) : mul(s, p, t); S.x = q[0] + it.J1; S.y = q[1] + it.J2; S.z = q[2] + it.J3; } };
};

export const BROTS = [
// In Bermejo Valdés's own frame a number is three points on a string, p = (p1, p2, p3), and squaring is
// pₖ → pₖ² − E with E = (p3 − p1)²/4 + ((p2 − p1)² + (p3 − p2)²)/t². At t = 2 the three points are alike, which is the
// symmetry you see. Turned here so that the axis p1 = p2 = p3 points at the camera.
{ id: 'Jesusbrot', by: 'Alejandro Jesús Bermejo Valdés; code by Doug Bristor (MIT)', kind: 'formula', analytic: false, usesC: true, pow: 2, nf: 1, nm: 0,
  params: [{ label: 'Dial t', min: 0.5, max: 4, def: 2 }],
  glsl: `void $_run(inout float x, inout float y, inout float z, inout float w, inout M3It it) {
  float t = max($F0$, 0.3), u = x * 0.7071067811865476, v = y * 0.408248290463863, a = z * 0.5773502691896258;
  vec3 p = vec3(u + v + a, v - u + a, a - 2.0 * v);
  float c = p.z - p.x, d = p.y - p.x, e = p.z - p.y;
  p = p * p - (c * c * 0.25 + (d * d + e * e) / (t * t));
  x = (p.x - p.y) * 0.7071067811865476 + it.J1; y = (p.x + p.y - 2.0 * p.z) * 0.408248290463863 + it.J2; z = (p.x + p.y + p.z) * 0.5773502691896258 + it.J3;
}`,
  make: P => {
    const t = Math.max(P[0], 0.3), A = 0.7071067811865476, B = 0.408248290463863, C = 0.5773502691896258;
    return { f: [P[0]], m: [], run(S, it) {
      const u = S.x * A, v = S.y * B, a = S.z * C; let p = u + v + a, q = v - u + a, r = a - 2 * v;
      const E = (r - p) ** 2 * 0.25 + ((q - p) ** 2 + (r - q) ** 2) / (t * t); p = p * p - E; q = q * q - E; r = r * r - E;
      S.x = (p - q) * A + it.J1; S.y = (p + q - 2 * r) * B + it.J2; S.z = (p + q + r) * C + it.J3;
    } };
  },
},
{ id: 'Bristorbrot', by: 'Doug Bristor (MIT)', kind: 'formula', analytic: false, usesC: true, pow: 2, nf: 1, nm: 0,
  params: [DIAL(1)],
  glsl: `void $_run(inout float x, inout float y, inout float z, inout float w, inout M3It it) {
  float r = x, a = y, b = z, k = $F0$ * a * b;
  x = r * r - a * a - b * b + it.J1; y = 2.0 * r * a - k + it.J2; z = 2.0 * r * b + k + it.J3;
}`,
  make: v => ({ f: [v[0]], m: [], run(S, it) { const r = S.x, a = S.y, b = S.z, k = v[0] * a * b; S.x = r * r - a * a - b * b + it.J1; S.y = 2 * r * a - k + it.J2; S.z = 2 * r * b + k + it.J3; } }),
},
{ id: 'JesusbrotCube', by: 'Alejandro Jesús Bermejo Valdés; code by Doug Bristor (MIT)', kind: 'formula', analytic: false, usesC: true, pow: 3, nf: 2, nm: 0,
  params: [DIAL(2), SIDE],
  glsl: GLSL_CUBE('float k = $F0$ * p.z * q.y; return vec3(p.x * q.x - p.y * q.y - p.z * q.z, p.x * q.y + p.y * q.x - k, p.x * q.z + p.z * q.x + k);'),
  make: v => ({ f: [v[0], v[1]], m: [], ...cube((p, q, t) => { const k = t * p[2] * q[1]; return [p[0] * q[0] - p[1] * q[1] - p[2] * q[2], p[0] * q[1] + p[1] * q[0] - k, p[0] * q[2] + p[2] * q[0] + k]; })(v) }),
},
{ id: 'BristorbrotCube', by: 'Doug Bristor (MIT)', kind: 'formula', analytic: false, usesC: true, pow: 3, nf: 2, nm: 0,
  params: [{ label: 'Cross strength', min: -4, max: 4, def: 1 }, SIDE],
  glsl: GLSL_CUBE('return vec3(p.x * q.x - p.y * q.y - p.z * q.z, p.x * q.y + p.y * q.x - $F0$ * q.y * p.z, p.x * q.z + p.z * q.x + $F0$ * q.z * p.y);'),
  make: v => ({ f: [v[0], v[1]], m: [], ...cube((p, q, t) => [p[0] * q[0] - p[1] * q[1] - p[2] * q[2], p[0] * q[1] + p[1] * q[0] - t * q[1] * p[2], p[0] * q[2] + p[2] * q[0] + t * q[2] * p[1]])(v) }),
},
];
