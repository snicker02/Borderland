#donotrun
// _RotateXYonItsP
// M3Formulas/_RotateXYonItsP.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   3singleangles  Reference rotation    default 0
//   Double         Iteration multiplier  default 6
//   Double         Iteration sub         default 0.5
//   Double         Iteration pow         default -0.8
// Constants: double const0 = 0.017453292519943295
//
// Description:
// WARNING don't use an integer positive sub with a negative pow or you get errors!!!
// (trying to calculate 1/0) - more generalized version of RotXYonIts by Jesse
//
// 1) Rotates the reference axis by selected angles
// 2) Rotates the XY plane on an angle rho:
//
// rho = ( abs(ItCount - IterFix) ) ^ IterPow
//
// ... that is function of the itercount. (It allows you to get a zero rotation on
// very high itcounts and other effects normally unobtainable)
//
// SinCos(Iteration_multiplier * rho * Pid180, s, c)
// x' = x * c + y * s
// y' = y * c - x * s
//
//
// With the constant Pid180 as conversion-factor between grad and radians.
//
// 3)Rotates the reference axis at the inital position (transposed rot. matrix)
//
// Added functionality LucaGN
// exp_x87(x) = e^x the x87 way, NaN for x = +-INFINITY and NaN

#group _RotateXYonItsP
// Reference rotation X
uniform float Reference_rotation_X; slider[-180,0,180]
// Reference rotation Y
uniform float Reference_rotation_Y; slider[-180,0,180]
// Reference rotation Z
uniform float Reference_rotation_Z; slider[-180,0,180]
// Iteration multiplier
uniform float Iteration_multiplier; slider[-12,6,12]
// Iteration sub
uniform float Iteration_sub; slider[-2,0.5,2]
// Iteration pow
uniform float Iteration_pow; slider[-2,-0.8,2]
#group default

mat3 mb3d_rotatexyonitsp_m0;

const float mb3d_rotatexyonitsp_DEG2RAD = 0.017453292519943295;

void mb3d_rotatexyonitsp_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	int t1 = it.bFirstIt + 1;
	float t2 = mb3d_rotatexyonitsp_DEG2RAD * (m3_exp_x87(log(abs(float(t1) - Iteration_sub)) * Iteration_pow) * Iteration_multiplier);
	float t3 = cos(t2);
	float t4 = x * mb3d_rotatexyonitsp_m0[0][0] + y * mb3d_rotatexyonitsp_m0[0][1] + z * mb3d_rotatexyonitsp_m0[0][2];
	float t5 = sin(t2);
	float t6 = x * mb3d_rotatexyonitsp_m0[1][0] + y * mb3d_rotatexyonitsp_m0[1][1] + z * mb3d_rotatexyonitsp_m0[1][2];
	float t7 = t3 * t4 + t5 * t6;
	float t8 = t6 * t3 - t4 * t5;
	float t9 = x * mb3d_rotatexyonitsp_m0[2][0] + y * mb3d_rotatexyonitsp_m0[2][1] + z * mb3d_rotatexyonitsp_m0[2][2];
	x = t7 * mb3d_rotatexyonitsp_m0[0][0] + t8 * mb3d_rotatexyonitsp_m0[1][0] + t9 * mb3d_rotatexyonitsp_m0[2][0];
	y = t7 * mb3d_rotatexyonitsp_m0[0][1] + t8 * mb3d_rotatexyonitsp_m0[1][1] + t9 * mb3d_rotatexyonitsp_m0[2][1];
	z = t7 * mb3d_rotatexyonitsp_m0[0][2] + t8 * mb3d_rotatexyonitsp_m0[1][2] + t9 * mb3d_rotatexyonitsp_m0[2][2];
	it.bFirstIt = t1;
}

void mb3d_rotatexyonitsp_prepare() {
	mb3d_rotatexyonitsp_m0 = m3_rot3(Reference_rotation_X, Reference_rotation_Y, Reference_rotation_Z);
}
