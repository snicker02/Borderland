#donotrun
// _asdamTrans
// M3Formulas/_asdamTrans.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   3singleangles  Term Rotation  default 0
//   Double         Term Scale     default 0.5
//
// A cool 3D transform suggested by Asdam in the forums;
//
// vec3d += Scale * Rotation * vec3d / cabs3d(vec3d)
//
// Where cabs3d(x,y,z) = sqrt(x*x + y*y + z*z)
//
// Somewhat similar to a pinch/punch effect.
//
// LucaGN & Asdam 2012

#group _asdamTrans
// Term Rotation X
uniform float Term_Rotation_X; slider[-180,0,180]
// Term Rotation Y
uniform float Term_Rotation_Y; slider[-180,0,180]
// Term Rotation Z
uniform float Term_Rotation_Z; slider[-180,0,180]
// Term Scale
uniform float Term_Scale; slider[-2,0.5,2]
#group default

mat3 mb3d_asdamtrans_m0;

void mb3d_asdamtrans_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = Term_Scale / sqrt(x * x + (y * y + z * z));
	float t2 = x * t1;
	float t3 = y * t1;
	float t4 = z * t1;
	x = t2 * mb3d_asdamtrans_m0[0][0] + t3 * mb3d_asdamtrans_m0[0][1] + t4 * mb3d_asdamtrans_m0[0][2] + x;
	y = t2 * mb3d_asdamtrans_m0[1][0] + t3 * mb3d_asdamtrans_m0[1][1] + t4 * mb3d_asdamtrans_m0[1][2] + y;
	z = t2 * mb3d_asdamtrans_m0[2][0] + t3 * mb3d_asdamtrans_m0[2][1] + t4 * mb3d_asdamtrans_m0[2][2] + z;
}

void mb3d_asdamtrans_prepare() {
	mb3d_asdamtrans_m0 = m3_rot3(Term_Rotation_X, Term_Rotation_Y, Term_Rotation_Z);
}
