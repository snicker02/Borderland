#donotrun
// _PartlyJuliaR
// M3Formulas/_PartlyJuliaR.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double   X Center       default 0
//   Double   Y Center       default 0.5
//   Double   Z Center       default 0
//   Double   R Max          default 1
//   Double   Speed (max 1)  default 0.5
//   Double   X Seed         default 0
//   Double   Y Seed         default 0
//   Double   Z Seed         default 0
//   Integer  Inside mode    default 0
//   Double   Recenter       default 0
//   Integer  Shape          default 0
//
// A pretransform to enable partly the julia mode
// outside (or inside) a solid. The transition
// is gradual if speed < 1, but acts like a scissor
// when speed = 1. Gradual transition gives a "lens" effect
// to the fractal.
// Recenter;
// Normally, the Julia and the Mset are inside a "bubble"
// that has a different center.
// This allows you to see Mset and Julia as a "continuum"...
// But too bad, this means often no visibility when Center
// is too far from the origin for the other
// set (Mandel or Julia depending from mode).
// But don't be mad; the formula can automatically
// adjust this when you set recenter = 1!
// In this mode, Mandel and Julia are
// displayed as "separate worlds".
// Recenter can be any float value though.
// Shape;
// You can enable the Julia mode inside a different solid...
// Not only the sphere but;
//
// Shape = -4 -> Single sided pyramid
// Shape = -2 -> Single sided cone
// Shape = 1 -> Cube
// Shape = 2 -> Double cone
// Shape = 3 -> Cylinder
// Shape = 4 -> Double Pyramid
// Any other value -> Sphere
// ***
//
// Formula
//
// (x' is x - xCenter etc)
// R = sqrt(x'*x'+y'*y'+z'*z')/Rmax; // Euclidean metric (sphere)
// // Cubic metric (not euclidean but funny);
// // x' = abs(x'); y' = abs(y'); z' = abs(z');
// // R = max(x',y',z')/Rmax;
// // Biconical metric;
// // R = sqrt((x'*x'+y'*y')/(z'*z'))/Rmax; <- rmax controls the pendence
// // Cylindrical metric;
// // R = sqrt(x'*x'+y'*y')/Rmax;
// // Pyramid metric;
// // R = (max(x',y')/z')/Rmax;
//
// if inside==1 {
// // simple mode, out Mandel and in Julia.
// if R < 1 {
//   R -= Speed
//   if R > 0 {      // Transition
//     // never get here if R==0 or you get in trouble!...
//     R /= (1-Speed);
//     Cx = (1-R) * Sx + R * Cx;
//     Cy = (1-R) * Sy + R * Cy;
//     Cz = (1-R) * Sz + R * Cz;
//     rc = rec*(1-R);
//     x -= rc*xC;
//     y -= rc*yC;
//     z -= rc*zC;
//   } else {      // inside must be Julia
//     rc = rec;
//     Cx = Sx;    Cy = Sy;    Cz = Sz;
//     x -= rc*xC; y -= rc*yC; z -= rc*zC; // implemented with a GOTO
// }}  // outside is left untouched
// } else {
// // alternate mode, out Julia and in Mandel. Longer formula
// if R < 1 {
//   R -= Speed
//   if R > 0 {      // Transition
//     // never get here if R==0 or you get in trouble!...
//     R /= (1-Speed);
//     Cx = (1-R) * (Cx-rec*xC) + R * Sx;
//     Cy = (1-R) * (Cy-rec*yC) + R * Sy;
//     Cz = (1-R) * (Cz-rec*zC) + R * Sz;
//     rc = rec*(1-R); // implemented with a GOTO
//     x -= rc*xC;
//     y -= rc*yC;
//     z -= rc*zC;
//   } else {      // inside must be shifted Mset
//     Cx = Cx-rec*xC;
//     Cy = Cy-rec*yC;
//     Cz = Cz-rec*zC;
//     rc = rec; // implemented with a GOTO
//     x -= rc*xC; y -= rc*yC; z -= rc*zC;
// }} else {   // (R>=1 is outside)
//   // outside must be unshifted Julia with given seed!
//   Cx = Sx;
//   Cy = Sy;
//   Cz = Sz;
// }
//
// } // end
//
//
// // like always Cx is the C value and x the spatial coord
//
// Hint! Use bigger R values for "box-type" fractals
//
// Luca GN 2011

#group _PartlyJuliaR
// X Center
uniform float X_Center; slider[-2,0,2]
// Y Center
uniform float Y_Center; slider[-2,0.5,2]
// Z Center
uniform float Z_Center; slider[-2,0,2]
// R Max
uniform float R_Max; slider[-2,1,2]
// Speed (max 1)
uniform float Speed_max_1; slider[-2,0.5,2]
// X Seed
uniform float X_Seed; slider[-2,0,2]
// Y Seed
uniform float Y_Seed; slider[-2,0,2]
// Z Seed
uniform float Z_Seed; slider[-2,0,2]
// Inside mode
uniform int Inside_mode; slider[0,0,10]
// Recenter
uniform float Recenter; slider[-2,0,2]
// Shape
uniform int Shape; slider[0,0,10]
#group default

void mb3d_partlyjuliar_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Inside_mode == 1;
	bool t2 = Shape == 1;
	bool t3 = Shape == 2;
	bool t4 = !t2 && !t3;
	bool t5 = Shape == 3;
	bool t6 = t4 && !t5;
	bool t7 = Shape == -2;
	float t8 = z - Z_Center;
	bool t9 = t8 < 0.0;
	bool t10 = Shape == 4;
	bool t11 = Shape == -4;
	bool t12 = t2 || t3 || (t4 && t5);
	bool t13 = t6 && t7 && !t9;
	bool t14 = t6 && !t7;
	float t15 = x - X_Center;
	float t16 = y - Y_Center;
	float t17 = abs(t16) < abs(t8) ? abs(t8) : abs(t16);
	float t18 = t15 * t15;
	float t19 = t16 * t16;
	float t20 = t18 + t19;
	float t21 = t8 * t8;
	float t22 = sqrt(t20);
	float t23 = (abs(t15) < abs(t16) ? abs(t16) : abs(t15)) / abs(t8);
	float t24 = t12 ? (t2 ? (abs(t15) < t17 ? t17 : abs(t15)) : t3 ? sqrt(t20 / t21) : t22) : t13 ? t22 / t8 : t23;
	float t25 = (t12 || t13 || (t14 && t10) ? t24 : t14 && !t10 && t11 && !t9 ? t23 : sqrt(t18 + (t19 + t21))) / R_Max;
	float t26 = t6 && ((t7 && t9) || (!t7 && !t10 && t11 && t9)) ? 1.0 : t25;
	bool t27 = t26 < 1.0;
	float t28 = t26 - Speed_max_1;
	bool t29 = t28 < 0.0;
	bool t30 = t1 && (!t27 || !t29 || (t27 && t29));
	bool t31 = !t1 && !t27;
	bool t32 = t30 || t31 || (!t1 && t27 && !t29);
	float t33 = x - X_Center * Recenter;
	float t34 = t28 / (1.0 - Speed_max_1);
	float t35 = 1.0 - t34;
	float t36 = t35 * Recenter;
	float t37 = x - X_Center * t36;
	float t38 = y - Y_Center * Recenter;
	float t39 = y - Y_Center * t36;
	float t40 = z - Z_Center * Recenter;
	float t41 = z - Z_Center * t36;
	float t42 = it.J1 - Recenter * X_Center;
	float t43 = it.J2 - Recenter * Y_Center;
	float t44 = it.J3 - Recenter * Z_Center;
	x = t32 ? (t30 ? (t27 ? (t29 ? t33 : t37) : x) : t31 ? x : t37) : t33;
	y = t32 ? (t30 ? (t27 ? (t29 ? t38 : t39) : y) : t31 ? y : t39) : t38;
	z = t32 ? (t30 ? (t27 ? (t29 ? t40 : t41) : z) : t31 ? z : t41) : t40;
	it.J1 = t32 ? (t30 ? (t27 ? (t29 ? X_Seed : t34 * it.J1 + t35 * X_Seed) : it.J1) : t31 ? X_Seed : t34 * X_Seed + t35 * t42) : t42;
	it.J2 = t32 ? (t30 ? (t27 ? (t29 ? Y_Seed : t34 * it.J2 + t35 * Y_Seed) : it.J2) : t31 ? Y_Seed : t34 * Y_Seed + t35 * t43) : t43;
	it.J3 = t32 ? (t30 ? (t27 ? (t29 ? Z_Seed : t34 * it.J3 + t35 * Z_Seed) : it.J3) : t31 ? Z_Seed : t34 * Z_Seed + t35 * t44) : t44;
}
