#donotrun
// _NeoSqrX
// M3Formulas/_NeoSqrX.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  fixX   default 0
//   Double  fixSq  default 1
//   Double  Mul    default 1
//   Double  Div    default 1
//
// Description:
//
// Formula by Luca GN 2011
//
// Let's define a new formula:
// NeoSqr(A,B) :=
// if A>0
// A' = A(B-A)
// else
// A' = A(A-B)
// endif
//
// So my transform is here
//
// x' = NeoSqr( Mul * x + fixX , fixSq )/Div - fixX
//
// This transform is very strange, so use it wisely...

#group _NeoSqrX
// fixX
uniform float fixX; slider[-2,0,2]
// fixSq
uniform float fixSq; slider[-2,1,2]
// Mul
uniform float Mul; slider[-2,1,2]
// Div
uniform float Div; slider[-2,1,2]
#group default

void mb3d_neosqrx_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x * Mul + fixX;
	x = (t1 < 0.0 ? t1 * (fixSq - t1) : t1 * (t1 - fixSq)) / Div - fixX;
}
