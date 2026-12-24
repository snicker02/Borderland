#donotrun
// Aex-TorusPow
// M3Formulas/Aex-TorusPow.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=5
// Parameters
//   Double   Power      default 8
//   Double   Donutness  default 1.5
//   Double   ZMul       default 1
//   Double   CosSubt    default 0
//   Integer  Mode 0-1   default 0
// Constants: double const0 = 0.5, double const1 = -1.5
//
// Description:
//
// Aexion's variation of Cosine Mandelbulb - see the thread:
//
// http://www.fractalforums.com/the-3d-mandelbulb/mandeldonuts/
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a

#group Aex-TorusPow
// Power
uniform float Power; slider[-16,8,16]
// Donutness
uniform float Donutness; slider[-3,1.5,3]
// ZMul
uniform float ZMul; slider[-2,1,2]
// CosSubt
uniform float CosSubt; slider[-2,0,2]
// Mode 0-1
uniform int Mode_0_1; slider[0,0,10]
#group default

void mb3d_aex_toruspow_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = atan(y, x);
	float t2 = x - cos(t1) * Donutness;
	float t3 = y - sin(t1) * Donutness;
	float t4 = 0.5 * Power * log2(abs(t2 * t2 + t3 * t3 + z * z));
	float t5 = ((exp2(m3_mod_trunc(t4, 1.0)) - 1.0) + 1.0) * exp2(trunc(t4));
	bool t6 = Mode_0_1 == 0;
	float t7 = atan(sqrt(x * x + y * y), z) * Power;
	float t8 = cos(t7) + CosSubt;
	float t9 = sin(t7);
	float t10 = t5 * (t6 ? t8 : t9);
	float t11 = t1 * Power;
	x = t10 * cos(t11) + it.J1;
	y = t10 * sin(t11) + it.J2;
	z = (t5 * (t6 ? t9 : t8) + it.J3) * ZMul;
}
