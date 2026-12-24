#donotrun
// MsltoeFoldQuat
// M3Formulas/MsltoeFoldQuat.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1
//
// Very nice julias with x seeds, leave y and z at zero or it gets noisy.

#group MsltoeFoldQuat
#group default

void mb3d_msltoefoldquat_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float yy = y * y;
	float zz = z * z;
	float xx = x * x;
	bool t1 = zz < xx;
	float t2 = t1 ? xx : zz;
	bool t3 = yy < t2;
	float t4 = t1 ? zz : xx;
	float t5 = t3 ? yy : t2;
	bool t6 = t4 < t5;
	float t7 = t1 ? x : z;
	float t8 = t3 ? y : t7;
	float t9 = t1 ? z : x;
	float t10 = t3 ? t7 : y;
	float t11 = (t6 ? t8 : t9) * t10;
	float t12 = (t6 ? t9 : t8) * t10;
	x = (t3 ? t2 : yy) - (t6 ? t5 : t4) - (t6 ? t4 : t5) + it.J1;
	y = t11 + t11 + it.J2;
	z = t12 + t12 + it.J3;
}
