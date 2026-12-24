#donotrun
// _RotatedAbs
// M3Formulas/_RotatedAbs.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   3singleangles  Fold rotation  default 0
//   Double         AddX           default 0
//   Double         SubX           default 0
//
// A combination of;
//
// - Rotate by the given angles
// - Add a value to X, AbsX, Subtract a value to X
// - RotateBack by the given angles
//
// It's a generalization of the Abs formula.
// "X" is purely conventional, because any direction can be used changing the angles!

#group _RotatedAbs
// Fold rotation X
uniform float Fold_rotation_X; slider[-180,0,180]
// Fold rotation Y
uniform float Fold_rotation_Y; slider[-180,0,180]
// Fold rotation Z
uniform float Fold_rotation_Z; slider[-180,0,180]
// AddX
uniform float AddX; slider[-2,0,2]
// SubX
uniform float SubX; slider[-2,0,2]
#group default

mat3 mb3d_rotatedabs_m0;

void mb3d_rotatedabs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = abs(x * mb3d_rotatedabs_m0[0][0] + y * mb3d_rotatedabs_m0[0][1] + z * mb3d_rotatedabs_m0[0][2] + AddX) - SubX;
	float t2 = x * mb3d_rotatedabs_m0[1][0] + y * mb3d_rotatedabs_m0[1][1] + z * mb3d_rotatedabs_m0[1][2];
	float t3 = x * mb3d_rotatedabs_m0[2][0] + y * mb3d_rotatedabs_m0[2][1] + z * mb3d_rotatedabs_m0[2][2];
	x = t1 * mb3d_rotatedabs_m0[0][0] + t2 * mb3d_rotatedabs_m0[1][0] + t3 * mb3d_rotatedabs_m0[2][0];
	y = t1 * mb3d_rotatedabs_m0[0][1] + t2 * mb3d_rotatedabs_m0[1][1] + t3 * mb3d_rotatedabs_m0[2][1];
	z = t1 * mb3d_rotatedabs_m0[0][2] + t2 * mb3d_rotatedabs_m0[1][2] + t3 * mb3d_rotatedabs_m0[2][2];
}

void mb3d_rotatedabs_prepare() {
	mb3d_rotatedabs_m0 = m3_rot3(Fold_rotation_X, Fold_rotation_Y, Fold_rotation_Z);
}
