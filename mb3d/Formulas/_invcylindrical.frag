#donotrun
// _invcylindrical
// M3Formulas/_invcylindrical.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
//
// Description:
//
// Inverse cylindrical coords, very easy transform
// Formula by Luca GN 2011
//
// x' = x cos(y)
// y' = x sin(y)
// (z coordinate is unchanged)

#group _invcylindrical
#group default

void mb3d_invcylindrical_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	x = cos(y) * x0;
	y = sin(y) * x0;
}
