#donotrun
// Beth1522
// M3Formulas/Beth1522.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=4
// Constants: double const0 = 0.15625, double const1 = 20.65247584249853, double const2 = -10.652475842498529, double const3 = 2, double const4 = 30
//
// Description:
//
// This is one of the plenty 'Mandalabeth' formulas made by Bethchen at fractalforums.com.

#group Beth1522
#group default

void mb3d_beth1522_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float yy = y * y;
	float t1 = yy * yy;
	float zz = z * z;
	float t2 = zz * zz;
	float xx = x * x;
	float t3 = xx * xx;
	float t4 = 20.65247584249853 * t1 - 10.652475842498529 * t2 - 2.0 * (30.0 * yy * zz - (-10.652475842498529 * yy + 20.65247584249853 * zz) * xx + t3);
	float t5 = 20.65247584249853 * t2 - 10.652475842498529 * t3 - 2.0 * (30.0 * zz * xx - (-10.652475842498529 * zz + 20.65247584249853 * xx) * yy + t1);
	float t6 = 20.65247584249853 * t3 - 10.652475842498529 * t1 - 2.0 * (30.0 * xx * yy - (-10.652475842498529 * xx + 20.65247584249853 * yy) * zz + t2);
	x = it.J1 - 0.15625 * x * t4;
	y = it.J2 - 0.15625 * y * t5;
	z = it.J3 - 0.15625 * z * t6;
}
