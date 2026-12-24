#donotrun
// _FlipYZ
// M3Formulas/_FlipYZ.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
//
// Description:
//
// Exchanging the y and z values:
//
// y' = z
// z' = y

#group _FlipYZ
#group default

void mb3d_flipyz_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float y0 = y;
	y = z;
	z = y0;
}
