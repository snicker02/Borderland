#donotrun
// _reciprocalX3
// M3Formulas/_reciprocalX3.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=4, DEOPTION=-1
// Parameters
//   Dreci2  Limiter  default 0.5
//
// Description:
//
// Computes the reciprocal of x with a different (continuous) function:
//
// x' = sign(x)(1/Lim - 1/(abs(x)+ Lim ))
//
//
// The DE is almost untouched, it should work fine also with a Raystep 0.5 !
// Just don't go too low with the limiter to avoid noise.
// signbit(x) true if the sign bit is set (also for -0.0)

#group _reciprocalX3
// Limiter
uniform float Limiter; slider[-2,0.5,2]
#group default

float mb3d_reciprocalx3_p_rcp_Limiter;

void mb3d_reciprocalx3_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 1.0 / (abs(x) + Limiter);
	x = !m3_signbit(x) ? mb3d_reciprocalx3_p_rcp_Limiter - t1 : t1 - mb3d_reciprocalx3_p_rcp_Limiter;
}

void mb3d_reciprocalx3_prepare() {
	mb3d_reciprocalx3_p_rcp_Limiter = 1.0 / max(1e-30, Limiter);
}
