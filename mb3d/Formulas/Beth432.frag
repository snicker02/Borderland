#donotrun
// Beth432
// M3Formulas/Beth432.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=4
// Constants: double const0 = -0.3950617283950617, double const1 = -12, double const2 = 14, double const3 = -21, double const4 = -35, double const5 = -105

#group Beth432
#group default

void mb3d_beth432_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float yy = y * y;
	float t1 = yy * yy;
	float zz = z * z;
	float t2 = zz * zz;
	float xx = x * x;
	float t3 = -105.0 * (t1 * zz + yy * t2) - 35.0 * ((-12.0 * (yy * zz) + t1 + t2) * xx);
	float t4 = xx * xx;
	float t5 = t4 * xx;
	float t6 = t1 * yy;
	float t7 = t2 * zz;
	float t8 = 14.0 * t7;
	float t9 = -105.0 * (t2 * xx + zz * t4) - 35.0 * ((-12.0 * (xx * zz) + t4 + t2) * yy);
	float t10 = -105.0 * (t4 * yy + xx * t1) - 35.0 * ((-12.0 * (xx * yy) + t4 + t1) * zz);
	x = -0.3950617283950617 * (t3 - 21.0 * ((zz + yy) * t4) + t5 + t5 + 14.0 * t6 + t8) * x + it.J1;
	y = -0.3950617283950617 * (t9 - 21.0 * ((zz + xx) * t1) + (t6 + t6) + 14.0 * t5 + t8) * y + it.J2;
	z = -0.3950617283950617 * (t10 - 21.0 * ((yy + xx) * t2) + 14.0 * (yy * t1 + xx * t4) + (t7 + t7)) * z + it.J3;
}
