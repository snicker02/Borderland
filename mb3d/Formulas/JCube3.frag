#donotrun
// JCube3
// M3Formulas/JCube3.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=4, DESCALE=0.2, DEOPTION=2, RSTOP=1024
// Parameters
//   Dreci2  Alpha          default 0.41421356
//   Double  Cx1            default 0
//   Double  Cy1            default 1
//   Double  Cz1            default 1
//   Double  Cx2            default 1
//   Double  Cy2            default 1
//   Double  Cz2            default 1
//   Double  GScale (test)  default 3
//
// A brute-force IFS formula, that tries to replicate the "Jerusalem Cube" fractal.
// It is discontinue, but it's the best known approximation of the formula.
// Warning; GScale parameter may help to obtain more effects but discontinuities become more evident!

#group JCube3
// Alpha
uniform float Alpha; slider[-2,0.41421356,2]
// Cx1
uniform float Cx1; slider[-2,0,2]
// Cy1
uniform float Cy1; slider[-2,1,2]
// Cz1
uniform float Cz1; slider[-2,1,2]
// Cx2
uniform float Cx2; slider[-2,1,2]
// Cy2
uniform float Cy2; slider[-2,1,2]
// Cz2
uniform float Cz2; slider[-2,1,2]
// GScale (test)
uniform float GScale_test; slider[-6,3,6]
#group default

float mb3d_jcube3_p_rcp_Alpha;

void mb3d_jcube3_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = abs(y) <= abs(x);
	float t2 = t1 ? abs(y) : abs(x);
	bool t3 = abs(z) <= t2;
	float t4 = t3 ? abs(z) : t2;
	float t5 = t1 ? abs(x) : abs(y);
	bool t6 = t4 <= t5;
	float t7 = t6 ? t4 : t5;
	float t8 = GScale_test - 1.0 + Alpha;
	float t9 = t8 * mb3d_jcube3_p_rcp_Alpha;
	float t10 = 1.0 / t9;
	float t11 = t3 ? t2 : abs(z);
	bool t12 = t7 <= t10 && t7 + (t10 * -GScale_test + 1.0) <= t11;
	float t13 = t6 ? t5 : t4;
	x = t12 ? (t7 - Cx1) * t9 + Cx1 : (t7 - Cx2) * t8 + Cx2;
	y = t12 ? (t11 - Cy1) * t9 + Cy1 : (t11 - Cy2) * t8 + Cy2;
	z = t12 ? (t13 - Cz1) * t9 + Cz1 : (t13 - Cz2) * t8 + Cz2;
	w = t12 ? t9 * w : t8 * w;
}

void mb3d_jcube3_prepare() {
	mb3d_jcube3_p_rcp_Alpha = 1.0 / max(1e-30, Alpha);
}
