#donotrun
// _Fold45single
// M3Formulas/_Fold45single.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double   k                    default 1
//   Integer  Mode (0-1)           default 0
//   Integer  Opposite x           default 0
//   Integer  Opposite y           default 0
//   Integer  Opposite z           default 0
//   Integer  Enable pre-rotation  default 0
// Constants: double const0 = 0.6666666666666666
//
// Description:
//
// This folding introduce asymmetry, and can give unexpected results.
// Basically, it's like "_Abs" modifier but it introduces
// a rotation in some areas. Use itercount>1 to see cool multi-folds!
// Works with any plane inclined like the OctahedronIFS
// folding planes (eight in total).
// The planes are defined by +-x+-y+-z-k=0 (45 deg for each axis)
// Two modes available.
// Formula by Luca GN 2011
//
// if (PR == 1)
//  dd = -(x*xsig + y*ysig + z*zsig)*h  // pre-rotation; center rotated, sides normal
//  x' = -(x - dd*xsig) // Switch both signs to keep the correct effect!
//  y' = -(y - dd*ysig)
//  z' = -(z - dd*zsig)
// endif
// // xsig is +1 if you leave "Use -x" to 0, -1 otherwise.
// // Same for ysig, zsig
// dd = (x*xsig + y*ysig + z*zsig - k)
// // q is +1 in Mode 0, -1 otherwise.
// if dd*q > 0
// dd = dd*h // h=2/3=0.6666 ...
// x' = x - dd*xsig
// y' = y - dd*ysig
// z' = z - dd*zsig
// endif

#group _Fold45single
// k
uniform float k_; slider[-2,1,2]
// Mode (0-1)
uniform int Mode_0_1; slider[0,0,10]
// Opposite x
uniform int Opposite_x; slider[0,0,10]
// Opposite y
uniform int Opposite_y; slider[0,0,10]
// Opposite z
uniform int Opposite_z; slider[0,0,10]
// Enable pre-rotation
uniform int Enable_pre_rotation; slider[0,0,10]
#group default

void mb3d_fold45single_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Enable_pre_rotation == 0;
	bool t2 = Mode_0_1 == 0;
	bool t3 = Opposite_x == 0;
	bool t4 = Opposite_y == 0;
	bool t5 = Opposite_z == 0;
	float t6 = (t3 ? x : -x) + (t4 ? y : -y) + (t5 ? z : -z);
	float t7 = t6 - k_;
	bool t8 = (t2 ? t7 : k_ - t6) >= 0.0;
	float t9 = 0.6666666666666666 * t7;
	float t10 = 0.6666666666666666 * ((t3 ? -x : x) + (t4 ? -y : y) + (t5 ? -z : z));
	float t11 = x - t10;
	float t12 = t3 ? x + t10 : t11;
	float t13 = y - t10;
	float t14 = t4 ? y + t10 : t13;
	float t15 = z - t10;
	float t16 = t5 ? z + t10 : t15;
	float t17 = (t3 ? -t12 : t11) + (t4 ? -t14 : t13) + (t5 ? -t16 : t15);
	float t18 = t17 - k_;
	bool t19 = (t2 ? t18 : k_ - t17) >= 0.0;
	float t20 = 0.6666666666666666 * t18;
	x = t1 ? (t8 ? (t3 ? x - t9 : x + t9) : x) : t19 ? (t3 ? -t12 - t20 : t20 - t12) : -t12;
	y = t1 ? (t8 ? (t4 ? y - t9 : y + t9) : y) : t19 ? (t4 ? -t14 - t20 : t20 - t14) : -t14;
	z = t1 ? (t8 ? (t5 ? z - t9 : z + t9) : z) : t19 ? (t5 ? -t16 - t20 : t20 - t16) : -t16;
}
