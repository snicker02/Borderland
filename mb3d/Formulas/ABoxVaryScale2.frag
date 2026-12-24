#donotrun
// ABoxVaryScale2
// M3Formulas/ABoxVaryScale2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=4, DESCALE=0.2, DEOPTION=11, RSTOP=1024, SIPOWER=2
// Parameters
//   Double    Scale        default 2
//   Boxscale  Min R        default 0.5
//   Double    Fold         default 1
//   Double    Scale vary   default 0
//   Double    R power      default 0.33333
//   Double    X,Y,Z power  default 6
//
// Like standard ABoxVS. More elaborate power expression
// for the radius of sphere inversion:
//
// R = (x^P2+y^P2+z^P2)^P1
//
// It is surely slower than the "standard" one, due to that
// many powers, but you can get a lot of new shapes (instead
// of normal "spheres").
//
// Tip: To get the "standard" box you should use Rpow = 1 and
// xyz pow = 2!
//
// Luca GN 2011
// exp_x87(x) = e^x the x87 way, NaN for x = +-INFINITY and NaN

#group ABoxVaryScale2
// Scale
uniform float Scale; slider[-4,2,4]
// Min R
uniform float Min_R; slider[-2,0.5,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Scale vary
uniform float Scale_vary; slider[-2,0,2]
// R power
uniform float R_power; slider[-2,0.33333,2]
// X,Y,Z power
uniform float X_Y_Z_power; slider[-12,6,12]
#group default

float mb3d_aboxvaryscale2_p_Scale_div_sqr_Min_R;
float mb3d_aboxvaryscale2_p_sqr_Min_R;

void mb3d_aboxvaryscale2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = Fold + Fold;
	float t2 = Fold <= x ? t1 - x : -Fold <= x ? x : -x - t1;
	float t3 = Fold <= z ? t1 - z : -Fold <= z ? z : -z - t1;
	float t4 = Fold <= y ? t1 - y : -Fold <= y ? y : -y - t1;
	float t5 = m3_exp_x87(log(abs(t3)) * X_Y_Z_power) + m3_exp_x87(log(abs(t4)) * X_Y_Z_power) + m3_exp_x87(log(abs(t2)) * X_Y_Z_power);
	float t6 = m3_exp_x87(log(abs(t5)) * R_power);
	bool t7 = it.bFirstIt <= 0;
	float t8 = t7 ? Scale : it.VaryScale;
	float t9 = t8 + (abs(t8) - 1.0) * Scale_vary;
	float t10 = mb3d_aboxvaryscale2_p_sqr_Min_R <= t6 ? (t6 <= 1.0 ? t9 / t6 : t9) : mb3d_aboxvaryscale2_p_Scale_div_sqr_Min_R;
	x = t2 * t10 + it.J1;
	y = t4 * t10 + it.J2;
	z = t3 * t10 + it.J3;
	w = w * t10;
	it.VaryScale = t9;
	it.bFirstIt = !t7 ? it.bFirstIt : it.bFirstIt + 1;
}

void mb3d_aboxvaryscale2_prepare() {
	mb3d_aboxvaryscale2_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_aboxvaryscale2_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
}
