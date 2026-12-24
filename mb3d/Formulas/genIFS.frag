#donotrun
// genIFS
// M3Formulas/genIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DESCALE=0.2, ADESCALE=0.5, DEOPTION=2, RSTOP=16
// Parameters
//   Double         Scale     default -1.6
//   Integer        Abs X     default 1
//   Integer        Abs Y     default 1
//   Integer        Abs Z     default 0
//   Single         Offset X  default -1
//   Single         Offset Y  default -1
//   Single         Offset Z  default 0
//   3singleangles  Rotation  default 30
//
// A more general IFS based on an idea from Kali at fractalforums.
// It adds also the C component, so you can make julias out of the whole set.
//
// if AbsX <> 0 then x = abs(x)
// if AbsY <> 0 then y = abs(y)
// if AbsZ <> 0 then z = abs(z)
// x = x + OffsetX
// y = y + OffsetY
// z = z + OffsetZ
// Rotate(XYZ, RotMatrix)
// x = x + Cx
// y = y + Cy
// z = z + Cz

#group genIFS
// Scale
uniform float Scale; slider[-3.2,-1.6,3.2]
// Abs X
uniform int Abs_X; slider[0,1,10]
// Abs Y
uniform int Abs_Y; slider[0,1,10]
// Abs Z
uniform int Abs_Z; slider[0,0,10]
// Offset X
uniform float Offset_X; slider[-2,-1,2]
// Offset Y
uniform float Offset_Y; slider[-2,-1,2]
// Offset Z
uniform float Offset_Z; slider[-2,0,2]
// Rotation X
uniform float Rotation_X; slider[-180,30,180]
// Rotation Y
uniform float Rotation_Y; slider[-180,30,180]
// Rotation Z
uniform float Rotation_Z; slider[-180,30,180]
#group default

mat3 mb3d_genifs_m0;

void mb3d_genifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = (Abs_X == 0 ? x : abs(x)) + Offset_X;
	float t2 = (Abs_Y == 0 ? y : abs(y)) + Offset_Y;
	float t3 = (Abs_Z == 0 ? z : abs(z)) + Offset_Z;
	x = (t1 * mb3d_genifs_m0[0][0] + t2 * mb3d_genifs_m0[0][1] + t3 * mb3d_genifs_m0[0][2]) * Scale + it.J1;
	y = (t1 * mb3d_genifs_m0[1][0] + t2 * mb3d_genifs_m0[1][1] + t3 * mb3d_genifs_m0[1][2]) * Scale + it.J2;
	z = (t1 * mb3d_genifs_m0[2][0] + t2 * mb3d_genifs_m0[2][1] + t3 * mb3d_genifs_m0[2][2]) * Scale + it.J3;
	w = Scale * w;
}

void mb3d_genifs_prepare() {
	mb3d_genifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
