#donotrun
// PolyFoldExIFS
// M3Formulas/PolyFoldExIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21
// Parameters
//   Double         Add X            default 0
//   Double         Add Y            default 0
//   Double         Add Z            default 0
//   3singleangles  Rotation         default 0
//   Integer        PolyFold Order   default 4
//   Double         Atan2 fixer      default 3.141592653589793
//   Integer        PolyFoldZ Order  default 4
//   Double         Atan2Z fixer     default 3.141592653589793
// Constants: double const0 = 0.159154943, double const1 = 6.283185307, double const2 = 1.57079632675, double const3 = 0.017453293
//
// Poly fold Ex is a discontinue function; 3D extension of Poly Folding in 3D, as it affects z too.
// You can get strange Sierpinski solids with this.
// Remember; Do not change the fixer or you get a discontinue transform, with branch cuts.
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group PolyFoldExIFS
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
// PolyFold Order
uniform int PolyFold_Order; slider[0,4,10]
// Atan2 fixer
uniform float Atan2_fixer; slider[-6.283185307179586,3.141592653589793,6.283185307179586]
// PolyFoldZ Order
uniform int PolyFoldZ_Order; slider[0,4,10]
// Atan2Z fixer
uniform float Atan2Z_fixer; slider[-6.283185307179586,3.141592653589793,6.283185307179586]
#group default

mat3 mb3d_polyfoldexifs_m0;

void mb3d_polyfoldexifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x + Add_X;
	float t2 = y + Add_Y;
	float t3 = z + Add_Z;
	float t4 = t1 * mb3d_polyfoldexifs_m0[0][0] + t2 * mb3d_polyfoldexifs_m0[0][1] + t3 * mb3d_polyfoldexifs_m0[0][2];
	float t5 = t1 * mb3d_polyfoldexifs_m0[1][0] + t2 * mb3d_polyfoldexifs_m0[1][1] + t3 * mb3d_polyfoldexifs_m0[1][2];
	float t6 = 6.283185307 * (roundEven(0.159154943 * (Atan2_fixer - atan(t5, t4)) * float(PolyFold_Order)) / float(PolyFold_Order));
	float t7 = cos(t6);
	float t8 = sin(t6);
	float t9 = t4 * t7 - t5 * t8;
	float t10 = t1 * mb3d_polyfoldexifs_m0[2][0] + t2 * mb3d_polyfoldexifs_m0[2][1] + t3 * mb3d_polyfoldexifs_m0[2][2];
	float t11 = 6.283185307 * (roundEven(0.159154943 * (Atan2Z_fixer - atan(t10, t9)) * float(PolyFoldZ_Order)) / float(PolyFoldZ_Order));
	float t12 = cos(t11);
	float t13 = sin(t11);
	x = t9 * t12 - t10 * t13;
	y = t5 * t7 + t4 * t8;
	z = t10 * t12 + t9 * t13;
}

void mb3d_polyfoldexifs_prepare() {
	mb3d_polyfoldexifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
