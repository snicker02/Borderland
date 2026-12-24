#donotrun
// _kamtor
// M3Formulas/_kamtor.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Soft1  default 1.05
//   Double  Soft2  default -0.05
//   Double  A1     default 1
//   Double  B1     default 0
//   Double  C1     default 0
//   Double  D1     default 0
//   Double  E1     default 0
//   Double  F1     default 0
//   Double  A2     default 0
//   Double  B2     default -1
//   Double  C2     default 1
//   Double  D2     default 0
//   Double  E2     default 0
//   Double  F2     default 0
//
// Description:
//
// KAM torus system customizable "dynamic" variation in 3D - variation with 12 parameters + 2
// From UF database, modified version. Very odd shape, an interesting "Henon-like" attractor.
// Instead of sine and cosine (slow functions) I use only poly functions. z is the old angle parameter
// Each section at z=constant shows a different "KAM torus" 2D variation (well, with standard params and soft1=1,soft2=0).
// Soft params control the dynamism of the system.
// You can (almost) fully customize the system to see different shapes.
// Formula by Luca GN 2011
//
// z' = Soft1*z + Soft2*(sqrt (x^2 + y^2))
// if |z'|<1
// t1=z' ; t2=sqrt(1 - t1*t1)
// else
// t1=1/z' ; t2=sqrt(1 - t1*t1)
// endif
// x' = t2 ( A1 x + B1 y + C1 x*x + D1 y*y + E1 x*y + F1 sqrt |x^2 + y^2| ) +
//      t1 ( A2 x + B2 y + C2 x*x + D2 y*y + E2 x*y + F2 sqrt |x^2 + y^2| )
// y' = t1 ( A1 x + B1 y + C1 x*x + D1 y*y + E1 x*y + F1 sqrt |x^2 + y^2| ) +
//      t2 ( A2 x + B2 y + C2 x*x + D2 y*y + E2 x*y + F2 sqrt |x^2 + y^2| )
//
// Original uf formula;
//
// x' = x cos theta + (x^2-y) sin theta
// x' = x sin theta + (x^2-y) cos theta
// But there is no need to compute sin,cos if we call sin theta -> z ... etc...

#group _kamtor
// Soft1
uniform float Soft1; slider[-2.1,1.05,2.1]
// Soft2
uniform float Soft2; slider[-2,-0.05,2]
// A1
uniform float A1; slider[-2,1,2]
// B1
uniform float B1; slider[-2,0,2]
// C1
uniform float C1; slider[-2,0,2]
// D1
uniform float D1; slider[-2,0,2]
// E1
uniform float E1; slider[-2,0,2]
// F1
uniform float F1; slider[-2,0,2]
// A2
uniform float A2; slider[-2,0,2]
// B2
uniform float B2; slider[-2,-1,2]
// C2
uniform float C2_; slider[-2,1,2]
// D2
uniform float D2; slider[-2,0,2]
// E2
uniform float E2; slider[-2,0,2]
// F2
uniform float F2; slider[-2,0,2]
#group default

void mb3d_kamtor_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float yy = y * y;
	float t1 = x * y;
	float rxy = sqrt(xx + yy);
	float t2 = x * A1 + y * B1 + xx * C1 + yy * D1 + t1 * E1 + rxy * F1;
	float t3 = rxy * Soft2 + z * Soft1;
	bool t4 = abs(t3) < 1.0;
	float t5 = 1.0 / t3;
	float t6 = t4 ? t3 : t5;
	float t7 = x * A2 + y * B2 + xx * C2_ + yy * D2 + t1 * E2 + rxy * F2;
	float t8 = t4 ? sqrt(1.0 - t3 * t3) : sqrt(1.0 - t5 * t5);
	x = t2 * t6 + t7 * t8;
	y = t2 * t8 + t7 * t6;
	z = t3;
}
