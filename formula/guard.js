// Cut guard. A distance estimate that is too long lets rays jump through a surface: patches of it vanish, and the holes
// slide as the view turns. How long is too long depends on the scene (which formulas, transforms and borders meet), so
// it is measured: rays from the current camera and three others are marched at several step sizes and compared with
// very fine ones. The result is the largest step size that finds the same surfaces.
import { makeDE, marchInfo } from '../core/engine/de.js';
import { cameraBasis, pixelRay } from '../core/engine/camera.js';

export const FACTORS = [1, 0.7, 0.5, 0.35, 0.22, 0.13];
const FINE = 0.07;
// Is a very fine hit a surface, or a speck? Near a surface the distance falls to zero gradually. At a mathematically thin
// speck of dust it is large a hair to either side, and stepping over that is right: finding it would only add noise.
export const solid = (map, eye, rd, t) => [-5e-4, 5e-4].every(h => map([0, 1, 2].map(k => eye[k] + rd[k] * (t + h))).d < 4e-3);
// A generator, so a caller can stop between rays. Returns { factor, bad: [share of wrong rays per factor] }.
export function* measure(v0, X = 14, Y = 9) {
  const v = { ...v0, guard: 1, stepFactor: 1, maxStep: 0, detail: 0.5, missAsHit: false, deepZoom: false }, map = makeDE(v);
  const views = [[0, 0, X, Y], [0.35, 0.2, 9, 6], [1.9, 0.5, 9, 6], [-2.1, -0.4, 9, 6]], bad = FACTORS.map(() => 0); let n = 0;
  for (const [a, b, nx, ny] of views) {
    const u = { ...v, rotX: v.rotX + a, rotY: Math.max(-1.4, Math.min(1.4, v.rotY + b)) }, cam = cameraBasis(u);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const rd = pixelRay(cam, v.lens, (i + 0.5) / nx * 16, (j + 0.5) / ny * 9, 16, 9);
      const ref = marchInfo(map, cam.eye, rd, { ...u, stepFactor: FINE, maxSteps: 6000 }).t; yield;
      if (ref >= 0 && !solid(map, cam.eye, rd, ref)) continue;
      let counted = ref >= 0;
      FACTORS.forEach((f, k) => {
        const t = marchInfo(map, cam.eye, rd, { ...u, stepFactor: f, maxSteps: 1500 }).t;
        if (t < 0 && ref < 0) return; counted = true;
        if (t < 0 || (ref >= 0 && t - ref > 0.02 * ref)) bad[k]++;
      });
      if (counted) n++; yield;
    }
  }
  if (n < 12) return { factor: 1, bad };
  const share = bad.map(x => x / n), floor = share[share.length - 1], ok = Math.max(0.02, floor * 1.5 + 0.004);   // dust is never exact
  return { factor: FACTORS[Math.max(0, share.findIndex(x => x <= ok))], bad: share, n };
}
export const guardFor = v => { const g = measure(v); let r; do r = g.next(); while (!r.done); return r.value; };
