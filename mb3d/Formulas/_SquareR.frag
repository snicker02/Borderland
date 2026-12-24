#donotrun
// _SquareR
// M3Formulas/_SquareR.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2, RSTOP=16
//
// Description:
//
// Squares the current length of the 3d vector.
//
// m = sqrRout / Sqrt(sqrRout)
// x' = x * m
// y' = y * m
// z' = z * m

#group _SquareR
#group default

void mb3d_squarer_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = it.Rout / sqrt(it.Rout);
	x = x * t1;
	y = y * t1;
	z = z * t1;
}
