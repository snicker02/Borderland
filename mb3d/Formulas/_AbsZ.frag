#donotrun
// _AbsZ
// M3Formulas/_AbsZ.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  fixZ  default 0
//
// Description:
//
// Absolute value for z (with fixing constant) - Can work as a "mirror" or... ?!
// Formula by Luca GN 2011
//
// z' = abs(z+fixZ)-fixZ

#group _AbsZ
// fixZ
uniform float fixZ; slider[-2,0,2]
#group default

void mb3d_absz_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	z = abs(z + fixZ) - fixZ;
}
