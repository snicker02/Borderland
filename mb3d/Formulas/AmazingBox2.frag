#donotrun
// AmazingBox2
// M3Formulas/AmazingBox2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=0.2, DEOPTION=2, RSTOP=1024, SIPOWER=2
// Parameters
//   Double         Scale            default 2
//   Boxscale       Min R            default 0.5
//   Double         Fold             default 1
//   3singleangles  Rotate           default 0
//   Double         Inv xC           default 0.5
//   Double         Inv yC           default 0
//   Double         Inv zC           default 0
//   Drecipro       Inv Radius       default 1
//   Doubleangle    FoldX, XY angle  default 0
//   Doubleangle    FoldX, XZ angle  default 0

#group AmazingBox2
// Scale
uniform float Scale; slider[-4,2,4]
// Min R
uniform float Min_R; slider[-2,0.5,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Rotate X
uniform float Rotate_X; slider[-180,0,180]
// Rotate Y
uniform float Rotate_Y; slider[-180,0,180]
// Rotate Z
uniform float Rotate_Z; slider[-180,0,180]
// Inv xC
uniform float Inv_xC; slider[-2,0.5,2]
// Inv yC
uniform float Inv_yC; slider[-2,0,2]
// Inv zC
uniform float Inv_zC; slider[-2,0,2]
// Inv Radius
uniform float Inv_Radius; slider[-2,1,2]
// FoldX, XY angle
uniform float FoldX_XY_angle; slider[-180,0,180]
// FoldX, XZ angle
uniform float FoldX_XZ_angle; slider[-180,0,180]
#group default

float mb3d_amazingbox2_p_Scale_div_sqr_Min_R;
float mb3d_amazingbox2_p_sqr_Min_R;
mat3 mb3d_amazingbox2_m0;
float mb3d_amazingbox2_p_rcp_Inv_Radius;
float mb3d_amazingbox2_p_sin_FoldX_XY_angle;
float mb3d_amazingbox2_p_cos_FoldX_XY_angle;
float mb3d_amazingbox2_p_sin_FoldX_XZ_angle;
float mb3d_amazingbox2_p_cos_FoldX_XZ_angle;

void mb3d_amazingbox2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x * mb3d_amazingbox2_p_cos_FoldX_XZ_angle - z * mb3d_amazingbox2_p_sin_FoldX_XZ_angle;
	float t2 = t1 * mb3d_amazingbox2_p_cos_FoldX_XY_angle - y * mb3d_amazingbox2_p_sin_FoldX_XY_angle;
	float t3 = ((abs(t2 + Fold) - (abs(t2 - Fold) + t2)) * mb3d_amazingbox2_p_cos_FoldX_XY_angle - (t1 * mb3d_amazingbox2_p_sin_FoldX_XY_angle + y * mb3d_amazingbox2_p_cos_FoldX_XY_angle) * mb3d_amazingbox2_p_sin_FoldX_XY_angle) * mb3d_amazingbox2_p_cos_FoldX_XZ_angle;
	float t4 = t3 - (x * mb3d_amazingbox2_p_sin_FoldX_XZ_angle + z * mb3d_amazingbox2_p_cos_FoldX_XZ_angle) * mb3d_amazingbox2_p_sin_FoldX_XZ_angle + Inv_xC;
	float t5 = abs(z + Fold) - (abs(z - Fold) + z) + Inv_zC;
	float t6 = abs(y + Fold) - (abs(y - Fold) + y) + Inv_yC;
	float t7 = (t5 * t5 + t6 * t6 + t4 * t4) * mb3d_amazingbox2_p_rcp_Inv_Radius;
	float t8 = mb3d_amazingbox2_p_sqr_Min_R <= t7 ? (t7 <= 1.0 ? Scale / t7 : Scale) : mb3d_amazingbox2_p_Scale_div_sqr_Min_R;
	float t9 = t4 * t8 - Inv_xC * Scale;
	float t10 = t6 * t8 - Inv_yC * Scale;
	float t11 = t5 * t8 - Inv_zC * Scale;
	x = t9 * mb3d_amazingbox2_m0[0][0] + t10 * mb3d_amazingbox2_m0[0][1] + t11 * mb3d_amazingbox2_m0[0][2] + it.J1;
	y = t9 * mb3d_amazingbox2_m0[1][0] + t10 * mb3d_amazingbox2_m0[1][1] + t11 * mb3d_amazingbox2_m0[1][2] + it.J2;
	z = t9 * mb3d_amazingbox2_m0[2][0] + t10 * mb3d_amazingbox2_m0[2][1] + t11 * mb3d_amazingbox2_m0[2][2] + it.J3;
	w = w * t8;
}

void mb3d_amazingbox2_prepare() {
	mb3d_amazingbox2_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_amazingbox2_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
	mb3d_amazingbox2_m0 = m3_rot3(Rotate_X, Rotate_Y, Rotate_Z);
	mb3d_amazingbox2_p_rcp_Inv_Radius = m3_rcp(Inv_Radius);
	mb3d_amazingbox2_p_sin_FoldX_XY_angle = sin(radians(FoldX_XY_angle));
	mb3d_amazingbox2_p_cos_FoldX_XY_angle = cos(radians(FoldX_XY_angle));
	mb3d_amazingbox2_p_sin_FoldX_XZ_angle = sin(radians(FoldX_XZ_angle));
	mb3d_amazingbox2_p_cos_FoldX_XZ_angle = cos(radians(FoldX_XZ_angle));
}
