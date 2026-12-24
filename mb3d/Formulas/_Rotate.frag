#donotrun
// _Rotate
// M3Formulas/_Rotate.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   3singleangles  Rotation1  default 0

#group _Rotate
// Rotation1 X
uniform float Rotation1_X; slider[-180,0,180]
// Rotation1 Y
uniform float Rotation1_Y; slider[-180,0,180]
// Rotation1 Z
uniform float Rotation1_Z; slider[-180,0,180]
#group default

mat3 mb3d_rotate_m0;

void mb3d_rotate_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	x = x0 * mb3d_rotate_m0[0][0] + y0 * mb3d_rotate_m0[0][1] + z * mb3d_rotate_m0[0][2];
	y = x0 * mb3d_rotate_m0[1][0] + y0 * mb3d_rotate_m0[1][1] + z * mb3d_rotate_m0[1][2];
	z = x0 * mb3d_rotate_m0[2][0] + y0 * mb3d_rotate_m0[2][1] + z * mb3d_rotate_m0[2][2];
}

void mb3d_rotate_prepare() {
	mb3d_rotate_m0 = m3_rot3(Rotation1_X, Rotation1_Y, Rotation1_Z);
}
