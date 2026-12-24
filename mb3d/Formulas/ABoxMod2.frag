#donotrun
// ABoxMod2
// M3Formulas/ABoxMod2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=0.2, DEOPTION=2, RSTOP=1024, SIPOWER=2
// Parameters
//   Double    Scale         default 2
//   Boxscale  Min R         default 0.5
//   Double    Fold XY       default 1
//   Double    Fold Z        default 1.5
//   Double    Cyl HalfSize  default 0.5
//
// A curious ABox non-conformal variation, with a different fold for z and a non-conformal inversion.
// Looks like a wardrobe, a phone box... or you name it!
//
// x = abs(x+Fold) - abs(x-Fold) - x
// y = abs(y+Fold) - abs(y-Fold) - y
// z = abs(z+zFold) - abs(z-zFold) - z
// z' = abs(z) - CHS
// if z' > 0 then
//   rr = x*x + y*y + z'*z' // on top & bottom of cyl
//   else
//   rr = x*x + y*y // on cyl body
//   endif
// if rr < sqr(Min_R) then m = Scale/sqr(Min_R) else
// if rr < 1 then m = Scale/rr else m = Scale
// x = x * m + Cx
// y = y * m + Cy
// z = z * m + Cz

#group ABoxMod2
// Scale
uniform float Scale; slider[-4,2,4]
// Min R
uniform float Min_R; slider[-2,0.5,2]
// Fold XY
uniform float Fold_XY; slider[-2,1,2]
// Fold Z
uniform float Fold_Z; slider[-3,1.5,3]
// Cyl HalfSize
uniform float Cyl_HalfSize; slider[-2,0.5,2]
#group default

float mb3d_aboxmod2_p_Scale_div_sqr_Min_R;
float mb3d_aboxmod2_p_sqr_Min_R;

void mb3d_aboxmod2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = abs(x + Fold_XY) - (abs(x - Fold_XY) + x);
	float t2 = abs(z + Fold_Z) - (abs(z - Fold_Z) + z);
	float t3 = abs(t2) - Cyl_HalfSize;
	float t4 = abs(y + Fold_XY) - (abs(y - Fold_XY) + y);
	float t5 = t4 * t4;
	float t6 = t1 * t1;
	float t7 = Cyl_HalfSize <= abs(t2) ? t3 * t3 + t5 + t6 : t5 + t6;
	float t8 = mb3d_aboxmod2_p_sqr_Min_R <= t7 ? (t7 <= 1.0 ? Scale / t7 : Scale) : mb3d_aboxmod2_p_Scale_div_sqr_Min_R;
	x = t1 * t8 + it.J1;
	y = t4 * t8 + it.J2;
	z = t2 * t8 + it.J3;
	w = w * t8;
}

void mb3d_aboxmod2_prepare() {
	mb3d_aboxmod2_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_aboxmod2_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
}
