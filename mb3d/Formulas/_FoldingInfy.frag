#donotrun
// _FoldingInfy
// M3Formulas/_FoldingInfy.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1, DESCALE=10, SIPOWER=1
// Parameters
//   Double  x Fold  default 5
//   Double  y Fold  default 5
//   Double  z Fold  default 5
//   Double  w Fold  default 5
//
// Description:
//
// Continuous, seamless folding of 4D space. Boxtiling "enhanced" version.
//
// xi = every dimension (x,y,z,w)
// i = 1 to 4
//  m = sizei*4; n = sizei; t = 0
//  if sizei <> 0
//   t = xi - frndint(xi/m)*m // boxtiling (where xi is x,y,... etc. )
//   xi = abs(t+n) - abs(t-n) - t // folding
//   // optimize this is pointless I think... so I leave it as is
//  endif
// next i
//
// frndint -> rounds a float to the nearest integer
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group _FoldingInfy
// x Fold
uniform float x_Fold; slider[-10,5,10]
// y Fold
uniform float y_Fold; slider[-10,5,10]
// z Fold
uniform float z_Fold; slider[-10,5,10]
// w Fold
uniform float w_Fold; slider[-10,5,10]
#group default

void mb3d_foldinginfy_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x_Fold + x_Fold;
	float t2 = t1 + t1;
	float t3 = roundEven(x / t2) * t2;
	float t4 = x - t3;
	float t5 = y_Fold + y_Fold;
	float t6 = t5 + t5;
	float t7 = roundEven(y / t6) * t6;
	float t8 = y - t7;
	float t9 = z_Fold + z_Fold;
	float t10 = t9 + t9;
	float t11 = roundEven(z / t10) * t10;
	float t12 = z - t11;
	float t13 = w_Fold + w_Fold;
	float t14 = t13 + t13;
	float t15 = roundEven(w / t14) * t14;
	float t16 = w - t15;
	x = x_Fold < 0.0 || x_Fold > 0.0 ? t3 - x + (abs(t4 + x_Fold) - abs(t4 - x_Fold)) : x;
	y = y_Fold < 0.0 || y_Fold > 0.0 ? t7 - y + (abs(t8 + y_Fold) - abs(t8 - y_Fold)) : y;
	z = z_Fold < 0.0 || z_Fold > 0.0 ? t11 - z + (abs(t12 + z_Fold) - abs(t12 - z_Fold)) : z;
	w = w_Fold < 0.0 || w_Fold > 0.0 ? t15 - w + (abs(t16 + w_Fold) - abs(t16 - w_Fold)) : w;
}
