// Borderland logic tests: node tests/run.mjs   (no dependencies; tests/browser.py checks the shaders on a GPU)
import '../formula/index.js';
import { PARAMS, PARAM_BY_ID, GROUPS, defaults, coerce, syncMutable } from '../formula/params.js';
import { FORMULAS, TRANSFORMS, NP, NQ, real, unit } from '../formula/library.js';
import { PRESETS, randomScene, cross, quality, firstGood } from '../formula/presets.js';
import { localDE, uniforms } from '../formula/de.js';
import { source, spec, specKey } from '../formula/glsl.js';
import { encodeDiscovery, decodeDiscovery, evolve } from '../core/engine/presets.js';
import { makeDE, march } from '../core/engine/de.js';
import { cameraBasis, pixelRay } from '../core/engine/camera.js';
import { photoValues, focusDistance, meter, PHOTO_KEYS } from '../core/engine/photo.js';
import { sceneUniforms, specOf, specKey as progKey } from '../core/engine/renderer.js';
let pass = 0, fail = 0; const ok = (c, m) => { if (c) pass++; else { fail++; console.log('  FAIL', m); } }, D = defaults(), rnd = () => Math.random() * 5 - 2.5;

const gids = new Set(GROUPS.map(g => g.id));
for (const p of PARAMS) { ok(gids.has(p.group), `${p.id}: group`); ok(coerce(p, p.def) === p.def, `${p.id}: default survives coerce`); }
for (const r of [...FORMULAS, ...TRANSFORMS]) {
  ok(r.params.length <= (r.kind === 'formula' ? NP : NQ), `${r.id}: fits its slots`);
  for (const p of r.params) ok(Math.abs(real(p, unit(p, p.max)) - p.max) < 1e-6 && real(p, 0) === (p.int ? Math.round(p.def) : p.def), `${r.id}.${p.label}: slot round trip`);
}
const whole = (v, name) => { const m = localDE({ ...D, ...v }); let n = 0; for (let i = 0; i < 40; i++) { const d = m([rnd(), rnd(), rnd()]).d; if (Number.isFinite(d)) n++; } ok(n === 40, `${name}: finite distances (${n}/40)`); const s = source(spec(uniforms({ ...D, ...v }).__f)); ok(!/\$[FM_]/.test(s) && /float mapLocal/.test(s), `${name}: shader assembles`); };
FORMULAS.forEach((f, i) => { whole({ terrs: 0, s1F: i }, f.id); whole({ terrs: 1, s2F: i }, f.id + ' in a border'); });
TRANSFORMS.forEach((t, i) => { whole({ s1T: i + 1, s1TT: 1 }, t.id); whole({ btT: i + 1 }, t.id + ' on the border'); });
for (let map = 0; map < 5; map++) for (let n = 1; n < 4; n++) for (const mapRepeat of [false, true]) for (const mix of [0, 1]) whole({ terrs: n, mapType: map, mapRepeat, mix, warpAmt: 0.4 }, `map ${map} n${n + 1}`);
for (const k in PRESETS) {
  const v = PRESETS[k].v; for (const id in v) ok(PARAM_BY_ID.has(id) && coerce(PARAM_BY_ID.get(id), v[id]) === v[id], `${k}.${id}: valid`);
  const back = { ...D, ...(x => x.values ?? x)(decodeDiscovery(encodeDiscovery(v))) }; ok(Object.keys(v).every(id => v[id] === back[id] || Math.abs(v[id] - back[id]) < 1e-5), `${k}: discovery string round trip`);
}
for (let i = 0; i < 200; i++) { const a = { ...D, ...randomScene() }, b = Object.values(PRESETS)[i % Object.keys(PRESETS).length].v, c = cross(a, b, 0.5); for (const id in c) ok(PARAM_BY_ID.has(id) && coerce(PARAM_BY_ID.get(id), c[id]) !== undefined, `child ${id}`);
  const fs = p => Array.from({ length: p.terrs + 1 }, (_, k) => p[`s${k + 1}F`]), C = fs(c); ok(C.some(f => fs(a).includes(f)) && C.some(f => fs(b).includes(f)), 'a child has a formula from each parent'); }
{ const v = { ...D }; syncMutable(v, PARAM_BY_ID); ok(PARAM_BY_ID.get('s1P0').mutate && !PARAM_BY_ID.get('s3P0').mutate && !PARAM_BY_ID.get('s1P15').mutate, 'only live settings mutate'); ok(Object.keys(evolve(v)).length > 0, 'evolve changes something'); }
let good = 0; for (let i = 0; i < 20; i++) if (firstGood(randomScene, D).q.ok) good++; ok(good >= 18, `random scenes usable: ${good}/20`); console.log(`random scenes usable: ${good}/20`);
// Overshoot: rays at the preset's own step against rays at a sixth of it.
let rays = 0, off = 0;
for (const k in PRESETS) { const v = { ...PRESETS[k].v, maxSteps: 1000, detail: 0.2 }, map = makeDE(v), cam = cameraBasis(v); let bad = 0, n = 0;
  for (let j = 0; j < 9; j++) for (let i = 0; i < 14; i++) { const rd = pixelRay(cam, v.lens, (i + 0.5) / 14 * 16, (j + 0.5) / 9 * 9, 16, 9), a = march(map, cam.eye, rd, v), b = march(map, cam.eye, rd, { ...v, stepFactor: v.stepFactor / 6, maxSteps: 6000 }); if (a < 0 && b < 0) continue; n++; if (a < 0 || b < 0 || a - b > 0.05 * b) bad++; }
  rays += n; off += bad; if (bad / n > 0.08) console.log(`  overshoot ${k}: ${bad}/${n}`); }
console.log(`overshoot: ${off} of ${rays} rays (${(100 * off / rays).toFixed(1)}%)`); ok(off / rays < 0.06, 'overshoot under 6%');
// A real scene that showed sliding holes in 1.2 (three territories, Strata): no ray may jump a surface, from any side.
{ const { guardFor, solid } = await import('../formula/guard.js'), u = { ...D, terrs: 2, bWidth: 1.23, mix: 1, warpAmt: 0.39, warpFreq: 3.65, s1X: -1.101203, s1Y: 0.7600376, s1Z: -1.743703, s1P1: -0.412, s2F: 8, s2X: 1.689303, s2Y: 0.1439284, s2Z: 0.2514394, s3F: 87, s3X: -1.501022, s3Y: -2.241893, s3Z: -0.5831205, s3Str: 1.36, rotY: -0.3643, dist: 4.245715, targetX: 0.9700493, targetY: 1.288699, targetZ: 0.6981256, objX: -1.27, objScale: 2.47 };
  const g = guardFor(u).factor; let bad = 0, n = 0;
  for (const rotX of [-0.6, -0.4668147, -0.33, -0.2, 0.4, 2]) { const v = { ...u, rotX, guard: g }, map = makeDE(v), cam = cameraBasis(v); for (let j = 0; j < 10; j++) for (let i = 0; i < 16; i++) { const rd = pixelRay(cam, v.lens, i + 0.5, (j + 0.5) * 0.9, 16, 9), a = march(map, cam.eye, rd, v), b = march(map, cam.eye, rd, { ...v, stepFactor: 0.07, maxSteps: 9000 }); if (b < 0 || !solid(map, cam.eye, rd, b)) continue; n++; if (a < 0 || a - b > 0.02 * b) bad++; } }
  console.log(`strata scene: ${bad} of ${n} rays cut, guard ${g}`); ok(bad <= n * 0.005, 'strata scene has no cuts'); }
{ // Presets moved onto other territory maps, in Strata: the weights can be flat at the camera and steep further in
  let bad = 0, n = 0; for (const [k, mapType] of [['strata', 1], ['strata', 4], ['delta', 2], ['kaleido', 3]]) { const v = { ...defaults(), ...PRESETS[k].v, mapType, mix: 1, detail: 1 }, m = makeDE(v), cam = cameraBasis(v);
    for (let y = 0; y < 7; y++) for (let x = 0; x < 12; x++) { const rd = pixelRay(cam, v.lens, x + 0.5, y + 0.5, 12, 7), a = march(m, cam.eye, rd, v), b = march(m, cam.eye, rd, { ...v, stepFactor: 0.07, maxSteps: 12000 }); if (a < 0 && b < 0) continue; n++; if (a < 0 || b < 0 || a - b > 0.02 * b) bad++; } }
  console.log(`strata on other maps: ${bad} of ${n} rays wrong`); ok(bad <= n * 0.03, 'strata holds on other maps'); }
{ // A reported view (1.4.2): Bulb Reef on the gyroid map with a strong warp. Normal and fine steps must agree.
  const v = { ...D, mapType: 3, bWidth: 1.03, warpAmt: 0.89, warpFreq: 10, bSafe: 0.54, bound: 2.37, s1F: 50, s2F: 2, iterations: 16, rotX: 0.22, rotY: -0.77, dist: 3.29287, targetX: -0.8295727, targetY: -0.001136399, targetZ: 0.1888998 }, m = makeDE(v), cam = cameraBasis(v); let bad = 0, n = 0;
  for (let y = 0; y < 12; y++) for (let x = 0; x < 18; x++) { const rd = pixelRay(cam, v.lens, x + 0.5, y + 0.5, 18, 12), a = march(m, cam.eye, rd, { ...v, maxSteps: 3000 }), b = march(m, cam.eye, rd, { ...v, stepFactor: 0.1, maxSteps: 20000 }); if (a < 0 && b < 0) continue; n++; if (a < 0 || b < 0 || a - b > 0.02 * b) bad++; }
  console.log(`warped gyroid view: ${bad} of ${n} rays wrong`); ok(bad <= n * 0.05, 'warped gyroid view is solid'); }
// Photo Look: every value it sets is a real setting and one it can put back; the camera stays outside, with the subject in focus
{ const VIEW = ['dist', 'targetX', 'targetY', 'targetZ'];
  for (const k of ['sponge', 'bulbReef', 'geode', 'trinity', 'twins']) { const v = { ...D, ...PRESETS[k].v }, o = photoValues(v), w = { ...v, ...o };
    for (const id in o) { ok(PARAM_BY_ID.has(id) && coerce(PARAM_BY_ID.get(id), o[id]) === o[id], `photo ${k}: ${id} = ${o[id]}`); ok(PHOTO_KEYS.includes(id) || VIEW.includes(id), `photo restores ${id}`); }
    ok(makeDE(w)(cameraBasis(w).eye).d > 0.02, `photo ${k}: camera is clear`); ok(o.dist < v.dist, `photo ${k}: moves in`); ok(focusDistance(w) > 0 && Math.abs(focusDistance(w) - w.focalDist) < 1e-6, `photo ${k}: in focus`);
    ok(progKey(specOf(sceneUniforms(w))).endsWith('|ph') && !progKey(specOf(sceneUniforms(w), 0)).includes('|ph') && !progKey(specOf(sceneUniforms(v))).includes('|ph'), 'photo code only in photo programs'); }
  const flat = x => new Uint8Array(40000).fill(x); ok(meter(flat(40)) > 1.5 && meter(flat(250)) < 0.7 && Math.abs(meter(flat(194)) - 1) < 0.1, 'light meter'); }
{ // Jesúsbrot at t = 2: a third of a turn about its axis gives the same set
  const F = FORMULAS.find(f => f.id === 'Jesusbrot').make([2]), c = -0.5, s = Math.sqrt(3) / 2, turn = ([x, y, z]) => [c * x - s * y, s * x + c * y, z], run = q => { const S = { x: q[0], y: q[1], z: q[2], w: 1 }; F.run(S, { J1: 0, J2: 0, J3: 0 }); return [S.x, S.y, S.z]; };
  let w = 0; for (let k = 0; k < 200; k++) { const q = [Math.sin(k * 1.7) * 1.4, Math.cos(k * 2.3) * 1.4, Math.sin(k * 0.9) * 1.4], a = run(turn(q)), b = turn(run(q)); w = Math.max(w, ...a.map((x, i) => Math.abs(x - b[i]))); }
  ok(w < 1e-12, 'Jesúsbrot has its three-fold symmetry'); }
console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
