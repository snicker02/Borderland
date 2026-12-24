#donotrun
// _RotatedFolding
// M3Formulas/_RotatedFolding.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   3singleangles  Fold rotation  default 0
//   Double         Fold of x      default 1
//
// A combination of;
//
// - Rotate by the given angles
// - x = abs(x+Fold) - abs(x-Fold) - x
// - RotateBack by the given angles
//
// It's a generalization of Tglad's folding formula (on a single direction).
// "X" is purely conventional, because any direction can be used changing the angles!

#group _RotatedFolding
// Fold rotation X
uniform float Fold_rotation_X; slider[-180,0,180]
// Fold rotation Y
uniform float Fold_rotation_Y; slider[-180,0,180]
// Fold rotation Z
uniform float Fold_rotation_Z; slider[-180,0,180]
// Fold of x
uniform float Fold_of_x; slider[-2,1,2]
#group default

mat3 mb3d_rotatedfolding_m0;

void mb3d_rotatedfolding_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x * mb3d_rotatedfolding_m0[0][0] + y * mb3d_rotatedfolding_m0[0][1] + z * mb3d_rotatedfolding_m0[0][2];
	float t2 = abs(t1 + Fold_of_x) - abs(t1 - Fold_of_x) - t1;
	float t3 = x * mb3d_rotatedfolding_m0[1][0] + y * mb3d_rotatedfolding_m0[1][1] + z * mb3d_rotatedfolding_m0[1][2];
	float t4 = x * mb3d_rotatedfolding_m0[2][0] + y * mb3d_rotatedfolding_m0[2][1] + z * mb3d_rotatedfolding_m0[2][2];
	x = t2 * mb3d_rotatedfolding_m0[0][0] + t3 * mb3d_rotatedfolding_m0[1][0] + t4 * mb3d_rotatedfolding_m0[2][0];
	y = t2 * mb3d_rotatedfolding_m0[0][1] + t3 * mb3d_rotatedfolding_m0[1][1] + t4 * mb3d_rotatedfolding_m0[2][1];
	z = t2 * mb3d_rotatedfolding_m0[0][2] + t3 * mb3d_rotatedfolding_m0[1][2] + t4 * mb3d_rotatedfolding_m0[2][2];
}

void mb3d_rotatedfolding_prepare() {
	mb3d_rotatedfolding_m0 = m3_rot3(Fold_rotation_X, Fold_rotation_Y, Fold_rotation_Z);
}
