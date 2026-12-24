#donotrun
// koch_cube
// M3Formulas/koch_cube.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=2, DESCALE=1, SIPOWER=1, RSTOP=5
// Parameters
//   Double         Post-scale  default 1
//   Double         XY Stretch  default 1
//   Double         Z Fold      default 1
//   Double         X Add       default 0
//   Double         Y Add       default 0
//   Double         Z Add       default 0
//   3singleangles  Rotation    default 0
// Constants: double const0 = 2, double const1 = 3, double const2 = 4
//
// Cubic Koch fractal. Inspired from a Wikipedia image ( http://en.wikipedia.org/wiki/File:Quadratic_Koch_3D_(type1_stage2).png )
// Added options for scale, stretching and other goodies
// TIP - With default settings you don't see the fractal correctly; decrease DEstop, and use miniter=10 or something to see a better
// plot. Be careful with scale and stretching tweaks, they greatly affect the render!
// If you use xy stretch, the fractal will be less uniform but with some singularities.
//
// ----------------
//   ; basic cubic fold (from Menger3 formula)
//   ; scale has been replaced by a postscale
//   ; to fix some branch cut troubles
//   x = abs(x)*3
//   y = abs(y)*3
//   z = abs(z)*3
//   if y>x
//   t=x
//   x=y
//   y=t
//   endif
//   if z>x
//   t=x
//   x=z
//   z=t
//   endif
//   if z>y
//   t=y
//   y=z
//   z=t
//   endif
//   x = x+xa, y=y+ya, z=z+za
//   ( ... rotation of x,y,z on specified angles ... )
//   ; basic vars
//   a=3-stretch, b=3+stretch, c=x-a, d=x-b
//   ; the routine works only for scale = 3, else some discontinuities will appear
//   ; Now, draw the cube WITHOUT making discontinuites in the spatial vars
//   ; bring what falls "out of the small cube zone" in the interval (-1;1) (next iter will take care)
//   ; z must be folded to get a homogen look
//   z=zfix-abs(zfix-z)
//   if (c<y)
//    ; out of the cube ... normalize
//    x=c
//    y=y-a ; NOT a-y -> discontinue
//   elseif (d>y)
//    ; point falls just over the small cube
//    x=d
//   else
//    ; vertical faces of small cube (swap)
//    t=x
//    x=y
//    y=d
//   endif
//   x = x/stretch, y=y/stretch ;NON conformal stretching
//   x = x*postscale, y = y*postscale, z = z*postscale
// ----------------
// FORMULA AND IMPLEMENTATION; 100% by Luca G.N. 2011.

#group koch_cube
// Post-scale
uniform float Post_scale; slider[-2,1,2]
// XY Stretch
uniform float XY_Stretch; slider[-2,1,2]
// Z Fold
uniform float Z_Fold; slider[-2,1,2]
// X Add
uniform float X_Add; slider[-2,0,2]
// Y Add
uniform float Y_Add; slider[-2,0,2]
// Z Add
uniform float Z_Add; slider[-2,0,2]
// Rotation X
uniform float Rotation_X; slider[-180,0,180]
// Rotation Y
uniform float Rotation_Y; slider[-180,0,180]
// Rotation Z
uniform float Rotation_Z; slider[-180,0,180]
#group default

mat3 mb3d_koch_cube_m0;

void mb3d_koch_cube_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 3.0 * abs(x);
	float t2 = 3.0 * abs(y);
	bool t3 = t1 < t2;
	float t4 = t3 ? t2 : t1;
	float t5 = 3.0 * abs(z);
	bool t6 = t4 < t5;
	float t7 = (t6 ? t5 : t4) + X_Add;
	float t8 = t6 ? t4 : t5;
	float t9 = t3 ? t1 : t2;
	bool t10 = t8 < t9;
	float t11 = (t10 ? t9 : t8) + Y_Add;
	float t12 = (t10 ? t8 : t9) + Z_Add;
	float t13 = t7 * mb3d_koch_cube_m0[0][0] + t11 * mb3d_koch_cube_m0[0][1] + t12 * mb3d_koch_cube_m0[0][2];
	float t14 = 3.0 - XY_Stretch;
	float t15 = t13 - t14;
	float t16 = t7 * mb3d_koch_cube_m0[1][0] + t11 * mb3d_koch_cube_m0[1][1] + t12 * mb3d_koch_cube_m0[1][2];
	bool t17 = t15 < t16;
	float t18 = t13 - (XY_Stretch + 3.0);
	bool t19 = t18 < t16;
	x = (t17 ? t15 : t19 ? t16 : t18) * Post_scale / XY_Stretch;
	y = (t17 ? t16 - t14 : t19 ? t18 : t16) * Post_scale / XY_Stretch;
	z = (Z_Fold - abs(Z_Fold - (t7 * mb3d_koch_cube_m0[2][0] + t11 * mb3d_koch_cube_m0[2][1] + t12 * mb3d_koch_cube_m0[2][2]))) * Post_scale;
	w = 3.0 * w / XY_Stretch * Post_scale;
}

void mb3d_koch_cube_prepare() {
	mb3d_koch_cube_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
