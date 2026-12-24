#donotrun
// ABoxVSWavy
// M3Formulas/ABoxVSWavy.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=4, DESCALE=0.2, DEOPTION=11, RSTOP=1024, SIPOWER=2
// Parameters
//   Double    Scale           default 2
//   Boxscale  Min R           default 0.4
//   Double    Fold            default 1
//   Double    Scale vary      default 0
//   Double    Wave Amp        default 0.6
//   Double    Wave Frq        default 0.3
//   Double    Wave2 Amp       default -0.4
//   Double    Radius mul      default 1.3
//   Integer   Wave2 alt mode  default 0
//
// This formula has been suggested by Aexion in FF. I modified and generalized it a bit.
// Same as normal ABox Vary Scale but "r" is replaced by a more complicated expression,
// to get new "wavy" effects instead of a normal sphere inversion;
//
// // do the folding, then;
// rho = sqrt(x*x+y*y+z*z); // the radius
// theta1 = cos(f*x) * sin(f*y) + cos(f*y) * sin(f*z) + cos(f*z) * sin(f*x);
// theta2 = cos(f*x) + cos(f*y) + cos(f*z);
// if (mulmode == 1) {
// r = theta1 * Amp + rho * (theta2 * Amp2 + Rmul);
// } else {
// r = theta1 * Amp + theta2 * Amp2 + rho * Rmul;
// } endif
// // use r for the inversion and add c
//
// Some hints.
// - I often noticed that neg scale looks better. Try it!
// - Wave frq: Don't set too high values, or the fractal will look overly busy
// - Radius mul: Keep it near to 1, and use low amplitudes, to make the fractal
// look more "boxy" or the deformation will be stronger (Amplitudes = 0 and rmul
// = 1 gives the normal ABoxVS)
// - Alt mode: Wave2 will interfer with the radius multiplier, even more possibilities
// for strange looks! ( Has effect when Wave2 amp > 0 )
//  ***
// - "Original" Aexion formula
// It's very interesting. Set scale = -2, minr>0.5, Wave amp = 3 (or anything
// you like), frq <= 1, fold = 1 (or anything you like), any other param = 0.
// Tends to look a bit too busy but it can be good.

#group ABoxVSWavy
// Scale
uniform float Scale; slider[-4,2,4]
// Min R
uniform float Min_R; slider[-2,0.4,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Scale vary
uniform float Scale_vary; slider[-2,0,2]
// Wave Amp
uniform float Wave_Amp; slider[-2,0.6,2]
// Wave Frq
uniform float Wave_Frq; slider[-2,0.3,2]
// Wave2 Amp
uniform float Wave2_Amp; slider[-2,-0.4,2]
// Radius mul
uniform float Radius_mul; slider[-2.6,1.3,2.6]
// Wave2 alt mode
uniform int Wave2_alt_mode; slider[0,0,10]
#group default

float mb3d_aboxvswavy_p_Scale_div_sqr_Min_R;
float mb3d_aboxvswavy_p_sqr_Min_R;

void mb3d_aboxvswavy_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = Fold + Fold;
	float t2 = Fold <= x ? t1 - x : -Fold <= x ? x : -x - t1;
	float t3 = t2 * Wave_Frq;
	float t4 = cos(t3);
	float t5 = Fold <= y ? t1 - y : -Fold <= y ? y : -y - t1;
	float t6 = t5 * Wave_Frq;
	float t7 = cos(t6);
	float t8 = Fold <= z ? t1 - z : -Fold <= z ? z : -z - t1;
	float t9 = t8 * Wave_Frq;
	float t10 = cos(t9);
	float t11 = (t4 * sin(t6) + t7 * sin(t9) + t10 * sin(t3)) * Wave_Amp;
	float t12 = (t4 + t7 + t10) * Wave2_Amp;
	float t13 = sqrt(t8 * t8 + t5 * t5 + t2 * t2);
	float t14 = Wave2_alt_mode == 1 ? t11 + (t12 + Radius_mul) * t13 : t11 + t12 + t13 * Radius_mul;
	float t15 = t14 * t14;
	bool t16 = it.bFirstIt <= 0;
	float t17 = t16 ? Scale : it.VaryScale;
	float t18 = t17 + (abs(t17) - 1.0) * Scale_vary;
	float t19 = mb3d_aboxvswavy_p_sqr_Min_R <= t15 ? (t15 <= 1.0 ? t18 / t15 : t18) : mb3d_aboxvswavy_p_Scale_div_sqr_Min_R;
	x = t2 * t19 + it.J1;
	y = t5 * t19 + it.J2;
	z = t8 * t19 + it.J3;
	w = w * t19;
	it.VaryScale = t18;
	it.bFirstIt = !t16 ? it.bFirstIt : it.bFirstIt + 1;
}

void mb3d_aboxvswavy_prepare() {
	mb3d_aboxvswavy_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_aboxvswavy_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
}
