#donotrun
// MengerHyper
// M3Formulas/MengerHyper.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DESCALE=0.2, ADESCALE=.4, DEOPTION=2, RSTOP=1024
// Parameters
//   Double   Scale       default 3
//   Double   CScale X    default 1
//   Double   CScale Y    default 1
//   Double   CScale Z    default 0.5
//   Double   X inv       default -0.75
//   Double   Y inv       default 0
//   Double   Z inv       default 0
//   Double   MaxRadius   default 0.318
//   Double   MinRadius   default 0.048
//   Double   CentRadMul  default 0.9
//   Integer  Fold again  default 1
//
// Description:
//
// A combination of FoldingOct, SphereInv, MengerIFS for hyperbolic
// Menger sponges.
// Inspired by this post by Buddhi @ FF;
//
// http://www.fractalforums.com/3d-fractal-generation/revenge-of-the-half-eaten-menger-sponge/msg8920/#msg8920
//
// Modified for an accurate escape-time DE and more generalized though.
//
// 13 oct 2011
//
// Added "Fold Again" option; it causes a different look in some details, but it's not easy to spot the
// differences (if turned off should render a little little bit faster)

#group MengerHyper
// Scale
uniform float Scale; slider[-6,3,6]
// CScale X
uniform float CScale_X; slider[-2,1,2]
// CScale Y
uniform float CScale_Y; slider[-2,1,2]
// CScale Z
uniform float CScale_Z; slider[-2,0.5,2]
// X inv
uniform float X_inv; slider[-2,-0.75,2]
// Y inv
uniform float Y_inv; slider[-2,0,2]
// Z inv
uniform float Z_inv; slider[-2,0,2]
// MaxRadius
uniform float MaxRadius; slider[-2,0.318,2]
// MinRadius
uniform float MinRadius; slider[-2,0.048,2]
// CentRadMul
uniform float CentRadMul; slider[-2,0.9,2]
// Fold again
uniform int Fold_again; slider[0,1,10]
#group default

void mb3d_mengerhyper_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = abs(x) * abs(x) + abs(y) * abs(y) + abs(z) * abs(z);
	float t2 = MaxRadius * CentRadMul;
	bool t3 = t1 <= t2;
	float t4 = MinRadius * CentRadMul;
	bool t5 = !t3 || !(t1 <= t4);
	float t6 = t3 ? t2 / t1 : 1.0;
	float t7 = t2 / t4;
	float t8 = t5 ? abs(y) * t6 : abs(y) * t7;
	float t9 = t5 ? abs(x) * t6 : abs(x) * t7;
	float t10 = t5 ? abs(z) * t6 : abs(z) * t7;
	bool t11 = t9 <= t10;
	float t12 = t11 ? t10 : t9;
	bool t13 = t8 <= t12;
	float t14 = t13 ? t8 : t12;
	float t15 = t11 ? t9 : t10;
	bool t16 = t14 <= t15;
	float t17 = (t16 ? t15 : t14) + Y_inv;
	float t18 = (t13 ? t12 : t8) + X_inv;
	float t19 = (t16 ? t14 : t15) + Z_inv;
	float t20 = t17 * t17 + t18 * t18 + t19 * t19;
	bool t21 = MaxRadius <= t20;
	bool t22 = MinRadius <= t20;
	bool t23 = !t21 && t22;
	bool t24 = Fold_again == 0;
	bool t25 = t23 && !t24;
	bool t26 = t21 && !t24;
	bool t27 = t25 || t26 || (!t21 && !t22 && !t24);
	float t28 = MaxRadius / t20;
	float t29 = t19 * t28 - Z_inv;
	float t30 = t18 * t28 - X_inv;
	float t31 = t17 * t28 - Y_inv;
	bool t32 = t30 <= t31;
	float t33 = t32 ? t31 : t30;
	bool t34 = t29 <= t33;
	float t35 = Scale - 1.0;
	float t36 = t35 * CScale_X;
	float t37 = t19 - Z_inv;
	float t38 = t18 - X_inv;
	float t39 = t17 - Y_inv;
	bool t40 = t38 <= t39;
	float t41 = t40 ? t39 : t38;
	bool t42 = t37 <= t41;
	float t43 = MaxRadius / MinRadius;
	float t44 = t19 * t43 - Z_inv;
	float t45 = t18 * t43 - X_inv;
	float t46 = t17 * t43 - Y_inv;
	bool t47 = t45 <= t46;
	float t48 = t47 ? t46 : t45;
	bool t49 = t44 <= t48;
	float t50 = t25 ? (t34 ? t33 : t29) * Scale - t36 : t26 ? (t42 ? t41 : t37) * Scale - t36 : (t49 ? t48 : t44) * Scale - t36;
	bool t51 = t23 && t24;
	bool t52 = t21 && t24;
	float t53 = t34 ? t29 : t33;
	float t54 = t32 ? t30 : t31;
	bool t55 = t53 <= t54;
	float t56 = t35 * CScale_Y;
	float t57 = t42 ? t37 : t41;
	float t58 = t40 ? t38 : t39;
	bool t59 = t57 <= t58;
	float t60 = t49 ? t44 : t48;
	float t61 = t47 ? t45 : t46;
	bool t62 = t60 <= t61;
	float t63 = t25 ? (t55 ? t54 : t53) * Scale - t56 : t26 ? (t59 ? t58 : t57) * Scale - t56 : (t62 ? t61 : t60) * Scale - t56;
	float t64 = t35 / Scale * CScale_Z;
	float t65 = t26 ? (t64 - abs((t59 ? t57 : t58) - t64)) * Scale : (t64 - abs((t62 ? t60 : t61) - t64)) * Scale;
	x = t27 ? t50 : (t51 ? t30 : t52 ? t38 : t45) * Scale - t36;
	y = t27 ? t63 : (t51 ? t31 : t52 ? t39 : t46) * Scale - t56;
	z = t27 ? (t25 ? (t64 - abs((t55 ? t53 : t54) - t64)) * Scale : t65) : (t64 - abs((t51 ? t29 : t52 ? t37 : t44) - t64)) * Scale;
	w = Scale * w;
}
