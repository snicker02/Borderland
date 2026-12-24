#donotrun
// Amazing Surf
// M3Formulas/Amazing Surf.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=4, DESCALE=.2, DEOPTION=11, RSTOP=20, SIPOWER=2
// Parameters
//   Double         Scale               default 1.5
//   Boxscale       Min R               default 0.5
//   Double         Fold                default 1
//   3singleangles  Rotation1           default 5
//   Double         Scale vary          default 0
//   Integer        Sphere or Cylinder  default 1
//
// Description:
//
// Formula proposed by Kali by a private message. I added some features btw
// Luca GN 2012
//
// Scale = Scale + Scale_vary*(abs(Scale)-1)
// x = TgladFold(x,fold)
// y = TgladFold(y,fold)
// // z is not folded
// if SorC != 0
// rr = x*x + y*y // cylinder shape for inversion (sometimes buggy but can be cool)
// else
// rr = x*x + y*y + z*z // sphere shape for inversion (works better)
// endif
// if rr < sqr(Min_R) then m = Scale/sqr(Min_R) else
// if rr < 1 then m = Scale/rr else m = Scale
// x = x * m + Cy
// y = y * m + Cx
// z = z * m + Cz
// Rotate3D(x,y,z,angles)

#group Amazing Surf
// Scale
uniform float Scale; slider[-3,1.5,3]
// Min R
uniform float Min_R; slider[-2,0.5,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Rotation1 X
uniform float Rotation1_X; slider[-180,5,180]
// Rotation1 Y
uniform float Rotation1_Y; slider[-180,5,180]
// Rotation1 Z
uniform float Rotation1_Z; slider[-180,5,180]
// Scale vary
uniform float Scale_vary; slider[-2,0,2]
// Sphere or Cylinder
uniform int Sphere_or_Cylinder; slider[0,1,10]
#group default

float mb3d_amazing_surf_p_Scale_div_sqr_Min_R;
float mb3d_amazing_surf_p_sqr_Min_R;
mat3 mb3d_amazing_surf_m0;

void mb3d_amazing_surf_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = abs(x + Fold) - (abs(x - Fold) + x);
	float t2 = abs(y + Fold) - (abs(y - Fold) + y);
	float t3 = t2 * t2 + t1 * t1;
	float t4 = Sphere_or_Cylinder == 0 ? t3 + z * z : t3;
	bool t5 = it.bFirstIt <= 0;
	float t6 = t5 ? Scale : it.VaryScale;
	float t7 = t6 + (abs(t6) - 1.0) * Scale_vary;
	float t8 = mb3d_amazing_surf_p_sqr_Min_R <= t4 ? (t4 <= 1.0 ? t7 / t4 : t7) : mb3d_amazing_surf_p_Scale_div_sqr_Min_R;
	float t9 = t1 * t8 + it.J1;
	float t10 = t2 * t8 + it.J2;
	float t11 = z * t8 + it.J3;
	x = t9 * mb3d_amazing_surf_m0[0][0] + t10 * mb3d_amazing_surf_m0[0][1] + t11 * mb3d_amazing_surf_m0[0][2];
	y = t9 * mb3d_amazing_surf_m0[1][0] + t10 * mb3d_amazing_surf_m0[1][1] + t11 * mb3d_amazing_surf_m0[1][2];
	z = t9 * mb3d_amazing_surf_m0[2][0] + t10 * mb3d_amazing_surf_m0[2][1] + t11 * mb3d_amazing_surf_m0[2][2];
	w = w * t8;
	it.VaryScale = t7;
	it.bFirstIt = !t5 ? it.bFirstIt : it.bFirstIt + 1;
}

void mb3d_amazing_surf_prepare() {
	mb3d_amazing_surf_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_amazing_surf_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
	mb3d_amazing_surf_m0 = m3_rot3(Rotation1_X, Rotation1_Y, Rotation1_Z);
}
