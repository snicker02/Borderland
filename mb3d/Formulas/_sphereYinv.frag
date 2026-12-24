#donotrun
// _sphereYinv
// M3Formulas/_sphereYinv.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  X center  default 0
//   Double  Y center  default 0
//   Double  Z center  default 0
//   Double  Radius    default 1
//
// Description:
//
// This formula born from a coding error while trying to implement sphere inversion.
// Gives a fuzzy result but can give very interesting effects.
// Formula by Luca GN 2011
//
// x', y', z' => Translate + scaling (by radius) of x, y, z with given params.
// Then, defined Rho = (x'*x'+y'*y'+z'*z'),
// x'' = x'/Rho
// y'' = Rho/y' (instead of y'/Rho )
// z'' = z'/Rho
// For your convenience, x'',y'',z'' are translated back.
// Basic formula and explanations can be read here;
// http://en.wikipedia.org/wiki/Inversive_geometry

#group _sphereYinv
// X center
uniform float X_center; slider[-2,0,2]
// Y center
uniform float Y_center; slider[-2,0,2]
// Z center
uniform float Z_center; slider[-2,0,2]
// Radius
uniform float Radius; slider[-2,1,2]
#group default

void mb3d_sphereyinv_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x + X_center;
	float t2 = y + Y_center;
	float t3 = z + Z_center;
	float t4 = t1 * t1 + t2 * t2 + t3 * t3;
	x = t1 / t4 * Radius - X_center;
	y = t4 / t2 * Radius - Y_center;
	z = t3 / t4 * Radius - Z_center;
}
