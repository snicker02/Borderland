#donotrun
// JIT_EM_N_NewtonTri2
// EM_JIT_M3Formulas/JIT_EM_N_NewtonTri2.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=4, SIPOW=2, VERSION=9
//
// Formula version 1.1
//
// Newtonian Triplet
// Another attempt at 3D mandelbrot
// This one is correct mathematical creation of alternative 3D numbers.
// By someone I forgot in the fractalforums.com
// Throught better as fractal in folds.
// Power 2 mandelbrot,
//
//  * * *
// By Edgar Malinovsky

#group JIT_EM_N_NewtonTri2
#group default

void mb3d_jit_em_n_newtontri2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x1, y1, z1;
	x1 = x * x - 2.0 * y * z;
	y1 = 2.0 * x * y - z * z;
	z1 = y * y + 2.0 * x * z;
	x = x1 + it.J1;
	y = y1 + it.J2;
	z = z1 + it.J3;
}
