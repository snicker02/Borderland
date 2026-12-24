#donotrun
// transformIFS
// M3Formulas/transformIFS.m3f from github.com/thargor6/mb3d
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
//   Double         Scale     default 1

#group transformIFS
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
// Scale
uniform float Scale; slider[-2,1,2]
#group default

mat3 mb3d_transformifs_m0;

void mb3d_transformifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x * Scale + Add_X;
	float t2 = y * Scale + Add_Y;
	float t3 = z * Scale + Add_Z;
	float t4 = t1 * mb3d_transformifs_m0[0][0] + t2 * mb3d_transformifs_m0[0][1] + t3 * mb3d_transformifs_m0[0][2];
	float t5 = t1 * mb3d_transformifs_m0[1][0] + t2 * mb3d_transformifs_m0[1][1] + t3 * mb3d_transformifs_m0[1][2];
	float t6 = t1 * mb3d_transformifs_m0[2][0] + t2 * mb3d_transformifs_m0[2][1] + t3 * mb3d_transformifs_m0[2][2];
	x = Abs_X == 0 ? t4 : abs(t4);
	y = Abs_Y == 0 ? t5 : abs(t5);
	z = Abs_Z == 0 ? t6 : abs(t6);
	it.VaryScale = it.VaryScale * Scale;
}

void mb3d_transformifs_prepare() {
	mb3d_transformifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
