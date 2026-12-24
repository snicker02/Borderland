#donotrun
// _dynamic
// M3Formulas/_dynamic.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Strength  default 1
//   Double  Alpha     default 0.1
//   Double  Beta      default 0.1
//   Double  Gamma     default 1.5
//   Double  Delta     default 1.5
//
// Description:
//
// Dynamic deformation in 3D - variation with four parameters and strength
// (inspired from 2D dynamic formula from Mark Townsend)
// Formula by Luca GN 2011
//
// Please, note that it is slow. Sometimes VERY slow!
//
// x' = (x - a cos(c y) - b sin(d z))* Strength
// y' = (y - a cos(c z) - b sin(d x)) * Strength
// z' = (z - a cos(c x) - b sin(d y)) * Strength

#group _dynamic
// Strength
uniform float Strength; slider[-2,1,2]
// Alpha
uniform float Alpha; slider[-2,0.1,2]
// Beta
uniform float Beta; slider[-2,0.1,2]
// Gamma
uniform float Gamma_; slider[-3,1.5,3]
// Delta
uniform float Delta; slider[-3,1.5,3]
#group default

void mb3d_dynamic_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	x = (x0 + -cos(y0 * Gamma_) * Alpha + -sin(z * Delta) * Beta) * Strength;
	y = (y0 + -cos(z * Gamma_) * Alpha + -sin(x0 * Delta) * Beta) * Strength;
	z = (z + -cos(x0 * Gamma_) * Alpha + -sin(y0 * Delta) * Beta) * Strength;
}
