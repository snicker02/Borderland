#donotrun
// cayley2IFS
// M3Formulas/cayley2IFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21
// Parameters
//   Double         Add X     default -0.04
//   Double         Add Y     default -0.04
//   Double         Add Z     default 0
//   3singleangles  Rotation  default 0
//   Double         Mul Z     default 1.2
//
// Modified inverse Cayley transformation. Similar to a Julia-Newton transform in 2D.
// Try to change Rotation Z ( example; -142 with the default parameters).
// Disable always "apply Scale+add" and adjust sizes on ALL the shapes or the transform will have a bad result!
// Also try different sizes for each shape if the fractal structure is not well visible.
//
// Formula (from an Ultra Fractal transform made by Javier López Peña, August 2002)
//
// Translate(x,y,z);
// Rotate(x,y,z);
// m = 2*((x*y)^2) + x^4 + y^4;
// Cayley2_2D(x,y) = (m - 1, 2(y*y - x*x) ) / ( m + 4*x*y + 1);
//
// -------------
//
// edit; DE fixed (thanks Jesse)
//
// Luca GN 2012

#group cayley2IFS
// Add X
uniform float Add_X; slider[-2,-0.04,2]
// Add Y
uniform float Add_Y; slider[-2,-0.04,2]
// Add Z
uniform float Add_Z; slider[-2,0,2]
// Rotation X
uniform float Rotation_X; slider[-180,0,180]
// Rotation Y
uniform float Rotation_Y; slider[-180,0,180]
// Rotation Z
uniform float Rotation_Z; slider[-180,0,180]
// Mul Z
uniform float Mul_Z; slider[-2.4,1.2,2.4]
#group default

mat3 mb3d_cayley2ifs_m0;

void mb3d_cayley2ifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x + Add_X;
	float t2 = y + Add_Y;
	float t3 = z + Add_Z;
	float t4 = t1 * mb3d_cayley2ifs_m0[1][0] + t2 * mb3d_cayley2ifs_m0[1][1] + t3 * mb3d_cayley2ifs_m0[1][2];
	float t5 = t4 * t4;
	float t6 = t1 * mb3d_cayley2ifs_m0[0][0] + t2 * mb3d_cayley2ifs_m0[0][1] + t3 * mb3d_cayley2ifs_m0[0][2];
	float t7 = t6 * t6;
	float t8 = t5 * t7;
	float t9 = t5 * t5 + (t8 + t8 + t7 * t7);
	float t10 = t4 * t6;
	float t11 = t10 + t10;
	float t12 = t9 + (t11 + t11) + 1.0;
	float t13 = t5 - t7;
	x = (t9 - 1.0) / t12;
	y = (t13 + t13) / t12;
	z = (t1 * mb3d_cayley2ifs_m0[2][0] + t2 * mb3d_cayley2ifs_m0[2][1] + t3 * mb3d_cayley2ifs_m0[2][2]) * Mul_Z;
	it.VaryScale = abs(Mul_Z) * it.VaryScale;
}

void mb3d_cayley2ifs_prepare() {
	mb3d_cayley2ifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
