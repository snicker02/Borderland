#donotrun
// Kalisets1
// M3Formulas/Kalisets1.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, RSTOP=2
// Parameters
//   Double  Scale  default 1
//   Double  Fix    default 1e-60
//
// A formula suggested by Kali at fractalforums.com, added Scale and Fix parameters.
// Try out julias and low R_bailout values of 2 down to 1!
// You might have to cutoff at z=0 or so, to see something.
//
// One iteration:
//
// x = abs(x)
// y = abs(y)
// z = abs(z)
// m = Scale/(x*x + y*y + z*z + Fix)
// x = x*m + Cx
// y = y*m + Cy
// z = z*m + Cz

#group Kalisets1
// Scale
uniform float Scale; slider[-2,1,2]
// Fix
uniform float Fix; slider[-2,0,2]
#group default

void mb3d_kalisets1_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = Scale / (abs(x) * abs(x) + abs(y) * abs(y) + abs(z) * abs(z) + Fix);
	x = abs(x) * t1 + it.J1;
	y = abs(y) * t1 + it.J2;
	z = abs(z) * t1 + it.J3;
}
