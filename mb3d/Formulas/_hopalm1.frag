#donotrun
// _hopalm1
// M3Formulas/_hopalm1.m3f from github.com/thargor6/mb3d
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
// From UF database, modified version and changed formula
// Formula by Luca GN 2011
// Works very well in combination with many formulas, and gives a nice "rusty" look.
//
// t = b x - c z + d
// if abs(t)>1
// if t>0
// x' = y - 1/sqrt abs ( t )
// else
// x' = y + 1/sqrt abs ( t )
// endif
// else
// if t>0
// x' = y - sqrt abs ( t )
// else
// x' = y + sqrt abs ( t )
// endif
// endif
// y' = (a - x) * Strength
// z' = z + (a y - b x) * e

#group _hopalm1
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

void mb3d_hopalm1_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float t1 = x0 * Beta;
	float t2 = t1 - z * Gamma_ + Delta;
	float t3 = sqrt(abs(t2));
	float t4 = t2 < 0.0 ? -t3 : t3;
	x = abs(t2) < 1.0 ? t4 + y0 : 1.0 / t4 + y0;
	y = (Alpha - x0) * Strength;
	z = (Alpha * y0 - t1) * Epsilon + z;
}
