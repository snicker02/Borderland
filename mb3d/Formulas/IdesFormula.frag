#donotrun
// IdesFormula
// M3Formulas/IdesFormula.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1
// Parameters
//   Double  X mul     default 1
//   Double  Y mul     default 2
//   Double  Z mul     default 1
//   Double  Xsub mul  default 0.5
//   Double  Zsub mul  default 0.5
//
// Description:
//
// A formula made by Trafassel, the original Ide's Formula thread:
// http://www.fractalforums.com/videos/formula-21-%28julia-set-interpretation%29/
//
// Formula, one iteration:
//
// x' = X_mul * x*x - (y*y + z*z) * Xsub_mul + cx;
// y' = Y_mul * x*y*z + cy;
// z' = Z_mul * z*z - (x*x + y*y) * Zsub_mul + cz;

#group IdesFormula
// X mul
uniform float X_mul; slider[-2,1,2]
// Y mul
uniform float Y_mul; slider[-4,2,4]
// Z mul
uniform float Z_mul; slider[-2,1,2]
// Xsub mul
uniform float Xsub_mul; slider[-2,0.5,2]
// Zsub mul
uniform float Zsub_mul; slider[-2,0.5,2]
#group default

void mb3d_idesformula_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float xx = x0 * x0;
	float zz = z * z;
	float yy = y * y;
	x = xx * X_mul - (zz + yy) * Xsub_mul + it.J1;
	y = x0 * y * z * Y_mul + it.J2;
	z = zz * Z_mul - (xx + yy) * Zsub_mul + it.J3;
}
