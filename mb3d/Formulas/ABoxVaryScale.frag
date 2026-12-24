#donotrun
// ABoxVaryScale
// M3Formulas/ABoxVaryScale.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=4, DESCALE=0.2, DEOPTION=11, RSTOP=1024, SIPOWER=2
// Parameters
//   Double    Scale       default 2
//   Boxscale  Min R       default 0.5
//   Double    Fold        default 1
//   Double    Scale vary  default 0
//   Double    R power     default 1
// exp_x87(x) = e^x the x87 way, NaN for x = +-INFINITY and NaN

#group ABoxVaryScale
// Scale
uniform float Scale; slider[-4,2,4]
// Min R
uniform float Min_R; slider[-2,0.5,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Scale vary
uniform float Scale_vary; slider[-2,0,2]
// R power
uniform float R_power; slider[-2,1,2]
#group default

float mb3d_aboxvaryscale_p_Scale_div_sqr_Min_R;
float mb3d_aboxvaryscale_p_sqr_Min_R;

void mb3d_aboxvaryscale_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = Fold + Fold;
	float t2 = Fold <= x ? t1 - x : -Fold <= x ? x : -x - t1;
	float t3 = Fold <= z ? t1 - z : -Fold <= z ? z : -z - t1;
	float t4 = Fold <= y ? t1 - y : -Fold <= y ? y : -y - t1;
	float t5 = m3_exp_x87(log(t3 * t3 + t4 * t4 + t2 * t2) * R_power);
	bool t6 = it.bFirstIt <= 0;
	float t7 = t6 ? Scale : it.VaryScale;
	float t8 = t7 + (abs(t7) - 1.0) * Scale_vary;
	float t9 = mb3d_aboxvaryscale_p_sqr_Min_R <= t5 ? (t5 <= 1.0 ? t8 / t5 : t8) : mb3d_aboxvaryscale_p_Scale_div_sqr_Min_R;
	x = t2 * t9 + it.J1;
	y = t4 * t9 + it.J2;
	z = t3 * t9 + it.J3;
	w = w * t9;
	it.VaryScale = t8;
	it.bFirstIt = !t6 ? it.bFirstIt : it.bFirstIt + 1;
}

void mb3d_aboxvaryscale_prepare() {
	mb3d_aboxvaryscale_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_aboxvaryscale_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
}
