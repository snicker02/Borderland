#donotrun
// Beth1032
// M3Formulas/Beth1032.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=6
// Constants: double const0 = 0.691358024691358, double const1 = 21.41640786499874, double const2 = -5.416407864998738, double const3 = -25.623058987490538, double const4 = 175.62305898749054, double const5 = 27.12461179749811, double const6 = -13.124611797498106, double const7 = 7.708203932499369, double const8 = -5.708203932499369, double const9 = 2, double const10 = 3, double const11 = 15, double const12 = 20
//
// Description:
//
// This is one of the plenty 'Mandalabeth' formulas made by Bethchen at fractalforums.com.

#group Beth1032
#group default

void mb3d_beth1032_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float yy = y * y;
	float t1 = yy * yy;
	float zz = z * z;
	float t2 = zz * zz;
	float t3 = 21.41640786499874 * t1 * yy - 5.416407864998738 * t2 * zz + 25.623058987490538 * t1 * zz - 175.62305898749054 * yy * t2;
	float xx = x * x;
	float t4 = t3 - 15.0 * xx * (7.708203932499369 * t1 - 5.708203932499369 * t2 - 20.0 * yy * zz);
	float t5 = xx * xx;
	float t6 = 21.41640786499874 * t2 * zz - 5.416407864998738 * t5 * xx + 25.623058987490538 * t2 * xx - 175.62305898749054 * zz * t5;
	float t7 = t6 - 15.0 * yy * (7.708203932499369 * t2 - 5.708203932499369 * t5 - 20.0 * zz * xx);
	float t8 = 21.41640786499874 * t5 * xx - 5.416407864998738 * t1 * yy + 25.623058987490538 * t5 * yy - 175.62305898749054 * xx * t1;
	float t9 = t8 - 15.0 * zz * (7.708203932499369 * t5 - 5.708203932499369 * t1 - 20.0 * xx * yy);
	x = 0.691358024691358 * x * (t4 - 3.0 * t5 * (-13.124611797498106 * yy + 27.12461179749811 * zz) + 2.0 * t5 * xx) + it.J1;
	y = 0.691358024691358 * y * (t7 - 3.0 * t1 * (-13.124611797498106 * zz + 27.12461179749811 * xx) + 2.0 * t1 * yy) + it.J2;
	z = 0.691358024691358 * z * (t9 - 3.0 * t2 * (-13.124611797498106 * xx + 27.12461179749811 * yy) + 2.0 * t2 * zz) + it.J3;
}
