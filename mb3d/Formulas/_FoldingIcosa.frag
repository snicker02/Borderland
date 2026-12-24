#donotrun
// _FoldingIcosa
// M3Formulas/_FoldingIcosa.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   3singleangles  Rotation1  default 0
// Constants: double const0 = 0.309016994374947, double const1 = -0.5, double const2 = -0.809016994374947
//
// Just like IcosahedronIFS, just dropped anything but the rotation and the dodeca-fold.
//
// LucaGN 2012

#group _FoldingIcosa
// Rotation1 X
uniform float Rotation1_X; slider[-180,0,180]
// Rotation1 Y
uniform float Rotation1_Y; slider[-180,0,180]
// Rotation1 Z
uniform float Rotation1_Z; slider[-180,0,180]
#group default

mat3 mb3d_foldingicosa_m0;

void mb3d_foldingicosa_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = abs(x * mb3d_foldingicosa_m0[0][0] + y * mb3d_foldingicosa_m0[0][1] + z * mb3d_foldingicosa_m0[0][2]);
	float t2 = abs(x * mb3d_foldingicosa_m0[1][0] + y * mb3d_foldingicosa_m0[1][1] + z * mb3d_foldingicosa_m0[1][2]);
	float t3 = abs(x * mb3d_foldingicosa_m0[2][0] + y * mb3d_foldingicosa_m0[2][1] + z * mb3d_foldingicosa_m0[2][2]);
	float t4 = 0.309016994374947 * t1 - 0.5 * t2 - 0.809016994374947 * t3;
	bool t5 = t4 >= 0.0;
	float t6 = t4 + t4;
	float t7 = t5 ? t1 : t1 - 0.309016994374947 * t6;
	float t8 = abs(t5 ? t2 : t2 + 0.5 * t6);
	float t9 = abs(t5 ? t3 : t3 + 0.809016994374947 * t6);
	float t10 = 0.309016994374947 * t7 - 0.5 * t8 - 0.809016994374947 * t9;
	bool t11 = t10 >= 0.0;
	float t12 = t10 + t10;
	float t13 = t11 ? t7 : t7 - 0.309016994374947 * t12;
	float t14 = abs(t11 ? t8 : t8 + 0.5 * t12);
	float t15 = abs(t11 ? t9 : t9 + 0.809016994374947 * t12);
	float t16 = 0.309016994374947 * t13 - 0.5 * t14 - 0.809016994374947 * t15;
	bool t17 = t16 >= 0.0;
	float t18 = t16 + t16;
	x = t17 ? t13 : t13 - 0.309016994374947 * t18;
	y = abs(t17 ? t14 : t14 + 0.5 * t18);
	z = abs(t17 ? t15 : t15 + 0.809016994374947 * t18);
}

void mb3d_foldingicosa_prepare() {
	mb3d_foldingicosa_m0 = m3_rot3(Rotation1_X, Rotation1_Y, Rotation1_Z);
}
