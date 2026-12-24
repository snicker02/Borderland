#donotrun
// _Translate
// M3Formulas/_Translate.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  X add  default 0
//   Double  Y add  default 0
//   Double  Z add  default 0

#group _Translate
// X add
uniform float X_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// Z add
uniform float Z_add; slider[-2,0,2]
#group default

void mb3d_translate_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	x = x + X_add;
	y = y + Y_add;
	z = z + Z_add;
}
