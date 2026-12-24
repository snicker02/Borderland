#donotrun
// JIT_EM_Fld_StandartBulb
// EM_JIT_M3Formulas/JIT_EM_Fld_StandartBulb.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=0.75, SIPOW=2, VERSION=9
// Parameters
//   Double  AdditionZ   default 0
//   Double  Fold        default 1
//   Double  Scaleing    default 2.5
//   Double  vAdditionX  default 0
//   Double  vAdditionY  default 0
//
// Formula version 1.1
//
// 3D Space fold by the most common version of Mandelbulb.
//
// Round symmetric bulbous shapes with top down rotation axis.
//
// Faster than other bulbs jet slower than algebraic FLDs.
//
//  * * *
// By Edgar Malinovsky
// round_int(v) = Delphi Round(v) into an Integer. Rounds ties to even as a 64 bit int and keeps the low 32 bits signed. 0 for NaN or outside -2^63..2^63-1
// asin_d(v) = Delphi ArcSin = atan2(v, sqrt((1.0 + v) * (1.0 - v))), NaN for |v| > 1
// atan2(y, x) = GLSL atan(y, x) (Delphi ArcTan2, x87 fpatan)

#group JIT_EM_Fld_StandartBulb
// AdditionZ
uniform float AdditionZ; slider[-2,0,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Scaleing
uniform float Scaleing; slider[-5,2.5,5]
// vAdditionX
uniform float vAdditionX; slider[-2,0,2]
// vAdditionY
uniform float vAdditionY; slider[-2,0,2]
#group default

void mb3d_jit_em_fld_standartbulb_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float r, th, ph;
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
	r = sqrt(x * x + y * y + z * z);
	th = atan(y, x) * 2.0;
	ph = m3_asin_d(z / r) * 2.0;
	r = r * r;
	x = r * cos(ph) * cos(th);
	y = r * cos(ph) * sin(th);
	z = r * sin(ph);
}
