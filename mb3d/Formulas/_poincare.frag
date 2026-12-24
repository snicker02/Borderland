#donotrun
// _poincare
// M3Formulas/_poincare.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  X center  default 0
//   Double  Y center  default 0
//   Double  Z center  default 0
//   Double  Radius    default 1
//   Double  P-Radius  default 1
//
// Description:
//
// Poincarè metric in 3D with selectable radius and center.
// Well, it is *like* the Poincarè metric, not exactly...
// This needs a bit of coordinate adjustment.
// Remind that this is a VERY strong deformation so use it wisely.
// Formula by Luca GN 2011
//
// x', y', z' => Translate + scaling (by radius) of x, y, z with given params.
// Then, defined Rho = (x'*x'+y'*y'+z'*z'),
// x'' = abs(x')/abs(PR-Rho)
// y'' = abs(y')/abs(PR-Rho)
// z'' = abs(z')/abs(PR-Rho)
// For your convenience, x'',y'',z'' are translated back.
// Basic formula and explanations can be read here;
// http://en.wikipedia.org/wiki/Poincar%C3%A9_disk_model

#group _poincare
// X center
uniform float X_center; slider[-2,0,2]
// Y center
uniform float Y_center; slider[-2,0,2]
// Z center
uniform float Z_center; slider[-2,0,2]
// Radius
uniform float Radius; slider[-2,1,2]
// P-Radius
uniform float P_Radius; slider[-2,1,2]
#group default

void mb3d_poincare_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x + X_center;
	float t2 = y + Y_center;
	float t3 = z + Z_center;
	float t4 = abs(P_Radius - (t1 * t1 + t2 * t2 + t3 * t3));
	x = abs(t1) / t4 * Radius - X_center;
	y = abs(t2) / t4 * Radius - Y_center;
	z = abs(t3) / t4 * Radius - Z_center;
}
