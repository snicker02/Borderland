#donotrun
// _SinhZ
// M3Formulas/_SinhZ.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  fixZ   default 0
//   Double  fixLg  default 0
//   Double  Mul    default -2
//   Double  Base   default 0.367879441
//
// Description:
//
// Hyp.Sine for z + some bells & whistles
// k must be nonzero!
// Formula by Luca GN 2013
//
// x' = Mul*z+fixZ
// z = ln(x' + sqrt(x'*x' + 1))/ln(Base)+fixLg

#group _SinhZ
// fixZ
uniform float fixZ; slider[-2,0,2]
// fixLg
uniform float fixLg; slider[-2,0,2]
// Mul
uniform float Mul; slider[-4,-2,4]
// Base
uniform float Base; slider[-2,0.367879441,2]
#group default

void mb3d_sinhz_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = z * Mul + fixZ;
	z = Base * log2(t1 + sqrt(t1 * t1 + 1.0)) - fixLg;
}
