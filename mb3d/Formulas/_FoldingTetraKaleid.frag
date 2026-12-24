#donotrun
// _FoldingTetraKaleid
// M3Formulas/_FoldingTetraKaleid.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double   k                    default 1
//   Integer  Enable pre-rotation  default 0
//   Integer  Undo Tetra3D         default 0
// Constants: double const0 = 0.6666666666666666
//
// Description:
//
// Combination of;
//
// 1. Tetra3D folding, 1st half only
// 2. Fold45single with default inclination
// 3. Edventually, undo the sign changes done by 1st folding
//
// The effect is "visually perfect" for symmetric cubic 3D fractals, like;
// Amazing Box, ABoxVaryScale, MengerIFS, Menger3 ...
// when used as a pre-transform. Everything else can have "strange" effects.
// Undo Tetra3D can be good for non-cubic fractals (else not noticeable),
// and for all "adding c" fractals. Be aware! It introduces some cuts (DE trouble...)

#group _FoldingTetraKaleid
// k
uniform float k_; slider[-2,1,2]
// Enable pre-rotation
uniform int Enable_pre_rotation; slider[0,0,10]
// Undo Tetra3D
uniform int Undo_Tetra3D; slider[0,0,10]
#group default

void mb3d_foldingtetrakaleid_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Undo_Tetra3D == 0;
	bool t2 = Enable_pre_rotation == 0;
	bool t3 = x + y <= 0.0;
	float t4 = t3 ? -y : x;
	bool t5 = t4 + z <= 0.0;
	float t6 = t5 ? -z : t4;
	float t7 = t5 ? -t4 : z;
	float t8 = t3 ? -x : y;
	bool t9 = t7 + t8 <= 0.0;
	float t10 = t9 ? -t7 : t8;
	float t11 = t9 ? -t8 : t7;
	float t12 = t6 + t10 + t11;
	float t13 = t12 - k_;
	bool t14 = t13 >= 0.0;
	float t15 = 0.6666666666666666 * t13;
	float t16 = 0.6666666666666666 * t12;
	float t17 = t16 - t6;
	float t18 = t16 - t10;
	float t19 = t16 - t11;
	float t20 = t17 + t18 + t19 - k_;
	bool t21 = t20 >= 0.0;
	float t22 = 0.6666666666666666 * t20;
	float t23 = t2 ? (t14 ? t6 - t15 : t6) : t21 ? t17 - t22 : t17;
	bool t24 = (!t3 ? 0 : 0x3F800000) == 0;
	bool t25 = (!t9 ? 0 : 0x3F800000) == 0;
	float t26 = t2 ? (t14 ? t11 - t15 : t11) : t21 ? t19 - t22 : t19;
	float t27 = t2 ? (t14 ? t10 - t15 : t10) : t21 ? t18 - t22 : t18;
	float t28 = t25 ? -t26 : t27;
	bool t29 = (!t5 ? 0 : 0x3F800000) == 0;
	float t30 = t25 ? -t27 : t26;
	float t31 = t29 ? -t30 : t23;
	x = t1 ? t23 : t24 ? -t28 : t31;
	y = t1 ? t27 : t24 ? -t31 : t28;
	z = t1 ? t26 : t29 ? -t23 : t30;
}
