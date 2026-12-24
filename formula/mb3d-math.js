// The GLSL built-ins and MB3D helper functions the converted formulas call, in JavaScript (CPU twin of GLSL_HELPERS).
export const { abs, sin, cos, tan, asin, acos, exp, log, sqrt, pow, floor, ceil, min, max, trunc, sinh, cosh, tanh, log2 } = Math;
export const sign = x => (x > 0 ? 1 : x < 0 ? -1 : 0), atan = (a, b) => (b === undefined ? Math.atan(a) : Math.atan2(a, b)), exp2 = x => 2 ** x;
export const fract = x => x - floor(x), mod = (a, b) => a - b * floor(a / b), clamp = (x, a, b) => min(max(x, a), b), mix = (a, b, t) => a + (b - a) * t, step = (e, x) => (x < e ? 0 : 1);
export const radians = x => x * Math.PI / 180, degrees = x => x * 180 / Math.PI, inversesqrt = x => 1 / sqrt(x);
export const roundEven = x => { const f = floor(x), d = x - f; return d < 0.5 ? f : d > 0.5 ? f + 1 : f % 2 === 0 ? f : f + 1; }, round = roundEven;
export const float = x => +x, int = x => trunc(+x), isnan = x => x !== x, isinf = x => Math.abs(x) === Infinity;
export const m3_f32 = x => x, m3_sqr = x => x * x, m3_mod_trunc = (a, b) => a - b * trunc(a / b), m3_frac_d = x => x - trunc(x), m3_signbit = x => x < 0;
export const m3_rcp = x => (abs(x) > 1e-30 ? 1 / x : x < 0 ? -1e30 : 1e30);
export const m3_ipow = (b, n) => b ** n, m3_dpow = (b, e) => (e === 0 ? 1 : b === 0 && e > 0 ? 0 : e === trunc(e) ? b ** e : b > 0 ? exp(e * log(b)) : 0);
export const m3_exp_x87 = exp, m3_exp2_x87 = exp2, m3_pow_x87 = (a, b) => (a > 0 ? a ** b : 0);
export const m3_asin_d = v => Math.atan2(v, sqrt((1 + v) * (1 - v))), m3_acos_d = v => Math.atan2(sqrt((1 + v) * (1 - v)), v), m3_sinh_d = v => sinh(v);
export const m3_idiv = (a, b) => trunc(a / b), m3_imod = (a, b) => a - trunc(a / b) * b, m3_round_int = roundEven, m3_trunc_int = trunc;
// MB3D rotation matrix from angles in degrees, [i][j] exactly as the GLSL mat3 is indexed (column i, row j).
export function m3_rot3(ax, ay, az) {
  const [x, y, z] = [ax, ay, az].map(radians), sx = sin(x), cx = cos(x), sy = sin(y), cy = cos(y), sz = sin(z), cz = cos(z);
  return [[cy * cz, -cy * sz, sy], [sx * sy * cz + cx * sz, cx * cz - sx * sy * sz, -sx * cy], [sx * sz - cx * sy * cz, cx * sy * sz + sx * cz, cx * cy]];
}

export const GLSL_HELPERS = `
struct M3It { float J1, J2, J3, Rold, Rout, VaryScale, Dfree1, Dfree2; int ItResultI, bFirstIt; };
float trunc(float x) { return x < 0.0 ? ceil(x) : floor(x); }
float roundEven(float x) { float f = floor(x), d = x - f; return d < 0.5 ? f : d > 0.5 ? f + 1.0 : mod(f, 2.0) < 0.5 ? f : f + 1.0; }
float round(float x) { return roundEven(x); }
float sinh(float x) { return (exp(x) - exp(-x)) * 0.5; }
float cosh(float x) { return (exp(x) + exp(-x)) * 0.5; }
float tanh(float x) { float a = exp(min(2.0 * x, 60.0)); return (a - 1.0) / (a + 1.0); }
bool isnan(float x) { return !(x <= 0.0 || x >= 0.0); }
bool isinf(float x) { return abs(x) > 1e37; }
float m3_f32(float x) { return x; }
float m3_sqr(float x) { return x * x; }
float m3_mod_trunc(float a, float b) { return a - b * trunc(a / b); }
float m3_frac_d(float x) { return x - trunc(x); }
bool m3_signbit(float x) { return x < 0.0; }
float m3_rcp(float x) { return abs(x) > 1e-30 ? 1.0 / x : (x < 0.0 ? -1e30 : 1e30); }
float m3_ipow(float b, int n) { float a = abs(b); if (a < 1e-30) return n == 0 ? 1.0 : 0.0; float r = exp2(float(n) * log2(a)); return b < 0.0 && mod(abs(float(n)), 2.0) > 0.5 ? -r : r; }
float m3_dpow(float b, float e) { if (e == 0.0) return 1.0; if (b == 0.0 && e > 0.0) return 0.0; if (e == trunc(e)) return m3_ipow(b, int(e)); return b > 0.0 ? exp(e * log(b)) : 0.0; }
float m3_exp_x87(float x) { return exp(x); }
float m3_exp2_x87(float x) { return exp2(x); }
float m3_pow_x87(float a, float b) { return a > 0.0 ? exp2(b * log2(a)) : 0.0; }
float m3_asin_d(float v) { return atan(v, sqrt((1.0 + v) * (1.0 - v))); }
float m3_acos_d(float v) { return atan(sqrt((1.0 + v) * (1.0 - v)), v); }
float m3_sinh_d(float v) { return sinh(v); }
int m3_idiv(int a, int b) { return a / b; }
int m3_imod(int a, int b) { return a - (a / b) * b; }
int m3_round_int(float v) { return int(roundEven(v)); }
int m3_trunc_int(float v) { return int(trunc(v)); }
`;
