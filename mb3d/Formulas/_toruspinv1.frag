#donotrun
// _toruspinv1
// M3Formulas/_toruspinv1.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  X center  default 0
//   Double  Y center  default 0
//   Double  Z center  default 0
//   Double  Radius    default 1
//   Double  R         default 1
//
// Description:
//
// Torus pseudo-inversion in 3D with selectable radius and center. This needs a bit of coordinate adjustment.
// Remind that this is a VERY strong deformation so use it wisely.
// Formula by Luca GN 2011
//
// x', y', z' => Translate + scaling (by radius) of x, y, z with given params.
// Then, defined Rho = abs((R-sqrt(x'*x'+y'*y'))^2+z'*z'),
// x'' = abs(x')/Rho
// y'' = abs(y')/Rho
// z'' = abs(z')/Rho
// For your convenience, x'',y'',z'' are translated back.
// This inversion is a conseguence of toric mapping, and Rho is defined as the toric modulus of every point.
// WARNING. This is not a correct inversion, due to approximations in geometry of torus; so applying it
// twice will NOT give back the undeformed space.
// If you know the real toric inversion formula, please send it to me. Thanks!

#group _toruspinv1
// X center
uniform float X_center; slider[-2,0,2]
// Y center
uniform float Y_center; slider[-2,0,2]
// Z center
uniform float Z_center; slider[-2,0,2]
// Radius
uniform float Radius; slider[-2,1,2]
// R
uniform float R_; slider[-2,1,2]
#group default

void mb3d_toruspinv1_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x + X_center;
	float t2 = y + Y_center;
	float t3 = R_ - (t1 * t1 + t2 * t2);
	float t4 = z + Z_center;
	float t5 = sqrt(t3 * t3 + t4 * t4);
	x = abs(t1) / t5 * Radius - X_center;
	y = abs(t2) / t5 * Radius - Y_center;
	z = abs(t4) * t5 / Radius - Z_center;
}
