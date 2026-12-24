#donotrun
// _boxtiling
// M3Formulas/_boxtiling.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1, DESCALE=10, SIPOWER=1
// Parameters
//   Double  x size  default 5
//   Double  y size  default 5
//   Double  z size  default 5
//   Double  w size  default 5
//
// Description:
//
// 4D tiling, the entire space will be filled with copies of a box with center in the origin and desired dimensions.
// All boxes are equal, and the tiling is (theorically) infinitely extended (but it depends to the floating point
// precision, so it is not really).
// It can be easily turned off for one (or more?) dimension(s) if you just set to 0 the corresponding size.
// With this trick you can do any 3D, 2D, 1D "box-tiling" that you can even think with various effects.
// Works perfectly with IFS fractals and has strange effects on normal ones.
// For people with familiarity with UltraFractal; this is an extension of the "Gaussian integer" concept.
//
// xi = every dimension (x,y,z,w)
// i = 1 to 4
//  if sizei <> 0
//   xi = xi - frndint(xi/sizei)*sizei (where xi is x,y,... etc. )
//  endif
// next i
//
// frndint -> rounds a float to the nearest integer
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group _boxtiling
// x size
uniform float x_size; slider[-10,5,10]
// y size
uniform float y_size; slider[-10,5,10]
// z size
uniform float z_size; slider[-10,5,10]
// w size
uniform float w_size; slider[-10,5,10]
#group default

void mb3d_boxtiling_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	x = x_size < 0.0 || x_size > 0.0 ? x - roundEven(x / x_size) * x_size : x;
	y = y_size < 0.0 || y_size > 0.0 ? y - roundEven(y / y_size) * y_size : y;
	z = z_size < 0.0 || z_size > 0.0 ? z - roundEven(z / z_size) * z_size : z;
	w = w_size < 0.0 || w_size > 0.0 ? w - roundEven(w / w_size) * w_size : w;
}
