#donotrun
// _quadist
// M3Formulas/_quadist.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=.05
// Parameters
//   Double  Linear terms  default 1
//   Double  a             default 0.25
//   Double  b             default -0.25
//   Double  c             default -0.25
//   Double  d             default 1
//   Double  e             default 0.25
//   Double  f             default 0.5
//
// Description:
//
// Quadratic distorsion in 3D. Gives a huge number of strange deformations
// used as pretransform.
// Use linear terms=1 and very small coeffs to get a "gentle" distorsion
// Works well also as an "attractor" if used alone, giving funny 3D shapes
// Here is the expression. Has something to do with matrix expressions;
//
// x' = x*scale + (d-a) x*x + (e-b) y*y + (f-c) z*z
// y' = y*scale + (f-a) x*x + (d-b) y*y + (e-c) z*z
// z' = z*scale + (e-a) x*x + (f-b) y*y + (d-c) z*z
//
// Formula by Luca GN 2011

#group _quadist
// Linear terms
uniform float Linear_terms; slider[-2,1,2]
// a
uniform float a_; slider[-2,0.25,2]
// b
uniform float b_; slider[-2,-0.25,2]
// c
uniform float c_; slider[-2,-0.25,2]
// d
uniform float d_; slider[-2,1,2]
// e
uniform float e_; slider[-2,0.25,2]
// f
uniform float f_; slider[-2,0.5,2]
#group default

void mb3d_quadist_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float yy = y * y;
	float zz = z * z;
	x = x * Linear_terms + xx * (d_ - a_) + yy * (e_ - b_) + zz * (f_ - c_);
	y = y * Linear_terms + xx * (f_ - a_) + yy * (d_ - b_) + zz * (e_ - c_);
	z = z * Linear_terms + xx * (e_ - a_) + yy * (f_ - b_) + zz * (d_ - c_);
}
