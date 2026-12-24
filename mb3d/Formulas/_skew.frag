#donotrun
// _skew
// M3Formulas/_skew.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Limit     default 1
//   Double  Skewness  default -0.125
//
// Description:
//
// Use this effect with caution. It gives a nice "curliness" to some IFS formulas:
// try it before a Menger3 or an Amazing box!
// The effect must be low to not disturb DE or cause troubles. It is non-conformal.
//
// Skew = min ( x*k - lim, y*k - lim, z*k - lim );
// Skew = Skew + abs (Skew) ;
// x' = x - Skew; y' = y - Skew; z' = z - Skew;

#group _skew
// Limit
uniform float Limit; slider[-2,1,2]
// Skewness
uniform float Skewness; slider[-2,-0.125,2]
#group default

void mb3d_skew_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = Limit - x * Skewness;
	float t2 = Limit - y * Skewness;
	float t3 = Limit - z * Skewness;
	float t4 = t2 < t3 ? t2 : t3;
	float t5 = t1 < t4 ? t1 : t4;
	float t6 = t5 + abs(t5);
	x = x - t6;
	y = y - t6;
	z = z - t6;
}
