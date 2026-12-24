#donotrun
// _BRotateFromMag
// M3Formulas/_BRotateFromMag.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1, SIPOWER=2
// Constants: double const0 = 0.816496580927726, double const1 = 0.5773502691896258, double const2 = 0.7071067811865475
//
// Description:  Rotates from the magnitude axis (-1,-1,-1) --> (1,1,1) to the x-axis (-1,0,0) --> (1,0,0)
//
// tx=y+x; y=y-x;
//
// x=z*sqrt(1/3)+tx*sqrt(2/3);
// z=z*sqrt(2/3)-tx*sqrt(1/3);
//
//
// :D
//
//   M Benesi

#group _BRotateFromMag
#group default

void mb3d_brotatefrommag_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 0.7071067811865475 * x;
	float t2 = 0.7071067811865475 * y;
	float t3 = t1 + t2;
	x = 0.816496580927726 * t3 + 0.5773502691896258 * z;
	y = t2 - t1;
	z = 0.816496580927726 * z - 0.5773502691896258 * t3;
}
