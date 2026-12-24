#donotrun
// JIT_EM_N_SlonoBrot2
// EM_JIT_M3Formulas/JIT_EM_N_SlonoBrot2.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=0.7, SIPOW=2, VERSION=9
//
// Formula version 1.1
//
// Cross of Mandelbrot set in XY plane and mandelbrot with always positive x in ZY plane.
// x beeing real numbers,
// y beeing imaginary numbers, and
// z beeing double positive numbers.
// So multiplication rules are:  r=1 (r is plain real number), i*i=-r-j, j=|j|, i*r=i, i*j=i, r*r=r, j*r=r, j*j=
//
//  * * *
// By Edgar Malinovsky

#group JIT_EM_N_SlonoBrot2
#group default

void mb3d_jit_em_n_slonobrot2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x1, y1, z1;
	z = abs(z);
	x1 = x * x - y * y + 2.0 * z * x;
	y1 = 2.0 * x * y + 2.0 * z * y;
	z1 = z * z - y * y;
	x = x1 + it.J1;
	y = y1 + it.J2;
	z = abs(z1) + abs(it.J3);
}
