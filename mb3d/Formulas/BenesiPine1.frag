#donotrun
// BenesiPine1
// M3Formulas/BenesiPine1.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Parameters
//   Double  Scale  default 2
//   Double  xOff   default 2
// Constants: double const0 = 0.816496580927726, double const1 = 0.5773502691896258, double const2 = 0.7071067811865475
//
// Description:
//
// The cool Benesi pinetree formula;
//
// // STEP1: "Benesi fold 1"
// tx=(x*sqrt(2/3)-z*sqrt(1/3))*sqrt(1/2);
// z=abs(x*sqrt(1/3) + z*sqrt(2/3));
// x=abs(tx-y*sqrt(1/2));
// y=abs(tx+y*sqrt(1/2));
//
// tx=x*sqrt(1/2)+y*sqrt(1/2);
// y=-x*sqrt(1/2)+y*sqrt(1/2);
// x=tx*sqrt(2/3)+z*sqrt(1/3);
// z=-tx*sqrt(1/3)+z*sqrt(2/3);
//
// x=scale*x-offset;  //scale =2    offset=2
// y=scale*y;
// z=scale*z;
//
// // STEP2: "Benesi pinetree"
// xt = x*x; yt = y*y; zt = z*z;
// t = 2*x/sqrt(yt+zt);
// x = xt-yt-zt+Cx;
// z = t*(yt-zt)+Cy;
// y = 2*t*y*z+Cz;

#group BenesiPine1
// Scale
uniform float Scale; slider[-4,2,4]
// xOff
uniform float xOff; slider[-4,2,4]
#group default

void mb3d_benesipine1_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 0.7071067811865475 * (0.816496580927726 * x - 0.5773502691896258 * z);
	float t2 = 0.7071067811865475 * y;
	float t3 = abs(t1 - t2);
	float t4 = abs(t1 + t2);
	float t5 = 0.7071067811865475 * (t3 + t4);
	float t6 = abs(0.5773502691896258 * x + 0.816496580927726 * z);
	float t7 = (0.816496580927726 * t5 + 0.5773502691896258 * t6) * Scale - xOff;
	float t8 = 0.7071067811865475 * (t4 - t3) * Scale;
	float t9 = t8 * t8;
	float t10 = (0.816496580927726 * t6 - 0.5773502691896258 * t5) * Scale;
	float t11 = t10 * t10;
	float t12 = (t7 + t7) / sqrt(t9 + t11);
	x = t7 * t7 - t9 - t11 + it.J1;
	y = (t12 + t12) * t10 * t8 + it.J2;
	z = t12 * (t9 - t11) + it.J3;
}
