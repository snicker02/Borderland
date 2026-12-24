#donotrun
// MengerKochV2
// M3Formulas/MengerKochV2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=0.2, DEOPTION=2, RSTOP=1024
// Parameters
//   Double         Scale      default 3
//   Double         CScale X   default 1
//   Double         CScale Y   default 0
//   Double         CScale Z   default 0.33333333333333
//   3singleangles  Rotation1  default 0
//   3singleangles  Rotation2  default 0
//   Double         Edge1      default 1
//   Double         Edge2      default 0
//
// Description:
//
// Menger modified formula to get results similar to the Koch snowflake.
// The result in my opinion is very interesting.
// The main param is Edge1. Produces great results for a wide range of values.
// You can get more variations setting a positive value for Edge2 too - works good with values less than 1.
//
// LGN 2011

#group MengerKochV2
// Scale
uniform float Scale; slider[-6,3,6]
// CScale X
uniform float CScale_X; slider[-2,1,2]
// CScale Y
uniform float CScale_Y; slider[-2,0,2]
// CScale Z
uniform float CScale_Z; slider[-2,0.33333333333333,2]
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
// Edge1
uniform float Edge1; slider[-2,1,2]
// Edge2
uniform float Edge2; slider[-2,0,2]
#group default

mat3 mb3d_mengerkochv2_m0;
mat3 mb3d_mengerkochv2_m1;

void mb3d_mengerkochv2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = abs(x) * mb3d_mengerkochv2_m0[2][0] + abs(y) * mb3d_mengerkochv2_m0[2][1] + abs(z) * mb3d_mengerkochv2_m0[2][2];
	float t2 = abs(x) * mb3d_mengerkochv2_m0[1][0] + abs(y) * mb3d_mengerkochv2_m0[1][1] + abs(z) * mb3d_mengerkochv2_m0[1][2];
	float t3 = abs(x) * mb3d_mengerkochv2_m0[0][0] + abs(y) * mb3d_mengerkochv2_m0[0][1] + abs(z) * mb3d_mengerkochv2_m0[0][2];
	bool t4 = t2 <= t3;
	float t5 = t4 ? t3 : t2;
	bool t6 = t1 <= t5;
	float t7 = t6 ? t5 : t1;
	float t8 = Edge1 <= 0.0 ? t7 : Edge1 - abs(Edge1 - t7);
	float t9 = t6 ? t1 : t5;
	float t10 = t4 ? t2 : t3;
	bool t11 = t9 <= t10;
	float t12 = t11 ? t10 : t9;
	float t13 = Edge2 <= 0.0 ? t12 : Edge2 - abs(Edge2 - t12);
	float t14 = t11 ? t9 : t10;
	float t15 = Scale - 1.0;
	float t16 = (t8 * mb3d_mengerkochv2_m1[2][0] + t13 * mb3d_mengerkochv2_m1[2][1] + t14 * mb3d_mengerkochv2_m1[2][2]) * Scale;
	float t17 = t15 * CScale_Z;
	x = (t8 * mb3d_mengerkochv2_m1[0][0] + t13 * mb3d_mengerkochv2_m1[0][1] + t14 * mb3d_mengerkochv2_m1[0][2]) * Scale - t15 * CScale_X;
	y = (t8 * mb3d_mengerkochv2_m1[1][0] + t13 * mb3d_mengerkochv2_m1[1][1] + t14 * mb3d_mengerkochv2_m1[1][2]) * Scale - t15 * CScale_Y;
	z = t16 < 0.5 * t17 ? t16 : t16 - t17;
	w = w * Scale;
}

void mb3d_mengerkochv2_prepare() {
	mb3d_mengerkochv2_m0 = m3_rot3(Rotation1_X, Rotation1_Y, Rotation1_Z);
	mb3d_mengerkochv2_m1 = m3_rot3(Rotation2_X, Rotation2_Y, Rotation2_Z);
}
