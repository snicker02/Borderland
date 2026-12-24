// Converts MB3D formulas (TheArchCoder's Nightkite-Frags, GLSL 3.30) into formula/mb3d-lib.js:
// a WebGL1 template and a JavaScript twin per formula.
//   node tools/mb3d-convert.mjs <Nightkite-Frags>/MB3D [formula/mb3d-lib.js] [ids.json]
// ids.json (optional): the names to keep. Without it everything convertible is written (used for screening).
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const [root, out = 'formula/mb3d-lib.js', only] = process.argv.slice(2);
const keep = only ? new Set(JSON.parse(readFileSync(only, 'utf8'))) : null;
const strip = s => s.replace(/\/\/.*/g, '');
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const word = (s, w, r) => s.replace(new RegExp(`(?<![\\w.$])${reEsc(w)}\\b`, 'g'), r);
const list = [], skipped = [];

function functions(src) {              // top-level functions: { type, name, args, body }
  const fns = []; const re = /^(\w+) (\w+)\(([^)]*)\)\s*\{/gm; let m;
  while ((m = re.exec(src))) {
    let d = 1, i = re.lastIndex; while (d && i < src.length) { if (src[i] === '{') d++; else if (src[i] === '}') d--; i++; }
    fns.push({ type: m[1], name: m[2], args: m[3], body: src.slice(re.lastIndex, i - 1), start: m.index, end: i }); re.lastIndex = i;
  }
  return fns;
}
// GLSL statement list → JavaScript (the converted code is scalar: float / int / bool / ternaries / if / for)
function js(body, exit) {
  let s = body.replace(/\bconst (float|int|bool)\b/g, 'const').replace(/(?<!const )\b(float|int|bool) (?=\w+\s*(=|;|,))/g, 'let ');
  s = s.replace(/(\d)\.(?!\d)/g, '$1.0').replace(/\b(\d+)u\b/g, '$1');
  if (exit) s = s.replace(/\breturn;/g, `{ ${exit} return; }`);
  return s;
}
function convert(cat, id) {
  const wrap = readFileSync(`${root}/${cat}/${id}.frag`, 'utf8'), raw = readFileSync(`${root}/Include/Formulas/${id}.frag`, 'utf8');
  const mode = (wrap.match(/#define M3_MODE (\d)/) || [])[1];
  let src = strip(raw).replace(/#\w+.*/g, '');
  const params = [];
  src = src.replace(/uniform (\w+) (\w+);\s*(slider|checkbox)\[([^\]]*)\]/g, (_, t, n, k, a) => {
    if (!['float', 'int', 'bool'].includes(t)) throw 'param type ' + t;
    const [lo, d, hi] = k === 'checkbox' ? [0, a === 'true' ? 1 : 0, 1] : a.split(',').map(Number);
    const label = (raw.match(new RegExp(`// (.*)\\nuniform \\w+ ${n};`)) || [0, n.replace(/_/g, ' ')])[1].trim();
    params.push({ n, label, min: lo, max: hi, def: d, int: t !== 'float' || undefined, t }); return '';
  });
  if (/\bvec[234]\b|\bmat4\b|\bout \w+ |\binout float \w+(?=[^)]*\)\s*\{[^]*return \w)|<<|>>|\buint\b|(?<!&)&(?!&)|(?<!\|)\|(?!\|)|floatBits|BitsTo|m3_(bits32|fbits|hi32|lo32|combine|umulhi|udiv|urem|map_)|\bwhile\b|\bswitch\b|\bnHybrid\b|M3_NAN|M3_INF/.test(src)) throw 'needs integer / vector code';
  let loops = 0; src = src.replace(/for \(;;\)/g, () => { const n = 'lp' + loops++; return `for (int ${n} = 0; ${n} < 64; ${n}++)`; });   // WebGL1 loops need a fixed length
  const fns = functions(src), run = fns.find(f => /_formula$/.test(f.name)), prep = fns.find(f => /_prepare$/.test(f.name));
  const helpers = fns.filter(f => f !== run && f !== prep);
  let top = src; for (const f of [...fns].reverse()) top = top.slice(0, f.start) + top.slice(f.end);
  const globals = [...top.matchAll(/^\s*(float|mat3|int|bool) (\w+)( = [^;]+)?;/gm)].map(m => ({ t: m[1], n: m[2], init: m[3] || '' }));
  const consts = [...top.matchAll(/^\s*const (float|int) (\w+) = ([^;]+);/gm)];
  const rest = top.replace(/^\s*(const )?(float|mat3|int|bool) \w+( = [^;]+)?;/gm, '').trim(); if (rest) throw 'top-level: ' + rest.slice(0, 60);
  // ── GLSL: packed uniforms ($F<n>, $M<n>), per-territory names ($_)
  let g = helpers.map(f => `${f.type} ${f.name}(${f.args}) {${f.body}}`).join('\n') + `\nvoid ${run.name}(${run.args}) {${run.body}}\n`;
  const uses = n => new RegExp(`(?<![\\w.])${n}\\b`).test(g);
  const floats = [], mats = [];
  params.forEach((p, i) => { if (uses(p.n)) { const k = floats.length; floats.push(p.n); g = word(g, p.n, p.t === 'float' ? `$F${k}$` : p.t === 'bool' ? `($F${k}$ > 0.5)` : `int(floor($F${k}$ + 0.5))`); } });
  for (const x of globals) if (uses(x.n)) {
    if (x.t === 'mat3') { g = word(g, x.n, `$M${mats.length}$`); mats.push(x.n); }
    else { const k = floats.length; floats.push(x.n); g = word(g, x.n, x.t === 'float' ? `$F${k}$` : x.t === 'bool' ? `($F${k}$ > 0.5)` : `int(floor($F${k}$ + 0.5))`); }
  }
  for (const c of consts) g = `const ${c[1]} $_${c[2]} = ${c[3]};\n` + word(g, c[2], `$_${c[2]}`);
  for (const f of helpers) g = word(g, f.name, `$_${f.name}`);
  g = word(g, 'M3Iteration', 'M3It'); g = word(g, run.name, '$_run').replace(/^\s*\n/gm, '');
  // ── JavaScript
  const save = 'S.x = x; S.y = y; S.z = z; S.w = w;';
  const J = `(P) => {
${params.length ? `  const [${params.map(p => p.n).join(', ')}] = P;\n` : ''}${consts.map(c => `  const ${c[2]} = ${c[3]};\n`).join('')}${globals.map(x => `  let ${x.n}${x.init};\n`).join('')}${prep ? js(prep.body).trim().split('\n').map(l => '  ' + l.trim()).join('\n') + '\n' : ''}${helpers.map(f => `  function ${f.name}(${f.args.split(',').map(a => a.trim().split(' ').pop()).join(', ')}) {${js(f.body)}}\n`).join('')}  return {
    f: [${floats.join(', ')}], m: [${mats.join(', ')}],
    run(S, it) { let { x, y, z, w } = S;${js(run.body, save)}  ${save} }
  };
}`;
  const usesC = /\bit\.J[1-3]\b/.test(run.body), usesW = /(?<![\w.])w\s*=/.test(run.body);
  if (/\bit\.(C[1-3]|Deriv|DoJulia|J4|W)\b/.test(run.body) && !/it\.C[1-3]/.test('')) throw 'needs MB3D state';
  const by = ((raw.match(/^\/\/ *(.*\b(?:formula|made|invent|implement|suggest|propos|coded|code|idea|creat|based|author)\w*\b[^\n]*\bby\b.*)$/im) || [])[1] || '').trim().slice(0, 150);
  list.push({ by, id, cat, kind: cat === 'Transforms' ? 'transform' : 'formula', analytic: mode === '0' && usesW, usesC, params, nf: floats.length, nm: mats.length, glsl: g, J, pow: +(raw.match(/SIPOWER=(\d+)/) || [0, 0])[1] });
}
for (const cat of ['3D', 'Transforms']) for (const f of readdirSync(`${root}/${cat}`).sort()) {
  const id = f.replace(/\.frag$/, ''); if (keep && !keep.has(id)) continue;
  try { convert(cat, id); } catch (e) { skipped.push(`${id}: ${e.message || e}`); }
}
const q = s => '`' + s.replace(/\\/g, '\\\\').replace(/`/g, '\\`') + '`';
writeFileSync(out, `// GENERATED by tools/mb3d-convert.mjs — do not edit.
// Mandelbulb3D formulas (github.com/thargor6/mb3d), decompiled and converted to GLSL by TheArchCoder
// (github.com/thearchcoder/Nightkite-Frags, LGPL 2.1; sources and license in mb3d/), adapted here to WebGL1 and JavaScript.
// Licensed under the GNU LGPL 2.1, unlike the rest of this app (MIT).
import { abs, sin, cos, tan, asin, acos, exp, log, sqrt, pow, floor, ceil, min, max, sign, trunc, sinh, cosh, tanh, atan, exp2, log2, fract, mod, clamp, mix, step, radians, degrees, inversesqrt, roundEven, round, float, int,
  m3_f32, m3_sqr, m3_mod_trunc, m3_frac_d, m3_signbit, m3_rcp, m3_ipow, m3_dpow, m3_exp_x87, m3_exp2_x87, m3_pow_x87, m3_asin_d, m3_acos_d, m3_sinh_d, m3_rot3, m3_idiv, m3_imod, m3_round_int, m3_trunc_int, isnan, isinf } from './mb3d-math.js';

export const LIB = [
${list.map(r => `{ id: ${JSON.stringify(r.id)}, by: ${JSON.stringify(r.by)}, kind: '${r.kind}', analytic: ${r.analytic}, usesC: ${r.usesC}, pow: ${r.pow}, nf: ${r.nf}, nm: ${r.nm},
  params: ${JSON.stringify(r.params.map(({ t, n, ...p }) => p))},
  glsl: ${q(r.glsl)},
  make: ${r.J} }`).join(',\n')}
];
`);
console.log(list.length, 'converted:', list.filter(r => r.kind === 'formula').length, 'formulas,', list.filter(r => r.kind === 'transform').length, 'transforms;', skipped.length, 'skipped');
if (process.env.V) console.log(skipped.join('\n'));
