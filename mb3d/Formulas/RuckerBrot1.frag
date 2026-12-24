#donotrun
// RuckerBrot1
// M3Formulas/RuckerBrot1.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Parameters
//   Double  X mul   default 1
//   Double  Y mul   default 2
//   Double  Z mul   default -2
//   Double  Cz mul  default -1
// Constants: double const0 = 1e-10
//
// Description:
//
// This formula is a modified version of Rudy Rucker's 3D Mandelbrot, theorized in 1991
// The idea is to use a different angle: "atan(z/x)" instead of "n atan2(y,x)"
// I found the formula in the topic: http://www.fractalforums.com/theory/summary-of-3d-mandelbrot-set-formulas/
// I am not sure if the formula is really with "atan(z/x)" instead of "n atan(z/x)" like logic can suggest.
// In other words; z is raised to power 1 and x,y to power 2!
// Anyway, I tried it and I liked the result. This formula is a non-trig expansion of the previous, but I fear that
// it has some inexact terms, so I changed something (played with abs) and now I like the final result.
// It looks like a 3D "spiky-fat" Mandelbrot set, not completely symmetric to look more interesting.
// The slice at z=0 is still the good old Mandelbrot power 2. Other sections may look "weird".
// I kept this version out of many others because has more interesting properties and less "defects" than others
// Too bad, deep zooming generally don't give the expected results, due to "spikes" and artifacts...
// Basically, it is good for having fun and experiment and fast to render
// See Julia sets from different angles, it may be interesting
//
//   temp = (x*x+y*y+z*z)/(sqrt(x*x+z*z)+1e-10)
//   nx =   (x*x-y*y)/(y*y+x*x+1e-10)*abs(x)* temp * XMul + Cx
//   ny =   (y*x*abs(x))/(y*y+x*x+1e-10) * temp * YMul + Cy
//   nz =   z*sqrt(x*x+y*y+z*z)* Zmul + abs(Cz) * czmul
//   x=nx
//   y=ny
//   z=nz
//
// 1e-10 (almost zero) avoids divisions by zero and reduces the discontinuity

#group RuckerBrot1
// X mul
uniform float X_mul; slider[-2,1,2]
// Y mul
uniform float Y_mul; slider[-4,2,4]
// Z mul
uniform float Z_mul; slider[-4,-2,4]
// Cz mul
uniform float Cz_mul; slider[-2,-1,2]
#group default

void mb3d_ruckerbrot1_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float xx = x0 * x0;
	float yy = y * y;
	float t1 = xx + yy + 1.0e-10;
	float zz = z * z;
	float r2 = xx + (yy + zz);
	float t2 = r2 / (sqrt(xx + zz) + 1.0e-10);
	x = (xx - yy) / t1 * t2 * abs(x0) * X_mul + it.J1;
	y = x0 * y * abs(x0) / t1 * t2 * Y_mul + it.J2;
	z = z * sqrt(r2) * Z_mul + abs(it.J3) * Cz_mul;
}
