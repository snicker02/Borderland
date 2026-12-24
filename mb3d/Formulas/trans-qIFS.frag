#donotrun
// trans-qIFS
// M3Formulas/trans-qIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21
// Parameters
//   Double         Add X        default 0
//   Double         Add Y        default 0
//   Double         Add Z        default 0
//   3singleangles  Rotation     default 0
//   Double         Quadratic X  default 2
//   Double         Quadratic Y  default 2
//
// Non-conformal quadratic transformation of x and y (plus z if there is a rotation).
// Similar to a folding but it's quite different when quadratic term is not = 1!
//
// x = 1 - abs(x);
// y = 1 - abs(y);
// a1 = quadr_x - 1; b1 = 1 - a1;
// a2 = quadr_y - 1; b2 = 1 - a2;
//
// if (x > 0) {
//    x = a1 * x * x + b1 * x; } // x = 0 -> newx = 0 and x = 1 -> newx = 1
//
// if (y > 0) {
//    y = a2 * y * y + b2 * y; } // y = 0 -> newy = 0 and y = 1 -> newy = 1

#group trans-qIFS
// Add X
uniform float Add_X; slider[-2,0,2]
// Add Y
uniform float Add_Y; slider[-2,0,2]
// Add Z
uniform float Add_Z; slider[-2,0,2]
// Rotation X
uniform float Rotation_X; slider[-180,0,180]
// Rotation Y
uniform float Rotation_Y; slider[-180,0,180]
// Rotation Z
uniform float Rotation_Z; slider[-180,0,180]
// Quadratic X
uniform float Quadratic_X; slider[-4,2,4]
// Quadratic Y
uniform float Quadratic_Y; slider[-4,2,4]
#group default

mat3 mb3d_trans_qifs_m0;

void mb3d_trans_qifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x + Add_X;
	float t2 = y + Add_Y;
	float t3 = z + Add_Z;
	float t4 = 1.0 - abs(t1 * mb3d_trans_qifs_m0[0][0] + t2 * mb3d_trans_qifs_m0[0][1] + t3 * mb3d_trans_qifs_m0[0][2]);
	float t5 = Quadratic_X - 1.0;
	float t6 = 1.0 - abs(t1 * mb3d_trans_qifs_m0[1][0] + t2 * mb3d_trans_qifs_m0[1][1] + t3 * mb3d_trans_qifs_m0[1][2]);
	float t7 = Quadratic_Y - 1.0;
	x = t4 <= 0.0 ? t4 : (1.0 - t5) * t4 + t5 * t4 * t4;
	y = t6 <= 0.0 ? t6 : (1.0 - t7) * t6 + t7 * t6 * t6;
	z = t1 * mb3d_trans_qifs_m0[2][0] + t2 * mb3d_trans_qifs_m0[2][1] + t3 * mb3d_trans_qifs_m0[2][2];
}

void mb3d_trans_qifs_prepare() {
	mb3d_trans_qifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
