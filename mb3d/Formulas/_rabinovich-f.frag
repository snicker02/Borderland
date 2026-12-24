#donotrun
// _rabinovich-f
// M3Formulas/_rabinovich-f.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Strength  default 1
//   Double  Alpha     default 1
//   Double  Beta      default 3
//   Double  Gamma     default 0.87
//   Double  Delta     default 1.1
//
// Description:
//
// Rabinovich-Fabrikant chaotic system in 3D - variation with four parameters and strength
// Adapted and modified from Wikipedia.
// Formula by Luca GN 2011
//
// This deformation can be likely used alone ( or plus a _addC ) to show the solutions of the system, that look very odd.
// The solution changes much for small increments of the given constants.
// Use strength to get more solid/thin objects.
//
// x' = ( y (z - a + x^2) + c x )* Strength
// y' = ( x (b z + a - x^2) + c y ) * Strength
// z' = ( (a - b) z (d + xy) )* Strength
//
// a = 1 and b = 3 is the standard R-F system, but you can also change those parameters and get more effects.

#group _rabinovich-f
// Strength
uniform float Strength; slider[-2,1,2]
// Alpha
uniform float Alpha; slider[-2,1,2]
// Beta
uniform float Beta; slider[-6,3,6]
// Gamma
uniform float Gamma_; slider[-2,0.87,2]
// Delta
uniform float Delta; slider[-2.2,1.1,2.2]
#group default

void mb3d_rabinovich_f_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float xx = x0 * x0;
	x = ((z - Alpha + xx) * y0 + x0 * Gamma_) * Strength;
	y = ((z * Beta + Alpha - xx) * x0 + y0 * Gamma_) * Strength;
	z = (Alpha - Beta) * z * (Delta + x0 * y0) * Strength;
}
