#donotrun
// Shared helpers for the MB3D formulas. MB3D's iteration record and the small functions the decompiled code calls.
// Define M3W, M3_4D and M3_DIFS before including this.

struct M3Iteration {
	float J1, J2, J3, J4, C1, C2, C3;
	float Rold, RStopD, Rout, VaryScale;
	float Dfree1, Dfree2, Deriv1, Deriv2, Deriv3;
	float W;
	int ItResultI, bFirstIt, DoJulia;
	int nHybrid[6];
};

// MB3D's iteration record, used by all formulas in stack
M3Iteration m3it;

#define M3_NAN uintBitsToFloat(0x7fc00000u)
#define M3_INF uintBitsToFloat(0x7f800000u)

void m3_init(vec4 z) {
	m3it.C1 = z.x; m3it.C2 = z.y; m3it.C3 = z.z;
	m3it.J1 = z.x; m3it.J2 = z.y; m3it.J3 = z.z; m3it.J4 = M3_4D ? z.w : 0.0;
	m3it.Rold = 0.0; m3it.RStopD = 0.0; m3it.Rout = 0.0; m3it.VaryScale = 1.0;
	m3it.Dfree1 = 0.0; m3it.Dfree2 = 0.0; m3it.Deriv1 = 1.0; m3it.Deriv2 = 0.0; m3it.Deriv3 = 0.0;
	m3it.W = 0.0;
	m3it.ItResultI = 0; m3it.bFirstIt = 0; m3it.DoJulia = 0;
	for (int k = 0; k < 6; k++) m3it.nHybrid[k] = 0;
}

float m3_f32(float x) { return x; }
float m3_sqr(float x) { return x * x; }
float m3_mod_trunc(float a, float b) { return a - b * trunc(a / b); }
float m3_frac_d(float x) { return x - trunc(x); }
bool m3_signbit(float x) { return (floatBitsToUint(x) & 0x80000000u) != 0u; }
int m3_bits32(float x) { return floatBitsToInt(x); }
float m3_fbits(int i) { return intBitsToFloat(i); }
float m3_rcp(float x) { return abs(x) > 1e-30 ? 1.0 / x : (x < 0.0 ? -1e30 : 1e30); }

// Splits a double into its two 32 bit halves and joins them back
int m3_hi32(float x) {
	uint b = floatBitsToUint(x);
	uint e = (b >> 23) & 0xffu;
	uint s = b & 0x80000000u;
	if (e == 0u) return int(s);
	uint de = e == 0xffu ? 0x7ffu : e + 896u;
	return int(s | (de << 20) | ((b & 0x7fffffu) >> 3));
}
int m3_lo32(float x) {
	uint b = floatBitsToUint(x);
	return ((b >> 23) & 0xffu) == 0u ? 0 : int((b & 7u) << 29);
}
float m3_combine(int lo, int hi) {
	uint h = uint(hi);
	uint s = h & 0x80000000u;
	int e = int((h >> 20) & 0x7ffu);
	uint m = ((h & 0xfffffu) << 3) | (uint(lo) >> 29);
	if (e == 0x7ff) return uintBitsToFloat(s | 0x7f800000u | m);
	e -= 896;
	if (e <= 0) return uintBitsToFloat(s);
	if (e >= 255) return uintBitsToFloat(s | 0x7f800000u);
	return uintBitsToFloat(s | (uint(e) << 23) | m);
}

int m3_umulhi(int a, int b) {
	uint ua = uint(a), ub = uint(b);
	uint a0 = ua & 0xffffu, a1 = ua >> 16, b0 = ub & 0xffffu, b1 = ub >> 16;
	uint p00 = a0 * b0, p01 = a0 * b1, p10 = a1 * b0, p11 = a1 * b1;
	uint mid = (p00 >> 16) + (p01 & 0xffffu) + (p10 & 0xffffu);
	return int(p11 + (p01 >> 16) + (p10 >> 16) + (mid >> 16));
}
int m3_udiv(int a, int b) { return int(uint(a) / uint(b)); }
int m3_urem(int a, int b) { return int(uint(a) % uint(b)); }
int m3_idiv(int a, int b) { return a / b; }
int m3_imod(int a, int b) { return a - (a / b) * b; }
int m3_round_int(float v) { return (isnan(v) || abs(v) >= 2147483648.0) ? 0 : int(roundEven(v)); }
int m3_trunc_int(float v) { return (isnan(v) || abs(v) >= 2147483648.0) ? 0 : int(trunc(v)); }

float m3_ipow(float b, int n) {
	float r = 1.0;
	float p = b;
	uint k = uint(abs(n));
	while (k != 0u) {
		if ((k & 1u) != 0u) r *= p;
		k >>= 1;
		if (k != 0u) p *= p;
	}
	return n < 0 ? 1.0 / r : r;
}
float m3_dpow(float b, float e) {
	if (e == 0.0) return 1.0;
	if (b == 0.0 && e > 0.0) return 0.0;
	if (e == trunc(e) && abs(e) <= 2147483647.0) return m3_ipow(b, int(e));
	return exp(e * log(b));
}
float m3_exp_x87(float x) { return isinf(x) ? M3_NAN : exp(x); }
float m3_exp2_x87(float x) { return isinf(x) ? M3_NAN : exp2(x); }
float m3_pow_x87(float a, float b) { return a > 0.0 ? exp2(b * log2(a)) : M3_NAN; }
float m3_asin_d(float v) { return atan(v, sqrt((1.0 + v) * (1.0 - v))); }
float m3_acos_d(float v) { return atan(sqrt((1.0 + v) * (1.0 - v)), v); }
float m3_sinh_d(float v) { return abs(v) <= 1e-12 ? 0.0 : (exp(v) - exp(-v)) * 0.5; }

// MB3D rotation matrices from angles in degrees, [row][column]
mat3 m3_rot3(float ax, float ay, float az) {
	vec3 a = radians(vec3(ax, ay, az));
	float sx = sin(a.x), cx = cos(a.x), sy = sin(a.y), cy = cos(a.y), sz = sin(a.z), cz = cos(a.z);
	return mat3(cy * cz, -cy * sz, sy,
				sx * sy * cz + cx * sz, cx * cz - sx * sy * sz, -sx * cy,
				sx * sz - cx * sy * cz, cx * sy * sz + sx * cz, cx * cy);
}
mat4 m3_rot4(float yz, float xz, float xy, float xw, float yw, float zw) {
	const int p_axis[6] = int[6](1, 0, 0, 0, 1, 2);
	const int q_axis[6] = int[6](2, 2, 1, 3, 3, 3);
	float a[6] = float[6](yz, xz, xy, xw, yw, zw);
	mat4 m = mat4(1.0);
	for (int k = 0; k < 6; k++) {
		float s = sin(radians(a[k])), c = cos(radians(a[k]));
		int p = p_axis[k], q = q_axis[k];
		vec4 row_p = c * m[p] - s * m[q];
		vec4 row_q = s * m[p] + c * m[q];
		m[p] = row_p;
		m[q] = row_q;
	}
	return m;
}

// Procedural pattern used instead of MB3D's image maps
float m3_map_xy(float u, float v, float phase) { return 0.5 + 0.25 * (sin(25.1327 * u + phase) * cos(25.1327 * v - phase)); }
float m3_map_sphere(float x, float y, float z, float phase) {
	float r = sqrt(x * x + y * y + z * z) + 1e-20;
	return m3_map_xy(atan(y, x) * 0.1591549 + 0.5, acos(clamp(z / r, -1.0, 1.0)) * 0.3183099, phase);
}
float m3_map_xy_r(float map, float u, float v) { return m3_map_xy(u, v, 0.0); }
float m3_map_xy_g(float map, float u, float v) { return m3_map_xy(u, v, 2.1); }
float m3_map_xy_b(float map, float u, float v) { return m3_map_xy(u, v, 4.2); }
float m3_map_sphere_r(float map, float x, float y, float z) { return m3_map_sphere(x, y, z, 0.0); }
float m3_map_sphere_g(float map, float x, float y, float z) { return m3_map_sphere(x, y, z, 2.1); }
float m3_map_sphere_b(float map, float x, float y, float z) { return m3_map_sphere(x, y, z, 4.2); }
