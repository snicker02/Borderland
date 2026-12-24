#donotrun
// JIT_EM_Fld_Alter2
// EM_JIT_M3Formulas/JIT_EM_Fld_Alter2.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=0.75, SIPOW=2, VERSION=9
// Parameters
//   Double  AdditionZ   default 0
//   Double  Fold        default 1
//   Double  Scaling     default 2
//   Double  vAdditionX  default 0
//   Double  vAdditionY  default 0
//
// Formula version 1.1
//
// Folded alternative number mandelbrot
// defined that i^2=-1, j^2=-i, i*j=1
// Should generate slightly curved and horned shapes.
// round_int(v) = Delphi Round(v) into an Integer. Rounds ties to even as a 64 bit int and keeps the low 32 bits signed. 0 for NaN or outside -2^63..2^63-1

#group JIT_EM_Fld_Alter2
// AdditionZ
uniform float AdditionZ; slider[-2,0,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Scaling
uniform float Scaling; slider[-4,2,4]
// vAdditionX
uniform float vAdditionX; slider[-2,0,2]
// vAdditionY
uniform float vAdditionY; slider[-2,0,2]
#group default

void mb3d_jit_em_fld_alter2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x1, y1, z1;
	int intFold;
	intFold = m3_round_int(Fold);
	x = x + abs(x - float(intFold)) - abs(x + float(intFold));
	y = y + abs(y - float(intFold)) - abs(y + float(intFold));
	z = z + abs(z - float(intFold)) - abs(z + float(intFold));
	x = x * Scaling;
	y = y * Scaling;
	z = z * Scaling;
	x1 = x + vAdditionX;
	y1 = y + vAdditionY;
	z1 = z + AdditionZ;
	x = x1 * x1 - y1 * y1 + 2.0 * y1 * z1;
	y = 2.0 * x1 * y1 - z1 * z1;
	z = 2.0 * x1 * z1;
}
