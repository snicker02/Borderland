#donotrun
// Benesi2Pow6
// M3Formulas/Benesi2Pow6.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=6
// Constants: double const0 = 12

#group Benesi2Pow6
#group default

void mb3d_benesi2pow6_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float zz = z * z;
	float yy = y * y;
	float t1 = zz + yy;
	float t2 = xx - t1;
	float rxy2 = yy + xx;
	float rxy = sqrt(rxy2);
	float t3 = z * (rxy + rxy);
	float t4 = rxy2 - zz;
	float t5 = t3 * t4;
	float t6 = t5 + t5;
	float t7 = t4 * t4 - t3 * t3;
	float t8 = xx - yy;
	float t9 = x * y;
	float t10 = t9 + t9;
	float t11 = t10 * t8;
	float t12 = abs((t8 * (t11 + t11) + t10 * (t8 * t8 - t10 * t10)) * (t4 * t7 - t6 * t3));
	x = t2 * (t2 * t2 - 12.0 * (xx * t1)) + it.J1;
	y = abs(it.J2) - abs(t6 * t4 + t7 * t3);
	z = abs(it.J3) - 1.0 / (rxy2 * rxy2 * rxy2) * t12;
}
