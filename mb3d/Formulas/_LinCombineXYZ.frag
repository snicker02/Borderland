#donotrun
// _LinCombineXYZ
// M3Formulas/_LinCombineXYZ.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Xx mul  default 1
//   Double  Xy mul  default 0
//   Double  Xz mul  default 0
//   Double  Yx mul  default 0
//   Double  Yy mul  default 1
//   Double  Yz mul  default 0
//   Double  Zx mul  default 0
//   Double  Zy mul  default 0
//   Double  Zz mul  default 1
//
// Description:
//
// A general 3x3 matrix conversion:
//
// x' = Xx*x + Xy*y + Xz*z
// y' = Yx*x + Yy*y + Yz*z
// z' = Zx*x + Zy*y + Zz*z

#group _LinCombineXYZ
// Xx mul
uniform float Xx_mul; slider[-2,1,2]
// Xy mul
uniform float Xy_mul; slider[-2,0,2]
// Xz mul
uniform float Xz_mul; slider[-2,0,2]
// Yx mul
uniform float Yx_mul; slider[-2,0,2]
// Yy mul
uniform float Yy_mul; slider[-2,1,2]
// Yz mul
uniform float Yz_mul; slider[-2,0,2]
// Zx mul
uniform float Zx_mul; slider[-2,0,2]
// Zy mul
uniform float Zy_mul; slider[-2,0,2]
// Zz mul
uniform float Zz_mul; slider[-2,1,2]
#group default

void mb3d_lincombinexyz_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	x = x0 * Xx_mul + y0 * Xy_mul + z * Xz_mul;
	y = x0 * Yx_mul + y0 * Yy_mul + z * Yz_mul;
	z = x0 * Zx_mul + y0 * Zy_mul + z * Zz_mul;
}
