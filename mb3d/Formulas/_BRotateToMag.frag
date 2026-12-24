#donotrun
// _BRotateToMag
// M3Formulas/_BRotateToMag.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1, SIPOWER=2
// Constants: double const0 = 0.816496580927726, double const1 = 0.5773502691896258, double const2 = 0.7071067811865475
//
// Description:
//
//   This rotates the whole coordinate system so that the x-axis (-1,0,0) --> (1,0,0) lies on the mag axis (-1,-1,-1) --> (1,1,1).
//
//
// //  this.. I think.  Maybe... :D
//
// tx=(x*sqrt(2/3)-z*sqrt(1/3))*sqrt(1/2);
// y=y*sqrt(1/2);
// z=(x*sqrt(1/3) + z*sqrt(2/3));
//
// x=(tx-y);
// y=(tx+y);
//
//
// :D
//
//   M Benesi

#group _BRotateToMag
#group default

void mb3d_brotatetomag_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float t1 = 0.7071067811865475 * (0.816496580927726 * x0 - 0.5773502691896258 * z);
	float t2 = 0.7071067811865475 * y;
	x = t1 - t2;
	y = t1 + t2;
	z = 0.5773502691896258 * x0 + 0.816496580927726 * z;
}
