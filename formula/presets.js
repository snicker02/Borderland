// Presets, random scenes (Rebirth / Surprise me) and breeding.
import { defaults, NAMES } from './params.js';
import { FORMULAS, TRANSFORMS, F_INDEX, T_INDEX, settings, NP, NQ } from './library.js';
import { GRADIENT_NAMES, RANDOM_GRADIENTS } from '../core/engine/gradients.js';
import { makeDE, march, viewScore } from '../core/engine/de.js';
import { cameraBasis, pixelRay } from '../core/engine/camera.js';

const G = n => { const i = GRADIENT_NAMES.indexOf(n); if (i < 0) throw new Error('no gradient ' + n); return i; };
// A territory: [formula, { settings }, { x, y, z, reach, size }, [transform, { settings }, from, to]]
function scene(terr, o = {}) {
  const v = { terrs: terr.length - 1 };
  terr.forEach(([f, fs = {}, at = {}, tr], i) => {
    const S = 's' + (i + 1); if (F_INDEX[f] === undefined) throw new Error('no formula ' + f);
    v[S + 'F'] = F_INDEX[f]; Object.assign(v, settings(FORMULAS[F_INDEX[f]], S + 'P', fs));
    for (const [k, id] of [['x', 'X'], ['y', 'Y'], ['z', 'Z'], ['reach', 'Str'], ['size', 'Size']]) if (at[k] !== undefined) v[S + id] = at[k];
    if (tr) { v[S + 'T'] = T_INDEX[tr[0]]; Object.assign(v, settings(TRANSFORMS[T_INDEX[tr[0]] - 1], S + 'Q', tr[1] || {})); v[S + 'TF'] = tr[2] ?? 0; v[S + 'TT'] = tr[3] ?? 40; }
  });
  const { bt, palette, ...rest } = o;
  if (bt) { v.btT = T_INDEX[bt[0]]; Object.assign(v, settings(TRANSFORMS[T_INDEX[bt[0]] - 1], 'btQ', bt[1] || {})); v.btAmt = bt[2] ?? 0.6; v.btFrom = bt[3] ?? 0; v.btTo = bt[4] ?? 1; }
  if (palette) v.palette = G(palette);
  const out = { ...defaults(), ...v, ...rest };
  for (const id of ['showSeeds', 'showLights', 'lightPlace', 'clickMode', 'smoothMove', 'renderScale', 'maxSamples', 'exportSamples', 'recMode', 'recRes', 'recFps', 'recQuality', 'recFormat', 'recSamples']) delete out[id];   // how you work, not what the scene is
  return out;
}
const P = (label, group, terr, o) => ({ label, group, v: scene(terr, o) });
const at = (x, y, z, reach = 0, size = 1) => ({ x, y, z, reach, size });

export const PRESET_GROUPS = ['Two territories', 'Three and four', 'Shells, layers and marbling', 'Border transforms'];
export const PRESETS = {
  sponge: P('Sponge meets Icosahedron', 0, [['MengerIFS'], ['IcosahedronIFS']], { palette: 'Copper', dist: 6 }),
  bulbReef: P('Bulb Reef', 0, [['IQ-bulb'], ['OctahedronIFS']], { palette: 'Rust & Teal', dist: 6, bWidth: 1.2, warpAmt: 0.35 }),
  boxGarden: P('Box Garden', 0, [['_AmazingBox'], ['BenesiPine1']], { palette: 'Moss & Gold', dist: 6, bWidth: 1.4, rotX: -0.5 }),
  pillars: P('Pillars of the Border', 0, [['JIT_EM_Fld_PilarsOfKhwarezmi'], ['MengerKochV2']], { palette: 'Golden Hour', dist: 6.5, rotX: 0.8 }),
  melted: P('Melted Cathedral', 0, [['MengerHyper'], ['Faehrten']], { palette: 'Bone', dist: 5.8, bWidth: 1.6, warpAmt: 0.3, warpFreq: 3, foldColW: 0.15 }),
  pine: P('Pine and Crystal', 0, [['JITBenesiPineTree'], ['DodecahedronIFS']], { palette: 'Emerald', dist: 6, bWidth: 0.9 }),
  chudo: P('Quarry', 0, [['JIT_EM_N_ChudoBox'], ['Quintic']], { palette: 'Gilded Filigree', dist: 6, bWidth: 1.3 }),
  twins: P('Separate Worlds', 0, [['DodecahedronIFSex'], ['IcosahedronIFS']], { palette: 'Twilight', dist: 7.5, anchor: 1, bWidth: 2, s1X: -1.5, s2X: 1.5 }),
  jesusbrot: P('Jesúsbrot', 0, [['Jesusbrot']], { terrs: 0, palette: 'Bone', dist: 5.4, rotX: 0.12, rotY: -0.18, iterations: 13 }),
  twoBrots: P('Two Brots', 0, [['Jesusbrot'], ['Bristorbrot']], { palette: 'Electric Orchid', dist: 5.8, rotX: 0.35, rotY: -0.5, bWidth: 1.1 }),
  shoreline: P('Shoreline', 0, [['Amazing Surf'], ['IcosahedronIFS']], { palette: 'Rust & Teal', dist: 6.2, bWidth: 1.2 }),
  silk: P('Silk and Stone', 0, [['MengerIFS', {}, {}, ['_kamtor', {}, 0, 1]], ['IcosahedronIFS']], { palette: 'Chrome', dist: 6.4, bWidth: 1.2 }),
  trinity: P('Trinity', 1, [['MengerIFS', {}, at(-1.4, -0.6, 0.6)], ['IQ-bulb', {}, at(1.4, -0.6, 0.6)], ['OctahedronIFS', {}, at(0, 1.6, 0)]], { palette: 'Sunset Strip', dist: 6.5, bWidth: 1 }),
  council: P('Council of Four', 1, [['MengerKoch', {}, at(-1.3, 0, 1)], ['IcosahedronIFS', {}, at(1.3, 0, 1)], ['MsltoeSym4', {}, at(1.2, 0, -1.3)], ['koch_cube', {}, at(-1.2, 0.6, -1.3)]], { palette: 'Rust & Teal', dist: 5.5, rotX: 2.2, rotY: -0.5, bWidth: 0.7, foldColW: 0.4 }),
  delta: P('Delta', 1, [['ABoxMod2', {}, at(-1, 0.8, 0.6)], ['JCube3', {}, at(1.2, 0.8, 0.6)], ['BT2Pine', {}, at(0, -1.2, 0.8)]], { palette: 'Ocean Depths', dist: 6, bWidth: 0.8, warpAmt: 0.5 }),
  strata: P('Strata', 1, [['MengerIFS', {}, at(-1.2, 0, 0.5)], ['DodecahedronIFSex', {}, at(1.2, 0, 0.5)], ['SierpHilbert', {}, at(0, 1.4, 0)]], { palette: 'Ink Wash', dist: 6, mix: 1, bWidth: 1.6 }),
  geode: P('Cracked Geode', 2, [['Beth323'], ['DodecahedronIFSex']], { palette: 'Vaporwave', dist: 5.5, mapType: 1, mapScale: 2.3, bWidth: 0.5, warpAmt: 0.5, warpFreq: 2.6 }),
  layerCake: P('Layer Cake', 2, [['MengerIFS'], ['_AmazingBox'], ['IcosahedronIFS']], { palette: 'Candy', dist: 6.5, mapType: 2, mapScale: 0.9, bWidth: 0.5, warpAmt: 0.25 }),
  reefCrown: P('Reef Crown', 2, [['Amazing Surf'], ['IQ-bulb']], { palette: 'Spectrum', dist: 6.2, mapType: 2, mapScale: 1.3, bWidth: 0.9 }),
  marbled: P('Marbled Sponge', 2, [['MengerIFS'], ['OctKoch']], { palette: 'Shell Pink', dist: 6, mapType: 3, mapScale: 1.2, bWidth: 0.8, warpAmt: 0 }),
  rings: P('Ringwork', 2, [['JCube3'], ['DodecahedronIFSex']], { palette: 'Chrome', dist: 6.5, mapType: 4, mapScale: 0.45, mapRepeat: true, bWidth: 0.35, warpAmt: 0, rotY: -0.9 }),
  gnarled: P('Gnarled Frontier', 3, [['MengerIFS'], ['IcosahedronIFS']], { palette: 'Lava', dist: 6, bWidth: 1.6, bt: ['_gnarl3D', { 'X step': 0.35, 'Y step': 0.35, 'Z step': 0.35 }, 0.9, 0, 2] }),
  kaleido: P('Kaleidoscope Rift', 3, [['koch_cube'], ['DodecahedronIFS']], { palette: 'Aurora', dist: 5.5, bWidth: 1.4, foldColW: 0.2, bt: ['_PolyFolding', { Order: 7 }, 0.5, 1, 2] }),
  folded: P('Folded Front', 3, [['Quintic'], ['MengerIFS']], { palette: 'Magma', dist: 5.5, bWidth: 1.8, foldColW: 0.2, bt: ['_FoldingOct', {}, 0.7, 0, 3] }),
  hopalong: P('Hopalong Coast', 3, [['koch_oct'], ['MengerKochV2']], { palette: 'Deep Sea', dist: 5.5, bWidth: 1.6, foldColW: 0.2, bt: ['_hopalong', {}, 0.5, 0, 1] }),
  twisted: P('Twisted Border', 3, [['Menger3', {}, {}, ['_RotateXYonIts', { 'Reference rotation Z': 25 }]], ['DodecahedronIFS']], { palette: 'Vaporwave', dist: 6, bWidth: 1.3 }),
  icosafold: P('Icosahedral Front', 3, [['BenesiPine1', {}, {}, ['_FoldingIcosa', {}, 0, 0]], ['MengerIFS']], { palette: 'Viridis', dist: 6, bWidth: 1.2 }),
};

// ── Random scenes ───────────────────────────────────────────────────────────
const rnd = (a, b) => a + Math.random() * (b - a), ri = n => Math.floor(Math.random() * n), pick = a => a[ri(a.length)], chance = p => Math.random() < p;
// Formulas that hold together at their defaults, so random scenes start from something solid.
const SOLID = FORMULAS.map((f, i) => i).filter(i => !/^(CantorIFS|Beth651|Quadrat3D|Fuzzy|genIFS|ABoxMod1|ATetraVS2?|Mandalay-KIFS|JIT_EM_N_KalezoBox|Benesi2Pow6|RuckerBrot1|Ruckerbulb|MsltoeFoldQuat|MsltoeSym2|Riemann|KaliDucks|Kalisets1|JIT_EM_Fld_StandartBulb|Amazing Surf|ASurfMod1)$/.test(FORMULAS[i].id));
const GENTLE = ['_gnarl3D', '_gnarl2D', '_dynamic', '_hopalong', '_hopalm1', '_YplusSinZ2', '_skew', '_FoldingOct', '_FoldingIcosa', '_FoldingTetra3d', '_PolyFolding', '_Fold45single', '_RotatedAbs', '_Rotate', '_RotateXYonIts', '_boxtiling', '_hyc3Dinv', '_BenesiT1', '_cosmartin', '_helispiral', '_FlipXY', '_FlipYZ', '_BPolygonToCircle', '_BPolyhedronToSphere', '_BPolygonFromCircle', '_BenesiSpheric', '_YplusSinZ', '_RotateXYonItsP', '_SinhY', 'PolyFoldExIFS'].map(id => T_INDEX[id]).filter(Boolean);
const jitter = (rec, pre, n, amt) => Object.fromEntries(Array.from({ length: n }, (_, i) => [pre + i, rec && rec.params[i] && !rec.params[i].int && chance(0.45) ? rnd(-amt, amt) : 0]));

function randomTerritory(k) {
  const S = 's' + k, f = pick(SOLID), t = chance(0.4) ? pick(GENTLE) : 0, T = t && TRANSFORMS[t - 1];
  return { [S + 'F']: f, ...jitter(FORMULAS[f], S + 'P', NP, 0.07), [S + 'T']: t, ...jitter(T, S + 'Q', NQ, 0.12), [S + 'TF']: ri(2), [S + 'TT']: T && T.iso ? pick([1, 3, 40]) : pick([1, 1, 2]), [S + 'Str']: rnd(-0.3, 0.3), [S + 'Size']: rnd(0.8, 1.4) };
}
function randomLayout(n) {
  const o = {}, a0 = rnd(0, 6.28), y = chance(0.5) ? 0 : 0.8;
  for (let k = 1; k <= 4; k++) { const a = a0 + (k - 1) * 2 * Math.PI / n, r = rnd(0.7, 1.7); o[`s${k}X`] = r * Math.cos(a); o[`s${k}Y`] = rnd(-y, y); o[`s${k}Z`] = r * Math.sin(a); }
  const map = pick([0, 0, 0, 0, 1, 2, 3, 4]);
  return { ...o, mapType: map, mapScale: map === 3 ? rnd(0.9, 2) : rnd(0.5, 1), mapRepeat: map > 0 && chance(0.4), bWidth: rnd(0.4, 1.6), mix: chance(0.2) ? 1 : 0, warpAmt: chance(0.6) ? rnd(0.05, 0.5) : 0, warpFreq: rnd(1, 4), anchor: chance(0.4) ? rnd(0.2, 1) : 0 };
}
const randomBorder = () => { const t = chance(0.4) ? pick(GENTLE) : 0; return { btT: t, ...jitter(t && TRANSFORMS[t - 1], 'btQ', NQ, 0.12), btAmt: rnd(0.3, 0.9), btFrom: 0, btTo: pick([0, 1, 1, 3]) }; };

export function randomScene() {
  const n = pick([2, 2, 2, 3, 3, 4]);
  return { terrs: n - 1, ...randomTerritory(1), ...randomTerritory(2), ...randomTerritory(3), ...randomTerritory(4), ...randomLayout(n), ...randomBorder(), juliaMode: false, iterations: 9, stepFactor: 0.9,
    palette: pick(RANDOM_GRADIENTS), colorShift: Math.random(), colorSource: pick([0, 2, 2, 2]), foldColW: rnd(0.2, 0.5), rotX: rnd(-3.1, 3.1), rotY: rnd(-0.7, 0.3), rollX: 0, rollY: 0, rollZ: 0, dist: rnd(5.5, 7), targetX: 0, targetY: 0, targetZ: 0 };
}

// How usable is a scene? noise: the share of visible points whose neighbour a hair away on screen is missing or at a
// quite different depth. Dust scores high, surfaces low.
export function quality(v, gx = 9, gy = 6) {
  const cam = cameraBasis(v), map = makeDE(v), clear = map(cam.eye).d, cheap = { ...v, maxSteps: 120, detail: 0.15 };
  let hits = 0, noisy = 0;
  if (clear > 0.05) for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) {
    const x = (i + 0.5) / gx * 16, y = (j + 0.5) / gy * 9, t = march(map, cam.eye, pixelRay(cam, v.lens, x, y, 16, 9), cheap);
    if (t < 0) continue; hits++;
    const u = march(map, cam.eye, pixelRay(cam, v.lens, x + 0.05, y + 0.03, 16, 9), cheap);
    if (u < 0 || Math.abs(u - t) > 0.05 * t) noisy++;
  }
  const hit = hits / (gx * gy), noise = hits ? noisy / hits : 1;
  return { hit, noise, clear, ok: clear > 0.05 && hit > 0.12 && hit < 0.85 && noise < 0.45, score: (clear > 0.05 ? 1 : 0) * (1 - Math.abs(hit - 0.45)) * (1 - noise) };
}
// Draw from make() until one passes, within a time budget; otherwise the best seen.
export function firstGood(make, base, ms = 1500) {
  const t0 = performance.now(); let best = null, tries = 0;
  do { const g = make(), q = quality({ ...base, ...g }); tries++; if (!best || q.score > best.q.score) best = { g, q }; if (q.ok) break; } while (performance.now() - t0 < ms);
  return { values: best.g, q: best.q, tries };
}
export const rebirthCandidate = cur => firstGood(randomScene, { ...defaults(), ...cur, objX: 0, objY: 0, objZ: 0 }).values;
export const REBIRTH_TARGET = { hit: 0.45, lo: 0.05, hi: 0.98 };

// ── Breeding ────────────────────────────────────────────────────────────────
// Genes travel in blocks that only make sense together: a territory (formula, transform and all their settings), the
// layout (seeds and map), the border and its transform, and the look.
const TERR = ['F', 'T', 'TF', 'TT', 'Str', 'Size', ...Array.from({ length: NP }, (_, i) => 'P' + i), ...Array.from({ length: NQ }, (_, i) => 'Q' + i)];
const LAYOUT = ['mapType', 'mapScale', 'mapRepeat', 'anchor', ...[1, 2, 3, 4].flatMap(k => ['X', 'Y', 'Z'].map(a => `s${k}${a}`))];
const BORDER = ['bWidth', 'mix', 'warpAmt', 'warpFreq'], BT = ['btT', 'btAmt', 'btFrom', 'btTo', ...Array.from({ length: NQ }, (_, i) => 'btQ' + i)];
const JULIA = ['juliaMode', 'juliaCX', 'juliaCY', 'juliaCZ'], LOOK = ['palette', 'colorShift', 'colorSource', 'foldColW', 'gradC1', 'gradC2', 'gradC3', 'gradC4', 'gradC5', 'gradIris', 'gradIrisName', 'gradIrisId', 'gradStops', 'gradRepeat'];
const take = (o, ids) => Object.fromEntries(ids.filter(i => o[i] !== undefined).map(i => [i, o[i]]));
export function cross(a, b, mutation = 0.25) {
  const terr = p => Array.from({ length: (p.terrs | 0) + 1 }, (_, i) => TERR.map(x => p[`s${i + 1}${x}`]));
  const A = terr(a), B = terr(b), n = Math.max(2, chance(0.5) ? A.length : B.length), shuffle = x => x.map(y => [Math.random(), y]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
  const sa = shuffle(A), sb = shuffle(B), genes = shuffle([sa.shift(), sb.shift(), ...shuffle([...sa, ...sb])].slice(0, n));   // at least one territory from each parent
  while (genes.length < n) genes.push(pick([...A, ...B]));
  const out = { terrs: n - 1, ...take(pick([a, b]), LAYOUT), ...take(pick([a, b]), BORDER), ...take(pick([a, b]), BT), ...take(chance(0.8) ? a : b, JULIA), ...take(pick([a, b]), LOOK), iterations: Math.max(a.iterations, b.iterations), stepFactor: Math.min(a.stepFactor, b.stepFactor) };
  genes.forEach((g, i) => TERR.forEach((x, j) => { out[`s${i + 1}${x}`] = g[j]; }));
  // both parents may have had fewer seeds than the child: make sure none sit on top of each other
  for (let k = 2; k <= n; k++) for (let j = 1; j < k; j++) if (Math.hypot(...['X', 'Y', 'Z'].map(c => out[`s${k}${c}`] - out[`s${j}${c}`])) < 0.4) for (const c of 'XYZ') out[`s${k}${c}`] = rnd(-1.6, 1.6);
  if (mutation > 0) for (let k = 1; k <= n; k++) {
    const f = FORMULAS[out[`s${k}F`]];
    f.params.forEach((p, i) => { if (!p.int && chance(mutation * 0.6)) out[`s${k}P${i}`] += rnd(-1, 1) * 0.15 * mutation; });
    for (const c of 'XYZ') if (chance(mutation)) out[`s${k}${c}`] += rnd(-0.5, 0.5);
  }
  if (chance(mutation * 0.4)) Object.assign(out, randomBorder());
  if (chance(mutation * 0.5)) out.bWidth = rnd(0.4, 1.6);
  return out;
}
export { viewScore, NAMES };
