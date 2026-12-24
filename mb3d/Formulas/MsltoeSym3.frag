#donotrun
// MsltoeSym3
// M3Formulas/MsltoeSym3.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Parameters
//   Double  Y multiplier  default 1
//
// Description:
//
// A formula made by Msltoe at fractalforums.com, one iteration:
//
// if abs(y) < abs(z) then exchange(y,z)
// if y > z then {x = -x, z = -z}
// zr = 1 - z*z / (x*x + y*y + z*z)
// x' = (x*x - y*y) * zr + Cx
// y' = 2*x*y*zr * Y_multiplier + Cy
// z' = 2*z * sqrt(x*x + y*y) + Cz
//
//
// Try out the julia mode with various x, y and z values on this formula!

#group MsltoeSym3
// Y multiplier
uniform float Y_multiplier; slider[-2,1,2]
#group default

void mb3d_msltoesym3_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = abs(z) < abs(y);
	float t2 = t1 ? z : y;
	float t3 = t1 ? y : z;
	bool t4 = t2 <= t3;
	float t5 = t4 ? -x : x;
	float t6 = t5 * t5;
	float t7 = t3 * t3;
	float t8 = t4 ? -t2 : t2;
	float t9 = 1.0 - t8 * t8 / it.Rout;
	float t10 = t3 * (t5 * t9);
	float t11 = t8 * sqrt(t6 + t7);
	x = (t6 - t7) * t9 + it.J1;
	y = (t10 + t10) * Y_multiplier + it.J2;
	z = t11 + t11 + it.J3;
}
