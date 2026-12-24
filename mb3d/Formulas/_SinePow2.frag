#donotrun
// _SinePow2
// M3Formulas/_SinePow2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2, RSTOP=16
// Parameters
//   Double  Y multiplier  default 1
//   Double  Z multiplier  default -1
//
// Does the transformation like the sine power 2 bulb, but without adding C.
//
// You can use it for example 3 times and then adding c to make a power 8 bulb clone.

#group _SinePow2
// Y multiplier
uniform float Y_multiplier; slider[-2,1,2]
// Z multiplier
uniform float Z_multiplier; slider[-2,-1,2]
#group default

void mb3d_sinepow2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float yy = y * y;
	float rxy2 = xx + yy;
	float t1 = (rxy2 - z * z) / rxy2;
	float t2 = t1 * (y * x);
	float t3 = sqrt(rxy2) * Z_multiplier * z;
	x = (xx - yy) * t1;
	y = (t2 + t2) * Y_multiplier;
	z = t3 + t3;
}
