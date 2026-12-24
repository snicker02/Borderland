#donotrun
// _SinhX
// M3Formulas/_SinhX.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  fixX   default 0
//   Double  fixLg  default 0
//   Double  Mul    default -2
//   Double  Base   default 0.367879441
//
// Description:
//
// Hyp.Sine for x + some bells & whistles
// k must be nonzero!
// Formula by Luca GN 2013
//
// x' = Mul*x+fixX
// x = ln(x' + sqrt(x'*x' + 1))/ln(Base)+fixLg
// signbit(x) true if the sign bit is set (also for -0.0)

#group _SinhX
// fixX
uniform float fixX; slider[-2,0,2]
// fixLg
uniform float fixLg; slider[-2,0,2]
// Mul
uniform float Mul; slider[-4,-2,4]
// Base
uniform float Base; slider[-2,0.367879441,2]
#group default

void mb3d_sinhx_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x * Mul + fixX;
	float t2 = Base * log2(abs(t1) + abs(fixLg));
	x = !m3_signbit(t1) ? t2 : -t2;
}
