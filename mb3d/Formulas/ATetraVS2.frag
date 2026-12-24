#donotrun
// ATetraVS2
// M3Formulas/ATetraVS2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=8, DESCALE=0.2, DEOPTION=11, RSTOP=1024, SIPOWER=2
// Parameters
//   Double    Scale       default 1.414
//   Boxscale  Min R       default 0.5
//   Double    Fold        default 1
//   Double    Scale vary  default 0
//   Drecipro  Radius      default 8
// Constants: double const0 = -0.7071067811865476
//
// Revised and improved edition of Amazing Tetrahedron. More simple and visually correct results.
// Based on this folding formula;
//
//   Fold45 = - fold / sqrt(2)
//   m = 0
//   // folds the positive quadrant
//   x = x + Fold45 // moves x to the first alignment
//   y = y + Fold45 // moves y to the first alignment
//   m = x+y
//   if m>0
//      n = x // does the fold
//      x = -y
//      y = -n
//      x = x - Fold45
//      y = y - Fold45
//      else
//          // folds the negative quadrant
//          // we need a nested if to avoid a 4x fold, we need a triple repetition
//          x = x - 2*Fold45 // moves x to the second alignment
//          y = y - 2*Fold45 // moves y to the second alignment
//          m = x+y
//          if m<0
//             n = x // does the 2nd fold
//             x = -y
//             y = -n
//          endif
//          x = x + Fold45 // and finally moves x and y back to the original spot
//          y = y + Fold45
//   endif
//   (... do it for x+y, then x+z then y+z. Like in Sierpinski3 formula but it's a folding)
// Luca GN 2011
//
// -------
//
// EDIT
//
// may 23 2012 added radius. A great improvement in the fractal look is notable when radius is near to 10... Experiment by yourself!

#group ATetraVS2
// Scale
uniform float Scale; slider[-2.828,1.414,2.828]
// Min R
uniform float Min_R; slider[-2,0.5,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Scale vary
uniform float Scale_vary; slider[-2,0,2]
// Radius
uniform float Radius; slider[-16,8,16]
#group default

float mb3d_atetravs2_p_Scale_div_sqr_Min_R;
float mb3d_atetravs2_p_sqr_Min_R;
float mb3d_atetravs2_p_rcp_Radius;

const float mb3d_atetravs2_SQRT1_2 = 0.7071067811865476;

void mb3d_atetravs2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = -mb3d_atetravs2_SQRT1_2 * Fold;
	float t2 = x + t1;
	float t3 = y + t1;
	bool t4 = t2 + t3 <= 0.0;
	float t5 = t2 - t1;
	float t6 = t3 - t1;
	bool t7 = t5 - t1 + (t6 - t1) <= 0.0;
	float t8 = t4 ? (t7 ? t1 - t5 + t1 : y) : -t2 - t1;
	float t9 = t8 + t1;
	float t10 = t4 ? (t7 ? t1 - t6 + t1 : x) : -t3 - t1;
	float t11 = t10 + t1;
	float t12 = z + t1;
	bool t13 = t11 + t12 <= 0.0;
	float t14 = t11 - t1;
	float t15 = t12 - t1;
	bool t16 = t14 - t1 + (t15 - t1) <= 0.0;
	float t17 = t13 ? (t16 ? t1 - t14 + t1 : z) : -t11 - t1;
	float t18 = t17 + t1;
	bool t19 = t9 + t18 <= 0.0;
	float t20 = t9 - t1;
	float t21 = t18 - t1;
	bool t22 = t20 - t1 + (t21 - t1) <= 0.0;
	float t23 = t19 ? (t22 ? t1 - t20 + t1 : t17) : -t9 - t1;
	float t24 = t13 ? (t16 ? t1 - t15 + t1 : t10) : -t12 - t1;
	float t25 = t19 ? (t22 ? t1 - t21 + t1 : t8) : -t18 - t1;
	float t26 = (t24 * t24 + t25 * t25 + t23 * t23) * mb3d_atetravs2_p_rcp_Radius;
	bool t27 = it.bFirstIt <= 0;
	float t28 = t27 ? Scale : it.VaryScale;
	float t29 = t28 + (abs(t28) - 1.0) * Scale_vary;
	float t30 = mb3d_atetravs2_p_sqr_Min_R <= t26 ? (t26 <= 1.0 ? t29 / t26 : t29) : mb3d_atetravs2_p_Scale_div_sqr_Min_R;
	x = t23 * t30 + it.J1;
	y = t25 * t30 + it.J2;
	z = t24 * t30 + it.J3;
	w = w * t30;
	it.VaryScale = t29;
	it.bFirstIt = !t27 ? it.bFirstIt : it.bFirstIt + 1;
}

void mb3d_atetravs2_prepare() {
	mb3d_atetravs2_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_atetravs2_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
	mb3d_atetravs2_p_rcp_Radius = m3_rcp(Radius);
}
