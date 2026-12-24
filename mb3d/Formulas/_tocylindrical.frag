#donotrun
// _tocylindrical
// M3Formulas/_tocylindrical.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
//
// Description:
//
// Cylindrical coords
// Formula by Luca GN 2011
//
// x' = sqrt(x*x+y*y)
// y' = atan(y/x)
// (z coordinate is unchanged)

#group _tocylindrical
#group default

void mb3d_tocylindrical_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	x = sqrt(x0 * x0 + y * y);
	y = atan(y, x0);
}
