#donotrun
// _MobiusTpx
// M3Formulas/_MobiusTpx.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=1
// Parameters
//   Double  a-x  default 1
//   Double  a-y  default 0
//   Double  a-z  default 0
//   Double  b-x  default 0
//   Double  b-y  default 0
//   Double  b-z  default 0
//   Double  c-x  default 0
//   Double  c-y  default 0
//   Double  c-z  default 0
//   Double  d-x  default 1
//   Double  d-y  default 0
//   Double  d-z  default 0
// Constants: double const0 = 1e-90, double const1 = 1e+90
//
// Description:
//
// This is an attempt to extend the Mobius transformation  (that normally implies complex numbers) in the 3D triplex space.
// See Wikipedia for an explanation of what is a Mobius transform (in 2D complex plane).
// Why you need it? Well, with *conditional* M. transforms you can for example create quasi-fuchsian fractals, if you set all params correctly.
// This needs "very specialistic knowledge", because you need to use a set of appropriate parameters and conditions in order to get the correct effect.
// 2D conditional Mobius transforms give the famous fractals described in "Indra's pearls" book.
//
// Rewrite the triplex theory here is pointless. So check the forum;
//
// http://www.fractalforums.com/theory/triplex-algebra/
//
// I used the so-called "non-trig forms", because they are much faster.
//
// Basically here is a rough transcription of the formula;
//
// T1 = a t* S + b
// if mod(T1) <= 1e-90
// S' = (1e90,1e90,1e90)
// else
// T0 = a t* S + c
// S' = T0 t/ T1
// endif
//
// T0 and T1 are 3d temporary vectors, that I must use for the computation because the transform is composite
//
// where as usual S contains the spatial coordinates x,y,z.
// t* is the triplex multiplication as defined in the topic.
// t/ is the triplex division as defined in the topic.

#group _MobiusTpx
// a-x
uniform float a_x; slider[-2,1,2]
// a-y
uniform float a_y; slider[-2,0,2]
// a-z
uniform float a_z; slider[-2,0,2]
// b-x
uniform float b_x; slider[-2,0,2]
// b-y
uniform float b_y; slider[-2,0,2]
// b-z
uniform float b_z; slider[-2,0,2]
// c-x
uniform float c_x; slider[-2,0,2]
// c-y
uniform float c_y; slider[-2,0,2]
// c-z
uniform float c_z; slider[-2,0,2]
// d-x
uniform float d_x; slider[-2,1,2]
// d-y
uniform float d_y; slider[-2,0,2]
// d-z
uniform float d_z; slider[-2,0,2]
#group default

void mb3d_mobiustpx_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float rxy = sqrt(x * x + y * y);
	float t1 = sqrt(c_x * c_x + c_y * c_y);
	float t2 = rxy * t1;
	bool t3 = t2 < 0.0 || t2 > 0.0;
	float t4 = z * c_z;
	float t5 = 1.0 - t4 / t2;
	float t6 = (t3 ? t5 * (x * c_x - y * c_y) : -z * c_z) + d_x;
	float t7 = (t3 ? t5 * (c_x * y + x * c_y) : t4) + d_y;
	float t8 = t6 * t6 + t7 * t7;
	float t9 = rxy * c_z + t1 * z + d_z;
	float t10 = t8 + t9 * t9;
	bool t11 = t10 > 0.0;
	float t12 = sqrt(a_x * a_x + a_y * a_y);
	float t13 = rxy * t12;
	bool t14 = t13 < 0.0 || t13 > 0.0;
	float t15 = z * a_z;
	float t16 = 1.0 - t15 / t13;
	float t17 = (t14 ? t16 * (x * a_x - y * a_y) : -z * a_z) + b_x;
	float t18 = (t14 ? t16 * (a_x * y + x * a_y) : t15) + b_y;
	float t19 = sqrt(t17 * t17 + t18 * t18);
	float t20 = sqrt(t8);
	float t21 = t19 * t20;
	bool t22 = t21 < 0.0 || t21 > 0.0;
	float t23 = 1.0 / t10;
	float t24 = rxy * a_z + t12 * z + b_z;
	float t25 = t24 * t9;
	float t26 = t25 / t21 + 1.0;
	x = t11 ? (t22 ? (t17 * t6 + t18 * t7) * t23 * t26 : t25) : 3.0e38;
	y = t11 ? (t22 ? (t6 * t18 - t17 * t7) * t23 * t26 : -t24 * t9) : 3.0e38;
	z = t11 ? (t20 * t24 - t19 * t9) * t23 : 3.0e38;
}
