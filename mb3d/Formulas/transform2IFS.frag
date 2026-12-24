#donotrun
// transform2IFS
// M3Formulas/transform2IFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21
// Parameters
//   Double         Add X     default 0
//   Double         Add Y     default 0
//   Double         Add Z     default 0
//   3singleangles  Rotation  default 0
//   Integer        Abs X     default 0
//   Integer        Abs Y     default 1
//   Integer        Abs Z     default 0
//
// "Inverse" of transform. Does everything in reversed order, because
// normal transform adds, rotates, does abs while this does abs at first,
// then rotates and finally adds. Useful for some shape transforms at low iters.

#group transform2IFS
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
// Abs X
uniform int Abs_X; slider[0,0,10]
// Abs Y
uniform int Abs_Y; slider[0,1,10]
// Abs Z
uniform int Abs_Z; slider[0,0,10]
#group default

mat3 mb3d_transform2ifs_m0;

void mb3d_transform2ifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = Abs_X == 0 ? x : abs(x);
	float t2 = Abs_Y == 0 ? y : abs(y);
	float t3 = Abs_Z == 0 ? z : abs(z);
	x = t1 * mb3d_transform2ifs_m0[0][0] + t2 * mb3d_transform2ifs_m0[0][1] + t3 * mb3d_transform2ifs_m0[0][2] + Add_X;
	y = t1 * mb3d_transform2ifs_m0[1][0] + t2 * mb3d_transform2ifs_m0[1][1] + t3 * mb3d_transform2ifs_m0[1][2] + Add_Y;
	z = t1 * mb3d_transform2ifs_m0[2][0] + t2 * mb3d_transform2ifs_m0[2][1] + t3 * mb3d_transform2ifs_m0[2][2] + Add_Z;
}

void mb3d_transform2ifs_prepare() {
	mb3d_transform2ifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
