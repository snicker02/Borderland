#donotrun
// _Folding1
// M3Formulas/_Folding1.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1, SIPOWER=2
// Parameters
//   Double  R fold  default 2
//
// Box folding like in the amazing box.

#group _Folding1
// R fold
uniform float R_fold; slider[-4,2,4]
#group default

void mb3d_folding1_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	x = abs(x + R_fold) - abs(x - R_fold) - x;
	y = abs(y + R_fold) - abs(y - R_fold) - y;
	z = abs(z + R_fold) - abs(z - R_fold) - z;
}
