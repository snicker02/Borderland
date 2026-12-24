#donotrun
// Beth322
// M3Formulas/Beth322.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=3
// Constants: double const0 = 5

#group Beth322
#group default

void mb3d_beth322_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float t1 = xx * xx;
	float zz = z * z;
	float yy = y * y;
	float t2 = (zz + yy) * xx;
	float t3 = zz * zz;
	float t4 = yy * yy;
	float t5 = (zz + xx) * yy;
	float rxy2 = xx + yy;
	x = (t1 + t1 - 5.0 * (t2 + t2 - (t3 + t4))) * x + it.J1;
	y = (t4 + t4 - 5.0 * (t5 + t5 - (t3 + t1))) * y + it.J2;
	z = (t3 + t3 - 5.0 * (zz * (rxy2 + rxy2) - (t1 + t4))) * z + it.J3;
}
