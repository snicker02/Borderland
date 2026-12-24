#donotrun
// Ruckerbulb
// M3Formulas/Ruckerbulb.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1.5, SIPOWER=2
// Parameters
//   Double   Power       default 2
//   Double   z-AnglePow  default 2
//   Double   z-Mul       default -1
//   Integer  Mode        default 0
//   Integer  Atan2Mode   default 0
// Constants: double const0 = 1
//
// Description:
//
// The Rudy Rucker's formula for 3D Mandelbrot.
// Was invented in 1991, the first "Mandelbulb" formula ever; used "atan" instead of "asin" and
// a different kind of angle for z. Results are nice.
// This modified version allows you to chose any power, and a different power for the angle of z.
// I reccomend particularly to try zanglepow=-pow (negative angles) and zmul=-1 (negative z).
// Negative z mode is particularly interesting so I activated it by default
// Negative values for power are NOT reccomended
// Various modes are available:
// MODE 0 (reccomended)
// The formula is standard, with two angles with separate multipliers but ONE radius power
// A bizarre thing happens with even powers, even if they are equal for angle and radius.
// This seems to be not a sign error, if you change signs of x,y,z you still don't get the "correct" effect.
// Try various powers and see various sections to see this strange effect.
// MODE 2 (for corageous people!) (this mode will run for any non-zero mode value)
// Another r is calculated
// r_z:= sqrt(x*x+y*y+z*z) ^ zAP
// The formula for z is different (while x and y are the same);
// z := sin(zangle)           *r_z+Cz
// If power and z-angle power are different, strange and noisy bulbs are generated, due
// to the double r exponent. Originally this was the default mode, I decided to keep it as
// an alt mode for experiments
// ATAN2 MODE
// Instead of atan, atan2 is used for calculating zangle. You will see the difference for even powers only
// Use min iters = 4 or something to get smoother images (slower)
// This formula is general, but not optimized, so it is slow as "Float power"
//
// I also realized a formula that uses power=1 for z and power 2 for x&y, modifying something
// and optimizing - the result is not bad (Ruckerbrot1.m3f).
//
// Complete mode 0 formula:
//
// r:= sqrt(x*x+y*y+z*z) ^ Power
// theta  = atan2(y,x) * P
// zangle = atan(z/(-x))  * zAP
//
// x := (-)cos(zangle)*cos(theta)*r+Cx
// y := (-)cos(zangle)*sin(theta)*r+Cy
// z := sin(zangle)           *r+Cz
//
// (note: I must obtain atan from atan2 via corrections, so take signs carefully... I had to fix them manually
// to ensure correct orientation!)
//
// Implemented by Luca G.N. 2011
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a

#group Ruckerbulb
// Power
uniform float Power; slider[-4,2,4]
// z-AnglePow
uniform float z_AnglePow; slider[-4,2,4]
// z-Mul
uniform float z_Mul; slider[-2,-1,2]
// Mode
uniform int Mode; slider[0,0,10]
// Atan2Mode
uniform int Atan2Mode; slider[0,0,10]
#group default

const float mb3d_ruckerbulb_PI = 3.141592653589793;

void mb3d_ruckerbulb_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = log2(sqrt(x * x + (y * y + z * z)));
	float t2 = Power * t1;
	float t3 = ((exp2(m3_mod_trunc(t2, 1.0)) - 1.0) + 1.0) * exp2(trunc(t2));
	float t4 = atan(-x, z);
	float t5 = (Atan2Mode != 0 || !(x < 0.0) ? t4 : t4 - mb3d_ruckerbulb_PI) * z_AnglePow;
	float t6 = t3 * cos(t5);
	float t7 = atan(y, x) * Power;
	float t8 = z_AnglePow * t1;
	x = it.J1 - t6 * cos(t7);
	y = it.J2 - t6 * sin(t7);
	z = (Mode == 0 ? t3 : ((exp2(m3_mod_trunc(t8, 1.0)) - 1.0) + 1.0) * exp2(trunc(t8))) * sin(t5) * z_Mul + it.J3;
}
