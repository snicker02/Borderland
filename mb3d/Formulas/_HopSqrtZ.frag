#donotrun
// _HopSqrtZ
// M3Formulas/_HopSqrtZ.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  fixZ   default 0
//   Double  fixSq  default 0
//   Double  Mul    default 1
//   Double  Div    default 1
//
// Description:
//
// Sqrt for z as defined in Hopalong attractor + some bells & whistles
//
// Formula by Luca GN 2011
//
// t =  Mul * z + fixX
// if t>0
// z' = fixSq + sqrt abs ( t )/Div
// else
// z' = fixSq - sqrt abs ( t )/Div
// endif

#group _HopSqrtZ
// fixZ
uniform float fixZ; slider[-2,0,2]
// fixSq
uniform float fixSq; slider[-2,0,2]
// Mul
uniform float Mul; slider[-2,1,2]
// Div
uniform float Div; slider[-2,1,2]
#group default

void mb3d_hopsqrtz_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = z * Mul + fixZ;
	float t2 = sqrt(abs(t1));
	z = (t1 < 0.0 ? -t2 : t2) / Div + fixSq;
}
