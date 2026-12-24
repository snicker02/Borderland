#donotrun
// _FlipXZ
// M3Formulas/_FlipXZ.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
//
// Description:
//
// Exchanging the x and z values:
//
// x' = z
// z' = x

#group _FlipXZ
#group default

void mb3d_flipxz_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	x = z;
	z = x0;
}
