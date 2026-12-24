#donotrun
// _addC
// M3Formulas/_addC.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Cx multiplier  default 1
//   Double  Cy multiplier  default 1
//   Double  Cz multiplier  default 1

#group _addC
// Cx multiplier
uniform float Cx_multiplier; slider[-2,1,2]
// Cy multiplier
uniform float Cy_multiplier; slider[-2,1,2]
// Cz multiplier
uniform float Cz_multiplier; slider[-2,1,2]
#group default

void mb3d_addc_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	x = x + it.J1 * Cx_multiplier;
	y = y + it.J2 * Cy_multiplier;
	z = z + it.J3 * Cz_multiplier;
}
