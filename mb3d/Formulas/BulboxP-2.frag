#donotrun
// BulboxP-2
// M3Formulas/BulboxP-2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2, RSTOP=1024
// Parameters
//   Double   Scale         default 2
//   Double   Fold          default 1
//   Double   Inner R       default 0.6
//   Double   Inner Scale   default -0.5
//   Double   Unsharpening  default 0
//   Double   Inv-xCen      default 0
//   Double   Inv-yCen      default 0
//   Double   Inv-zCen      default 0
//   Double   Inner Z Mul   default 1
//   Integer  Disable box   default 0
//
// This formula is an experiment with the W/N negative powers.
// And, due to its "weirdness", it requires a very low stepwidth/raystep to show up correctly.
// Don't use a SmallR next to 1, or (even more) weird things can happen.
// This is the concept;
//
// - At first do a Tglad folding
// - Calculate radius = cabs(x,y,z)
// - Scale the vector
// - Raise to power -2 the vector (according to W/N theory), and store in Tvec
// // W/N power -2 formula is (with unsharpening factor);
// // Tvec = [ ( x*x - y*y ) a ; -2*x*y*a ; -2*z*rxy*izM ] * pow(radius,-4)
// // and rxy = sqrt(x*x+y*y+Unsh), a = 1 - (z/rxy)^2
// // (Yes both z and y have negative sign, that's why a neg ISc is better)
// - If radius > 1, just add C. (Gives the boxy look, never executed in "Disable box" mode)
// - ElseIf radius < InR, vector = ISc*Tvec + Cvec (apply the exponentiation)
// - Else; (interpolation, necessary to remove branch cuts)
//   k = (R-InR)/(1-InR)
//   x = ISc*Tvecx * (1-k) + oldx * k + Cx
//   y = ISc*Tvecy * (1-k) + oldy * k + Cy
//   z = ISc*Tvecz * (1-k) + oldz * k + Cz
//
// - Now multiply the vector by the scale
// - Finally add C
//
// The result is full of discontinuities and odd, but you might like it.
//
// Luca GN 2011

#group BulboxP-2
// Scale
uniform float Scale; slider[-4,2,4]
// Fold
uniform float Fold; slider[-2,1,2]
// Inner R
uniform float Inner_R; slider[-2,0.6,2]
// Inner Scale
uniform float Inner_Scale; slider[-2,-0.5,2]
// Unsharpening
uniform float Unsharpening; slider[-2,0,2]
// Inv-xCen
uniform float Inv_xCen; slider[-2,0,2]
// Inv-yCen
uniform float Inv_yCen; slider[-2,0,2]
// Inv-zCen
uniform float Inv_zCen; slider[-2,0,2]
// Inner Z Mul
uniform float Inner_Z_Mul; slider[-2,1,2]
// Disable box
uniform int Disable_box; slider[0,0,10]
#group default

void mb3d_bulboxp_2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Disable_box == 0;
	float t2 = abs(x + Fold) + (-abs(x - Fold) - x);
	float t3 = abs(y + Fold) + (-abs(y - Fold) - y);
	float t4 = abs(z + Fold) + (-abs(z - Fold) - z);
	float t5 = t2 * t2 + (t3 * t3 + t4 * t4);
	float t6 = sqrt(t5);
	bool t7 = t6 >= 1.0;
	bool t8 = (!t1 || !t7) && !(t6 <= Inner_R);
	float t9 = t2 * Scale - Inv_xCen;
	float t10 = t9 * t9;
	float t11 = t3 * Scale - Inv_yCen;
	float t12 = t11 * t11;
	float t13 = t4 * Scale - Inv_zCen;
	float t14 = sqrt(t12 + t10 + abs(Unsharpening));
	float t15 = t13 / t14;
	float t16 = 1.0 - t15 * t15;
	float t17 = Inner_Scale / (t5 * t5);
	float t18 = (t10 - t12) * t16 * t17;
	float t19 = (t6 - Inner_R) / (1.0 - Inner_R);
	float t20 = 1.0 - t19;
	bool t21 = t1 && t7;
	float t22 = -(t9 * t11) * t16 * t17;
	float t23 = -(t13 + t13);
	float t24 = t8 ? t23 * Inner_Z_Mul * t14 * t17 * t20 + t13 * t19 + it.J3 : t21 ? t13 + it.J3 : t23 * t14 * t17 * Inner_Z_Mul + it.J3;
	x = (t8 ? t18 * t20 + t9 * t19 + it.J1 : t21 ? t9 + it.J1 : t18 + it.J1) + Inv_xCen;
	y = (t8 ? t22 * t20 + t11 * t19 + it.J2 : t21 ? t11 + it.J2 : t22 + it.J2) + Inv_yCen;
	z = t24 + Inv_zCen;
}
