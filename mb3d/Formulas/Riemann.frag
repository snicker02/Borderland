#donotrun
// Riemann
// M3Formulas/Riemann.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1
// Parameters
//   Double  Power  default 8
// exp_x87(x) = e^x the x87 way, NaN for x = +-INFINITY and NaN

#group Riemann
// Power
uniform float Power; slider[-16,8,16]
#group default

void mb3d_riemann_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 1.0 / sqrt(it.Rout);
	float t2 = 1.0 / (y * t1 - 1.0);
	float t3 = x * t1 * t2;
	float t4 = atan(t3 + t3, t3 * t3 - 1.0) * Power;
	float t5 = sin(t4) / (cos(t4) + 1.0);
	float t6 = z * t1 * t2;
	float t7 = atan(t6 + t6, t6 * t6 - 1.0) * Power;
	float t8 = sin(t7) / (cos(t7) + 1.0);
	float t9 = t5 * t5 + t8 * t8;
	float t10 = 1.0 / (t9 + 1.0);
	float t11 = m3_exp_x87(log(it.Rout) * (0.5 * Power));
	float t12 = t5 * t10 * t11;
	float t13 = t8 * t10 * t11;
	x = t12 + t12 + it.J1;
	y = (t9 - 1.0) * t10 * t11 + it.J2;
	z = t13 + t13 + it.J3;
}
