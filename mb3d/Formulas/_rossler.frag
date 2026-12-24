#donotrun
// _rossler
// M3Formulas/_rossler.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Strength  default 1
//   Double  Alpha     default 0.5
//   Double  Beta      default 1
//   Double  Gamma     default 1.5
//   Double  Delta     default 1
//
// Description:
//
// Rossler hyperchaotic system in 4D - variation with four parameters and strength
// Adapted from an article of Jiang Xu, Guoliang Cai, Song Zheng.
// Published by "International Journal of Nonlinear Science Vol.8(2009) No.1,pp.117-123". Found in a PDF.
// Formula by Luca GN 2011
//
// This deformation can be likely used alone ( or plus a _addC ) to show the solutions of the system, that look very odd.
// The solution changes much for small increments of the given constants.
// Use strength to get more solid/thin objects.
//
// x' = ( -y - z )* Strength
// y' = ( x + ay + w ) * Strength
// z' = ( b + xz )* Strength
// w' = ( d w - c z ) * Strength
//
// In the article those parameters are used; a=.25, b=3, c=.5, d=.05

#group _rossler
// Strength
uniform float Strength; slider[-2,1,2]
// Alpha
uniform float Alpha; slider[-2,0.5,2]
// Beta
uniform float Beta; slider[-2,1,2]
// Gamma
uniform float Gamma_; slider[-3,1.5,3]
// Delta
uniform float Delta; slider[-2,1,2]
#group default

void mb3d_rossler_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float z0 = z;
	x = -(y + z0) * Strength;
	y = (x0 + y * Alpha + w) * Strength;
	z = (Beta + x0 * z0) * Strength;
	w = (Delta * w - Gamma_ * z0) * Strength;
}
