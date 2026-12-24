#donotrun
// Quintic
// M3Formulas/Quintic.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=5
// Parameters
//   Double   A         default 0
//   Double   B         default 0
//   Double   C         default 0
//   Double   D         default 0
//   Integer  Negative  default 1
// Constants: double const0 = -10, double const1 = 5
//
// Description:
//
// Polynomial fractal found on... Wikipedia (!), shows the property that many of its 2D
// sections are the power 5 Mandelbrot.
//
// The negative mode is very nice (can be disabled setting 0 to its value). Interesting Julias too.
//
// The concept seems to be similar to some Mandalabeth outcomes.
//
// Based on Paul Bird's work (date august 2011).
//
// Luca GN 2011

#group Quintic
// A
uniform float A_; slider[-2,0,2]
// B
uniform float B_; slider[-2,0,2]
// C
uniform float C_; slider[-2,0,2]
// D
uniform float D_; slider[-2,0,2]
// Negative
uniform int Negative; slider[0,1,10]
#group default

void mb3d_quintic_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float t1 = xx * x;
	float yy = y * y;
	float zz = z * z;
	float t2 = y * z;
	float t3 = yy * yy;
	float t4 = zz * zz;
	float t5 = 5.0 * ((t3 + t4 + t2 * yy * B_ + t2 * t2 * C_ + t2 * zz * B_) * x);
	float t6 = x * y;
	float t7 = t6 * z;
	float t8 = Negative == 0 ? 1.0 : -1.0;
	float t9 = (t1 * xx - 10.0 * ((yy + zz + t2 * A_) * t1) + t5 + (y + z) * t7 * x * D_) * t8;
	float t10 = yy * y;
	float t11 = x * z;
	float t12 = xx * xx;
	float t13 = 5.0 * ((t4 + t12 + t11 * zz * B_ + t11 * t11 * C_ + t11 * xx * B_) * y);
	float t14 = (t10 * yy - 10.0 * ((zz + xx + t11 * A_) * t10) + t13 + (z + x) * t7 * y * D_) * t8;
	float t15 = zz * z;
	float t16 = 5.0 * ((t12 + t3 + t6 * xx * B_ + t6 * t6 * C_ + t6 * yy * B_) * z);
	float t17 = (t15 * zz - 10.0 * ((xx + yy + t6 * A_) * t15) + t16 + (x + y) * t7 * z * D_) * t8;
	x = t9 + it.J1;
	y = t14 + it.J2;
	z = t17 + it.J3;
}
