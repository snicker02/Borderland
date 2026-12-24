#donotrun
// CosinePow8
// M3Formulas/CosinePow8.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=8
// Parameters
//   Double  Z multiplier  default 1
// Constants: double const0 = 1e-40, double const1 = 7, double const2 = 8, double const3 = 28, double const4 = 70

#group CosinePow8
// Z multiplier
uniform float Z_multiplier; slider[-2,1,2]
#group default

void mb3d_cosinepow8_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float xx = x0 * x0;
	float t1 = xx * xx;
	float yy = y * y;
	float t2 = yy * yy;
	float rxy2 = xx + yy;
	float zz = z * z;
	float t3 = rxy2 * rxy2;
	float t4 = zz * zz;
	float t5 = 8.0 * (((7.0 * (rxy2 - zz) * zz - t3) * rxy2 + zz * t4) * z) / (t3 * sqrt(rxy2) * rxy2 + 0.0);
	x = ((70.0 * t1 + t2) * t2 + t1 * t1 - 28.0 * (yy * (t2 + t1) * xx)) * t5 + it.J1;
	y = 8.0 * ((xx - 7.0 * yy) * t1 + (7.0 * xx - yy) * t2) * x0 * y * t5 + it.J2;
	z = (t4 * t4 - 28.0 * (t3 + t4) * rxy2 * zz + 70.0 * (t4 * t3) + t3 * t3) * Z_multiplier + it.J3;
}
