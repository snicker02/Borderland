#donotrun
// _SinhY
// M3Formulas/_SinhY.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  fixY   default 0
//   Double  fixLg  default 0
//   Double  Mul    default -2
//   Double  Base   default 0.367879441
//
// Description:
//
// Hyp.Sine for y + some bells & whistles
// k must be nonzero!
// Formula by Luca GN 2013
//
// x' = Mul*y+fixY
// y = ln(x' + sqrt(x'*x' + 1))/ln(base)+fixLg

#group _SinhY
// fixY
uniform float fixY; slider[-2,0,2]
// fixLg
uniform float fixLg; slider[-2,0,2]
// Mul
uniform float Mul; slider[-4,-2,4]
// Base
uniform float Base; slider[-2,0.367879441,2]
#group default

void mb3d_sinhy_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = y * Mul + fixY;
	y = Base * log2(t1 + sqrt(t1 * t1 + 1.0)) - fixLg;
}
