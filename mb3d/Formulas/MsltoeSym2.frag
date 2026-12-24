#donotrun
// MsltoeSym2
// M3Formulas/MsltoeSym2.m3f from github.com/thargor6/mb3d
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
// if y > z then x = -x
// zr = 1 - z*z / (x*x + y*y + z*z)
// x' = (x*x - y*y) * zr + Cx
// y' = 2*x*y*zr * Y_multiplier + Cy
// z' = 2*z * sqrt(x*x + y*y)
//
//
// Try out the julia mode with various x and y values on this formula!

#group MsltoeSym2
// Y multiplier
uniform float Y_multiplier; slider[-2,1,2]
#group default

void mb3d_msltoesym2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = abs(z) < abs(y);
	float t2 = t1 ? z : y;
	float t3 = t1 ? y : z;
	float t4 = t2 <= t3 ? -x : x;
	float t5 = t4 * t4;
	float t6 = t3 * t3;
	float t7 = 1.0 - t2 * t2 / it.Rout;
	float t8 = t3 * (t4 * t7);
	float t9 = t2 * sqrt(t5 + t6);
	x = (t5 - t6) * t7 + it.J1;
	y = (t8 + t8) * Y_multiplier + it.J2;
	z = t9 + t9;
}
