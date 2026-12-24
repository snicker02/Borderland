#donotrun
// _totorical
// M3Formulas/_totorical.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  R  default 2
//
// Description:
//
// Torical (generalized) coords.
// Formula by Luca GN 2011
//
// Define R = (inner radius + outer radius) / 2.
// We don't care about two radiuses, we care of the average only.
//
// x' = R - sqrt(x*x+y*y)
// y' = atan(y/x)
// (z coordinate is unchanged. Almost identical to standard cylindrical coords.)
//
// I didn't found much about this metric but a base for information is; http://mathworld.wolfram.com/Torus.html

#group _totorical
// R
uniform float R_; slider[-4,2,4]
#group default

void mb3d_totorical_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	x = R_ - sqrt(x0 * x0 + y * y);
	y = atan(y, x0);
}
