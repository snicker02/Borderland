#donotrun
// QuickDudleyKM
// M3Formulas/QuickDudleyKM.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=3, DESCALE=2, SIPOWER=2
//
// Description:
//
// From a formula by QuickDudley, uploaded at FractalForums,
// converted by Kerry Mitchell. He suggested this;
//
// x' = +x*x - z*y*2 + Cx
// y' = +z*z + y*x*2 + Cy
// z' = +y*y - x*z*2 + Cz
//
// Luca GN 2015

#group QuickDudleyKM
#group default

void mb3d_quickdudleykm_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float y0 = y;
	float t1 = z * y0;
	float t2 = y0 * x;
	float t3 = z * x;
	x = x * x - (t1 + t1) + it.J1;
	y = z * z + (t2 + t2) + it.J2;
	z = y0 * y0 - (t3 + t3) + it.J3;
}
