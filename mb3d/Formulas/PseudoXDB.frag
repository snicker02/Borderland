#donotrun
// PseudoXDB
// M3Formulas/PseudoXDB.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Parameters
//   Double  Z multiplier  default 1
//
// AbsZ + CosinePow2 involves in a set very similar to the one known as "XenoDream's variation".
//
// Beautiful julia sets in some spots!

#group PseudoXDB
// Z multiplier
uniform float Z_multiplier; slider[-2,1,2]
#group default

void mb3d_pseudoxdb_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float yy = y * y;
	float rxy2 = xx + yy;
	float t1 = (abs(z) + abs(z)) / sqrt(rxy2);
	float t2 = t1 * x * y;
	x = (xx - yy) * t1 + it.J1;
	y = t2 + t2 + it.J2;
	z = (abs(z) * abs(z) - rxy2) * Z_multiplier + it.J3;
}
