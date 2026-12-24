#donotrun
// ABoxModKali
// M3Formulas/ABoxModKali.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DESCALE=0.15, ADESCALE=0.5, DEOPTION=2, SSE2, RSTOP=1024, SIPOWER=2
// Parameters
//   Double    Scale  default 1.5
//   Boxscale  Min R  default 0.6
//   2doubles  Z add  default 0.5
//   Double    Y add  default 0.5
//   Double    X add  default 0.5
// Constants: int64 const0 = 9223372036854775807, int64 const1 = 9223372036854775807, double const2 = 1, double const3 = 1
//
// Description:
//
// A modified amazing box as suggested by Kali, one iteration:
//
// x = X_add - abs(x)
// y = Y_add - abs(y)
// z = Z_add - abs(z)
// rr = x*x + y*y + z*z
// if rr < sqr(Min_R) then m = Scale/sqr(Min_R) else
// if rr < 1 then m = Scale/rr else m = Scale
// x = x * m + Cx
// y = y * m + Cy
// z = z * m + Cz

#group ABoxModKali
// Scale
uniform float Scale; slider[-3,1.5,3]
// Min R
uniform float Min_R; slider[-2,0.6,2]
// Z add
uniform float Z_add; slider[-2,0.5,2]
// Y add
uniform float Y_add; slider[-2,0.5,2]
// X add
uniform float X_add; slider[-2,0.5,2]
#group default

float mb3d_aboxmodkali_p_Scale_div_sqr_Min_R;
float mb3d_aboxmodkali_p_sqr_Min_R;

void mb3d_aboxmodkali_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = X_add - abs(x);
	float t2 = Z_add - abs(z);
	float t3 = Y_add - abs(y);
	float t4 = t1 * t1 + t2 * t2 + t3 * t3;
	float t5 = mb3d_aboxmodkali_p_sqr_Min_R <= t4 ? (t4 >= 1.0 ? Scale : Scale / t4) : mb3d_aboxmodkali_p_Scale_div_sqr_Min_R;
	x = t1 * t5 + it.J1;
	y = t3 * t5 + it.J2;
	z = t2 * t5 + it.J3;
	w = abs(w) * t5;
}

void mb3d_aboxmodkali_prepare() {
	mb3d_aboxmodkali_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_aboxmodkali_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
}
