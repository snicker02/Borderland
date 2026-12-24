#donotrun
// BPine_only
// M3Formulas/BPine_only.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Parameters
//   Double  pixel_x  default 1
//   Double  pixel_y  default 1
//   Double  pixel_z  default 1
//
// Description:
//   Change pixel components around if you want.  Using just the x pixel component (pixel_y=0 and pixel_z=0) works well in combination with the various transforms (transform 1 through 5b...) and some of the formulas like Pine1, Pine2, Pine1SquareType...
//
// //"Benesi pinetree XYZ pixel"
// xt = x*x; yt = y*y; zt = z*z;
// t = 2*x/sqrt(yt+zt);
// x = xt-yt-zt+Cx;
// z = t*(yt-zt);
// y = 2*t*y*z;
//
//
//   ;p
//
//
//   M Benesi

#group BPine_only
// pixel_x
uniform float pixel_x; slider[-2,1,2]
// pixel_y
uniform float pixel_y; slider[-2,1,2]
// pixel_z
uniform float pixel_z; slider[-2,1,2]
#group default

void mb3d_bpine_only_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float yy = y * y;
	float zz = z * z;
	float t1 = (x + x) / sqrt(yy + zz);
	x = x * x - yy - zz + it.J1 * pixel_x;
	y = (t1 + t1) * z * y + it.J2 * pixel_z;
	z = t1 * (yy - zz) + it.J3 * pixel_y;
}
