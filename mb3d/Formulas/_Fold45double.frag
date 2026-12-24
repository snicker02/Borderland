#donotrun
// _Fold45double
// M3Formulas/_Fold45double.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double   k (+)                default 1
//   Integer  Enable pre-rotation  default 0
//   Integer  Opposite x           default 0
//   Integer  Opposite y           default 0
//   Integer  Opposite z           default 0
//   Double   2nd k fix            default 0
// Constants: double const0 = 0.6666666666666666
//
// Description:
//
// This folding is center-symmetrical, but can give unexpected results.
// You can modify this with the fixing factor (example, for a triple
// Sierpinski pyramid or similar effects...)
// Variation of _Fold45single; it's more like Tglad's folding
// on a single chosen direction. The main difference is that
// it introduces rotations in some areas. This can be interesting.
// Use itercount>1 to see cool multi-folds!
// See the basic version for more comments.
//
// if (PR == 1)
//  dd = -(x*xsig + y*ysig + z*zsig)*h  // pre-rotation; center rotated, sides normal
//  x' = -(x - dd*xsig) // Switch both signs to keep the correct effect!
//  y' = -(y - dd*ysig)
//  z' = -(z - dd*zsig)
// endif
// // k is forced to be positive
// dd = (x*xsig + y*ysig + z*zsig - k)  // first half
// if dd*q > 0
//  dd = dd*h
//  x' = x - dd*xsig
//  y' = y - dd*ysig
//  z' = z - dd*zsig
// else
//  dd = dd + 2*k + k2fix // second half
//  if dd*q < 0
//   dd = dd*h
//   x' = x - dd*xsig
//   y' = y - dd*ysig
//   z' = z - dd*zsig
//  endif
// endif

#group _Fold45double
// k (+)
uniform float k_; slider[-2,1,2]
// Enable pre-rotation
uniform int Enable_pre_rotation; slider[0,0,10]
// Opposite x
uniform int Opposite_x; slider[0,0,10]
// Opposite y
uniform int Opposite_y; slider[0,0,10]
// Opposite z
uniform int Opposite_z; slider[0,0,10]
// 2nd k fix
uniform float p2nd_k_fix; slider[-2,0,2]
#group default

void mb3d_fold45double_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Opposite_x == 0;
	bool t2 = Opposite_y == 0;
	bool t3 = Opposite_z == 0;
	float t4 = (t1 ? x : -x) + (t2 ? y : -y) + (t3 ? z : -z) - abs(k_);
	bool t5 = t4 >= 0.0;
	float t6 = abs(k_) + p2nd_k_fix;
	float t7 = t4 + abs(k_) + t6;
	bool t8 = t7 > 0.0;
	bool t9 = Enable_pre_rotation == 0 && (t5 || t8 || (!t5 && !t8));
	float t10 = 0.6666666666666666 * t4;
	float t11 = 0.6666666666666666 * t7;
	float t12 = 0.6666666666666666 * ((t1 ? -x : x) + (t2 ? -y : y) + (t3 ? -z : z));
	float t13 = x - t12;
	float t14 = t1 ? x + t12 : t13;
	float t15 = y - t12;
	float t16 = t2 ? y + t12 : t15;
	float t17 = z - t12;
	float t18 = t3 ? z + t12 : t17;
	float t19 = (t1 ? -t14 : t13) + (t2 ? -t16 : t15) + (t3 ? -t18 : t17) - abs(k_);
	bool t20 = t19 >= 0.0;
	float t21 = 0.6666666666666666 * t19;
	float t22 = t19 + abs(k_) + t6;
	bool t23 = t22 > 0.0;
	float t24 = 0.6666666666666666 * t22;
	float t25 = t20 ? (t1 ? -t14 - t21 : t21 - t14) : t23 ? -t14 : t1 ? -t14 - t24 : t24 - t14;
	float t26 = t20 ? (t2 ? -t16 - t21 : t21 - t16) : t23 ? -t16 : t2 ? -t16 - t24 : t24 - t16;
	float t27 = t20 ? (t3 ? -t18 - t21 : t21 - t18) : t23 ? -t18 : t3 ? -t18 - t24 : t24 - t18;
	x = t9 ? (t5 ? (t1 ? x - t10 : x + t10) : t8 ? x : t1 ? x - t11 : x + t11) : t25;
	y = t9 ? (t5 ? (t2 ? y - t10 : y + t10) : t8 ? y : t2 ? y - t11 : y + t11) : t26;
	z = t9 ? (t5 ? (t3 ? z - t10 : z + t10) : t8 ? z : t3 ? z - t11 : z + t11) : t27;
}
