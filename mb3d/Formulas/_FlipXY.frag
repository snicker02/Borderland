#donotrun
// _FlipXY
// M3Formulas/_FlipXY.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
//
// Description:
//
// Exchanging the x and y values:
//
// x' = y
// y' = x

#group _FlipXY
#group default

void mb3d_flipxy_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	x = y;
	y = x0;
}
