#donotrun
// _BT5b_Transform5b
// M3Formulas/_BT5b_Transform5b.m3f from github.com/thargor6/mb3d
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
// z=(x*sqrt(1/3) + z*sqrt(2/3))^8;   	// change to nth power   easier to just make
// tx=(tx-y)^8;          // one that is s^2^2^2
// ty=(tx+y)^8;
//
// x=abs(sqrt(sqrt(...(ty+z)-offset2)*scale2*sqrt(1/2) ;   // add in 2 square roots  D9FA removed...
// y=abs(sqrt(sqrt(...(tx+z)-offset2)*scale2*sqrt(1/2) ;   //
// z=abs(sqrt(sqrt(...(tx+ty)-offset2)*scale2 ;
//
// tx=y+x; y=y-x;
// x=z*sqrt(1/3)+x*sqrt(2/3);    // should be +tx*sqrt(2/3)    code is correct Checked...
// z=z*sqrt(2/3)-x*sqrt(1/3);    //  should be -tx*sqrt(1/3)
//
// ;p
//
//   M Benesi

#group _BT5b_Transform5b
// Scale
uniform float Scale; slider[-4,2,4]
// xOff
uniform float xOff; slider[-4,2,4]
#group default

void mb3d_bt5b_transform5b_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 0.7071067811865475 * (0.816496580927726 * x - 0.5773502691896258 * z);
	float t2 = 0.7071067811865475 * y;
	float t3 = t1 - t2;
	float t4 = t3 * t3;
	float t5 = t4 * t4;
	float t6 = t5 * t5;
	float t7 = 0.5773502691896258 * x + 0.816496580927726 * z;
	float t8 = t7 * t7;
	float t9 = t8 * t8;
	float t10 = t9 * t9;
	float t11 = 0.7071067811865475 * (abs(sqrt(sqrt(t6 + t10)) - xOff) * Scale);
	float t12 = t1 + t2;
	float t13 = t12 * t12;
	float t14 = t13 * t13;
	float t15 = t14 * t14;
	float t16 = 0.7071067811865475 * (abs(sqrt(sqrt(t15 + t10)) - xOff) * Scale);
	float t17 = t11 + t16;
	float t18 = abs(sqrt(sqrt(t6 + t15)) - xOff) * Scale;
	x = 0.816496580927726 * t17 + 0.5773502691896258 * t18;
	y = t11 - t16;
	z = 0.816496580927726 * t18 - 0.5773502691896258 * t17;
}
