#donotrun
// Menger1-IFS
// M3Formulas/Menger1-IFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21
// Parameters
//   Double         Scale     default 3
//   Double         CScale X  default 1
//   Double         CScale Y  default 1
//   Double         CScale Z  default 0.5
//   3singleangles  Rotation  default 0
//
// Description:
//
// 'Hack' of MengerIFS, partly rewritten to fit the requirements of DIFS.
// Disable Apply scale+add on all shapes to make it work just like the 'normal' formula.

#group Menger1-IFS
// Scale
uniform float Scale; slider[-6,3,6]
// CScale X
uniform float CScale_X; slider[-2,1,2]
// CScale Y
uniform float CScale_Y; slider[-2,1,2]
// CScale Z
uniform float CScale_Z; slider[-2,0.5,2]
// Rotation X
uniform float Rotation_X; slider[-180,0,180]
// Rotation Y
uniform float Rotation_Y; slider[-180,0,180]
// Rotation Z
uniform float Rotation_Z; slider[-180,0,180]
#group default

mat3 mb3d_menger1_ifs_m0;

void mb3d_menger1_ifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = abs(y) <= abs(x);
	float t2 = t1 ? abs(x) : abs(y);
	bool t3 = abs(z) <= t2;
	float t4 = t3 ? t2 : abs(z);
	float t5 = t3 ? abs(z) : t2;
	float t6 = t1 ? abs(y) : abs(x);
	bool t7 = t5 <= t6;
	float t8 = t7 ? t6 : t5;
	float t9 = t7 ? t5 : t6;
	float t10 = Scale - 1.0;
	float t11 = t10 / Scale * CScale_Z;
	x = (t4 * mb3d_menger1_ifs_m0[0][0] + t8 * mb3d_menger1_ifs_m0[0][1] + t9 * mb3d_menger1_ifs_m0[0][2]) * Scale - t10 * CScale_X;
	y = (t4 * mb3d_menger1_ifs_m0[1][0] + t8 * mb3d_menger1_ifs_m0[1][1] + t9 * mb3d_menger1_ifs_m0[1][2]) * Scale - t10 * CScale_Y;
	z = (t11 - abs(t4 * mb3d_menger1_ifs_m0[2][0] + t8 * mb3d_menger1_ifs_m0[2][1] + t9 * mb3d_menger1_ifs_m0[2][2] - t11)) * Scale;
	it.VaryScale = it.VaryScale * Scale;
}

void mb3d_menger1_ifs_prepare() {
	mb3d_menger1_ifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
