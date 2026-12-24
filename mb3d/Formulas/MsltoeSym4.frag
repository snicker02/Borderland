#donotrun
// MsltoeSym4
// M3Formulas/MsltoeSym4.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Parameters
//   Single  XZ sym-mul  default 1
//   Single  XY sym-mul  default 1
//   Single  YZ sym-mul  default 1
//
// Description:
//
// A formula made by Msltoe at fractalforums.com, one iteration:
//
// if abs(x) < abs(z) * XZ_sym-mul then exchange(x,z)
// if abs(x) < abs(y) * XY_sym-mul then exchange(x,y)
// if abs(y) < abs(z) * YZ_sym-mul then exchange(y,z)
// if (x*z < 0) then z = -z;
// if (x*y < 0) then y = -y;
// x' = x*x - y*y - z*z + Cx
// y' = 2*x*y + Cy
// z' = 2*x*z + Cz
//
//
// Valid values for the sym-mul parameters are:
// <=0: disable the symmetry
//   1: enable the conditional symmetry
// 1e30: do a nonconditional symmetry
//
// Other values may introduce discontinuities, corrupting the rendering.

#group MsltoeSym4
// XZ sym-mul
uniform float XZ_sym_mul; slider[-2,1,2]
// XY sym-mul
uniform float XY_sym_mul; slider[-2,1,2]
// YZ sym-mul
uniform float YZ_sym_mul; slider[-2,1,2]
#group default

void mb3d_msltoesym4_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = abs(z) * XZ_sym_mul < abs(x);
	float t2 = t1 ? x : z;
	bool t3 = abs(y) * XY_sym_mul < abs(t2);
	float t4 = t3 ? t2 : y;
	float t5 = t1 ? z : x;
	bool t6 = abs(t5) * YZ_sym_mul < abs(t5);
	float t7 = t3 ? y : t2;
	float t8 = t6 ? t7 : t5;
	float t9 = t8 * t4 >= 0.0 ? -t8 : t8;
	float t10 = t6 ? t5 : t7;
	float t11 = t10 * t4 >= 0.0 ? -t10 : t10;
	float t12 = t9 * t4;
	float t13 = t4 * t11;
	x = t4 * t4 - t9 * t9 - t11 * t11 + it.J1;
	y = t12 + t12 + it.J2;
	z = t13 + t13 + it.J3;
}
