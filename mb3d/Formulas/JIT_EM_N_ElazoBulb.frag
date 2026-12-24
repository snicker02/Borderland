#donotrun
// JIT_EM_N_ElazoBulb
// EM_JIT_M3Formulas/JIT_EM_N_ElazoBulb.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs, 10 of 10 branches hit
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=0.9, SIPOW=2, VERSION=9
// Parameters
//   Double  F1_Power       default 4
//   Double  F2_Power       default -4
//   Double  Formula_Ratio  default 0.5
//   Double  sCurvatureX    default 2
//   Double  sCurvatureY    default 2
//   Double  sCurvatureZ    default 2
//
// Version 1.3
// Maybe this is one of the most tehcnologicaly advanced mandelbulbs ever (^_^)
//
// Using idea from GNJ - two real power standart mandelbulbs (F1 , F2) interpolated (ratio) - empty middles.
//
// And my
// of calculating radius in distorted space - superseed shape:
// curvature = 1 - diamond - angular and stretching (floral) bulb
// curvature = 2 - sphere - ordinary bulb
// curvature = 4 - iphone shape - streamlined - pillow shaped bulb
//
//
// By tehnologicaly advanced I meant that this is "smart" formula:
// if powers or all curvatures is equal it awoyds some slow functions, and 1 1 1 or 2 2 2 uses faster formulas.
//
//
// Alsou to speed up space Curvature uses only integer values, 1,2,3...
// Equal curvatures is more noiseless.
//
//  * * *
// By Edgar Malinovsky
// round_int(v) = Delphi Round(v) into an Integer. Rounds ties to even as a 64 bit int and keeps the low 32 bits signed. 0 for NaN or outside -2^63..2^63-1
// dpow(b, e) = Delphi Math.Power(b, e). 1.0 if e == 0.0, 0.0 if b == 0.0 and e > 0.0, ipow(b, int(e)) if e is whole and |e| <= 2147483647, else exp(e * log(b)) (NaN for b < 0, +inf for b == 0 and e < 0)
// ipow(b, n) = Delphi Math.IntPower(b, n). r = 1.0, p = b. For each bit of |n| from the lowest, r = r * p if set, then p = p * p. r = 1.0 / r if n < 0
// asin_d(v) = Delphi ArcSin = atan2(v, sqrt((1.0 + v) * (1.0 - v))), NaN for |v| > 1
// atan2(y, x) = GLSL atan(y, x) (Delphi ArcTan2, x87 fpatan)

#group JIT_EM_N_ElazoBulb
// F1_Power
uniform float F1_Power; slider[-8,4,8]
// F2_Power
uniform float F2_Power; slider[-8,-4,8]
// Formula_Ratio
uniform float Formula_Ratio; slider[-2,0.5,2]
// sCurvatureX
uniform float sCurvatureX; slider[-4,2,4]
// sCurvatureY
uniform float sCurvatureY; slider[-4,2,4]
// sCurvatureZ
uniform float sCurvatureZ; slider[-4,2,4]
#group default

void mb3d_jit_em_n_elazobulb_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float r, rpow, th, ph, th1, ph1, th2, ph2, invpower, x2, y2, z2, sinph, cosph, sinth, costh, temp, ratio;
	int intpowerX, intpowerY, intpowerZ;
	intpowerX = m3_round_int(sCurvatureX);
	intpowerY = m3_round_int(sCurvatureY);
	intpowerZ = m3_round_int(sCurvatureZ);
	if (intpowerX == intpowerY) {
		if (intpowerY == intpowerZ) {
			if (intpowerX == 1) {
				r = abs(x) + abs(y) + abs(z);
			} else if (intpowerX == 2) {
				r = sqrt(x * x + y * y + z * z);
			} else {
				invpower = 1.0 / float(intpowerX);
				temp = m3_ipow(abs(x), intpowerX) + m3_ipow(abs(y), intpowerY) + m3_ipow(abs(z), intpowerZ);
				r = m3_dpow(temp, invpower);
			}
		} else {
			invpower = m3_dpow(float(intpowerX * intpowerY * intpowerZ), -0.3333333333333333);
			temp = m3_ipow(abs(x), intpowerX) + m3_ipow(abs(y), intpowerY) + m3_ipow(abs(z), intpowerZ);
			r = m3_dpow(temp, invpower);
		}
	} else {
		invpower = m3_dpow(float(intpowerX * intpowerY * intpowerZ), -0.3333333333333333);
		temp = m3_ipow(abs(x), intpowerX) + m3_ipow(abs(y), intpowerY) + m3_ipow(abs(z), intpowerZ);
		r = m3_dpow(temp, invpower);
	}
	th = atan(y, x);
	ph = m3_asin_d(z / r);
	th1 = th * F1_Power;
	ph1 = ph * F1_Power;
	rpow = m3_dpow(r, F1_Power);
	sinth = sin(th1);
	costh = cos(th1);
	sinph = sin(ph1);
	cosph = cos(ph1);
	x = rpow * cosph * costh;
	y = rpow * cosph * sinth;
	z = rpow * sinph;
	if (F1_Power == F2_Power) {
		x2 = x;
		y2 = y;
		z2 = z;
	} else {
		th2 = th * F2_Power;
		ph2 = ph * F2_Power;
		rpow = m3_dpow(r, F2_Power);
		sinth = sin(th2);
		costh = cos(th2);
		sinph = sin(ph2);
		cosph = cos(ph2);
		x2 = rpow * cosph * costh;
		y2 = rpow * cosph * sinth;
		z2 = rpow * sinph;
	}
	ratio = 1.0 - Formula_Ratio;
	x = x2 * Formula_Ratio + x * ratio + it.J1;
	y = y2 * Formula_Ratio + y * ratio + it.J2;
	z = z2 * Formula_Ratio + z * ratio + it.J3;
}
