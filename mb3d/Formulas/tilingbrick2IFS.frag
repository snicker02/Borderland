#donotrun
// tilingbrick2IFS
// M3Formulas/tilingbrick2IFS.m3f from github.com/thargor6/mb3d
// Status: verified (3 runs only matched with x87 FPU set to double precision (its 80 bit registers round differently, so long chaotic loops make errors compound))
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21
// Parameters
//   Double         Add X        default 0
//   Double         Add Y        default 0
//   Double         Add Z        default 0
//   3singleangles  Rotation     default 0
//   Double         Fold X       default 4
//   Double         Fold Y       default 3
//   Double         Inclination  default 0.75
//
// Different style of tiling, with an "inclination" that makes the patterns more interesting.
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range

#group tilingbrick2IFS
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
// Fold X
uniform float Fold_X; slider[-8,4,8]
// Fold Y
uniform float Fold_Y; slider[-6,3,6]
// Inclination
uniform float Inclination; slider[-2,0.75,2]
#group default

mat3 mb3d_tilingbrick2ifs_m0;

void mb3d_tilingbrick2ifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x + Add_X;
	float t2 = y + Add_Y;
	float t3 = z + Add_Z;
	float t4 = t1 * mb3d_tilingbrick2ifs_m0[1][0] + t2 * mb3d_tilingbrick2ifs_m0[1][1] + t3 * mb3d_tilingbrick2ifs_m0[1][2];
	float t5 = float(int(roundEven(t4 / Fold_Y)));
	float t6 = Inclination * t5 + (t1 * mb3d_tilingbrick2ifs_m0[0][0] + t2 * mb3d_tilingbrick2ifs_m0[0][1] + t3 * mb3d_tilingbrick2ifs_m0[0][2]);
	x = t6 - roundEven(t6 / Fold_X) * Fold_X;
	y = t4 - t5 * Fold_Y;
	z = t1 * mb3d_tilingbrick2ifs_m0[2][0] + t2 * mb3d_tilingbrick2ifs_m0[2][1] + t3 * mb3d_tilingbrick2ifs_m0[2][2];
}

void mb3d_tilingbrick2ifs_prepare() {
	mb3d_tilingbrick2ifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
