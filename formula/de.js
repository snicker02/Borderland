// Borderland's uniforms and the CPU twin of mapLocal() (glsl.js), line for line.
import { effectiveIterations } from '../core/engine/params.js';
import { FORMULAS, TRANSFORMS, slotValues } from './library.js';
import { spec as canon } from './glsl.js';

const NAMES = 'ABCD', { abs, sqrt, max, min, sin, cos, acos, hypot, floor } = Math;
const raw = v => ({ n: (v.terrs | 0) + 1, f: [1, 2, 3, 4].map(k => v[`s${k}F`] | 0), t: [1, 2, 3, 4].map(k => v[`s${k}T`] | 0), bt: v.btT | 0, map: v.mapType | 0, rep: !!v.mapRepeat, mix: v.mix | 0 });
const seed = (v, k) => [v[`s${k}X`], v[`s${k}Y`], v[`s${k}Z`]];
const width = v => max(v.bWidth, 1e-3);
export const maxIters = v => min(64, effectiveIterations(v));

export function uniforms(v) {
  const s = canon(raw(v)), out = {
    __f: raw(v), u_iterations: maxIters(v), u_bWidth: width(v), u_bSafe: v.bSafe, u_warpAmt: v.warpAmt, u_warpFreq: v.warpFreq, u_mapScale: v.mapScale, u_bound: v.bound, u_guard: v.guardOn ? v.guard : 1, u_anchor: v.anchor,
    u_strength: [1, 2, 3, 4].map(k => v[`s${k}Str`]), u_btAmt: [v.btAmt, v.btFrom, v.btTo, 0], u_juliaMode: !!v.juliaMode, u_juliaC: [v.juliaCX, v.juliaCY, v.juliaCZ],
  };
  const put = (rec, tag, vals) => {
    const m = rec.make(vals);
    if (m.f.length) { const a = m.f.map(Number); while (a.length % 4) a.push(0); out[`u_${tag}F[0]`] = a; }
    if (m.m.length) out[`u_${tag}M[0]`] = m.m.flat(2);
  };
  for (let i = 0; i < s.n; i++) {
    const k = i + 1, K = NAMES[i];
    out[`u_seed${K}`] = seed(v, k); out[`u_sz${K}`] = max(v[`s${k}Size`], 1e-3); out[`u_tr${K}`] = [max(v[`s${k}Size`], 1e-3) * FORMULAS[s.f[i]].fit, v[`s${k}TF`], v[`s${k}TT`], 0];
    put(FORMULAS[s.f[i]], 'f' + K, slotValues(FORMULAS[s.f[i]], v, `s${k}P`));
    if (s.t[i]) put(TRANSFORMS[s.t[i] - 1], 't' + K, slotValues(TRANSFORMS[s.t[i] - 1], v, `s${k}Q`));
  }
  if (s.bt) put(TRANSFORMS[s.bt - 1], 'bT', slotValues(TRANSFORMS[s.bt - 1], v, 'btQ'));
  return out;
}

export function maxStretch(J) {
  const dt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const a = dt(J[0], J[0]), b = dt(J[1], J[1]), c = dt(J[2], J[2]), d = dt(J[0], J[1]), e = dt(J[1], J[2]), f = dt(J[0], J[2]);
  const q = (a + b + c) / 3, p2 = (a - q) ** 2 + (b - q) ** 2 + (c - q) ** 2 + 2 * (d * d + e * e + f * f);
  if (p2 < 1e-6 * q * q) return sqrt(max(q, 0));
  const p = sqrt(p2 / 6), A = (a - q) / p, B = (b - q) / p, C = (c - q) / p, D = d / p, E = e / p, F = f / p;
  const r = max(-1, min(1, 0.5 * (A * (B * C - E * E) - D * (D * C - E * F) + F * (D * E - B * F))));
  return sqrt(max(q + 2 * p * cos(acos(r) / 3), 0));
}
// (z, dz, d0, it) → dz', z changed in place.
function stepper(rec, vals) {
  const F = rec.make(vals), S = { x: 0, y: 0, z: 0, w: 0 };
  const run = (z, w, it) => { S.x = z[0]; S.y = z[1]; S.z = z[2]; S.w = w; F.run(S, it); z[0] = S.x; z[1] = S.y; z[2] = S.z; return S.w; };
  const r2 = z => z[0] * z[0] + z[1] * z[1] + z[2] * z[2];
  if (rec.iso) return (z, dz, d0, it) => { run(z, dz, it); return dz; };
  if (rec.analytic) return (z, dz, d0, it) => { it.Rout = it.Rold = r2(z); return abs(run(z, dz, it)) + (rec.usesC ? d0 : 0); };
  return (z, dz, d0, it0) => {
    const h = 1e-3 * max(sqrt(r2(z)), 1e-2), J = []; let f0, keep;
    for (let k = 0; k < 4; k++) {
      const q = [z[0], z[1], z[2]]; if (k) q[k - 1] += h;
      const it = { ...it0 }; it.Rout = it.Rold = r2(q); run(q, dz, it);
      if (!k) { f0 = q; keep = it; } else J.push([q[0] - f0[0], q[1] - f0[1], q[2] - f0[2]]);
    }
    z[0] = f0[0]; z[1] = f0[1]; z[2] = f0[2]; Object.assign(it0, keep);
    return dz * maxStretch(J) / h + (rec.usesC ? d0 : 0);
  };
}

export function weightsOf(v) {
  const gap = { v: 0 };
  const { n, map, rep } = canon(raw(v)), W = width(v), wa = v.warpAmt, wf = v.warpFreq, s = v.mapScale, S = [1, 2, 3, 4].map(k => seed(v, k)), str = [1, 2, 3, 4].map(k => v[`s${k}Str`]);
  const lip = map === 3 ? max(1, 1.6 * (n - 1)) : 1;
  const of = p => {
    let q = p;
    if (wa > 0) q = [p[0] + wa * 0.5 * (sin(p[1] * wf + 1.3) + sin(p[2] * wf * 0.7)), p[1] + wa * 0.5 * (sin(p[2] * wf + 2.1) + sin(p[0] * wf * 0.8)), p[2] + wa * 0.5 * (sin(p[0] * wf + 0.4) + sin(p[1] * wf * 0.9))];
    const d = [];
    if (map === 0) for (let i = 0; i < n; i++) d.push(hypot(q[0] - S[i][0], q[1] - S[i][1], q[2] - S[i][2]) - str[i]);
    else {
      const g = Math.PI / s;
      let u = map === 1 ? hypot(...q) / s : map === 2 ? q[1] / s + (n - 1) / 2 : map === 4 ? hypot(q[0], q[2]) / s
        : (sin(q[0] * g) * cos(q[1] * g) + sin(q[1] * g) * cos(q[2] * g) + sin(q[2] * g) * cos(q[0] * g)) * (n - 1) / 2.4 + (n - 1) / 2;
      if (rep) u = u + 0.5 - n * floor((u + 0.5) / n) - 0.5;
      for (let i = 0; i < n; i++) d.push((rep ? min(abs(u - i), n - abs(u - i)) : abs(u - i)) * s - str[i]);
    }
    const m = min(...d); let sum = 0, e = 1e9; for (const x of d) if (x > m) e = min(e, x - m);
    gap.v = max(e - W, 0) / (2 * lip * (1 + wa * wf));
    const w = d.map(x => { const t = max(0, min(1, 1 - (x - m) / W)), y = t * t * (3 - 2 * t); sum += y; return y; });
    return w.map(x => x / sum);
  };
  of.gap = gap; return of;
}

export function localDE(v) {
  const s = canon(raw(v)), n = s.n, wOf = weightsOf(v), iters = maxIters(v);
  const Fs = s.f.map((f, i) => stepper(FORMULAS[f], slotValues(FORMULAS[f], v, `s${i + 1}P`)));
  const Ts = s.t.map((t, i) => (t ? stepper(TRANSFORMS[t - 1], slotValues(TRANSFORMS[t - 1], v, `s${i + 1}Q`)) : null));
  const Bt = s.bt ? stepper(TRANSFORMS[s.bt - 1], slotValues(TRANSFORMS[s.bt - 1], v, 'btQ')) : null;
  const S = s.f.map((_, i) => seed(v, i + 1).map(x => x * v.anchor)), size = s.f.map((f, i) => max(v[`s${i + 1}Size`], 1e-3) * FORMULAS[f].fit);
  const tf = s.f.map((_, i) => v[`s${i + 1}TF`]), tt = s.f.map((_, i) => v[`s${i + 1}TT`]);
  const jc = [v.juliaCX, v.juliaCY, v.juliaCZ], colIters = v.colorIters ?? 40, src = v.colorSource | 0, fcw = v.foldColW ?? 1;
  const terr = (i, z, dz, d0, j, it) => { const q = size[i]; z[0] /= q; z[1] /= q; z[2] /= q; if (Ts[i] && j >= tf[i] && j <= tt[i]) dz = Ts[i](z, dz, d0, it); dz = Fs[i](z, dz, d0, it); z[0] *= q; z[1] *= q; z[2] *= q; it.ItResultI++; return dz; };
  const map = p => {
    let o = -1e9;
    if (v.bound > 0) { o = 1e9; for (let i = 0; i < n; i++) o = min(o, hypot(p[0] - S[i][0], p[1] - S[i][1], p[2] - S[i][2]) - v.bound * max(v[`s${i + 1}Size`], 1e-3)); if (o > 0.02) return { d: o, trap: 1e10, border: 0 }; }
    const w = wOf(p), gap = wOf.gap.v, wm = max(...w), inB = wm < 0.9999, border = max(0, min(1, (1 - wm) * 2));
    const G = inB ? v.bSafe * 1.5 * (1 + v.warpAmt * v.warpFreq * 0.5) / width(v) : 0;
    let z = [0, 0, 0], dz = 1; const P = [];
    for (let i = 0; i < n; i++) { const q = [0, 1, 2].map(k => p[k] - S[i][k]); P.push(q); for (let k = 0; k < 3; k++) z[k] += w[i] * q[k]; }
    const dist = (a, b) => hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    const spread = (Z, m) => { let t = 0; for (let i = 0; i < n; i++) if (w[i] > 0) t = max(t, dist(Z[i], m)); return t; };
    if (inB) dz += G * spread(P, z);
    const c = v.juliaMode ? jc : [...z], d0 = v.juliaMode ? 0 : dz;
    const mk = q => ({ J1: c[0] / q, J2: c[1] / q, J3: c[2] / q, Rold: 0, Rout: 0, VaryScale: 1, Dfree1: 0, Dfree2: 0, ItResultI: 0, bFirstIt: 0 });
    const it = size.map(mk), itT = mk(1);
    let trap = 1e10, r2 = z[0] * z[0] + z[1] * z[1] + z[2] * z[2];
    const far = 0.7 * sqrt(r2) / dz;
    let gs = 1e9; const slope = [];
    if (inB && s.mix === 1) {   // walls between strata (see glsl.js)
      const e = 0.01 * width(v), W3 = [0, 1, 2].map(k => { const q = [...p]; q[k] += e; return wOf(q); });
      for (let i = 0, a = 0, b = [0, 0, 0]; i < n - 1; i++) { a += w[i]; b = b.map((x, k) => x + W3[k][i]); slope.push(max(hypot(...b.map(x => x - a)) / e, 1e-4)); }
    }
    for (let j = 0; j < iters; j++) {
      if (Bt && border > 0 && j >= v.btFrom && j <= v.btTo) {
        const y = [...z], a = border * v.btAmt, d = Bt(y, dz, d0, itT);
        dz = dz + (d - dz) * a + G * 2 * v.btAmt * dist(y, z); z = z.map((x, k) => x + (y[k] - x) * a);
      }
      if (!inB) { const k = w.findIndex(x => x > 0.5); dz = terr(k, z, dz, d0, j, it[k]); }
      else if (s.mix === 1) {
        const t = (j + 0.5) * 0.61803399, pick = t - floor(t); let acc = 0;
        for (let i = 0, a = 0; i < n - 1; i++) { a += w[i]; gs = min(gs, abs(pick - a) / slope[i]); }
        for (let i = 0; i < n; i++) { acc += w[i]; if (w[i] > 0 && (i === n - 1 || pick < acc)) { dz = terr(i, z, dz, d0, j, it[i]); break; } }
      } else {
        const Z = [], acc = [0, 0, 0]; let ad = 0;
        for (let i = 0; i < n; i++) { const y = [...z]; Z.push(y); if (w[i] > 0) { ad += w[i] * terr(i, y, dz, d0, j, it[i]); for (let k = 0; k < 3; k++) acc[k] += w[i] * y[k]; } }
        dz = ad + G * min(spread(Z, acc), 4 * hypot(...acc) + 2); z = acc;
      }
      r2 = z[0] * z[0] + z[1] * z[1] + z[2] * z[2];
      if (j < colIters) trap = min(trap, r2);
      if (!(r2 < 1024)) break;
    }
    let ti = 0, L = 0; for (let i = 0; i < n; i++) { ti += i * w[i]; if (FORMULAS[s.f[i]].log) L += w[i]; }
    if (src === 1) trap = ti * fcw * 2.5; else if (src === 2) trap = trap * 0.5 + ti * fcw * 2.5; else if (src === 3) trap = border * fcw * 5;
    const r = min(sqrt(r2), 1e15), lin = (r - 2) / dz, lg = r < 2 ? lin : 0.5 * r * Math.log(r) / dz, d0_ = lin + (min(lg, far) - lin) * L;
    let d = d0_, safe = 1; for (let i = 0; i < n; i++) if (w[i] > 0) safe = min(safe, FORMULAS[s.f[i]].safe * (s.t[i] ? TRANSFORMS[s.t[i] - 1].safe : 1));
    if (s.bt && border > 0) safe *= 1 + (TRANSFORMS[s.bt - 1].safe - 1) * min(1, v.btAmt * 2); if (d > 0) d *= safe * (v.guardOn ? v.guard ?? 1 : 1); if (n > 1 && !inB) d = min(d, gap + 0.01 * width(v) + 0.0006); if (s.mix === 1 && inB) d = min(d, 0.8 * gs + 0.002 * width(v) + 0.0006); d = max(d, o);
    return { d: Number.isNaN(d) ? 1e-3 : d, trap, border };
  };
  map.weights = wOf;
  return map;
}
