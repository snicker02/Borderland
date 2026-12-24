#donotrun
// _PolyFolding
// M3Formulas/_PolyFolding.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Order        default 5
//   Double  Shift (deg)  default 0
//   Double  Shift x      default 0
//   Double  Shift y      default 0
//   Double  Skew (deg)   default 0
// Constants: double const0 = 6.283185307, double const1 = 0.017453293
//
// Description:
//
// Useful to get symmetric poly and star effects. It should be used as pretransform
// Also known as "kaleidoscope" or whatever you like
// Don't abuse of this effect, it's kind of cheap. Anyway, it tends to introduce
// discontinuity so use wisely. It can be good if used with KIFS.
// An interesting effect: use it with normal fractals, but choose power=1 and use this as
// "power" instead, on every iter. Nice effects.
//
// // Acts like boxtiling: only on angles instead of lengths
// // find the correct angle
// theta = -roundint(atan2(x+dx,y+dy)/twopi*order+(shift+skew)*degtorad)/order*twopi
// theta = theta + shift*degtorad
// // 2D standard rotation
// x' = x cos theta - y sin theta
// y' = x sin theta + y cos theta
//
// Where twopi and degtorad are constant values
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group _PolyFolding
// Order
uniform float Order; slider[-10,5,10]
// Shift (deg)
uniform float Shift_deg; slider[-2,0,2]
// Shift x
uniform float Shift_x; slider[-2,0,2]
// Shift y
uniform float Shift_y; slider[-2,0,2]
// Skew (deg)
uniform float Skew_deg; slider[-2,0,2]
#group default

void mb3d_polyfolding_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float t1 = 6.283185307 * (-roundEven((atan(y + Shift_y, x0 + Shift_x) + 0.017453293 * (Skew_deg + Shift_deg)) / 6.283185307 * Order) / Order) + 0.017453293 * Shift_deg;
	float t2 = sin(t1);
	float t3 = cos(t1);
	x = y * t2 - x0 * t3;
	y = x0 * t2 + y * t3;
}
