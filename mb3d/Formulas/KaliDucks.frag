#donotrun
// KaliDucks
// M3Formulas/KaliDucks.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, RSTOP=2, DESCALE=0.5
// Parameters
//   Double  Scale  default 1
//   Double  Min R  default 0.5
//
// A formula suggested by Kali at fractalforums.com.
// Try out julias and low R_bailout values of ~3 down to 1.
// You might have to cutoff at z=0, to see something.
//
// One iteration:
//
// x = abs(x)
// y = abs(y)
// z = abs(z)
//
// m = x*x + y*y + z*z
//
// if m < Min_R then
//   m = 1/Sqr(Min_R)
// else
//   m = Scale/m
//
// x = x*m + Cx
// y = y*m + Cy
// z = z*m + Cz

#group KaliDucks
// Scale
uniform float Scale; slider[-2,1,2]
// Min R
uniform float Min_R; slider[-2,0.5,2]
#group default

void mb3d_kaliducks_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = it.Rout < Min_R ? 1.0 / (Min_R * Min_R) : Scale / it.Rout;
	x = abs(x) * t1 + it.J1;
	y = abs(y) * t1 + it.J2;
	z = abs(z) * t1 + it.J3;
}
