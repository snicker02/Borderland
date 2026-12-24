#donotrun
// BT2Pine
// M3Formulas/BT2Pine.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Parameters
//   Double  Scale    default 2
//   Double  xOff     default 2
//   Double  pixel_x  default 1
//   Double  pixel_y  default 0
//   Double  pixel_z  default 0
// Constants: double const0 = 0.816496580927726, double const1 = 0.5773502691896258, double const2 = 0.7071067811865475
//
// Description:  Transform 2 then Pine Tree Mandelbulb.  Formula translated to Mandelbulb 3D by Luca.
//
// ;p
//
//   M Benesi
//
//
//
// // STEP1: "Benesi fold 2"
// tx=(x*sqrt(2/3)-z*sqrt(1/3))*sqrt(1/2);
// y=y*sqrt(1/2);
// z=(x*sqrt(1/3) + z*sqrt(2/3))^2;
// tx=(tx-y)^2;
// ty=(tx+y)^2;
//
// x=abs(sqrt(ty+z)-offset2)*scale2*sqrt(1/2) ;
// y=abs(sqrt(tx+z)-offset2)*scale2*sqrt(1/2) ;
// z=abs(sqrt(tx+ty)-offset2)*scale2 ;
//
// tx=y+x; y=y-x;
// x=z*sqrt(1/3)+x*sqrt(2/3);
// z=z*sqrt(2/3)-x*sqrt(1/3);
//
// // STEP2: "Benesi pinetree"
// xt = x*x; yt = y*y; zt = z*z;
// t = 2*x/sqrt(yt+zt);
// x = xt-yt-zt+Cx;
// z = t*(yt-zt)+Cy;
// y = 2*t*y*z+Cz;

#group BT2Pine
// Scale
uniform float Scale; slider[-4,2,4]
// xOff
uniform float xOff; slider[-4,2,4]
// pixel_x
uniform float pixel_x; slider[-2,1,2]
// pixel_y
uniform float pixel_y; slider[-2,0,2]
// pixel_z
uniform float pixel_z; slider[-2,0,2]
#group default

void mb3d_bt2pine_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 0.7071067811865475 * (0.816496580927726 * x - 0.5773502691896258 * z);
	float t2 = 0.7071067811865475 * y;
	float t3 = t1 - t2;
	float t4 = t3 * t3;
	float t5 = 0.5773502691896258 * x + 0.816496580927726 * z;
	float t6 = t5 * t5;
	float t7 = 0.7071067811865475 * (abs(sqrt(t4 + t6) - xOff) * Scale);
	float t8 = t1 + t2;
	float t9 = t8 * t8;
	float t10 = 0.7071067811865475 * (abs(sqrt(t9 + t6) - xOff) * Scale);
	float t11 = t7 + t10;
	float t12 = abs(sqrt(t4 + t9) - xOff) * Scale;
	float t13 = 0.816496580927726 * t11 + 0.5773502691896258 * t12;
	float t14 = t7 - t10;
	float t15 = t14 * t14;
	float t16 = 0.816496580927726 * t12 - 0.5773502691896258 * t11;
	float t17 = t16 * t16;
	float t18 = (t13 + t13) / sqrt(t15 + t17);
	x = t13 * t13 - t15 - t17 + it.J1 * pixel_x;
	y = (t18 + t18) * t16 * t14 + it.J2 * pixel_z;
	z = t18 * (t15 - t17) + it.J3 * pixel_y;
}
