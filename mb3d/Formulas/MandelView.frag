#donotrun
// MandelView
// M3Formulas/MandelView.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Parameters
//   Double  Power  default 8
//   Double  z-Mul  default -1
//
// Description:
// A complicated Mandelbulb-like formula that uses three "atan2() angles", and does a particular multiplication of them.
// Was proposed by David Makin on nov. 2009.
// I added a z-Mul for your convenience.
//
// See http://www.fractalforums.com/index.php?topic=2035.msg9238#msg9238 (thank you!)
//
// Implemented by Luca G.N. 2011
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a

#group MandelView
// Power
uniform float Power; slider[-16,8,16]
// z-Mul
uniform float z_Mul; slider[-2,-1,2]
#group default

void mb3d_mandelview_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = atan(y, x) * Power;
	float t2 = cos(t1);
	float t3 = atan(z, x) * Power;
	float t4 = cos(t3);
	float t5 = atan(z, y) * Power;
	float t6 = sin(t5);
	float t7 = sin(t3);
	float t8 = sin(t1);
	float t9 = Power * log2(sqrt(x * x + (y * y + z * z)));
	float t10 = ((exp2(m3_mod_trunc(t9, 1.0)) - 1.0) + 1.0) * exp2(trunc(t9));
	x = (t2 * t4 - t6 * t7 * t8) * t10 + it.J1;
	y = t8 * cos(t5) * t10 + it.J2;
	z = (t6 * t4 * t8 + t2 * t7) * t10 * z_Mul + it.J3;
}
