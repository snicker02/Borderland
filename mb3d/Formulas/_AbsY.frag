#donotrun
// _AbsY
// M3Formulas/_AbsY.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  fixY  default 0
//
// Description:
//
// Absolute value for y (with fixing constant) - Can work as a "mirror" or... ?!
// Formula by Luca GN 2011
//
// y' = abs(y+fixY)-fixY

#group _AbsY
// fixY
uniform float fixY; slider[-2,0,2]
#group default

void mb3d_absy_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	y = abs(y + fixY) - fixY;
}
