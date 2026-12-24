#donotrun
// OctahedronIFS
// M3Formulas/OctahedronIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=0.2, DEOPTION=2, RSTOP=1024
// Parameters
//   Double         Scale      default 2
//   Double         CScale X   default 1
//   Double         CScale Y   default 0
//   Double         CScale Z   default 0
//   3singleangles  Rotation1  default 0
//   3singleangles  Rotation2  default 0

#group OctahedronIFS
// Scale
uniform float Scale; slider[-4,2,4]
// CScale X
uniform float CScale_X; slider[-2,1,2]
// CScale Y
uniform float CScale_Y; slider[-2,0,2]
// CScale Z
uniform float CScale_Z; slider[-2,0,2]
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
#group default

mat3 mb3d_octahedronifs_m0;
mat3 mb3d_octahedronifs_m1;

void mb3d_octahedronifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x * mb3d_octahedronifs_m0[2][0] + y * mb3d_octahedronifs_m0[2][1] + z * mb3d_octahedronifs_m0[2][2];
	float t2 = x * mb3d_octahedronifs_m0[1][0] + y * mb3d_octahedronifs_m0[1][1] + z * mb3d_octahedronifs_m0[1][2];
	float t3 = x * mb3d_octahedronifs_m0[0][0] + y * mb3d_octahedronifs_m0[0][1] + z * mb3d_octahedronifs_m0[0][2];
	bool t4 = t2 <= t3;
	float t5 = t4 ? t2 : t3;
	float t6 = -(t4 ? t3 : t2);
	bool t7 = t5 <= t6;
	float t8 = -(t7 ? t5 : t6);
	bool t9 = t1 <= t8;
	float t10 = t9 ? t1 : t8;
	float t11 = -(t9 ? t8 : t1);
	bool t12 = t10 <= t11;
	float t13 = -(t12 ? t10 : t11);
	float t14 = t7 ? t6 : t5;
	float t15 = t12 ? t11 : t10;
	float t16 = Scale - 1.0;
	x = (t13 * mb3d_octahedronifs_m1[0][0] + t14 * mb3d_octahedronifs_m1[0][1] + t15 * mb3d_octahedronifs_m1[0][2]) * Scale - t16 * CScale_X;
	y = (t13 * mb3d_octahedronifs_m1[1][0] + t14 * mb3d_octahedronifs_m1[1][1] + t15 * mb3d_octahedronifs_m1[1][2]) * Scale - t16 * CScale_Y;
	z = (t13 * mb3d_octahedronifs_m1[2][0] + t14 * mb3d_octahedronifs_m1[2][1] + t15 * mb3d_octahedronifs_m1[2][2]) * Scale - t16 * CScale_Z;
	w = w * Scale;
}

void mb3d_octahedronifs_prepare() {
	mb3d_octahedronifs_m0 = m3_rot3(Rotation1_X, Rotation1_Y, Rotation1_Z);
	mb3d_octahedronifs_m1 = m3_rot3(Rotation2_X, Rotation2_Y, Rotation2_Z);
}
