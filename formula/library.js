// The formula and transform lists the app offers, in menu order. Saved links store positions in these lists:
// only ever append to IDS_F / IDS_T.
import { LIB } from './mb3d-lib.js';
import { BROTS } from './brot-lib.js';
import { IDS_F, IDS_T, LABELS, FIT, SAFE } from './names.js';

const by = new Map([...LIB, ...BROTS].map(r => [r.id, r]));
const amp = p => (p.max - p.min >= 359 ? 180 : Math.max(Math.abs(p.max - p.def), Math.abs(p.def - p.min), 1e-3));

// Does this function keep every distance (a fold, a rotation, a shift)? Then its stretch is 1 and needs no Jacobian.
function isIso(rec, vals) {
  const F = rec.make(vals), it = () => ({ J1: 0, J2: 0, J3: 0, Rold: 0, Rout: 0, VaryScale: 1, Dfree1: 0, Dfree2: 0, ItResultI: 0, bFirstIt: 0 });
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5) * 5;
  for (let k = 0; k < 60; k++) {
    const a = [rnd(), rnd(), rnd()], h = 1e-5, at = q => { const S = { x: q[0], y: q[1], z: q[2], w: 1 }, i = it(); i.Rout = i.Rold = q[0] ** 2 + q[1] ** 2 + q[2] ** 2; F.run(S, i); return [S.x, S.y, S.z]; };
    const f0 = at(a), J = [0, 1, 2].map(j => { const b = [...a]; b[j] += h; return at(b).map((v, i) => (v - f0[i]) / h); });
    for (let i = 0; i < 3; i++) for (let j = 0; j <= i; j++) {
      const d = J[i][0] * J[j][0] + J[i][1] * J[j][1] + J[i][2] * J[j][2];
      if (!(Math.abs(d - (i === j ? 1 : 0)) < 1e-3)) return false;
    }
  }
  return true;
}
function setup(id) {
  const r = by.get(id); if (!r) throw new Error('Borderland: no converted formula ' + id);
  r.label = LABELS[id] || id.replace(/^_/, '').replace(/_/g, ' ');
  r.fit = FIT[id] || 1; r.safe = SAFE[id] || 1;
  for (const p of r.params) p.amp = amp(p);
  r.log = r.kind === 'formula' && !r.analytic && r.pow !== 1;
  if (r.kind === 'transform') {   // isometric at its defaults and at two other settings
    const v = s => r.params.map((p, i) => p.def + (p.int ? 0 : p.amp * s * (i % 2 ? 0.31 : 0.17)));
    r.iso = !r.usesC && isIso(r, v(0)) && isIso(r, v(1)) && isIso(r, v(-1));
  }
  return r;
}
export const FORMULAS = IDS_F.map(setup);
export const TRANSFORMS = IDS_T.map(setup);
export const F_INDEX = Object.fromEntries(IDS_F.map((id, i) => [id, i]));
export const T_INDEX = Object.fromEntries(IDS_T.map((id, i) => [id, i + 1]));   // 0 = none

// Formula settings are stored as offsets from the formula's own default, in units of its range (0 = default),
// so switching formulas, mutation, keyframes and links all treat every formula alike.
export const NP = 16, NQ = 14;
export const real = (p, s) => { const v = p.def + (s || 0) * p.amp; return p.int ? Math.round(v) : v; };
export const unit = (p, v) => (v - p.def) / p.amp;
export const slotValues = (rec, v, pre) => rec.params.map((p, i) => real(p, v[pre + i]));
// { 'Scale': 2.2 } (by label or code name) → { [pre + slot]: offset }, for presets.
export function settings(rec, pre, o = {}) {
  const out = {};
  for (const k in o) { const i = rec.params.findIndex(p => p.label === k || p.n === k); if (i < 0) throw new Error(`${rec.id}: no setting "${k}" (has: ${rec.params.map(p => p.label).join(', ')})`); out[pre + i] = unit(rec.params[i], o[k]); }
  return out;
}
