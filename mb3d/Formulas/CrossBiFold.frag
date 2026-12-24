#donotrun
// CrossBiFold
// M3Formulas/CrossBiFold.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=0.2, DEOPTION=2, RSTOP=1024
// Parameters
//   Double         Scale      default 2
//   Double         CScale X   default 0
//   Double         CScale Y   default 0
//   Double         CScale Z   default -1
//   3singleangles  Rotation1  default 0
//   3singleangles  Rotation2  default 0
//   Double         Fold X     default 1
//   Double         Sub X      default 3
//
// Experimental KIFS with mixed folds, for more shape variety.
// Formula is long enough, in synthesis;
//
// 1) abs(x,y,z)
// 2) Rot1(x,y,z)
// 3) foldOct(x,y,z) * Scale
// 4) x = x - Subx*(Scale-1)
// 5) x = TgladFold(x,FoldX)
// 6) foldOct(x,y,z)
// 7) Rot2(x,y,z)
// 8) (x,y,z) -= CScalex,y,z*(Scale-1)
//
// LucaGN 2012

#group CrossBiFold
// Scale
uniform float Scale; slider[-4,2,4]
// CScale X
uniform float CScale_X; slider[-2,0,2]
// CScale Y
uniform float CScale_Y; slider[-2,0,2]
// CScale Z
uniform float CScale_Z; slider[-2,-1,2]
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
uniform float Sub_X; slider[-6,3,6]
#group default

mat3 mb3d_crossbifold_m0;
mat3 mb3d_crossbifold_m1;

void mb3d_crossbifold_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = abs(x) * mb3d_crossbifold_m0[2][0] + abs(y) * mb3d_crossbifold_m0[2][1] + abs(z) * mb3d_crossbifold_m0[2][2];
	float t2 = abs(x) * mb3d_crossbifold_m0[1][0] + abs(y) * mb3d_crossbifold_m0[1][1] + abs(z) * mb3d_crossbifold_m0[1][2];
	float t3 = abs(x) * mb3d_crossbifold_m0[0][0] + abs(y) * mb3d_crossbifold_m0[0][1] + abs(z) * mb3d_crossbifold_m0[0][2];
	bool t4 = t2 <= t3;
	float t5 = t4 ? t3 : t2;
	bool t6 = t1 <= t5;
	float t7 = t6 ? t1 : t5;
	float t8 = t4 ? t2 : t3;
	bool t9 = t7 <= t8;
	float t10 = (t9 ? t7 : t8) * Scale;
	float t11 = Scale - 1.0;
	float t12 = (t6 ? t5 : t1) * Scale - t11 * Sub_X;
	float t13 = t11 * Fold_X;
	float t14 = abs(t12 + t13) + (-abs(t12 - t13) - t12);
	float t15 = (t9 ? t8 : t7) * Scale;
	bool t16 = t14 <= t15;
	float t17 = t16 ? t15 : t14;
	bool t18 = t10 <= t17;
	float t19 = t18 ? t17 : t10;
	float t20 = t18 ? t10 : t17;
	float t21 = t16 ? t14 : t15;
	bool t22 = t20 <= t21;
	float t23 = t22 ? t21 : t20;
	float t24 = t22 ? t20 : t21;
	x = t19 * mb3d_crossbifold_m1[1][0] + t23 * mb3d_crossbifold_m1[1][1] + t24 * mb3d_crossbifold_m1[1][2] - t11 * CScale_Y;
	y = t19 * mb3d_crossbifold_m1[0][0] + t23 * mb3d_crossbifold_m1[0][1] + t24 * mb3d_crossbifold_m1[0][2] - t11 * CScale_Z;
	z = t11 * CScale_X - (t19 * mb3d_crossbifold_m1[2][0] + t23 * mb3d_crossbifold_m1[2][1] + t24 * mb3d_crossbifold_m1[2][2]);
	w = w * Scale;
}

void mb3d_crossbifold_prepare() {
	mb3d_crossbifold_m0 = m3_rot3(Rotation1_X, Rotation1_Y, Rotation1_Z);
	mb3d_crossbifold_m1 = m3_rot3(Rotation2_X, Rotation2_Y, Rotation2_Z);
}
