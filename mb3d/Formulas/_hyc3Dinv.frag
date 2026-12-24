#donotrun
// _hyc3Dinv
// M3Formulas/_hyc3Dinv.m3f from github.com/thargor6/mb3d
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
// "Hypercomplex 3D inversion" with selectable radius and center. Needs a bit of coordinate adjustment.
// The effect of this inversion is VERY strong and strange (many singularities), so don't mess around...
// Formula by Luca GN 2011
//
// x', y', z' => Translate + scaling (by radius) of x, y, z with given params.
// Then, defined HyRho = (x'*x'*x'+y'*y'*y'+z'*z'*z'-3*x'*y'*z') (the modulus of a number in this theory),
// x'' = (x'*x'-y'*z')/HyRho
// y'' = (y'*y'-x'*z')/HyRho
// z'' = (y'*y'-y'*x')/HyRho
// (note! in this metric, points with coordinates (a,a,a) have a modulus = 0, so inverse doesn't exist!)
// For your convenience, x'',y'',z'' are translated back.
// Basic formula and explanations can be read here;
// http://en.wikipedia.org/wiki/Tricomplex_number

#group _hyc3Dinv
// X center
uniform float X_center; slider[-2,0,2]
// Y center
uniform float Y_center; slider[-2,0,2]
// Z center
uniform float Z_center; slider[-2,0,2]
// Radius
uniform float Radius; slider[-2,1,2]
#group default

void mb3d_hyc3dinv_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = z + Z_center;
	float t2 = t1 * t1;
	float t3 = x + X_center;
	float t4 = y + Y_center;
	float t5 = t3 * t3;
	float t6 = t4 * t4;
	float t7 = t3 * t1;
	float t8 = t7 * t4;
	float t9 = t5 * t3 + t6 * t4 + t2 * t1 - t8 - t8 - t8;
	x = (t2 - t3 * t4) / t9;
	y = (t5 - t4 * t1) / t9 * Radius - X_center;
	z = ((t6 - t7) / t9 * Radius - Y_center) * Radius - Z_center;
}
