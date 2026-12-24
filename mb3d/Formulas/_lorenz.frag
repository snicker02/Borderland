#donotrun
// _lorenz
// M3Formulas/_lorenz.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Strength  default 1
//   Double  Alpha     default 0.5
//   Double  Beta      default -2
//   Double  Gamma     default 1
//   Double  r         default -1.5
//
// Description:
//
// Lorenz hyperchaotic system in 4D - variation with four parameters and strength
// Adapted from an article of Jiang Xu, Guoliang Cai, Song Zheng.
// Published by "International Journal of Nonlinear Science Vol.8(2009) No.1,pp.117-123". Found in a PDF.
// Formula by Luca GN 2011
//
// This deformation can be likely used alone ( or plus a _addC ) to show the solutions of the system, that look very odd.
// The solution changes much for small increments of the given constants.
// Use strength to get more solid/thin objects.
//
// x' = ( a (y - x) + w )* Strength
// y' = ( c x - y - xz ) * Strength
// z' = ( xy - b z )* Strength
// w' = ( r w - yz ) * Strength
//
// In the article those parameters are used; a=10, b=2.66667, c=28, r=-1

#group _lorenz
// Strength
uniform float Strength; slider[-2,1,2]
// Alpha
uniform float Alpha; slider[-2,0.5,2]
// Beta
uniform float Beta; slider[-4,-2,4]
// Gamma
uniform float Gamma_; slider[-2,1,2]
// r
uniform float r_; slider[-3,-1.5,3]
#group default

void mb3d_lorenz_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float z0 = z;
	x = ((y0 - x0) * Alpha + w) * Strength;
	y = (x0 * Gamma_ - y0 - x0 * z0) * Strength;
	z = (x0 * y0 - z0 * Beta) * Strength;
	w = (w * r_ - y0 * z0) * Strength;
}
