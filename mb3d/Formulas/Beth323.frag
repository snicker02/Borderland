#donotrun
// Beth323
// M3Formulas/Beth323.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=7
// Constants: double const0 = 21, double const1 = -35, double const2 = 7
//
// Original formula by Bethchen; implemented by LucaGN 2012

#group Beth323
#group default

void mb3d_beth323_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float yy = y * y;
	float zz = z * z;
	float xx = x * x;
	float t1 = yy * yy;
	float t2 = zz * zz;
	float t3 = t1 * yy;
	float t4 = t2 * zz;
	float t5 = xx * xx;
	float t6 = t5 * xx;
	x = (21.0 * ((yy - zz) * xx * xx) - 35.0 * ((t1 - t2) * xx) + 7.0 * (t3 - t4)) * x + it.J1;
	y = (21.0 * ((zz - xx) * yy * yy) - 35.0 * ((t2 - t5) * yy) + 7.0 * (t4 - t6)) * y + it.J2;
	z = (21.0 * ((xx - yy) * zz * zz) - 35.0 * ((t5 - t1) * zz) + 7.0 * (t6 - t3)) * z + it.J3;
}
