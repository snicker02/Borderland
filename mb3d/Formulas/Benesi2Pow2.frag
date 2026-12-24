#donotrun
// Benesi2Pow2
// M3Formulas/Benesi2Pow2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2

#group Benesi2Pow2
#group default

void mb3d_benesi2pow2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float zz = z * z;
	float yy = y * y;
	float rxy2 = yy + xx;
	float t1 = z * sqrt(rxy2);
	float t2 = x * y;
	x = xx - zz - yy + it.J1;
	y = abs(it.J2) - abs(t1 + t1);
	z = abs(it.J3) - abs((rxy2 - zz) * (t2 + t2) / rxy2);
}
