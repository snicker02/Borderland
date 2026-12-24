#donotrun
// _helispiral
// M3Formulas/_helispiral.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   3singleangles  Reference rotation  default 0
//   Double         Helix               default 0.03
//   Double         Spiral              default 0.03
//   Integer        RotByC (H)          default 0
//   Integer        RotByC (S)          default 0
//   Double         FixRot (deg)        default 0
// Constants: double const0 = 0.017453293
//
// Description:
// 1)Rotates the reference axis by selected angles
// NOTE; this will NOT affect C!
// 2)Rotates the XY plane on an angle defined as follows:
// if rbcH=1 { phi = Cz } else { phi = z }
// if rbcS=1 { rho = sqrt(Cx*Cx+Cy*Cy) } else { rho = sqrt(x*x+y*y) }
//
// SinCos(FixRot*degtorad + rho*Spiral + phi*Helix, s, c)
// x' = x * c + y * s
// y' = y * c - x * s
//
// 3)Rotates the reference axis at the inital position (transposed rot. matrix)
// NOTE; this will NOT affect C!
//
// This gives a helix + spiral deformation (if used as pretransform,
// or else it gives strange results, you choose).
//
// New version, june 21 2011 - Luca GN

#group _helispiral
// Reference rotation X
uniform float Reference_rotation_X; slider[-180,0,180]
// Reference rotation Y
uniform float Reference_rotation_Y; slider[-180,0,180]
// Reference rotation Z
uniform float Reference_rotation_Z; slider[-180,0,180]
// Helix
uniform float Helix; slider[-2,0.03,2]
// Spiral
uniform float Spiral; slider[-2,0.03,2]
// RotByC (H)
uniform int RotByC_H; slider[0,0,10]
// RotByC (S)
uniform int RotByC_S; slider[0,0,10]
// FixRot (deg)
uniform float FixRot_deg; slider[-2,0,2]
#group default

mat3 mb3d_helispiral_m0;

void mb3d_helispiral_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = RotByC_S == 1;
	float t2 = x * mb3d_helispiral_m0[0][0] + y * mb3d_helispiral_m0[0][1] + z * mb3d_helispiral_m0[0][2];
	float t3 = x * mb3d_helispiral_m0[1][0] + y * mb3d_helispiral_m0[1][1] + z * mb3d_helispiral_m0[1][2];
	float t4 = t1 ? it.J2 : t3;
	float t5 = x * mb3d_helispiral_m0[2][0] + y * mb3d_helispiral_m0[2][1] + z * mb3d_helispiral_m0[2][2];
	float t6 = sqrt((t1 ? it.J1 * it.J1 : t2 * t2) + t4 * t4) * Spiral + (RotByC_H == 1 ? it.J3 : t5) * Helix + 0.017453293 * FixRot_deg;
	float t7 = cos(t6);
	float t8 = sin(t6);
	float t9 = t7 * t2 + t8 * t3;
	float t10 = t3 * t7 - t2 * t8;
	x = t9 * mb3d_helispiral_m0[0][0] + t10 * mb3d_helispiral_m0[1][0] + t5 * mb3d_helispiral_m0[2][0];
	y = t9 * mb3d_helispiral_m0[0][1] + t10 * mb3d_helispiral_m0[1][1] + t5 * mb3d_helispiral_m0[2][1];
	z = t9 * mb3d_helispiral_m0[0][2] + t10 * mb3d_helispiral_m0[1][2] + t5 * mb3d_helispiral_m0[2][2];
}

void mb3d_helispiral_prepare() {
	mb3d_helispiral_m0 = m3_rot3(Reference_rotation_X, Reference_rotation_Y, Reference_rotation_Z);
}
