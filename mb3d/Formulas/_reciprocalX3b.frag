#donotrun
// _reciprocalX3b
// M3Formulas/_reciprocalX3b.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=4, DEOPTION=-1
// Parameters
//   Dreci2  Limiter1  default 0.67
//   Dreci2  Limiter2  default 0.67
//   Double  mul1      default 1
//   Double  mul2      default 1
//
// Description:
//
// Computes a reciprocal-style function of x with a different (continuous) function,
// fine-tuneable:
//
// x' = sign(x)(1/Lim1 + 1/lim2 - 1/(abs(m1 * x)+ Lim ) - 1/(m2 * x*x+ Lim2 ) )
//
//
// The DE is almost untouched, it should work fine also with a Raystep 0.5 !
// Just don't go too low with the limiter to avoid noise.
// signbit(x) true if the sign bit is set (also for -0.0)

#group _reciprocalX3b
// Limiter1
uniform float Limiter1; slider[-2,0.67,2]
// Limiter2
uniform float Limiter2; slider[-2,0.67,2]
// mul1
uniform float mul1; slider[-2,1,2]
// mul2
uniform float mul2; slider[-2,1,2]
#group default

float mb3d_reciprocalx3b_p_rcp_Limiter1;
float mb3d_reciprocalx3b_p_rcp_Limiter2;

void mb3d_reciprocalx3b_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = mb3d_reciprocalx3b_p_rcp_Limiter1 - 1.0 / (abs(x * mul1) + Limiter1) + (mb3d_reciprocalx3b_p_rcp_Limiter2 - 1.0 / (abs(x * x * mul2) + Limiter2));
	x = !m3_signbit(x) ? t1 : -t1;
}

void mb3d_reciprocalx3b_prepare() {
	mb3d_reciprocalx3b_p_rcp_Limiter1 = 1.0 / max(1e-30, Limiter1);
	mb3d_reciprocalx3b_p_rcp_Limiter2 = 1.0 / max(1e-30, Limiter2);
}
