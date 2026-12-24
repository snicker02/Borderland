#donotrun
// IQ-bulb
// M3Formulas/IQ-bulb.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1.5, SIPOWER=2
// Parameters
//   Double   Power       default 8
//   Double   z-AnglePow  default 8
//   Double   z-Mul       default 1
//   Integer  Mode        default 0
//   Integer  Atan2Mode   default 0
// Constants: double const0 = 1
//
// Description:
// This formula was proposed by Inigo Quilez in 2009 as a "correction" of Mandelbulb formula.
// http://iquilezles.org/www/articles/mandelbulb/mandelbulb.htm
//
// sq_r := sqrt(x*x+y*y+z*z)
// sq_xz := sqrt(x*x+z*z)
// r:= sq_r ^ Power
//
// theta  = acos(y/sq_r) * P = atan2( sq_xz , y) * P
// // This is true everywhere, because sq_r is >=0 ; atan2(a,b) differs from atan(a/b) when b<0
// // I must use atan2 because 'acos' is missing in assembly.
// zangle = atan2(x,z)  * zAP
//
// x := sin(zangle)*sin(theta)*r+Cx
// y := cos(theta)            *r+Cy
// z := sin(theta)*cos(zangle)*r+Cz
//
// Implemented by Luca G.N. 2011
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a

#group IQ-bulb
// Power
uniform float Power; slider[-16,8,16]
// z-AnglePow
uniform float z_AnglePow; slider[-16,8,16]
// z-Mul
uniform float z_Mul; slider[-2,1,2]
#group default

void mb3d_iq_bulb_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float zz = z * z;
	float t1 = atan(sqrt(xx + zz), y) * Power;
	float t2 = sin(t1);
	float t3 = atan(x, z) * z_AnglePow;
	float t4 = Power * log2(sqrt(xx + (y * y + zz)));
	float t5 = ((exp2(m3_mod_trunc(t4, 1.0)) - 1.0) + 1.0) * exp2(trunc(t4));
	x = t2 * sin(t3) * t5 + it.J1;
	y = cos(t1) * t5 + it.J2;
	z = t2 * cos(t3) * z_Mul * t5 + it.J3;
}
