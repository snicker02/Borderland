#donotrun
// foldinghexIFS
// M3Formulas/foldinghexIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21, SSE2
// Parameters
//   Double  Grid styling  default 1.5
// Constants: double const0 = 0.5, double const1 = 0.57735, double const2 = -0.866025, double const3 = -0.5, double const4 = 0.4330125
//
// Hexagonal continuous tiling of x,y plane.
// Code by Knighty, a bit modified by me.
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group foldinghexIFS
// Grid styling
uniform float Grid_styling; slider[-3,1.5,3]
#group default

void mb3d_foldinghexifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = abs(x - Grid_styling);
	float t2 = roundEven(0.5 * (t1 / Grid_styling) - 0.5);
	float t3 = abs(t1 - (t2 + t2 + 1.0) * Grid_styling);
	float t4 = 0.57735 * Grid_styling;
	float t5 = abs(y - t4);
	float t6 = roundEven(0.5 * (t5 / t4) - 0.5);
	float t7 = abs(t5 - (t6 + t6 + 1.0) * t4);
	float t8 = -0.866025 * t3 - 0.5 * t7 + 0.4330125;
	float t9 = t8 - abs(t8);
	float t10 = abs(t3 + 0.866025 * t9);
	float t11 = abs(t7 + 0.5 * t9);
	float t12 = -0.866025 * t10 - 0.5 * t11 + 0.4330125;
	float t13 = t12 - abs(t12);
	x = t10 + 0.866025 * t13;
	y = t11 + 0.5 * t13;
}
