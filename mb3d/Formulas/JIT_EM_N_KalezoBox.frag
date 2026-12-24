#donotrun
// JIT_EM_N_KalezoBox
// EM_JIT_M3Formulas/JIT_EM_N_KalezoBox.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs, 12 of 12 branches hit
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=0.5, SIPOW=2, VERSION=9
// Parameters
//   Double  FoldX          default 1
//   Double  FoldY          default 1
//   Double  FoldZ          default 0.5
//   Double  Radius_SI      default 1
//   Double  Radius_SI_Min  default 0.3
//   Double  Scale          default 3
//   Double  sCurvatureX    default 2
//   Double  sCurvatureY    default 2
//   Double  sCurvatureZ    default 2
//   Double  vAddition      default 0
//
// Version 1.3
//
// Simplification, correction and then modification of Amazing/mandelBox
//
// Uses sphere inversion between two radiuses.
//
// +
//
// Radius of the sphere is calculated in distorted Lp space - maybe superseed shape.
// If curvatures in all axis is equal:
// curvature = 1 - diamond
// curvature = 2 - sphere
// curvature = 4 - streamlined iphone shape - squircle or superelipse.
//
//
// This is "smart" formula so if all curvatures are equal it awoyds some slow functions. Then if it is 2,2,2, or 1,1,1, it uses even less of slow functions.
// Alsou to speed it up space Curvature uses only integer values, 1,2,3...
//
//
//  * * *
// By Edgar Malinovsky
// round_int(v) = Delphi Round(v) into an Integer. Rounds ties to even as a 64 bit int and keeps the low 32 bits signed. 0 for NaN or outside -2^63..2^63-1
// dpow(b, e) = Delphi Math.Power(b, e). 1.0 if e == 0.0, 0.0 if b == 0.0 and e > 0.0, ipow(b, int(e)) if e is whole and |e| <= 2147483647, else exp(e * log(b)) (NaN for b < 0, +inf for b == 0 and e < 0)
// ipow(b, n) = Delphi Math.IntPower(b, n). r = 1.0, p = b. For each bit of |n| from the lowest, r = r * p if set, then p = p * p. r = 1.0 / r if n < 0

#group JIT_EM_N_KalezoBox
// FoldX
uniform float FoldX; slider[-2,1,2]
// FoldY
uniform float FoldY; slider[-2,1,2]
// FoldZ
uniform float FoldZ; slider[-2,0.5,2]
// Radius_SI
uniform float Radius_SI; slider[-2,1,2]
// Radius_SI_Min
uniform float Radius_SI_Min; slider[-2,0.3,2]
// Scale
uniform float Scale; slider[-6,3,6]
// sCurvatureX
uniform float sCurvatureX; slider[-4,2,4]
// sCurvatureY
uniform float sCurvatureY; slider[-4,2,4]
// sCurvatureZ
uniform float sCurvatureZ; slider[-4,2,4]
// vAddition
uniform float vAddition; slider[-2,0,2]
#group default

void mb3d_jit_em_n_kalezobox_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float radius, temp, invpower, contrscale;
	int intpowerX, intpowerY, intpowerZ;
	x = x + abs(x - FoldX) - abs(x + FoldX);
	y = y + abs(y - FoldY) - abs(y + FoldY);
	z = z + abs(z - FoldZ) - abs(z + FoldZ);
	x = x + vAddition;
	y = y + vAddition;
	z = z + vAddition;
	intpowerX = m3_round_int(sCurvatureX);
	intpowerY = m3_round_int(sCurvatureY);
	intpowerZ = m3_round_int(sCurvatureZ);
	if (intpowerX == intpowerY) {
		if (intpowerY == intpowerZ) {
			if (intpowerX == 1) {
				radius = abs(x) + abs(y) + abs(z);
			} else if (intpowerX == 2) {
				radius = sqrt(x * x + y * y + z * z);
			} else {
				invpower = 1.0 / float(intpowerX);
				temp = m3_ipow(abs(x), intpowerX) + m3_ipow(abs(y), intpowerY) + m3_ipow(abs(z), intpowerZ);
				radius = m3_dpow(temp, invpower);
			}
		} else {
			invpower = m3_dpow(float(intpowerX * intpowerY * intpowerZ), -0.3333333333333333);
			temp = m3_ipow(abs(x), intpowerX) + m3_ipow(abs(y), intpowerY) + m3_ipow(abs(z), intpowerZ);
			radius = m3_dpow(temp, invpower);
		}
	} else {
		invpower = m3_dpow(float(intpowerX * intpowerY * intpowerZ), -0.3333333333333333);
		temp = m3_ipow(abs(x), intpowerX) + m3_ipow(abs(y), intpowerY) + m3_ipow(abs(z), intpowerZ);
		radius = m3_dpow(temp, invpower);
	}
	if (radius < Radius_SI_Min) {
		temp = Scale;
	} else if (radius < Radius_SI) {
		temp = radius * radius;
		temp = Scale * Radius_SI * Radius_SI / temp;
	} else {
		temp = Scale;
	}
	contrscale = 1.0 / Scale;
	x = x * temp + contrscale * it.J1;
	y = y * temp + contrscale * it.J2;
	z = z * temp + contrscale * it.J3;
}
