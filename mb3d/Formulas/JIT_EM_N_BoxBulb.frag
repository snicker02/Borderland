#donotrun
// JIT_EM_N_BoxBulb
// EM_JIT_M3Formulas/JIT_EM_N_BoxBulb.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=1, SIPOW=2, VERSION=9
// Parameters
//   Double  Power_  default 8
//
// Formula version 1.2
//
// Sames as IQ bulb but
// of more cubic like shape,
// like of chewing gum pillows.
// Thanks to supermodulus instead of modulus.
//
//  * * *
// By Edgar Malinovsky
// dpow(b, e) = Delphi Math.Power(b, e). 1.0 if e == 0.0, 0.0 if b == 0.0 and e > 0.0, ipow(b, int(e)) if e is whole and |e| <= 2147483647, else exp(e * log(b)) (NaN for b < 0, +inf for b == 0 and e < 0)
// atan2(y, x) = GLSL atan(y, x) (Delphi ArcTan2, x87 fpatan)

#group JIT_EM_N_BoxBulb
// Power_
uniform float Power; slider[-16,8,16]
#group default

void mb3d_jit_em_n_boxbulb_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float sq_r, sq_xz, r, theta, zangle, x1, y1, z1;
	x1 = x * x * x * x;
	y1 = y * y * y * y;
	z1 = z * z * z * z;
	sq_r = m3_dpow(x1 + y1 + z1, 0.25);
	sq_xz = m3_dpow(x1 + z1, 0.25);
	r = m3_dpow(sq_r, Power);
	theta = atan(sq_xz, y) * Power;
	zangle = atan(x, z) * Power;
	x = sin(zangle) * sin(theta) * r + it.J1;
	y = cos(theta) * r + it.J2;
	z = sin(theta) * cos(zangle) * r + it.J3;
}
