#donotrun
// JIT_EM_N_ChudoBox
// EM_JIT_M3Formulas/JIT_EM_N_ChudoBox.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs, 2 of 2 branches hit
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=0.6, SIPOW=2, VERSION=9
// Parameters
//   Double  Addition         default 0
//   Double  antiFisheye      default 5
//   Double  FoldX            default 1
//   Double  Min_R            default 1
//   Double  scale            default 3
//   Double  vBenesiRotation  default 0
//   Double  vFoldY           default 1
//   Double  vFoldZ           default 1
// Constants: double sqrt_1_2 = 0.707106781186548, double sqrt_1_3 = 0.577350269189626, double sqrt_2_3 = 0.816496580927726, double sqt13TOsqt12 = 0.408248290463863, double sqt23TOsqt12 = 0.577350269189626
//
// Formula version 1.3
//
// 3D Amazingbox type fractal. This version is more powerfull.
// (^_^)
// AntiFisheye acts against fish eye lens effect - which is like adding air to baloon. with 1000 effect will disapear as boxes becomes linear.
//
// Single fold is divided to folds in x,y,z axis. To keep compatibility with previous saves FoldY and FoldZ is at the bottom and FoldX is in the place of original Fold.
//
// BenesiRotation adds BRotateToMag at dosed amount - weird naturalistic shapes like rotbox but more symmetric.
//
//  * * *
// By Edgar Malinovsky
// round_int(v) = Delphi Round(v) into an Integer. Rounds ties to even as a 64 bit int and keeps the low 32 bits signed. 0 for NaN or outside -2^63..2^63-1

#group JIT_EM_N_ChudoBox
// Addition
uniform float Addition; slider[-2,0,2]
// antiFisheye
uniform float antiFisheye; slider[-10,5,10]
// FoldX
uniform float FoldX; slider[-2,1,2]
// Min_R
uniform float Min_R; slider[-2,1,2]
// scale
uniform float scale; slider[-6,3,6]
// vBenesiRotation
uniform float vBenesiRotation; slider[-2,0,2]
// vFoldY
uniform float vFoldY; slider[-2,1,2]
// vFoldZ
uniform float vFoldZ; slider[-2,1,2]
#group default

const float mb3d_jit_em_n_chudobox_sqrt_1_2 = 0.707106781186548;
const float mb3d_jit_em_n_chudobox_sqrt_1_3 = 0.577350269189626;
const float mb3d_jit_em_n_chudobox_sqrt_2_3 = 0.816496580927726;
const float mb3d_jit_em_n_chudobox_sqt13TOsqt12 = 0.408248290463863;
const float mb3d_jit_em_n_chudobox_sqt23TOsqt12 = 0.577350269189626;

void mb3d_jit_em_n_chudobox_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float temp, x1, y1, z1;
	int intradius;
	temp = abs(x) + abs(y) + abs(z);
	intradius = m3_round_int(temp);
	temp = abs(float(intradius) - Min_R) - abs(float(intradius) + Min_R) + 1.0;
	x = x * temp;
	y = y * temp;
	z = z * temp;
	x = x + Addition;
	y = y + Addition;
	z = z + Addition;
	if (vBenesiRotation != 0.0) {
		temp = x * mb3d_jit_em_n_chudobox_sqt23TOsqt12 - z * mb3d_jit_em_n_chudobox_sqt13TOsqt12;
		z1 = x * mb3d_jit_em_n_chudobox_sqrt_1_3 + z * mb3d_jit_em_n_chudobox_sqrt_2_3;
		y1 = y * mb3d_jit_em_n_chudobox_sqrt_1_2;
		x1 = temp - y1;
		y1 = temp + y1;
		temp = 1.0 - vBenesiRotation;
		x = x1 * vBenesiRotation + x * temp;
		y = y1 * vBenesiRotation + y * temp;
		z = z1 * vBenesiRotation + z * temp;
	}
	x = x + abs(x - FoldX) - abs(x + FoldX);
	y = y + abs(y - vFoldY) - abs(y + vFoldY);
	z = z + abs(z - vFoldZ) - abs(z + vFoldZ);
	temp = scale / (antiFisheye + 1.0);
	temp = (antiFisheye + sqrt(x * x + y * y + z * z)) * temp;
	x = temp * x;
	y = temp * y;
	z = temp * z;
	x = x + it.J1;
	y = y + it.J2;
	z = z + it.J3;
}
