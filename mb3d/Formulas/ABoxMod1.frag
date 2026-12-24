#donotrun
// ABoxMod1
// M3Formulas/ABoxMod1.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=0.2, DEOPTION=2, RSTOP=1024, SIPOWER=2
// Parameters
//   Double    Scale       default 2
//   Boxscale  Min R       default 0
//   Double    Fold        default 2
//   Double    Scale vary  default 0
//   Double    FoldXMod    default 0
//   Double    FoldYMod    default 0
//   Double    FoldZMod    default 0
//
// Description:
//
// Inspired from a 2D formula proposed by Kali at the forums here;
//
// http://www.fractalforums.com/new-theories-and-research/kaliset-plus-boxfold-nice-new-2d-fractal/msg33670/#new
//
// --------------------------
// Scale = Scale + Scale_vary*(abs(Scale)-1)
// x = Fold-abs(abs(x+FoldXM)-Fold)-abs(FoldXM)
// y = Fold-abs(abs(y+FoldYM)-Fold)-abs(FoldYM)
// z = Fold-abs(abs(z+FoldZM)-Fold)-abs(FoldZM)
// // rr = pow(x*x + y*y + z*z + w*w, R_power) <- removed to speedup
// if rr < sqr(Min_R) then m = Scale/sqr(Min_R) else
// if rr < 1 then m = Scale/rr else m = Scale
// x = x * m + Cy
// y = y * m + Cx
// z = z * m + Cz

#group ABoxMod1
// Scale
uniform float Scale; slider[-4,2,4]
// Min R
uniform float Min_R; slider[-2,0,2]
// Fold
uniform float Fold; slider[-4,2,4]
// Scale vary
uniform float Scale_vary; slider[-2,0,2]
// FoldXMod
uniform float FoldXMod; slider[-2,0,2]
// FoldYMod
uniform float FoldYMod; slider[-2,0,2]
// FoldZMod
uniform float FoldZMod; slider[-2,0,2]
#group default

float mb3d_aboxmod1_p_Scale_div_sqr_Min_R;
float mb3d_aboxmod1_p_sqr_Min_R;

void mb3d_aboxmod1_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = Fold - abs(abs(x + FoldXMod) - Fold) - abs(FoldXMod);
	float t2 = Fold - abs(abs(z + FoldZMod) - Fold) - abs(FoldZMod);
	float t3 = Fold - abs(abs(y + FoldYMod) - Fold) - abs(FoldYMod);
	float t4 = t2 * t2 + t3 * t3 + t1 * t1;
	bool t5 = it.bFirstIt <= 0;
	float t6 = t5 ? Scale : it.VaryScale;
	float t7 = t6 + (abs(t6) - 1.0) * Scale_vary;
	float t8 = mb3d_aboxmod1_p_sqr_Min_R <= t4 ? (t4 <= 1.0 ? t7 / t4 : t7) : mb3d_aboxmod1_p_Scale_div_sqr_Min_R;
	x = t1 * t8 + it.J2;
	y = t3 * t8 + it.J1;
	z = t2 * t8 + it.J3;
	w = w * t8;
	it.VaryScale = t7;
	it.bFirstIt = !t5 ? it.bFirstIt : it.bFirstIt + 1;
}

void mb3d_aboxmod1_prepare() {
	mb3d_aboxmod1_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_aboxmod1_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
}
