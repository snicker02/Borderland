// Borderland's GLSL: up to four MB3D formulas, each ruling its own territory of space, and mapLocal().
//
//   weights   terrWeights(p): how much each territory rules the point p. Outside the borders one weight is 1 and
//             only that formula runs. Inside a border several run.
//   one step  z' = Σ wᵢ·fᵢ(z)          (Blend)   or  z' = f_k(z), k picked by the weights and the iteration (Strata)
//   slope     outside the borders a running bound on |dz/dp|; inside, the exact 3×3 derivative (see mapLocal)
//   scale     MB3D formulas differ up to 20× in natural size (a Mandelbox spans ±6, a bulb ±1.1). Each runs conjugated,
//             s·f(z/s), so every fractal has about the same radius and blending two of them blends like with like.
//
// A formula that keeps MB3D's analytic derivative (w) uses it. For the others, and for transforms that aren't plain
// folds or rotations, the local stretch is the largest singular value of a finite-difference Jacobian of that one step.
//
// The program is specialised per scene: only the chosen formulas are compiled in. formula/de.js is the CPU twin.

import { FORMULAS, TRANSFORMS } from './library.js';
import { GLSL_HELPERS } from './mb3d-math.js';

export const UNIFORMS = `uniform int   u_iterations;
uniform vec4  u_strength;
uniform float u_bWidth;
uniform float u_bSafe;
uniform float u_warpAmt;
uniform float u_warpFreq;
uniform float u_mapScale;
uniform float u_anchor;
uniform vec4  u_btAmt;     // amount, from, to
uniform bool  u_juliaMode;
uniform vec3  u_juliaC;
uniform float u_guard;      // cut guard: scene-wide step size (guard.js)
uniform float u_bound;      // bounding radius, 0 = off
`;

const C = 'xyzw', NAMES = 'ABCD';
const inst = (rec, tag) => rec.glsl
  .replace(/\$F(\d+)\$/g, (_, k) => `u_${tag}F[${k >> 2}].${C[k & 3]}`)
  .replace(/\$M(\d+)\$/g, (_, k) => `u_${tag}M[${k}]`).replace(/\$_/g, `${tag}_`);
const decl = (rec, tag) => (rec.nf ? `uniform vec4 u_${tag}F[${Math.ceil(rec.nf / 4)}];\n` : '') + (rec.nm ? `uniform mat3 u_${tag}M[${rec.nm}];\n` : '');

// One step of a converted MB3D function: z → z', dz → dz'. With `full` it returns the step's Jacobian J instead of
// updating dz (borders need it, see mapLocal). The function is called from one place, so it is compiled in once.
function stepFn(rec, tag, c) {
  const scalar = rec.iso ? '' : rec.analytic ? `dz = abs(w0)${c ? ' + d0' : ''};` : `dz = dz * maxStretch(J)${c ? ' + d0' : ''};`;
  const once = rec.iso || rec.analytic;   // these know their own stretch: outside a border one call is enough
  return `void ${tag}_step(inout vec3 z, inout float dz, float d0, bool full, inout mat3 J, inout M3It it0) {
  float h = 1e-3 * max(length(z), 1e-2), w0 = 0.0;
  vec3 f0 = vec3(0.0); M3It keep = it0;
  for (int k = 0; k < 4; k++) {
    vec3 q = z + (k == 1 ? vec3(h, 0.0, 0.0) : k == 2 ? vec3(0.0, h, 0.0) : k == 3 ? vec3(0.0, 0.0, h) : vec3(0.0));
    M3It it = it0; float w = dz; it.Rout = dot(q, q); it.Rold = it.Rout;
    ${tag}_run(q.x, q.y, q.z, w, it);
    if (k == 0) { f0 = q; w0 = w; keep = it; ${once ? 'if (!full) break; ' : ''}} else if (k == 1) J[0] = (q - f0) / h; else if (k == 2) J[1] = (q - f0) / h; else J[2] = (q - f0) / h;
  }
${once ? `  if (full) {   // where the finite difference straddles a crease it reads far too steep: these functions know their true stretch
    float s = 1.5 * abs(w0 / dz);
    J[0] *= min(1.0, s / max(length(J[0]), 1e-20)); J[1] *= min(1.0, s / max(length(J[1]), 1e-20)); J[2] *= min(1.0, s / max(length(J[2]), 1e-20));
  }
` : ''}  z = f0; it0 = keep;
  if (!full) { ${scalar} }
}
`;
}

// Weights. d.i = distance-like score of territory i (small = rules here).
function weightsSource({ n, map, rep }) {
  const cs = [...C].slice(0, n);
  const lip = map === 3 ? Math.max(1, 1.6 * (n - 1)).toFixed(1) : '1.0';
  let s = 'float g_gap;   // how far p is from the nearest border, at least\nvec4 terrWeights(vec3 p) {\n  vec3 q = p;\n  if (u_warpAmt > 0.0) q += u_warpAmt * vec3(sin(p.y * u_warpFreq + 1.3) + sin(p.z * u_warpFreq * 0.7), sin(p.z * u_warpFreq + 2.1) + sin(p.x * u_warpFreq * 0.8), sin(p.x * u_warpFreq + 0.4) + sin(p.y * u_warpFreq * 0.9)) * 0.5;\n  vec4 d = vec4(1e9);\n';
  if (map === 0) cs.forEach((c, i) => { s += `  d.${c} = length(q - u_seed${NAMES[i]}) - u_strength.${c};\n`; });
  else {
    s += `  float s = u_mapScale;\n  float u = ${['', 'length(q) / s', `q.y / s + ${((n - 1) / 2).toFixed(1)}`, 'dot(sin(q * 3.14159265 / s), cos(q.yzx * 3.14159265 / s)) * ' + ((n - 1) / 2.4).toFixed(4) + ` + ${((n - 1) / 2).toFixed(1)}`, 'length(q.xz) / s'][map]};\n`;
    if (rep && map !== 3) s += `  u = mod(u + 0.5, ${n}.0) - 0.5;\n`;
    cs.forEach((c, i) => { s += rep && map !== 3 ? `  d.${c} = min(abs(u - ${i}.0), ${n}.0 - abs(u - ${i}.0)) * s - u_strength.${c};\n` : `  d.${c} = abs(u - ${i}.0) * s - u_strength.${c};\n`; });
  }
  return s + `  float m = min(min(d.x, d.y), min(d.z, d.w));
  vec4 e = d - m; e += step(e, vec4(0.0)) * 1e9;   // the runner-up's lead
  g_gap = max(min(min(e.x, e.y), min(e.z, e.w)) - 0.96 * u_bWidth, 0.0) / (2.0 * ${lip} * (1.0 + u_warpAmt * u_warpFreq));
  vec4 w = clamp(1.0 - (d - m) / u_bWidth, 0.0, 1.0);
  w = w * w * (3.0 - 2.0 * w);
  return w / (w.x + w.y + w.z + w.w);
}
`;
}

export function source(spec) {
  const { n, f, t, bt, mix, map } = spec, L = [...NAMES].slice(0, n), cs = [...C].slice(0, n);
  const F = f.map(i => FORMULAS[i]), T = t.map(i => (i ? TRANSFORMS[i - 1] : null)), B = bt ? TRANSFORMS[bt - 1] : null;
  let s = GLSL_HELPERS + `
// Largest singular value of a 3×3 matrix.
float maxStretch(mat3 J) {
  vec3 m3 = max(max(abs(J[0]), abs(J[1])), abs(J[2])); float m = max(max(m3.x, m3.y), max(m3.z, 1e-20));   // scaled: high powers overflow float32 when squared
  J /= m;
  float a = dot(J[0], J[0]), b = dot(J[1], J[1]), c = dot(J[2], J[2]), d = dot(J[0], J[1]), e = dot(J[1], J[2]), f = dot(J[0], J[2]);
  float q = (a + b + c) / 3.0, p2 = (a - q) * (a - q) + (b - q) * (b - q) + (c - q) * (c - q) + 2.0 * (d * d + e * e + f * f);
  if (p2 < 1e-6 * q * q) return m * sqrt(max(q, 0.0));
  float p = sqrt(p2 / 6.0);
  float A = (a - q) / p, B = (b - q) / p, Cc = (c - q) / p, D = d / p, E = e / p, Ff = f / p;
  float r = clamp(0.5 * (A * (B * Cc - E * E) - D * (D * Cc - E * Ff) + Ff * (D * E - B * Ff)), -1.0, 1.0);
  return m * sqrt(max(q + 2.0 * p * cos(acos(r) / 3.0), 0.0));
}
`;
  L.forEach((k, i) => {
    s += `// ── Territory ${k}: ${F[i].id}${T[i] ? ' after ' + T[i].id : ''}\nuniform vec3 u_seed${k};\nuniform vec4 u_tr${k}; // scale, transform from, to\nuniform float u_sz${k};\n`;
    s += decl(F[i], 'f' + k) + inst(F[i], 'f' + k) + stepFn(F[i], 'f' + k, F[i].usesC);
    if (T[i]) s += decl(T[i], 't' + k) + inst(T[i], 't' + k) + stepFn(T[i], 't' + k, T[i].usesC);
    s += `void terr${k}(inout vec3 z, inout float dz, float d0, float i, bool full, inout mat3 M, mat3 C, inout M3It it) {
  mat3 J = mat3(1.0); z /= u_tr${k}.x;
${T[i] ? `  if (i >= u_tr${k}.y && i <= u_tr${k}.z) { t${k}_step(z, dz, d0, full, J, it); if (full) M = J * M${T[i].usesC ? ' + C' : ''}; }\n` : ''}  f${k}_step(z, dz, d0, full, J, it);
  if (full) M = J * M${F[i].usesC ? ' + C' : ''};
  z *= u_tr${k}.x; it.ItResultI++;
}\n`;
  });
  if (B) s += `// ── Border transform: ${B.id}\n` + decl(B, 'bT') + inst(B, 'bT') + stepFn(B, 'bT', B.usesC);
  s += weightsSource(spec);
  const logs = cs.map((c, i) => (F[i].log ? `w.${c}` : '')).filter(Boolean).join(' + ') || '0.0';
  const idx = cs.map((c, i) => (i ? `${i}.0 * w.${c}` : '')).filter(Boolean).join(' + ') || '0.0';
  const strata = mix === 1 && n > 1, blend = n > 1 && !strata;
  s += 'mat3 outer(vec3 a, vec3 b) { return mat3(a * b.x, a * b.y, a * b.z); }\nfloat borderOf(vec4 w) { return clamp((1.0 - max(max(w.x, w.y), max(w.z, w.w))) * 2.0, 0.0, 1.0); }\n';
  if (strata) s += 'vec4 runSum(vec4 w) { return vec4(w.x, w.x + w.y, w.x + w.y + w.z, 1.0); }\n';
  s += `
// Shadow rays stop here: outside every ball and moving away from all of them.
bool leftBound(vec3 p, vec3 rd) {
  if (u_bound <= 0.0) return false;
${L.map(k => `  { vec3 q = p - u_anchor * u_seed${k}; if (length(q) < u_bound * u_sz${k} || dot(q, rd) < 0.0) return false; }`).join('\n')}
  return true;
}
float mapLocal(vec3 p, out float trap) {
#ifdef HAS_MAT
  g_texDone = false;
#endif
${L.map(k => `  vec3 p${k} = p - u_anchor * u_seed${k};`).join('\n')}
  float o = -1e9;
  if (u_bound > 0.0) {   // nothing is drawn outside a ball around each fractal, so out there the formulas needn't run
    o = 1e9;
${L.map(k => `    o = min(o, length(p${k}) - u_bound * u_sz${k});`).join('\n')}
    if (o > 0.02) { trap = 1e10; g_raw = o; g_boxCol = 0.5; g_sphCol = 0.0; return o; }
  }
  vec4 w = terrWeights(p);
  float gap = g_gap, wm = max(max(w.x, w.y), max(w.z, w.w));
  // The second formula joins once it has half a percent (g_gap counts to there). Any earlier and the edge
  // of the border itself reads as a surface.
  bool inB = wm < 0.995;
${n > 1 ? `  float cap = 0.12 * u_bWidth / (${map === 3 ? Math.max(1, 1.6 * (n - 1)).toFixed(1) : '1.0'} * (1.0 + u_warpAmt * u_warpFreq)) + 0.0006;   // the weights curve within a border: cross it in several steps\n` : ''}  if (!inB) w = step(vec4(0.5), w);   // one formula alone: a trace of the other, once it has escaped to thousands, would draw a false edge here
  float border = clamp((1.0 - wm) * 2.0, 0.0, 1.0);
  // Each territory's fractal sits in its own frame; the start point blends between frames in a border.
  vec3 z = vec3(0.0); float dz = 1.0;
${L.map((k, i) => `  z += w.${cs[i]} * p${k};`).join('\n')}
  dz = 1.0;
${blend ? `  // In a border the weights themselves change from point to point, and bounding that worst-case at every iteration
  // compounds until the distance is 100× too short: rays then stop at the edge of the border, on a shell that is not
  // there. So the derivative M = dz/dp is carried exactly: M' = Σ wᵢ·Jᵢ·M + Σ (zᵢ − z')⊗∇wᵢ, and its norm is used.
  // Escaped values stay as they are: capping them low (8 in 1.4.0) keeps only their direction, and the shape turns into
  // rods and slabs with sliced ends. ESC is only there to keep high powers inside float32.
  const float ESC = 1e6; float dn = -1e9;
  float esc = 2.3 * max(1.0, ${L.map(k => `u_sz${k}`).reduce((a, b) => `max(${a}, ${b})`)});   // no fractal here reaches this far (each is scaled to a radius of about 2)
  mat3 M = mat3(1.0); vec4 gx = vec4(0.0), gy = vec4(0.0), gz = vec4(0.0); vec3 gb = vec3(0.0);
  if (inB) {
    float e = 0.004 * u_bWidth;
    vec4 wx = terrWeights(p + vec3(e, 0.0, 0.0)), wy = terrWeights(p + vec3(0.0, e, 0.0)), wz = terrWeights(p + vec3(0.0, 0.0, e));
    gx = (wx - w) / e; gy = (wy - w) / e; gz = (wz - w) / e;
    gb = vec3(borderOf(wx), borderOf(wy), borderOf(wz)); gb = (gb - border) / e;
${L.map((k, i) => `    M += outer(p${k} - z, vec3(gx.${cs[i]}, gy.${cs[i]}, gz.${cs[i]}));`).join('\n')}
    dz = maxStretch(M);
  }
  mat3 C0 = u_juliaMode ? mat3(0.0) : M;
` : '  mat3 M = mat3(1.0), C0 = mat3(0.0);\n'}  vec3 c = u_juliaMode ? u_juliaC : z;
  float d0 = u_juliaMode ? 0.0 : dz;
${L.map(k => `  M3It it${k}; it${k}.J1 = c.x / u_tr${k}.x; it${k}.J2 = c.y / u_tr${k}.x; it${k}.J3 = c.z / u_tr${k}.x; it${k}.Rold = 0.0; it${k}.Rout = 0.0; it${k}.VaryScale = 1.0; it${k}.Dfree1 = 0.0; it${k}.Dfree2 = 0.0; it${k}.ItResultI = 0; it${k}.bFirstIt = 0;`).join('\n')}
${B ? '  M3It itT = itA; itT.J1 = c.x; itT.J2 = c.y; itT.J3 = c.z;\n' : ''}  trap = 1e10;
${strata ? `  // Strata: which formula runs at iteration i flips where a running sum of the weights crosses that iteration's pick.
  // Each flip is a wall in space with different geometry behind it that this point's distance knows nothing about.
  // gs = distance to the nearest wall among the iterations this orbit used; the step may not pass it.
  // The local slope says where the walls are only nearby (the weights can be flat here and steep further on), so a step
  // is at most the reach, unless even the steepest possible slope (gk) keeps every wall further away.
  float gs = 1e9, gk = 1e9, reach = cap; vec4 slope = vec4(1e-4);
  if (inB) {
    float e = 0.01 * u_bWidth; vec4 c0 = runSum(w), cx = runSum(terrWeights(p + vec3(e, 0.0, 0.0))) - c0, cy = runSum(terrWeights(p + vec3(0.0, e, 0.0))) - c0, cz = runSum(terrWeights(p + vec3(0.0, 0.0, e))) - c0;
    slope = max(sqrt(cx * cx + cy * cy + cz * cz) / e, vec4(1e-4));
  }
` : ''}  float r2 = dot(z, z), far = 0.7 * sqrt(r2) / dz;   // the log estimate runs past |p| far away: cap it
  for (int i = 0; i < 64; i++) {
    if (i >= u_iterations) break;
    float fi = float(i);
    g_colOn = i < u_colorIters ? 1.0 : 0.0;
    expSmoothStep(r2);
${B ? `    if (border > 0.0 && fi >= u_btAmt.y && fi <= u_btAmt.z) {
      vec3 y = z; float d = dz, a = border * u_btAmt.x;
      mat3 J = mat3(1.0);
      bT_step(y, d, d0, ${blend ? 'true' : 'false'}, J, itT);
${blend ? '      M = M * (1.0 - a) + (J * M) * a + outer(y - z, gb * u_btAmt.x);' : '      dz = mix(dz, d, a);'} z = mix(z, y, a);
    }
` : ''}${strata ? `    if (inB) {
      float pick = fract((fi + 0.5) * 0.61803399), acc = 0.0; bool done = false;
${L.map((k, i) => `      acc += w.${cs[i]};${i < n - 1 ? ` gk = min(gk, abs(pick - acc)); gs = min(gs, abs(pick - acc) / slope.${cs[i]});` : ''} if (!done && w.${cs[i]} > 0.0 && ${i === n - 1 ? 'true' : 'pick < acc'}) { terr${k}(z, dz, d0, fi, false, M, C0, it${k}); done = true; }`).join('\n')}
    } else {
${L.map((k, i) => `      if (w.${cs[i]} > 0.5) terr${k}(z, dz, d0, fi, false, M, C0, it${k});`).join('\n')}
    }` : `    vec3 acc = vec3(0.0); float ad = 0.0; ${blend ? 'mat3 Ma = mat3(0.0);' : ''}
${L.map((k, i) => `    vec3 z${k} = z; if (w.${cs[i]} > 0.0) { float d = dz; mat3 m = M; terr${k}(z${k}, d, d0, fi, ${blend ? 'inB' : 'false'}, m, C0, it${k});${blend ? ` if (inB) { float a = length(z${k}); if (a > ESC) { z${k} *= ESC / a; m *= ESC / a; } }` : ''} acc += w.${cs[i]} * z${k}; ad += w.${cs[i]} * d;${blend ? ` if (inB) Ma += w.${cs[i]} * m;` : ''} }`).join('\n')}
${blend ? `    if (inB) {
${L.map((k, i) => `      if (w.${cs[i]} > 0.0) Ma += outer(z${k} - acc, vec3(gx.${cs[i]}, gy.${cs[i]}, gz.${cs[i]}));`).join('\n')}
      M = Ma;
      float ra = length(acc); if (ra > esc) dn = max(dn, (ra - esc) / maxStretch(M));   // escaped for good: the other formula may not pull it back
    }` : ''}
    z = acc; dz = ad;`}
    r2 = dot(z, z);
    if (g_colOn > 0.5) trap = min(trap, r2);
#ifdef HAS_MAT
    if (g_texProbe && !g_texDone && i >= u_texFracStart) {
      vec3 zz = abs(z - p);
      if (max(zz.x, max(zz.y, zz.z)) < u_texFracCube) { g_texZ = z; g_texDone = true; }
      else if (length(z) > u_texFracCube * 100.0) { g_texZ = z / length(z); g_texDone = true; }
    }
#endif
    if (!(r2 < 1024.0)${blend ? ' || (inB && dn > 2.0 * cap)' : ''}) break;${blend ? '   // in a border the step is capped: no need for a longer distance than this' : ''}
  }
  float ti = ${idx};
  g_boxCol = ti + 0.5; g_sphCol = 0.0;
#ifdef HAS_MAT
  g_orbit = trap;
  if (g_texProbe && !g_texDone) g_texZ = z;
#endif
  if (u_colorSource == 1) trap = ti * u_foldColW * 2.5;
  else if (u_colorSource == 2) trap = trap * 0.5 + ti * u_foldColW * 2.5;
  else if (u_colorSource == 3) trap = border * u_foldColW * 5.0;
${blend ? '  if (inB) dz = maxStretch(M) * (0.7 + 0.5 * u_bSafe);\n' : ''}  float r = min(sqrt(r2), 1e15), lin = (r - 2.0) / dz, lg = r < 2.0 ? lin : 0.5 * r * log(r) / dz;   // r < 2: never escaped, inside
  float d = mix(lin, min(lg, far), ${logs});
  float safe = 1.0;   // see SAFE in names.js: some formulas' estimates are too long, and rays would jump the surface
${L.map((k, i) => { const f = F[i].safe * (T[i] ? T[i].safe : 1); return f < 1 ? `  if (w.${cs[i]} > 0.0) safe = min(safe, ${f.toFixed(4)});` : ''; }).filter(Boolean).join('\n')}
${B && B.safe < 1 ? `  if (border > 0.0) safe *= mix(1.0, ${B.safe.toFixed(4)}, min(1.0, u_btAmt.x * 2.0));` : ''}
${blend ? '  if (inB) d = max(d, min(dn, 1.0));\n' : ''}  g_raw = max(d, o);
  if (d > 0.0) d *= safe * u_guard;
${blend ? '  if (inB) d = min(d, cap * u_guard);\n' : ''}
${n > 1 ? '  if (!inB) d = min(d, gap + 0.1 * cap + 0.0006);   // the border ahead has a geometry of its own: do not jump into it\n' : ''}${strata ? `  if (inB) d = min(d, 0.8 * max(min(gs, reach), gk * reach * ${(1/(0.36*(n-1))).toFixed(3)}) + 0.002 * u_bWidth + 0.0006);\n` : ''}  d = max(d, o);
  return d == d ? d : 1e-3;   // a formula that divides by zero gives NaN: step past it
}
`;
  return s;
}

// Rays stop a tenth of a pixel out, capped in world units: inside borders and on bulbs the distance is an underestimate,
// so a looser threshold would swell them, and by a different amount at every picture size. Normals use 0.6 pixels.
export const defines = () => '#define HIT_REFINE\n#define STEP_SCALE u_guard\n#define HAS_BOUND\n#define HAS_RAW\n#define SHADOW_STEPS 200\n#define HIT_PIX (min(0.1, 0.00015 * u_lens * min(u_resolution.x, u_resolution.y)) / u_detail)\n#define NORMAL_PIX (0.6 / u_detail)\n';
// The canonical spec: what the program is built from, with everything unused normalised away.
export function spec(raw) {
  const n = Math.max(1, Math.min(4, raw.n | 0)), one = n === 1;
  return { n, f: raw.f.slice(0, n), t: raw.t.slice(0, n), bt: one ? 0 : raw.bt, map: one ? 0 : raw.map, rep: !one && raw.map > 0 && raw.map !== 3 && !!raw.rep, mix: one ? 0 : raw.mix };
}
export const specKey = s => `n${s.n}f${s.f.join('.')}t${s.t.join('.')}b${s.bt}m${s.map}${s.rep ? 'r' : ''}x${s.mix}`;
