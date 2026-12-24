#donotrun
// _hopalm2
// M3Formulas/_hopalm2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Strength  default 1
//   Double  Alpha     default -0.4
//   Double  Beta      default 1
//   Double  Gamma     default 0.1
//   Double  Delta     default 0.1
//   Double  Epsilon   default 0.2
//
// Description:
//
// Hopalong (modified) system in 3D - variation with five parameters and strength
// From UF database, modified version and changed formula (atan instead of +-sqrt abs)
// "atan" is a continuous and derivable function so this version is much smoother than the poly counterparts.
// Too bad, atan is notably slower than sqrt; it's trascendental.
// Formula by Luca GN 2011
// Works very well in combination with many formulas, and gives a nice "rusty" look.
//
// t = b x - c z + d
// x' = y - atan ( t )
// y' = (a - x) * Strength
// z' = z + (a y - b x) * e

#group _hopalm2
// Strength
uniform float Strength; slider[-2,1,2]
// Alpha
uniform float Alpha; slider[-2,-0.4,2]
// Beta
uniform float Beta; slider[-2,1,2]
// Gamma
uniform float Gamma_; slider[-2,0.1,2]
// Delta
uniform float Delta; slider[-2,0.1,2]
// Epsilon
uniform float Epsilon; slider[-2,0.2,2]
#group default

void mb3d_hopalm2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float t1 = x0 * Beta;
	x = atan(t1 - z * Gamma_ + Delta) + y0;
	y = (Alpha - x0) * Strength;
	z = (Alpha * y0 - t1) * Epsilon + z;
}
