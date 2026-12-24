#donotrun
// _gnarl2D
// M3Formulas/_gnarl2D.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Strength  default 1.03
//   Double  X step    default 0.1
//   Double  Y step    default 0.1
//   Double  Alpha     default 3
//   Double  Beta      default 2
//
// Description:
//
// Gnarl deformation in 2D (from Mark Townsend) - variation with step X & Y and strength
// Gnarl formula gives strange "smoke-like" shapes.
// Formula by Luca GN 2011
// TIPS
// Use tiny steps, alpha and beta near to 1, strength = 1 for a "gentle" transformation.
// The more you go far the more you give power to deformation; standard values are a good base to start.
// To "learn" how the deform work use it alone at first with a cutting plane then apply it to other formulas.
// The formula can be hybridated with all formulas including IFS ones.
// Handle with care. This transform uses massively sin - it is slow and may be fuzzy
//
// x' = (x - stepX sin(y + sin( a (y + sin (b y )))) * Strength
// y' = (y - stepY sin(x + sin( a (x + sin (b x )))) * Strength
// z unchanged

#group _gnarl2D
// Strength
uniform float Strength; slider[-2.06,1.03,2.06]
// X step
uniform float X_step; slider[-2,0.1,2]
// Y step
uniform float Y_step; slider[-2,0.1,2]
// Alpha
uniform float Alpha; slider[-6,3,6]
// Beta
uniform float Beta; slider[-4,2,4]
#group default

void mb3d_gnarl2d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	x = (x0 - sin(sin((sin(y * Beta) + y) * Alpha) + y) * X_step) * Strength;
	y = (y - sin(sin((sin(x0 * Beta) + x0) * Alpha) + x0) * Y_step) * Strength;
}
