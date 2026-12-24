#donotrun
// ASurfMod1
// M3Formulas/ASurfMod1.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=0.2, DEOPTION=2, RSTOP=1024, SIPOWER=2
// Parameters
//   Double         Scale       default 2
//   Boxscale       Min R       default 0
//   Double         Fold        default 2
//   Double         Scale vary  default 0
//   Double         FoldXMod    default 0
//   Double         FoldYMod    default 0
//   Double         1/Radius    default 1
//   3singleangles  Rotation1   default 0
//
// Description:
//
// Combination of Kali's ideas; Amazing Surface & AboxMod1.
//
// Luca GN 2015

#group ASurfMod1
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
// 1/Radius
uniform float p1_Radius; slider[-2,1,2]
// Rotation1 X
uniform float Rotation1_X; slider[-180,0,180]
// Rotation1 Y
uniform float Rotation1_Y; slider[-180,0,180]
// Rotation1 Z
uniform float Rotation1_Z; slider[-180,0,180]
#group default

float mb3d_asurfmod1_p_Scale_div_sqr_Min_R;
float mb3d_asurfmod1_p_sqr_Min_R;
mat3 mb3d_asurfmod1_m0;

void mb3d_asurfmod1_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = Fold - abs(abs(y + FoldYMod) - Fold) - abs(FoldYMod);
	float t2 = Fold - abs(abs(x + FoldXMod) - Fold) - abs(FoldXMod);
	float t3 = (z * z + t1 * t1 + t2 * t2) * p1_Radius;
	bool t4 = it.bFirstIt <= 0;
	float t5 = t4 ? Scale : it.VaryScale;
	float t6 = t5 + (abs(t5) - 1.0) * Scale_vary;
	float t7 = mb3d_asurfmod1_p_sqr_Min_R <= t3 ? (t3 <= 1.0 ? t6 / t3 : t6) : mb3d_asurfmod1_p_Scale_div_sqr_Min_R;
	float t8 = z * t7;
	float t9 = t1 * t7;
	float t10 = t2 * t7;
	x = t8 * mb3d_asurfmod1_m0[2][0] + t9 * mb3d_asurfmod1_m0[2][1] + t10 * mb3d_asurfmod1_m0[2][2] + it.J2;
	y = t8 * mb3d_asurfmod1_m0[1][0] + t9 * mb3d_asurfmod1_m0[1][1] + t10 * mb3d_asurfmod1_m0[1][2] + it.J1;
	z = t8 * mb3d_asurfmod1_m0[0][0] + t9 * mb3d_asurfmod1_m0[0][1] + t10 * mb3d_asurfmod1_m0[0][2] + it.J3;
	w = w * t7;
	it.VaryScale = t6;
	it.bFirstIt = !t4 ? it.bFirstIt : it.bFirstIt + 1;
}

void mb3d_asurfmod1_prepare() {
	mb3d_asurfmod1_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_asurfmod1_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
	mb3d_asurfmod1_m0 = m3_rot3(Rotation1_X, Rotation1_Y, Rotation1_Z);
}
