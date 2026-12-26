// Borderland — MB3D formulas in territories, as an Organon formula module.
import { installFormula } from '../core/engine/formula.js';
import { FORMULA_PARAMS, defaults } from './params.js'; // defineParams() — must run before anything reads PARAMS
import { UNIFORMS, source, defines, spec, specKey } from './glsl.js';
import { uniforms, localDE } from './de.js';
import { PRESETS, PRESET_GROUPS, rebirthCandidate, REBIRTH_TARGET } from './presets.js';
import { setupUI } from './ui.js';

export const VERSION = '1.8.0';
const first = Object.keys(PRESETS)[0];

export default installFormula({
  id: 'borderland', name: 'Borderland', version: VERSION,
  brand: { about: 'Fractals whose formula changes with where you are. Give up to four Mandelbulb3D formulas their own territory and explore what grows along the borders. Formulas from Mandelbulb3D, converted by TheArchCoder. Jesúsbrot by A. J. Bermejo Valdés and Bristorbrot by Doug Bristor. Created with help from Claude AI.' },
  glsl: { uniforms: UNIFORMS, source, defines }, uniforms, spec, specKey,
  defaultSpec: spec(uniforms(PRESETS[first].v).__f),
  localDE, lean: true,
  presets: PRESETS, thumbs: 'thumbs/', firstPreset: first,
  presetGroups: PRESET_GROUPS.map((label, g) => [label, k => PRESETS[k].group === g]),
  presetReset: new RegExp(`^(${FORMULA_PARAMS.filter(p => p.id !== 'showSeeds').map(p => p.id).join('|')})$`),
  rebirth: { candidate: rebirthCandidate, target: REBIRTH_TARGET },
  setupUI,
  shaderFallback: { message: 'This GPU couldn’t build that combination: back to one territory', values: () => ({ terrs: 0, btT: 0 }) },
});
export { defaults };
