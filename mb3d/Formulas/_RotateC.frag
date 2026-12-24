#donotrun
// _RotateC
// M3Formulas/_RotateC.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   3singleangles  Rotation C  default 0
//
// Rotation of the constant on 3 axis, based on a generated rotation matrix:
//
// Cx' = Cx*m[0,0] + Cy*m[0,1] + Cz*m[0,2]
// Cy' = Cx*m[1,0] + Cy*m[1,1] + Cz*m[1,2]
// Cz' = Cx*m[2,0] + Cy*m[2,1] + Cz*m[2,2]
//
// In combination with _Rotate to rotate the whole coordinate system, or just for fun.

#group _RotateC
// Rotation C X
uniform float Rotation_C_X; slider[-180,0,180]
// Rotation C Y
uniform float Rotation_C_Y; slider[-180,0,180]
// Rotation C Z
uniform float Rotation_C_Z; slider[-180,0,180]
#group default

mat3 mb3d_rotatec_m0;

void mb3d_rotatec_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float J1_0 = it.J1;
	float J2_0 = it.J2;
	it.J1 = J1_0 * mb3d_rotatec_m0[0][0] + J2_0 * mb3d_rotatec_m0[0][1] + it.J3 * mb3d_rotatec_m0[0][2];
	it.J2 = J1_0 * mb3d_rotatec_m0[1][0] + J2_0 * mb3d_rotatec_m0[1][1] + it.J3 * mb3d_rotatec_m0[1][2];
	it.J3 = J1_0 * mb3d_rotatec_m0[2][0] + J2_0 * mb3d_rotatec_m0[2][1] + it.J3 * mb3d_rotatec_m0[2][2];
}

void mb3d_rotatec_prepare() {
	mb3d_rotatec_m0 = m3_rot3(Rotation_C_X, Rotation_C_Y, Rotation_C_Z);
}
