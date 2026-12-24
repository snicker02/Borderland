#donotrun
// _LinCombineCxyz
// M3Formulas/_LinCombineCxyz.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  CXx mul  default 1
//   Double  CXy mul  default 0
//   Double  CXz mul  default 0
//   Double  CYx mul  default 0
//   Double  CYy mul  default 1
//   Double  CYz mul  default 0
//   Double  CZx mul  default 0
//   Double  CZy mul  default 0
//   Double  CZz mul  default 1
//
// Description:
//
// A general 3x3 matrix conversion for C:
//
// Cx' = CXx*Cx + CXy*Cy + CXz*Cz
// Cy' = CYx*Cx + CYy*Cy + CYz*Cz
// Cz' = CZx*Cx + CZy*Cy + CZz*Cz
//
//
// You can use it for example as a pretransform for bulbs or boxes.

#group _LinCombineCxyz
// CXx mul
uniform float CXx_mul; slider[-2,1,2]
// CXy mul
uniform float CXy_mul; slider[-2,0,2]
// CXz mul
uniform float CXz_mul; slider[-2,0,2]
// CYx mul
uniform float CYx_mul; slider[-2,0,2]
// CYy mul
uniform float CYy_mul; slider[-2,1,2]
// CYz mul
uniform float CYz_mul; slider[-2,0,2]
// CZx mul
uniform float CZx_mul; slider[-2,0,2]
// CZy mul
uniform float CZy_mul; slider[-2,0,2]
// CZz mul
uniform float CZz_mul; slider[-2,1,2]
#group default

void mb3d_lincombinecxyz_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float J1_0 = it.J1;
	float J2_0 = it.J2;
	it.J1 = J1_0 * CXx_mul + J2_0 * CXy_mul + it.J3 * CXz_mul;
	it.J2 = J1_0 * CYx_mul + J2_0 * CYy_mul + it.J3 * CYz_mul;
	it.J3 = J1_0 * CZx_mul + J2_0 * CZy_mul + it.J3 * CZz_mul;
}
