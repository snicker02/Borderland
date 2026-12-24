#donotrun
// JIT_EM_Fld_BoxBulb
// EM_JIT_M3Formulas/JIT_EM_Fld_BoxBulb.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs, 2 of 2 branches hit
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=0.9, SIPOW=2, VERSION=9
// Parameters
//   Double  AdditionZ   default 0
//   Double  Fold        default 1
//   Double  Power_      default 2
//   Double  Scaleing    default 2.5
//   Double  vAdditionX  default 0
//   Double  vAdditionY  default 0
//
// Formula version 1.3
//
// Folds pillow like mandelbulb shapes.
// Relatively slow
// round_int(v) = Delphi Round(v) into an Integer. Rounds ties to even as a 64 bit int and keeps the low 32 bits signed. 0 for NaN or outside -2^63..2^63-1
// dpow(b, e) = Delphi Math.Power(b, e). 1.0 if e == 0.0, 0.0 if b == 0.0 and e > 0.0, ipow(b, int(e)) if e is whole and |e| <= 2147483647, else exp(e * log(b)) (NaN for b < 0, +inf for b == 0 and e < 0)
// atan2(y, x) = GLSL atan(y, x) (Delphi ArcTan2, x87 fpatan)

#group JIT_EM_Fld_BoxBulb
// AdditionZ
uniform float AdditionZ; slider[-2,0,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Power_
uniform float Power; slider[-4,2,4]
// Scaleing
uniform float Scaleing; slider[-5,2.5,5]
// vAdditionX
uniform float vAdditionX; slider[-2,0,2]
// vAdditionY
uniform float vAdditionY; slider[-2,0,2]
#group default

void mb3d_jit_em_fld_boxbulb_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float sq_r, sq_xz, r, theta, zangle, x1, y1, z1;
	int intFold;
	intFold = m3_round_int(Fold);
	x = x + abs(x - float(intFold)) - abs(x + float(intFold));
	y = y + abs(y - float(intFold)) - abs(y + float(intFold));
	z = z + abs(z - float(intFold)) - abs(z + float(intFold));
	x = x * Scaleing;
	y = y * Scaleing;
	z = z * Scaleing;
	x = x + vAdditionX;
	y = y + vAdditionY;
	z = z + AdditionZ;
	x1 = x * x * x * x;
	y1 = y * y * y * y;
	z1 = z * z * z * z;
	sq_r = m3_dpow(x1 + y1 + z1, 0.25);
	sq_xz = m3_dpow(x1 + z1, 0.25);
	if (Power == 2.0) {
		r = sq_r * sq_r;
		theta = atan(sq_xz, y) * 2.0;
		zangle = atan(x, z) * 2.0;
	} else {
		r = m3_dpow(sq_r, Power);
		theta = atan(sq_xz, y) * Power;
		zangle = atan(x, z) * Power;
	}
	x = sin(zangle) * sin(theta) * r;
	y = cos(theta) * r;
	z = sin(theta) * cos(zangle) * r;
}
