#donotrun
// IQ-bulb old
// M3Formulas/IQ-bulb old.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1.5, SIPOWER=2
// Parameters
//   Double   Power       default 8
//   Double   z-AnglePow  default 8
//   Double   z-Mul       default 1
//   Integer  Mode        default 0
//   Integer  Atan2Mode   default 0
// Constants: double const0 = 1
//
// Description:
// This formula is kept for compatibility. Please use IQ-bulb as it's mathematically correct.
//
// Implemented by Luca G.N. 2011
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a

#group IQ-bulb old
// Power
uniform float Power; slider[-16,8,16]
// z-AnglePow
uniform float z_AnglePow; slider[-16,8,16]
// z-Mul
uniform float z_Mul; slider[-2,1,2]
// Mode
uniform int Mode; slider[0,0,10]
// Atan2Mode
uniform int Atan2Mode; slider[0,0,10]
#group default

const float mb3d_iq_bulb_old_PI = 3.141592653589793;

void mb3d_iq_bulb_old_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float zz = z * z;
	float r = sqrt(xx + (y * y + zz));
	float t1 = log2(r);
	float t2 = Power * t1;
	float t3 = ((exp2(m3_mod_trunc(t2, 1.0)) - 1.0) + 1.0) * exp2(trunc(t2));
	float t4 = atan(sqrt(xx + zz), r + y);
	float t5 = (t4 + t4) * z_AnglePow;
	float t6 = sin(t5);
	bool t7 = Atan2Mode == 0;
	bool t8 = x < 0.0;
	float t9 = atan(z, x);
	float t10 = (!t7 || !t8 ? t9 : t7 && t8 && z < 0.0 ? t9 + mb3d_iq_bulb_old_PI : t9 - mb3d_iq_bulb_old_PI) * z_AnglePow;
	float t11 = z_AnglePow * t1;
	x = t3 * t6 * sin(t10) + it.J1;
	y = t3 * cos(t5) + it.J2;
	z = (Mode == 0 ? t3 : ((exp2(m3_mod_trunc(t11, 1.0)) - 1.0) + 1.0) * exp2(trunc(t11))) * cos(t10) * t6 * z_Mul + it.J3;
}
