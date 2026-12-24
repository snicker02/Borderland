#donotrun
// _YplusSinZ
// M3Formulas/_YplusSinZ.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
//
// Description:
//
// y' = y + sin(z)

#group _YplusSinZ
#group default

void mb3d_yplussinz_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	y = y + sin(z);
}
