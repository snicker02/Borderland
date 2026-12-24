#donotrun
// JIT_EM_Fld_NewtonTri3
// EM_JIT_M3Formulas/JIT_EM_Fld_NewtonTri3.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=0.85, SIPOW=2, VERSION=9
// Parameters
//   Double  AdditionZ   default 0
//   Double  Fold        default 1
//   Double  Scale       default 2
//   Double  vAdditionX  default 0
//   Double  vAdditionY  default 0
//
// Formula version 1.1
//
// Newtonian Triplet used as Fold.
// Another attempt at 3D mandelbrot
// This one is nice and are mathematical correct creation of alternative 3D numbers.
// Power 3 mandelbrot.
// round_int(v) = Delphi Round(v) into an Integer. Rounds ties to even as a 64 bit int and keeps the low 32 bits signed. 0 for NaN or outside -2^63..2^63-1

#group JIT_EM_Fld_NewtonTri3
// AdditionZ
uniform float AdditionZ; slider[-2,0,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Scale
uniform float Scale; slider[-4,2,4]
// vAdditionX
uniform float vAdditionX; slider[-2,0,2]
// vAdditionY
uniform float vAdditionY; slider[-2,0,2]
#group default

void mb3d_jit_em_fld_newtontri3_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x1, y1, z1;
	int intFold;
	intFold = m3_round_int(Fold);
	x = x + abs(x - float(intFold)) - abs(x + float(intFold));
	y = y + abs(y - float(intFold)) - abs(y + float(intFold));
	z = z + abs(z - float(intFold)) - abs(z + float(intFold));
	x = x * Scale;
	y = y * Scale;
	z = z * Scale;
	x1 = x + vAdditionX;
	y1 = y + vAdditionY;
	z1 = z + AdditionZ;
	x = x1 * x1 * x1 - y1 * y1 * y1 + z1 * z1 * z1 - 6.0 * x1 * y1 * z1;
	y = 3.0 * (x1 * x1 * y1 - y1 * y1 * z1 - x1 * z1 * z1);
	z = 3.0 * (x1 * x1 * z1 + x1 * y1 * y1 - y1 * z1 * z1);
}
