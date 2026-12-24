#donotrun
// _invbisp
// M3Formulas/_invbisp.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Scale  default 1
// Constants: double const0 = 1.5707963267948966
//
// Description:
//
// Inverse bi-spherical coords
// Formula by Luca GN 2013 (experimental)
//
// R = (x*x+y*y+z*z)
// Q = 1/sqrt(sqr(R + A*A) - sqr(2*A*z))
// x' = arccos(  (R - A*A) * Q)
// y' = asinh(2*A*z*Q)
// z' = atan(y/x)

#group _invbisp
// Scale
uniform float Scale; slider[-2,1,2]
#group default

const float mb3d_invbisp_HALF_PI = 1.5707963267948966;
const float mb3d_invbisp_LOG2E = 1.4426950408889634;

void mb3d_invbisp_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float r2 = x0 * x0 + (y0 * y0 + z * z);
	float t1 = Scale * Scale;
	float t2 = r2 + t1;
	float t3 = Scale * z;
	float t4 = t3 + t3;
	float t5 = sqrt(abs(t2 * t2 - t4 * t4));
	float t6 = r2 - t1;
	float t7 = t4 / t5;
	x = mb3d_invbisp_HALF_PI - atan(sqrt(t5 * t5 - t6 * t6), t6);
	y = mb3d_invbisp_LOG2E * log2(t7 + sqrt(t7 * t7 + 1.0));
	z = atan(y0, x0);
}
