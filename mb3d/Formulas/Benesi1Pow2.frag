#donotrun
// Benesi1Pow2
// M3Formulas/Benesi1Pow2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2

#group Benesi1Pow2
#group default

void mb3d_benesi1pow2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float zz = z * z;
	float yy = y * y;
	float t1 = zz + yy;
	float t2 = sqrt(t1) * x;
	float t3 = (t2 + t2) / t1;
	float t4 = z * (y * t3);
	x = x * x - t1 + it.J1;
	y = abs(it.J2) - abs(t3 * (yy - zz));
	z = abs(it.J3) - abs(t4 + t4);
}
