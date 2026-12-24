#donotrun
// Faehrten
// M3Formulas/Faehrten.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1
// Parameters
//   Double  Y multiplier        default 1
//   Double  Z multiplier        default 0.5
//   Double  Squares multiplier  default -0.3333333333333333
//   Double  Twist               default 0
//
// Description:
//
// Formula by Trafassel, found in Gestaltlupe files, added more parameters and terms.
// It looks like an "hyperbolic" Mandelbrot. Nice Julia sets.
// (original version had Squares mul = -0.5)
//
// x' =     x (y*ymul+z*zmul) + Cx
// y' = y*y - sqmul*(x*x+z*z) + twist*x*z + Cy
// z' = z*z - sqmul*(x*x+y*y) + twist*x*y + Cz
//
// Luca GN 2011

#group Faehrten
// Y multiplier
uniform float Y_multiplier; slider[-2,1,2]
// Z multiplier
uniform float Z_multiplier; slider[-2,0.5,2]
// Squares multiplier
uniform float Squares_multiplier; slider[-2,-0.3333333333333333,2]
// Twist
uniform float Twist; slider[-2,0,2]
#group default

void mb3d_faehrten_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float yy = y0 * y0;
	float xx = x0 * x0;
	float zz = z * z;
	x = x0 * (y0 * Y_multiplier + z * Z_multiplier) + it.J1;
	y = yy + (xx + zz) * Squares_multiplier + x0 * z * Twist + it.J2;
	z = zz + (xx + yy) * Squares_multiplier + x0 * y0 * Twist + it.J3;
}
