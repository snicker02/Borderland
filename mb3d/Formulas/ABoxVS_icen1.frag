#donotrun
// ABoxVS_icen1
// M3Formulas/ABoxVS_icen1.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=4, DESCALE=0.2, DEOPTION=11, RSTOP=1024, SIPOWER=2
// Parameters
//   Double   Scale             default 2
//   Double   Min R             default 0.5
//   Double   Fold              default 1
//   Double   Scale vary        default 0
//   Double   Inversion radius  default 1
//   Double   Inversion xC      default 0.5
//   Double   Inversion yC      default 0
//   Double   Inversion zC      default 0
//   Integer  C-Swap mode       default 0
//
// From a variation found on Buddhi's Mandelbulber, custom version (conformal).
// With MinR and selectable radius; always choose MinR<R, or you will create
// discontinuity!
// Luca GN 2011
//
// Scale = Scale + Scale_vary*(abs(Scale)-1)
// x = abs(x+Fold) - abs(x-Fold) - x
// y = abs(y+Fold) - abs(y-Fold) - y
// z = abs(z+Fold) - abs(z-Fold) - z
// if (CSm == 0)
// x = x+xC; y = y+yC; z = z+zC
// else
// x = x+Cx; y = y+Cy; z = z+Cz
// endif
// rr = x*x + y*y + z*z
// if rr < sqr(Min_R) then m = IR*Scale/sqr(Min_R) else
//   if rr < IR then m = IR*Scale/rr else
//     m = Scale
// endif
// if (CSm == 0)
// x = x * m + Cx - xC
// y = y * m + Cy - yC
// z = z * m + Cz - zC
// else
// x = x * m - Cx + xC
// y = y * m - Cy + yC
// z = z * m - Cz + zC
// endif

#group ABoxVS_icen1
// Scale
uniform float Scale; slider[-4,2,4]
// Min R
uniform float Min_R; slider[-2,0.5,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Scale vary
uniform float Scale_vary; slider[-2,0,2]
// Inversion radius
uniform float Inversion_radius; slider[-2,1,2]
// Inversion xC
uniform float Inversion_xC; slider[-2,0.5,2]
// Inversion yC
uniform float Inversion_yC; slider[-2,0,2]
// Inversion zC
uniform float Inversion_zC; slider[-2,0,2]
// C-Swap mode
uniform int C_Swap_mode; slider[0,0,10]
#group default

void mb3d_aboxvs_icen1_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = C_Swap_mode == 0;
	float t2 = Fold + Fold;
	float t3 = Fold <= x ? t2 - x : -Fold <= x ? x : -x - t2;
	float t4 = Fold <= z ? t2 - z : -Fold <= z ? z : -z - t2;
	float t5 = Fold <= y ? t2 - y : -Fold <= y ? y : -y - t2;
	float t6 = t4 * t4 + t5 * t5 + t3 * t3;
	float t7 = Min_R * Min_R;
	bool t8 = it.bFirstIt <= 0;
	float t9 = t8 ? Scale : it.VaryScale;
	float t10 = t9 + (abs(t9) - 1.0) * Scale_vary;
	float t11 = t6 <= t7 ? t10 * Inversion_radius / t7 : t6 <= Inversion_radius ? t10 / (t6 / Inversion_radius) : t10;
	float t12 = t3 * t11;
	float t13 = t5 * t11;
	float t14 = t4 * t11;
	x = t1 ? t12 + it.J1 - Inversion_xC : t12 - it.J1 + Inversion_xC;
	y = t1 ? t13 + it.J2 - Inversion_yC : t13 - it.J2 + Inversion_yC;
	z = t1 ? t14 + it.J3 - Inversion_zC : t14 - it.J3 + Inversion_zC;
	w = w * t11;
	it.VaryScale = t10;
	it.bFirstIt = !t8 ? it.bFirstIt : it.bFirstIt + 1;
}
