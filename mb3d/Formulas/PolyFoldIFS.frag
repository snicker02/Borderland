#donotrun
// PolyFoldIFS
// M3Formulas/PolyFoldIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21
// Parameters
//   Double         Add X           default 0
//   Double         Add Y           default 0
//   Double         Add Z           default 0
//   3singleangles  Rotation        default 0
//   Integer        PolyFold Order  default 5
//   Double         Atan2 fixer     default 3.141592653589793
// Constants: double const0 = 0.159154943, double const1 = 6.283185307, double const2 = 1.57079632675, double const3 = 0.017453293
//
// Poly fold is a discontinue function. It reflects objects belonging to a quadrant to all other quadrants.
// You can get Sierpinski and Barnsley style fractals with this, if you can handle it.
// Try to put it as 1st transform...
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group PolyFoldIFS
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
uniform int PolyFold_Order; slider[0,5,10]
// Atan2 fixer
uniform float Atan2_fixer; slider[-6.283185307179586,3.141592653589793,6.283185307179586]
#group default

mat3 mb3d_polyfoldifs_m0;

void mb3d_polyfoldifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x + Add_X;
	float t2 = y + Add_Y;
	float t3 = z + Add_Z;
	float t4 = t1 * mb3d_polyfoldifs_m0[0][0] + t2 * mb3d_polyfoldifs_m0[0][1] + t3 * mb3d_polyfoldifs_m0[0][2];
	float t5 = t1 * mb3d_polyfoldifs_m0[1][0] + t2 * mb3d_polyfoldifs_m0[1][1] + t3 * mb3d_polyfoldifs_m0[1][2];
	float t6 = 6.283185307 * (roundEven(0.159154943 * (Atan2_fixer - atan(t5, t4)) * float(PolyFold_Order)) / float(PolyFold_Order));
	float t7 = cos(t6);
	float t8 = sin(t6);
	x = t4 * t7 - t5 * t8;
	y = t5 * t7 + t4 * t8;
	z = t1 * mb3d_polyfoldifs_m0[2][0] + t2 * mb3d_polyfoldifs_m0[2][1] + t3 * mb3d_polyfoldifs_m0[2][2];
}

void mb3d_polyfoldifs_prepare() {
	mb3d_polyfoldifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
