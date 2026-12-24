#donotrun
// BristorBrot
// M3Formulas/BristorBrot.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Parameters
//   Double  X mul  default 2
//   Double  Y mul  default 1
//   Double  Z mul  default -1
//
// Description:
//
// An easy 3D formula from Doug Bristor. Found on http://bugman123.com/Hypercomplex/index.html
// some additional user parameters added:
//
// x' = x*x - y*y - z*z + Cx
// y' = y * (X_mul * x + Z_mul * z) + Cy
// z' = z * (X_mul * x + Y_mul * y) + Cz
//
// David Makin variation; xmul=ymul=2 & zmul=0

#group BristorBrot
// X mul
uniform float X_mul; slider[-4,2,4]
// Y mul
uniform float Y_mul; slider[-2,1,2]
// Z mul
uniform float Z_mul; slider[-2,-1,2]
#group default

void mb3d_bristorbrot_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float y0 = y;
	float t1 = x * X_mul;
	x = x * x - y0 * y0 - z * z + it.J1;
	y = (t1 + z * Z_mul) * y0 + it.J2;
	z = (t1 + y0 * Y_mul) * z + it.J3;
}
