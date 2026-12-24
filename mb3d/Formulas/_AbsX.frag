#donotrun
// _AbsX
// M3Formulas/_AbsX.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  fixX  default 0
//
// Description:
//
// Absolute value for x (with fixing constant) - Can work as a "mirror" or... ?!
// Formula by Luca GN 2011
//
// x' = abs(x+fixX)-fixX

#group _AbsX
// fixX
uniform float fixX; slider[-2,0,2]
#group default

void mb3d_absx_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	x = abs(x + fixX) - fixX;
}
