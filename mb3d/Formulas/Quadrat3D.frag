#donotrun
// Quadrat3D
// M3Formulas/Quadrat3D.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Parameters
//   Double  X mul    default 1
//   Double  Y mul    default 2
//   Double  Z mul    default -2
//   Double  HRadius  default 0
//   Double  ZRadius  default 1
//
// Description:
//
// Found on http://bugman123.com/Hypercomplex/index.html
// Quadratic 3D Mandelbulb set, based on D. White's new "triplex squaring formula".
// The base is the fast non-trig formula, reported by Bugman's site.
// I modified it introducing two "hyperbolic radiuses". Standard formula has HR=0 & ZR=1.
// Radiuses will strongly change the fractal shape.
// Neg HR introduces strange cylindrical filled shapes in the fractal.
// Pos HR has analog effects.
// Another way to vary the formula is to choose a different Z radius.
// This will attract/repel the fractal to the xy plane.
// Multipliers for x,y,z included as well
//
// temp = (HR+x*x+y*y)
// // defines the "magnitude" of a "hyp. cylindrical field"
// if temp=0
// // on the critic surface, we return the constant unchanged
// x' = Cx
// y' = Cy
// z' = Cz
// else if temp < 0
// // inside the cylinder nothing exists - this code will run only when you chose a neg HR
// x' = 0
// y' = 0
// z' = 0
// else
// // "normal" formula outside the sphere
// x' = X_mul * (x*x - y*y) * (ZR - z*z/temp) + Cx
// y' = Y_mul * x*y * (ZR - z*z/temp) + Cy
// z' = Z_mul * z * sqrt temp + Cz
// endif

#group Quadrat3D
// X mul
uniform float X_mul; slider[-2,1,2]
// Y mul
uniform float Y_mul; slider[-4,2,4]
// Z mul
uniform float Z_mul; slider[-4,-2,4]
// HRadius
uniform float HRadius; slider[-2,0,2]
// ZRadius
uniform float ZRadius; slider[-2,1,2]
#group default

void mb3d_quadrat3d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float xx = x0 * x0;
	float yy = y * y;
	float t1 = xx + (yy + HRadius);
	bool t2 = t1 > 0.0;
	float t3 = ZRadius - z * z / t1;
	bool t4 = t1 < 0.0;
	x = t2 ? (xx - yy) * X_mul * t3 + it.J1 : t4 ? 0.0 : it.J1;
	y = t2 ? x0 * y * Y_mul * t3 + it.J2 : t4 ? 0.0 : it.J2;
	z = t2 ? z * sqrt(t1) * Z_mul + it.J3 : t4 ? 0.0 : it.J3;
}
