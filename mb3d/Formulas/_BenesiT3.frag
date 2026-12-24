#donotrun
// _BenesiT3
// M3Formulas/_BenesiT3.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Scale  default 1.7
//   Double  xOff   default 1.7
// Constants: double const0 = 0.816496580927726, double const1 = 0.5773502691896258, double const2 = 0.7071067811865475
//
// Description:
//
// Another transform suggested & coded by M.Benesi (2015);
//
// // STEP1: "Benesi fold 3"
// tx=(x*sqrt(2/3)-z*sqrt(1/3))*sqrt(1/2);
// y=y*sqrt(1/2);
// z=abs(x*sqrt(1/3) + z*sqrt(2/3));   	   //replace squaring with abs    D8C8 to  D9E1   done
// tx=abs(tx-y);
// ty=abs(tx+y);
//
// x=abs(ty+z-offset2)*scale2*sqrt(1/2) ;  //remove sqrt part for these three   done
// y=abs(tx+z-offset2)*scale2*sqrt(1/2) ;
// z=abs(tx+ty-offset2)*scale2 ;
//
// tx=y+x; y=y-x;
// x=z*sqrt(1/3)+x*sqrt(2/3);    // should be +tx*sqrt(2/3)    code is correct Checked...
// z=z*sqrt(2/3)-x*sqrt(1/3);    //  should be -tx*sqrt(1/3)

#group _BenesiT3
// Scale
uniform float Scale; slider[-3.4,1.7,3.4]
// xOff
uniform float xOff; slider[-3.4,1.7,3.4]
#group default

void mb3d_benesit3_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 0.7071067811865475 * (0.816496580927726 * x - 0.5773502691896258 * z);
	float t2 = 0.7071067811865475 * y;
	float t3 = abs(t1 - t2);
	float t4 = abs(0.5773502691896258 * x + 0.816496580927726 * z);
	float t5 = 0.7071067811865475 * (abs(t3 + t4 - xOff) * Scale);
	float t6 = abs(t1 + t2);
	float t7 = 0.7071067811865475 * (abs(t6 + t4 - xOff) * Scale);
	float t8 = t5 + t7;
	float t9 = abs(t3 + t6 - xOff) * Scale;
	x = 0.816496580927726 * t8 + 0.5773502691896258 * t9;
	y = t5 - t7;
	z = 0.816496580927726 * t9 - 0.5773502691896258 * t8;
}
