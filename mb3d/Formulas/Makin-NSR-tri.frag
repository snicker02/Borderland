#donotrun
// Makin-NSR-tri
// M3Formulas/Makin-NSR-tri.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Parameters
//   Double  Power  default 3
//   Double  z-Mul  default 1
//
// Description:
// One of the strange Mandelbulb-like formulas with three "atan2() angles" found on Wip3D5.ufm.
// This is the best one IMO, especially odd powers (3, 5, 7, 9).
// I added a z-Mul for your convenience.
//
// Implemented by Luca G.N. 2011
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a

#group Makin-NSR-tri
// Power
uniform float Power; slider[-6,3,6]
// z-Mul
uniform float z_Mul; slider[-2,1,2]
#group default

void mb3d_makin_nsr_tri_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = atan(y, x) * Power;
	float t2 = atan(x, z) * Power;
	float t3 = cos(t1) * sin(t2);
	float t4 = Power * log2(sqrt(x * x + (y * y + z * z)));
	float t5 = atan(z, y) * Power;
	float t6 = sin(t1) * cos(t5);
	float t7 = sin(t5) * cos(t2);
	float t8 = ((exp2(m3_mod_trunc(t4, 1.0)) - 1.0) + 1.0) * exp2(trunc(t4)) / sqrt(t3 * t3 + (t6 * t6 + t7 * t7));
	x = t3 * t8 + it.J1;
	y = t6 * t8 + it.J2;
	z = t8 * t7 * z_Mul + it.J3;
}
