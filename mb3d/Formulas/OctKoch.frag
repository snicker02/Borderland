#donotrun
// OctKoch
// M3Formulas/OctKoch.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=0.2, DEOPTION=2, RSTOP=1024
// Parameters
//   Double         Scale              default 2
//   Double         CScale X           default -0.75
//   Double         CScale Y           default 0.25
//   Double         CScale Z           default 0.25
//   3singleangles  Rotation1          default 0
//   3singleangles  Rotation2          default 0
//   Double         Fold X             default 1
//   Double         Sub X              default 2
//   Integer        Do Abs after Fold  default 0
//
// Octahedral version of the cute fractal I called "MengerKochV2". This has nothing to do with Menger though.
// Inspired by a Tglad render I saw on the forums btw.
// Looks like a castle with infinite towers.
//
// 1) abs(x,y,z)
// 2) Rot1(x,y,z)
// 3) foldOct(x,y,z)
// 4) x = x - Subx*(Scale-1)
// 5a) x = TgladFold(x,FoldX)
// // Now I am uncertain; for the correct effect I think here goes an abs(x).
// // But the formula looks nice in both versions.
// 5b) x=abs(x) (optional)
// 6) foldOct(x,y,z)
// 7) (x,y,z) -= CScalex,y,z*(Scale-1)
// 8) Rot2(x,y,z)
// 9) (x,y,z) *= Scale
//
// Luca GN 2012

#group OctKoch
// Scale
uniform float Scale; slider[-4,2,4]
// CScale X
uniform float CScale_X; slider[-2,-0.75,2]
// CScale Y
uniform float CScale_Y; slider[-2,0.25,2]
// CScale Z
uniform float CScale_Z; slider[-2,0.25,2]
// Rotation1 X
uniform float Rotation1_X; slider[-180,0,180]
// Rotation1 Y
uniform float Rotation1_Y; slider[-180,0,180]
// Rotation1 Z
uniform float Rotation1_Z; slider[-180,0,180]
// Rotation2 X
uniform float Rotation2_X; slider[-180,0,180]
// Rotation2 Y
uniform float Rotation2_Y; slider[-180,0,180]
// Rotation2 Z
uniform float Rotation2_Z; slider[-180,0,180]
// Fold X
uniform float Fold_X; slider[-2,1,2]
// Sub X
uniform float Sub_X; slider[-4,2,4]
// Do Abs after Fold
uniform int Do_Abs_after_Fold; slider[0,0,10]
#group default

mat3 mb3d_octkoch_m0;
mat3 mb3d_octkoch_m1;

void mb3d_octkoch_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = abs(x) * mb3d_octkoch_m0[2][0] + abs(y) * mb3d_octkoch_m0[2][1] + abs(z) * mb3d_octkoch_m0[2][2];
	float t2 = abs(x) * mb3d_octkoch_m0[1][0] + abs(y) * mb3d_octkoch_m0[1][1] + abs(z) * mb3d_octkoch_m0[1][2];
	float t3 = abs(x) * mb3d_octkoch_m0[0][0] + abs(y) * mb3d_octkoch_m0[0][1] + abs(z) * mb3d_octkoch_m0[0][2];
	bool t4 = t2 < t3;
	float t5 = t4 ? t3 : t2;
	bool t6 = t1 < t5;
	float t7 = t6 ? t1 : t5;
	float t8 = t4 ? t2 : t3;
	bool t9 = t7 < t8;
	float t10 = t9 ? t7 : t8;
	float t11 = Scale - 1.0;
	float t12 = (t6 ? t5 : t1) - t11 * Sub_X;
	float t13 = t11 * Fold_X;
	float t14 = abs(t12 + t13) + (-abs(t12 - t13) - t12);
	float t15 = Do_Abs_after_Fold == 0 ? t14 : abs(t14);
	float t16 = t9 ? t8 : t7;
	bool t17 = t15 <= t16;
	float t18 = t17 ? t16 : t15;
	bool t19 = t10 <= t18;
	float t20 = t19 ? t18 : t10;
	float t21 = t19 ? t10 : t18;
	float t22 = t17 ? t15 : t16;
	bool t23 = t21 <= t22;
	float t24 = t23 ? t22 : t21;
	float t25 = t23 ? t21 : t22;
	x = (t20 * mb3d_octkoch_m1[0][0] + t24 * mb3d_octkoch_m1[0][1] + t25 * mb3d_octkoch_m1[0][2] - t11 * CScale_X) * Scale;
	y = (t20 * mb3d_octkoch_m1[1][0] + t24 * mb3d_octkoch_m1[1][1] + t25 * mb3d_octkoch_m1[1][2] - t11 * CScale_Y) * Scale;
	z = (t20 * mb3d_octkoch_m1[2][0] + t24 * mb3d_octkoch_m1[2][1] + t25 * mb3d_octkoch_m1[2][2] - t11 * CScale_Z) * Scale;
	w = w * Scale;
}

void mb3d_octkoch_prepare() {
	mb3d_octkoch_m0 = m3_rot3(Rotation1_X, Rotation1_Y, Rotation1_Z);
	mb3d_octkoch_m1 = m3_rot3(Rotation2_X, Rotation2_Y, Rotation2_Z);
}
