#donotrun
// _AmazingBox
// M3Formulas/_AmazingBox.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=0.2, DEOPTION=2, RSTOP=1024, SIPOWER=2
// Parameters
//   Double    Scale  default 2
//   Boxscale  Min R  default 0.5
//
// The amazing box formula without adding the C component.
// Use with other formulas in combination.

#group _AmazingBox
// Scale
uniform float Scale; slider[-4,2,4]
// Min R
uniform float Min_R; slider[-2,0.5,2]
#group default

float mb3d_amazingbox_p_Scale_div_sqr_Min_R;
float mb3d_amazingbox_p_sqr_Min_R;

void mb3d_amazingbox_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = abs(x + 1.0) - (abs(x - 1.0) + x);
	float t2 = abs(z + 1.0) - (abs(z - 1.0) + z);
	float t3 = abs(y + 1.0) - (abs(y - 1.0) + y);
	float t4 = t2 * t2 + t3 * t3 + t1 * t1;
	float t5 = mb3d_amazingbox_p_sqr_Min_R <= t4 ? (t4 <= 1.0 ? Scale / t4 : Scale) : mb3d_amazingbox_p_Scale_div_sqr_Min_R;
	x = t1 * t5;
	y = t3 * t5;
	z = t2 * t5;
	w = w * t5;
}

void mb3d_amazingbox_prepare() {
	mb3d_amazingbox_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_amazingbox_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
}
