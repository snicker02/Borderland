#donotrun
// _vanderpol
// M3Formulas/_vanderpol.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Strength  default 1
//   Double  Alpha     default 2
//   Double  Beta      default 0.6
//   Double  Gamma     default 0.1
//   Double  Delta     default 0.4
//   Double  Phi       default 2
//   Double  r1        default 1.4
//   Double  r2        default 1.4
//
// Description:
//
// Van der Pol modified chaotic system in 4D - variation with six parameters and strength
// Formula by Luca GN 2011
//
// This deformation can be likely used alone ( or plus a _addC ) to show the solutions of the system, that look very odd.
// The solution changes much for small increments of the given constants.
// Use strength to get more solid/thin objects. Cut this attractor at z=0, x=0 ... to see amazing views.
//
// x' = (z + b x) * Strength
// y' = (w + b y) * Strength
// z' = c y - d x + (a - r1 x^2) z
// w' = c x - d y + (f - r2 y^2) w

#group _vanderpol
// Strength
uniform float Strength; slider[-2,1,2]
// Alpha
uniform float Alpha; slider[-4,2,4]
// Beta
uniform float Beta; slider[-2,0.6,2]
// Gamma
uniform float Gamma_; slider[-2,0.1,2]
// Delta
uniform float Delta; slider[-2,0.4,2]
// Phi
uniform float Phi; slider[-4,2,4]
// r1
uniform float r1; slider[-2.8,1.4,2.8]
// r2
uniform float r2; slider[-2.8,1.4,2.8]
#group default

void mb3d_vanderpol_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	x = (x0 * Beta + z) * Strength;
	y = (y0 * Beta + w) * Strength;
	z = y0 * Gamma_ - x0 * Delta + (-(x0 * x0) * r1 + Phi) * z;
	w = x0 * Gamma_ - y0 * Delta + (-(y0 * y0) * r2 + Alpha) * w;
}
