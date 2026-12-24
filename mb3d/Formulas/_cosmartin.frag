#donotrun
// _cosmartin
// M3Formulas/_cosmartin.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Strength  default 1
//   Double  Alpha     default 0.5
//   Double  Beta      default 0.75
//   Double  Gamma     default 1
//   Double  Delta     default 1
//
// Description:
//
// CosMartin deformation in 4D - variation with four parameters and strength
// (inspired from CosMartin formula from Mark Townsend)
// Formula by Luca GN 2011
//
// This deformation needs some iterations to take a defined form, try 10-12.
// The effect strength grows strongly for even small increments of the constants, choose wisely.
//
// x' = ( y - a cos(b x) )* Strength
// y' = ( c - x ) * Strength
// z' = ( w - a cos(b z) )* Strength
// w' = ( d - z ) * Strength

#group _cosmartin
// Strength
uniform float Strength; slider[-2,1,2]
// Alpha
uniform float Alpha; slider[-2,0.5,2]
// Beta
uniform float Beta; slider[-2,0.75,2]
// Gamma
uniform float Gamma_; slider[-2,1,2]
// Delta
uniform float Delta; slider[-2,1,2]
#group default

void mb3d_cosmartin_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float z0 = z;
	x = (y + -cos(x0 * Beta) * Alpha) * Strength;
	y = (Gamma_ - x0) * Strength;
	z = (w + -cos(z0 * Beta) * Alpha) * Strength;
	w = (Delta - z0) * Strength;
}
