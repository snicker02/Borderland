#donotrun
// _invtorical
// M3Formulas/_invtorical.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  R  default 2
//
// Description:
//
// Reversed torical (generalized) coords.
// Formula by Luca GN 2011
//
// Define R = (inner radius + outer radius) / 2.
// We don't care about two radiuses, we care of the average only.
//
// x' = sqrt((R-x)^2/ ( 1 + (tan y)^2)) that can be simplified as follows;
// x' = abs(R-x)*(abs cos y) (because sin^2+cos^2=1)
// y' = x' tan y
// (z coordinate is unchanged. Similar to standard cylindrical reversed coords.)
//
// I didn't found much about this metric but a base for information is; http://mathworld.wolfram.com/Torus.html
// Technical note - function can be optimized more calculating sincos instead of cos and tan. todo.

#group _invtorical
// R
uniform float R_; slider[-4,2,4]
#group default

void mb3d_invtorical_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = abs(R_ - x) * abs(cos(y));
	x = t1;
	y = t1 * tan(y);
}
