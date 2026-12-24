// Borderland's panel extras: each formula's own settings, seed dots you can drag in the view, and breeding.
import { FORMULAS, TRANSFORMS, real, unit } from './library.js';
import { PARAM_BY_ID, NAMES, syncMutable } from './params.js';
import { PRESETS, cross, firstGood, randomScene } from './presets.js';
import { cameraBasis } from '../core/engine/camera.js';
import { objectTransform, mat3MulVec } from '../core/engine/vec.js';

export const SEED_COLORS = ['#f2a65a', '#6cc5e8', '#b6e36b', '#e58ad0'];
const btn = (label, title, run, cls = 'action-btn sm') => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = label; b.title = title; b.addEventListener('click', run); return b; };

export function setupUI(ctx) {
  const { state, panel, el, toast, pushHistory, pushSnapshot } = ctx;
  const sync = () => syncMutable(state.values, PARAM_BY_ID);
  sync();

  // ── A formula's own settings: rebuilt when the formula changes ────────────
  const editors = [];
  function editor(selId, pre, recOf, where) {
    const box = el('div', 'bl-set'); box.dataset.sk = 'keep'; where.after(box);
    let rows = [], shown;
    const build = () => {
      const rec = recOf(); if (rec === shown) return; shown = rec; rows = []; box.replaceChildren();
      box.hidden = !rec; if (!rec) return;
      if (rec.by) { const n = el('p', 'bl-by'); n.textContent = rec.by; box.append(n); }
      if (!rec.params.length) { const n = el('p', 'bl-by'); n.textContent = 'No settings.'; box.append(n); }
      rec.params.forEach((p, i) => {
        const id = pre + i, row = el('div', 'bl-row'), lab = el('label'), num = el('input'), sl = el('input'), rs = btn('↺', 'Reset to ' + +p.def.toFixed(3), () => { pushHistory(); state.set(id, 0, 'ui'); }, 'bl-rs');
        const uid = 'bl-' + id; lab.htmlFor = uid; lab.textContent = p.label; lab.title = p.label;
        num.type = 'number'; num.step = p.int ? 1 : 'any'; num.setAttribute('aria-label', p.label);
        sl.type = 'range'; sl.id = uid; sl.min = p.min; sl.max = p.max; sl.step = p.int ? 1 : (p.max - p.min) / 4000;
        const put = x => { const v = parseFloat(x); if (Number.isFinite(v)) state.set(id, unit(p, v), 'ui'); };
        sl.addEventListener('pointerdown', () => pushHistory()); sl.addEventListener('input', () => put(sl.value));
        num.addEventListener('focus', () => pushHistory()); num.addEventListener('change', () => { put(num.value); num.blur(); });
        row.append(lab, num, rs, sl); box.append(row);
        rows.push({ id, show() { const v = real(p, state.get(id)); if (document.activeElement !== num) num.value = p.int ? v : +v.toFixed(4); sl.value = v; rs.classList.toggle('at-default', Math.abs(state.get(id)) < 1e-6); } });
      });
      rows.forEach(r => r.show());
    };
    const E = { build, refresh: id => rows.forEach(r => { if (r.id === id) r.show(); }), pre }; editors.push(E); build(); return E;
  }
  for (let k = 1; k <= 4; k++) {
    const F = 's' + k + 'F', T = 's' + k + 'T', g = panel.group('terr' + NAMES[k - 1]), gate = { gate: 'terrs', gateEq: [1, 2, 3].filter(n => n >= k - 1) };
    editor(F, `s${k}P`, () => (k > (state.get('terrs') | 0) + 1 ? null : FORMULAS[state.get(F) | 0]), panel.controls.get(F).wrap);
    const last = panel.controls.get(`s${k}TT`).wrap.closest('.grid') || panel.controls.get(`s${k}TT`).wrap;
    editor(T, `s${k}Q`, () => (k > (state.get('terrs') | 0) + 1 ? null : TRANSFORMS[(state.get(T) | 0) - 1]), last);
    if (k > 1) {
      const off = el('div', 'bl-off'); off.dataset.sk = 'keep';
      off.append(Object.assign(el('p', 'bl-by'), { textContent: `Territory ${NAMES[k - 1]} is off.` }), btn(`Add territory ${NAMES[k - 1]}`, `Use ${k} territories`, () => { pushHistory(); state.set('terrs', k - 1, 'ui'); }));
      g.prepend(off); panel.gateNode(off, { gate: 'terrs', gateEq: [0, 1, 2].filter(n => n < k - 1) });
    }
  }
  editor('btT', 'btQ', () => TRANSFORMS[(state.get('btT') | 0) - 1], panel.controls.get('btTo').wrap.closest('.grid'));

  // Picking a formula starts it at its own defaults; one undo step returns to the old one with its settings.
  const prev = { ...state.values };
  state.onChange((id, v, src) => {
    const m = /^(s[1-4])([FT])$/.exec(id), bt = id === 'btT';
    if ((m || bt) && src === 'ui') {
      pushSnapshot({ ...state.values, [id]: prev[id] });
      const pre = bt ? 'btQ' : m[1] + (m[2] === 'F' ? 'P' : 'Q'), o = {}; for (let i = 0; i < 16; i++) if (PARAM_BY_ID.has(pre + i)) o[pre + i] = 0;
      state.setMany(o);
      const T = m && m[2] === 'T' ? TRANSFORMS[v - 1] : null;   // warps run on the first iterations only, folds on all
      if (T) state.setMany({ [m[1] + 'TF']: 0, [m[1] + 'TT']: T.iso ? 40 : 1 });
    }
    if (m || bt || id === 'terrs') { sync(); prev[id] = v; editors.forEach(E => E.build()); }
    else if (/[PQ]\d+$/.test(id)) editors.forEach(E => id.startsWith(E.pre) && E.refresh(id));
  });

  // ── Cut guard: measured in a worker shortly after the shape or the view settles ──
  let gw = null, gid = 0, gt = 0, gsig = '', gready = false;
  const SHAPE = /^(s[1-4]|bt|terrs|map|mix|bWidth|bSafe|bound|warp|anchor|julia|iterations|obj|guardOn)/, VIEW = /^(rotX|rotY|dist|target[XYZ]|lens|roll[XYZ])$/;
  const shapeSig = () => { const v = state.values; let s = ''; for (const id in v) if (SHAPE.test(id)) s += v[id] + ','; return s; };
  const measureSoon = ms => { clearTimeout(gt); gid++; gt = setTimeout(() => { if (gw && gready && state.get('guardOn')) { gsig = shapeSig(); gw.postMessage({ id: gid, values: { ...state.values } }); } }, ms); };
  try {
    gw = new Worker(new URL('./guard-worker.js', import.meta.url), { type: 'module' });
    gw.onerror = () => { gw = null; };
    let shape = '';
    gw.onmessage = e => {
      if (e.data.ready) { gready = true; measureSoon(50); return; }
      if (e.data.id !== gid) return;
      const same = shape === gsig; shape = gsig;                       // a new angle on the same shape can only make it more careful
      state.set('guard', same ? Math.min(state.get('guard'), e.data.factor) : e.data.factor);
    };
    state.onChange(id => { if (SHAPE.test(id)) measureSoon(350); else if (VIEW.test(id)) measureSoon(900); });
  } catch { /* no module workers here: scenes keep the step size they were saved with */ }

  // ── Seeds in the view ─────────────────────────────────────────────────────
  const stage = document.getElementById('stage'), canvas = document.getElementById('view'), layer = el('div', 'bl-seeds');
  const dots = [1, 2, 3, 4].map(k => {
    const d = el('button', 'bl-seed', NAMES[k - 1]); d.type = 'button'; d.style.cssText = `--c:${SEED_COLORS[k - 1]};border-color:${SEED_COLORS[k - 1]};background:rgba(12,12,20,0.75);color:#fff`; d.title = `Seed ${NAMES[k - 1]}: drag to move its territory`; layer.append(d);
    let drag = null;
    d.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); d.setPointerCapture(e.pointerId); pushHistory(); drag = { x: e.clientX, y: e.clientY, p: world(k) }; d.classList.add('on'); });
    d.addEventListener('pointermove', e => {
      if (!drag) return; const v = state.values, cam = cameraBasis(v), r = canvas.getBoundingClientRect(), s = Math.min(r.width, r.height);
      const z = dot(sub(drag.p, cam.eye), cam.forward) / v.lens / s, dx = (e.clientX - drag.x) * z, dy = -(e.clientY - drag.y) * z;
      const T = objectTransform(v), q = mat3MulVec(T.inv, sub(drag.p.map((c, i) => c + cam.right[i] * dx + cam.up[i] * dy), T.pos)).map(c => c / T.s);
      state.setMany({ [`s${k}X`]: q[0], [`s${k}Y`]: q[1], [`s${k}Z`]: q[2] });
    });
    for (const t of ['pointerup', 'pointercancel']) d.addEventListener(t, () => { drag = null; d.classList.remove('on'); });
    d.addEventListener('keydown', e => { const s = { ArrowLeft: ['X', -1], ArrowRight: ['X', 1], ArrowUp: ['Y', 1], ArrowDown: ['Y', -1] }[e.key]; if (s) { e.preventDefault(); e.stopPropagation(); state.set(`s${k}${s[0]}`, state.get(`s${k}${s[0]}`) + s[1] * 0.05); } });
    return d;
  });
  const sub = (a, b) => a.map((x, i) => x - b[i]), dot = (a, b) => a.reduce((t, x, i) => t + x * b[i], 0);
  function world(k) { const v = state.values, T = objectTransform(v); return mat3MulVec(T.R, ['X', 'Y', 'Z'].map(a => v[`s${k}${a}`] * T.s)).map((c, i) => c + T.pos[i]); }
  stage.append(layer);
  let sig = '';
  (function place() {
    requestAnimationFrame(place);
    const v = state.values, n = (v.terrs | 0) + 1, on = v.showSeeds && n > 1 && ((v.mapType | 0) === 0 || v.anchor > 0);
    const r = canvas.getBoundingClientRect(), o = stage.getBoundingClientRect(), s = [state.version, r.x - o.x, r.y - o.y, r.width, r.height, on].join();
    if (s === sig) return; sig = s; layer.hidden = !on; if (!on) return;
    const cam = cameraBasis(v), m = Math.min(r.width, r.height);
    dots.forEach((d, i) => {
      const q = sub(world(i + 1), cam.eye), z = dot(q, cam.forward), x = r.x - o.x + r.width / 2 + dot(q, cam.right) / z * v.lens * m, y = r.y - o.y + r.height / 2 - dot(q, cam.up) / z * v.lens * m;
      d.hidden = i >= n || z <= 0 || x < 0 || y < 0 || x > o.width || y > o.height;
      d.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
    });
  })();

  // ── Territories group: quick border tools ─────────────────────────────────
  const tools = el('div', 'grid grid-2');
  tools.append(btn('Swap A and B', 'Exchange the formulas of territories A and B', () => {
    pushHistory(); const v = state.values, o = {};
    for (const id in v) { const m = /^s([12])(F|T|TF|TT|Size|P\d+|Q\d+)$/.exec(id); if (m) o[`s${3 - m[1]}${m[2]}`] = v[id]; }
    state.setMany(o);
  }), btn('New formulas', 'Keep the territories where they are and draw new random formulas', () => {
    pushHistory();
    const r = firstGood(() => { const g = randomScene(), o = {}; for (const id in g) if (/^s[1-4](F|T|TF|TT|P\d+|Q\d+)$/.test(id)) o[id] = g[id]; return o; }, state.values);
    state.setMany(r.values); toast(`${(state.get('terrs') | 0) + 1} new formulas`);
  }));
  panel.group('map').append(tools); panel.gateNode(tools, { gate: 'terrs', gateEq: [1, 2, 3] });

  // ── Breeding ──────────────────────────────────────────────────────────────
  const box = panel.group('breed'), parents = [], list = el('div', 'bl-parents'), note = el('p', 'bl-by'); let mutation = 0.25, filter = true;
  list.dataset.sk = note.dataset.sk = 'keep';
  const snap = () => { const c = document.createElement('canvas'); c.width = 96; c.height = 64; const s = Math.max(96 / canvas.width, 64 / canvas.height), w = canvas.width * s, h = canvas.height * s; c.getContext('2d').drawImage(canvas, (96 - w) / 2, (64 - h) / 2, w, h); return c; };
  const draw = () => {
    list.replaceChildren(...parents.map((p, i) => {
      const f = el('div', 'bl-parent'), x = btn('✕', 'Remove this parent', () => { parents.splice(i, 1); draw(); }, 'bl-x'), g = btn('', 'Go back to this parent', () => { pushHistory(); state.setMany(p.v); }, 'bl-go'); g.setAttribute('aria-label', `Go back to parent ${i + 1}`);
      g.append(p.c); f.append(g, x); return f;
    }));
    note.textContent = parents.length > 1 ? 'A child takes whole territories from two of these parents, plus the layout, border and colours of one or the other.'
      : parents.length ? 'Find another fractal you like and keep it too. Until then, Breed crosses this one with a random preset.' : 'Keep fractals you like as parents, then breed them. With none kept, Breed crosses the current fractal with a random preset.';
  };
  const keep = btn('Keep as parent', 'Add the current fractal to the parents', () => { if (parents.length >= 8) { toast('Eight parents is the most: remove one first'); return; } parents.push({ v: state.snapshot(), c: snap() }); draw(); toast(`Parent ${parents.length} kept`); }, 'action-btn sm primary');
  const breed = btn('Breed', 'Make a child of two parents', () => {
    const presets = Object.values(PRESETS), any = () => presets[Math.floor(Math.random() * presets.length)].v, i = Math.floor(Math.random() * parents.length);
    const a = parents.length ? parents[i].v : state.snapshot(), b = parents.length > 1 ? parents[(i + 1 + Math.floor(Math.random() * (parents.length - 1))) % parents.length].v : any();
    pushHistory();
    const r = filter ? firstGood(() => cross(a, b, mutation), state.values, 2500) : { values: cross(a, b, mutation), tries: 1 };
    state.setMany(r.values); toast(r.tries > 1 ? `Bred · ${r.tries - 1} empty or dusty ${r.tries === 2 ? 'child' : 'children'} skipped` : 'Bred');
  }, 'action-btn sm primary');
  const row = el('div', 'grid grid-2'); row.append(keep, breed);
  const mu = el('div', 'slider-row'); mu.innerHTML = '<div class="label-val"><span class="lbl">Mutation</span><span class="val">0.25</span></div><input type="range" min="0" max="1" step="0.01" value="0.25" id="blMut">';
  mu.querySelector('input').addEventListener('input', e => { mutation = +e.target.value; mu.querySelector('.val').textContent = mutation.toFixed(2); });
  const fi = el('label', 'toggle-container'); fi.innerHTML = '<span class="lbl">Skip empty and dusty children</span><input class="toggle-input" type="checkbox" id="blFilter" checked>';
  fi.querySelector('input').addEventListener('change', e => { filter = e.target.checked; });
  box.append(row, list, note, mu, fi); draw();
  window.__borderlandBreed = { parents, breed: () => breed.click(), keep: () => keep.click() };
}
