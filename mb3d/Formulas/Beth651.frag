#donotrun
// Beth651
// M3Formulas/Beth651.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=4
// Constants: double const0 = -2.76393202250021, double const1 = 1.2360679774997898, double const2 = 2, double const3 = 2.23606797749979, double const4 = 2.4, double const5 = 3.23606797749979, double const6 = 4.47213595499958, double const7 = 7.23606797749979
//
// Description:
//
// This is one of the plenty 'Mandalabeth' formulas made by Bethchen at fractalforums.com.

#group Beth651
#group default

void mb3d_beth651_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float yy = y0 * y0;
	float t1 = yy * yy;
	float zz = z * z;
	float t2 = zz * zz;
	float xx = x0 * x0;
	float t3 = xx * xx;
	float t4 = 1.2360679774997898 * t1 + 3.23606797749979 * t2 - 2.0 * (4.47213595499958 * yy * zz - (7.23606797749979 * yy - 2.76393202250021 * zz) * xx + 2.23606797749979 * t3);
	float t5 = 1.2360679774997898 * t2 + 3.23606797749979 * t3 - 2.0 * (4.47213595499958 * zz * xx - (7.23606797749979 * zz - 2.76393202250021 * xx) * yy + 2.23606797749979 * t1);
	float t6 = 1.2360679774997898 * t3 + 3.23606797749979 * t1 - 2.0 * (4.47213595499958 * xx * yy - (7.23606797749979 * xx - 2.76393202250021 * yy) * zz + 2.23606797749979 * t2);
	x = 2.4 * y0 * z * t4 + it.J1;
	y = 2.4 * z * x0 * t5 + it.J2;
	z = 2.4 * x0 * y0 * t6 + it.J3;
}
