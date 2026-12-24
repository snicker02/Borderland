#donotrun
// _BT4_Transform4
// M3Formulas/_BT4_Transform4.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Scale  default 2
//   Double  xOff   default 2
// Constants: double const0 = 0.816496580927726, double const1 = 0.5773502691896258, double const2 = 0.7071067811865475
//
// Description:  This is one of the "hollowing" out transforms I wrote to combine with the T1 Pine Tree Mandelbulb.  Use sparingly (ever few iterations, maybe the next to last iteration you want to increase the detail level of).
//
// // STEP1: "Benesi fold 2"
// tx=(x*sqrt(2/3)-z*sqrt(1/3))*sqrt(1/2);
// y=y*sqrt(1/2);
// z=(x*sqrt(1/3) + z*sqrt(2/3))^2;
// tx=(tx-y)^2;
// ty=(tx+y)^2;
//
// x=abs((ty+z)-offset2)*scale2*sqrt(1/2) ;   // take out square roots!!!  D9FA removed...
// y=abs((tx+z)-offset2)*scale2*sqrt(1/2) ;
// z=abs((tx+ty)-offset2)*scale2 ;
//
// tx=y+x; y=y-x;
// x=z*sqrt(1/3)+x*sqrt(2/3);    // should be +tx*sqrt(2/3)    code is correct Checked...
// z=z*sqrt(2/3)-x*sqrt(1/3);    //  should be -tx*sqrt(1/3)
//
// ;p
//
//   M Benesi

#group _BT4_Transform4
// Scale
uniform float Scale; slider[-4,2,4]
// xOff
uniform float xOff; slider[-4,2,4]
#group default

void mb3d_bt4_transform4_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 0.7071067811865475 * (0.816496580927726 * x - 0.5773502691896258 * z);
	float t2 = 0.7071067811865475 * y;
	float t3 = t1 - t2;
	float t4 = t3 * t3;
	float t5 = 0.5773502691896258 * x + 0.816496580927726 * z;
	float t6 = t5 * t5;
	float t7 = 0.7071067811865475 * (abs(t4 + t6 - xOff) * Scale);
	float t8 = t1 + t2;
	float t9 = t8 * t8;
	float t10 = 0.7071067811865475 * (abs(t9 + t6 - xOff) * Scale);
	float t11 = t7 + t10;
	float t12 = abs(t4 + t9 - xOff) * Scale;
	x = 0.816496580927726 * t11 + 0.5773502691896258 * t12;
	y = t7 - t10;
	z = 0.816496580927726 * t12 - 0.5773502691896258 * t11;
}
