#donotrun
// amazingIFS
// M3Formulas/amazingIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21
// Parameters
//   Double         Add X                 default 0
//   Double         Add Y                 default 0
//   Double         Add Z                 default 0
//   3singleangles  Rotation              default 5
//   Double         Fold X                default 0.5
//   Double         Fold Y                default 0.5
//   Double         Fold Z                default 0
//   Double         1/Min R (gt or eq 1)  default 31
//
// Based on Amazing Box formula (and Kali's tweaks), adapted for dIFS.
// Seven iters are enough to get very detailed images.
// EDIT; DE fix + added a replacement for MinR (don't ask me why or how but it seems to work)
//
// Luca GN 2012

#group amazingIFS
// Add X
uniform float Add_X; slider[-2,0,2]
// Add Y
uniform float Add_Y; slider[-2,0,2]
// Add Z
uniform float Add_Z; slider[-2,0,2]
// Rotation X
uniform float Rotation_X; slider[-180,5,180]
// Rotation Y
uniform float Rotation_Y; slider[-180,5,180]
// Rotation Z
uniform float Rotation_Z; slider[-180,5,180]
// Fold X
uniform float Fold_X; slider[-2,0.5,2]
// Fold Y
uniform float Fold_Y; slider[-2,0.5,2]
// Fold Z
uniform float Fold_Z; slider[-2,0,2]
// 1/Min R (gt or eq 1)
uniform float p1_Min_R_gt_or_eq_1; slider[-62,31,62]
#group default

mat3 mb3d_amazingifs_m0;

void mb3d_amazingifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = abs(x + Fold_Z) - (abs(x - Fold_Z) + x) + Add_X;
	float t2 = abs(y + Fold_Y) - (abs(y - Fold_Y) + y) + Add_Y;
	float t3 = abs(z + Fold_X) - (abs(z - Fold_X) + z) + Add_Z;
	float t4 = t1 * mb3d_amazingifs_m0[0][0] + t2 * mb3d_amazingifs_m0[0][1] + t3 * mb3d_amazingifs_m0[0][2];
	float t5 = t1 * mb3d_amazingifs_m0[1][0] + t2 * mb3d_amazingifs_m0[1][1] + t3 * mb3d_amazingifs_m0[1][2];
	float t6 = t1 * mb3d_amazingifs_m0[2][0] + t2 * mb3d_amazingifs_m0[2][1] + t3 * mb3d_amazingifs_m0[2][2];
	float t7 = 1.0 / (t4 * t4 + t5 * t5 + t6 * t6);
	bool t8 = t7 <= 1.0;
	float t9 = p1_Min_R_gt_or_eq_1 <= t7 ? p1_Min_R_gt_or_eq_1 : t7;
	x = t8 ? t4 : t4 * t9;
	y = t8 ? t5 : t5 * t9;
	z = t8 ? t6 : t6 * t9;
	it.VaryScale = t8 ? it.VaryScale : abs(it.VaryScale * t9);
}

void mb3d_amazingifs_prepare() {
	mb3d_amazingifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
