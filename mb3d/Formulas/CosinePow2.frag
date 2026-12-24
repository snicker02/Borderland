#donotrun
// CosinePow2
// M3Formulas/CosinePow2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Parameters
//   Double  Z multiplier  default 1

#group CosinePow2
// Z multiplier
uniform float Z_multiplier; slider[-2,1,2]
#group default

void mb3d_cosinepow2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float yy = y * y;
	float rxy2 = xx + yy;
	float t1 = (z + z) / sqrt(rxy2);
	float t2 = t1 * x * y;
	x = (xx - yy) * t1 + it.J1;
	y = t2 + t2 + it.J2;
	z = (z * z - rxy2) * Z_multiplier + it.J3;
}
