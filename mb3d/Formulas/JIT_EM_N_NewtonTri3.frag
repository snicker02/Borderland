#donotrun
// JIT_EM_N_NewtonTri3
// EM_JIT_M3Formulas/JIT_EM_N_NewtonTri3.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=2, SIPOW=2, VERSION=9
//
// Formula version 1.1
//
// Newtonian Triplet Power 3 mandelbrot.
// Another attempt at 3D mandelbrot
// This one is correct mathematical creation of alternative 3D numbers.
// By someone in fractalforums.com
//
// A pow3 mandelbot perfectly turned by 45 degrees.
// They are far better in hybrids.
//
//
//  * * *
// By Edgar Malinovsky

#group JIT_EM_N_NewtonTri3
#group default

void mb3d_jit_em_n_newtontri3_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x1, y1, z1;
	x1 = x * x * x - y * y * y + z * z * z - 6.0 * x * y * z;
	y1 = 3.0 * (x * x * y - y * y * z - x * z * z);
	z1 = 3.0 * (x * x * z + x * y * y - y * z * z);
	x = x1 + it.J1;
	y = y1 + it.J2;
	z = z1 + it.J3;
}
