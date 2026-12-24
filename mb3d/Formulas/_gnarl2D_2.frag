#donotrun
// _gnarl2D_2
// M3Formulas/_gnarl2D_2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Strength  default 1
//   Double  X step    default -0.1
//   Double  Y step    default -0.1
//   Double  Alpha     default 2
//   Double  Beta      default -4
//   Double  Gamma     default -0.1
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
//   x = x + step * (sin( Gamma *(y - xx) + sin( alpha * (y + beta * cos(y) ))))
//   y = y + step * (sin( Gamma *(y + xx)  -  alpha * sin( xx + beta * cos(xx) )))
// z unchanged

#group _gnarl2D_2
// Strength
uniform float Strength; slider[-2,1,2]
// X step
uniform float X_step; slider[-2,-0.1,2]
// Alpha
uniform float Alpha; slider[-4,2,4]
// Beta
uniform float Beta; slider[-8,-4,8]
// Gamma
uniform float Gamma_; slider[-2,-0.1,2]
#group default

void mb3d_gnarl2d_2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	x = (sin((y + x0) * Gamma_ - sin(x0 + cos(x0) * Beta) * Alpha) * X_step + y) * Strength;
	y = (sin(sin((y + cos(y) * Beta) * Alpha) + (x0 - y) * Gamma_) * X_step + x0) * Strength;
}
