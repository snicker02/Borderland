#donotrun
// Makin3D-3-4
// M3Formulas/Makin3D-3-4.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=3, DESCALE=1, SIPOWER=2
// Parameters
//   Integer  Fuzzy-Y  default 0
//   Integer  Fuzzy-Z  default 0
//   Double   Limiter  default 0.01
//
// Description:
//
// From WIP3D5 in MMFwip3D.ufm, by David Makin, uploaded at FractalForums.
// For formula 4 set positive values for both modifiers.
// Negative values will show a variation I made for fun.
// The limiter reduces the fuzziness, improving the render quality (and can be disabled setting zero).
//
// l=abs(l)
// x' = x*x - y*y - z*z + Cx
// if Fuzzy-Y > 0
// y' = 2xy ( 1 - z*z/(x*x + y*y + l)) + Cy
// if Fuzzy-Y < 0
// y' = 2xy ( 1 + abs(z)*z/(x*x + y*y +l)) + Cy
// else
// y' = 2xy ( 1 + z*z/(x*x + y*y +l)) + Cy
// endif
// if Fuzzy-Z > 0
// y' = 2xz ( 1 - y*y/(x*x + z*z +l)) + Cy
// if Fuzzy-Z < 0
// y' = 2xz ( 1 + abs(y)*y/(x*x + z*z)) + Cy
// else
// y' = 2xz ( 1 + y*y/(x*x + z*z)) + Cy
// endif
//
// Luca GN 2011

#group Makin3D-3-4
// Fuzzy-Y
uniform int Fuzzy_Y; slider[0,0,10]
// Fuzzy-Z
uniform int Fuzzy_Z; slider[0,0,10]
// Limiter
uniform float Limiter; slider[-2,0.01,2]
#group default

void mb3d_makin3d_3_4_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float yy = y * y;
	float zz = z * z;
	float t1 = x * y;
	float t2 = (Fuzzy_Y <= 0 && (Fuzzy_Y == 0 || !(z <= 0.0)) ? zz : -zz) / (xx + yy + abs(Limiter)) + 1.0;
	float t3 = x * z;
	float t4 = (Fuzzy_Z <= 0 && (Fuzzy_Z == 0 || !(y <= 0.0)) ? yy : -yy) / (xx + zz + abs(Limiter)) + 1.0;
	x = xx - yy - zz + it.J1;
	y = (t1 + t1) * t2 + it.J2;
	z = (t3 + t3) * t4 + it.J3;
}
