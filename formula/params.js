// Borderland's parameters (the LEFT dock). The right dock (scene & output) is Organon's.
import { defineParams, marchParams } from '../core/engine/params.js';
import { FORMULAS, TRANSFORMS, NP, NQ } from './library.js';
export * from '../core/engine/params.js';

export const NAMES = 'ABCD';
const tn = ['None', ...TRANSFORMS.map(t => t.label)], R = (id, label, group, min, max, def, o = {}) => ({ id, label, type: 'range', group, min, max, step: 0.01, def, ...o });
export const GROUPS_LEFT = [
  { id: 'presets', side: 'left', title: 'Presets', accent: true, open: true },
  { id: 'map', side: 'left', title: 'Territories & Borders', accent: true, open: true },
  ...[...NAMES].map(k => ({ id: 'terr' + k, side: 'left', title: 'Territory ' + k, accent: true })),
  { id: 'bt', side: 'left', title: 'Border Transform', accent: true },
  { id: 'breed', side: 'left', title: 'Breeding', accent: true },
  { id: 'julia', side: 'left', title: 'Julia' },
  { id: 'iter', side: 'left', title: 'Iteration' },
];
export const SEED_DEF = [[-1.2, 0, 0], [1.2, 0, 0], [0, 1.8, 0], [0, -1.8, 0]];
const DEF_F = ['MengerIFS', 'IcosahedronIFS', 'OctahedronIFS', 'DodecahedronIFS'].map(id => Math.max(0, FORMULAS.findIndex(f => f.id === id)));
const slots = (pre, n) => Array.from({ length: n }, (_, i) => ({ id: pre + i, label: pre + i, type: 'hidden', group: 'map', min: -0.3, max: 0.3, step: 0.0001, def: 0, hardMin: -8, hardMax: 8, mutate: false, slot: true }));

const terr = (k, i) => {
  const g = 'terr' + NAMES[i], gate = i ? { gate: 'terrs', gateEq: [1, 2, 3].filter(n => n >= i) } : {}, S = 's' + k, tr = { gate: S + 'T', gateEq: TRANSFORMS.map((_, j) => j + 1) };
  return [
    { id: S + 'F', label: 'Formula', type: 'select', group: g, options: FORMULAS.map(f => f.label), def: DEF_F[i], ...gate },
    ...['X', 'Y', 'Z'].map((a, j) => R(S + a, 'Seed ' + a, g, -5, 5, SEED_DEF[i][j], { step: 0.001, mutate: true, ...(j ? {} : { section: 'Seed (or drag its dot in the view)' }), ...gate })),
    R(S + 'Str', 'Reach', g, -2, 2, 0, { mutate: true, ...gate }),
    R(S + 'Size', 'Fractal Size', g, 0.1, 4, 1, { hardMin: 0.01, hardMax: 100, mutate: true, ...gate }),
    { id: S + 'T', label: 'Transform', type: 'select', group: g, options: tn, def: 0, ...gate },
    R(S + 'TF', 'From iteration', g, 0, 20, 0, { step: 1, int: true, hardMin: 0, hardMax: 64, row: S + 'tr', ...tr }),
    R(S + 'TT', 'To iteration', g, 0, 40, 40, { step: 1, int: true, hardMin: 0, hardMax: 64, row: S + 'tr', ...tr }),
    ...slots(S + 'P', NP), ...slots(S + 'Q', NQ),
  ];
};
const two = { gate: 'terrs', gateEq: [1, 2, 3] }, map1 = { gate: 'mapType', gateEq: [1, 2, 3, 4] };
export const FORMULA_PARAMS = [
  { id: 'terrs', label: 'Territories', type: 'select', group: 'map', options: ['1 (plain formula)', '2', '3', '4'], def: 1 },
  { id: 'mapType', label: 'Territory Map', type: 'select', group: 'map', options: ['Seeds (cells around points)', 'Shells (core to crust)', 'Layers (stacked in Y)', 'Gyroid marbling', 'Rings (around Y)'], def: 0, ...two },
  R('mapScale', 'Territory Thickness', 'map', 0.05, 5, 1, { hardMin: 0.01, mutate: true, ...map1 }),
  { id: 'mapRepeat', label: 'Repeat Territories', type: 'bool', group: 'map', def: false, gate: 'mapType', gateEq: [1, 2, 4] },
  R('bWidth', 'Border Width', 'map', 0.02, 5, 1, { hardMin: 0.001, mutate: true, section: 'Border', ...two }),
  { id: 'mix', label: 'Inside the Border', type: 'select', group: 'map', options: ['Blend (melted)', 'Strata (formulas take turns)'], def: 0, ...two },
  R('warpAmt', 'Border Warp', 'map', 0, 1.5, 0.2, { hardMin: 0, mutate: true, ...two }),
  R('warpFreq', 'Warp Frequency', 'map', 0.1, 10, 2, { hardMin: 0, mutate: true, ...two }),
  R('anchor', 'Fractals Sit on Their Seeds', 'map', 0, 1, 0, { mutate: true, ...two }),
  R('bSafe', 'Border Accuracy', 'map', 0, 2, 0.6, { hardMin: 0, hardMax: 10, interp: 'none', ...two }),
  R('bound', 'Bounding Radius (0 = off)', 'map', 0, 8, 2.6, { hardMin: 0, hardMax: 1000 }),
  { id: 'showSeeds', label: 'Show Seeds in the View', type: 'bool', group: 'map', def: true, interp: 'none', noReset: true, ...two },
  ...[1, 2, 3, 4].flatMap(terr),
  { id: 'btT', label: 'Transform', type: 'select', group: 'bt', options: tn, def: 0 },
  R('btAmt', 'Amount', 'bt', 0, 1, 0.6, { hardMin: 0, hardMax: 1, mutate: true, gate: 'btT', gateEq: TRANSFORMS.map((_, j) => j + 1) }),
  R('btFrom', 'From iteration', 'bt', 0, 20, 0, { step: 1, int: true, hardMin: 0, hardMax: 64, row: 'btr', gate: 'btT', gateEq: TRANSFORMS.map((_, j) => j + 1) }),
  R('btTo', 'To iteration', 'bt', 0, 40, 1, { step: 1, int: true, hardMin: 0, hardMax: 64, row: 'btr', gate: 'btT', gateEq: TRANSFORMS.map((_, j) => j + 1) }),
  ...slots('btQ', NQ),
  { id: 'juliaMode', label: 'Julia Mode', type: 'bool', group: 'julia', def: false },
  ...['X', 'Y', 'Z'].map((a, j) => R('juliaC' + a, 'J' + a, 'julia', -2, 2, [0.5, 0.3, -0.2][j], { step: 0.001, row: 'jc', gate: 'juliaMode', mutate: true })),
  { id: 'iterations', label: 'Iterations', type: 'range', group: 'iter', min: 1, max: 30, step: 1, def: 10, int: true, hardMin: 1, hardMax: 64 },
  { id: 'guardOn', label: 'Prevent Cuts in Surfaces', type: 'bool', group: 'iter', def: true, interp: 'none' },
  { id: 'guard', label: 'Safe step (measured)', type: 'hidden', group: 'iter', min: 0.05, max: 1, step: 0.01, def: 1, hardMin: 0.05, hardMax: 1 },
  ...marchParams({ stepFactor: { def: 1, max: 1, hardMax: 1 }, maxSteps: { def: 900 }, maxDist: { def: 60 } }),
];

defineParams({
  groups: GROUPS_LEFT, params: FORMULA_PARAMS,
  scene: { expSmooth: true, after: { renderScale: [{ id: 'smoothMove', label: 'Lower Detail While Moving', type: 'bool', group: 'quality', def: true, interp: 'none', noReset: true }] }, override: {
    dist: { def: 7 }, stepAO: { def: 2 }, rotX: { def: 0.35 }, rotY: { def: -0.35 }, lens: { def: 1.4 },
    colorSource: { options: ['Orbit trap', 'Territory', 'Territory + trap', 'Border glow'], def: 2 }, foldColW: { label: 'Territory Colour ×', gateEq: [1, 2, 3], def: 0.35 }, colorIters: { gateEq: [0, 2] },
    matAssign: { options: ['Single (Slot A)', 'Territory', 'Orbit Trap', 'Colour Index', 'Crease Depth', 'Height', 'Facing Up'] }, matScale: { def: 0.333 },
    tonemap: { def: 1 }, shadows: { def: true }, aoStrength: { def: 0.6 }, volumetric: { def: 0 }, fog: { def: 0.05 }, ambient: { def: 0.3 }, brightness: { def: 1.6 }, bgColor: { def: '#020205' },
  } },
});

// Which hidden slots do something now: Evolve and the mutation grid only touch those.
export function syncMutable(v, byId) {
  const n = (v.terrs | 0) + 1, on = (id, x) => { const p = byId.get(id); if (p) p.mutate = x; };
  for (let k = 1; k <= 4; k++) {
    const f = FORMULAS[v[`s${k}F`] | 0], t = TRANSFORMS[(v[`s${k}T`] | 0) - 1];
    for (let i = 0; i < NP; i++) on(`s${k}P${i}`, k <= n && !!f.params[i] && !f.params[i].int);
    for (let i = 0; i < NQ; i++) on(`s${k}Q${i}`, k <= n && !!t && !!t.params[i] && !t.params[i].int);
  }
  const b = TRANSFORMS[(v.btT | 0) - 1]; for (let i = 0; i < NQ; i++) on(`btQ${i}`, n > 1 && !!b && !!b.params[i] && !b.params[i].int);
}
