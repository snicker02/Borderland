#donotrun
// _juliax2
// M3Formulas/_juliax2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Separation  default 2
//   Double  X seed (L)  default 0.5
//   Double  Y seed (L)  default 0.5
//   Double  Z seed (L)  default 0
//   Double  X seed (R)  default -1
//   Double  Y seed (R)  default 0
//   Double  Z seed (R)  default 0
//
// Description:
//
// Shows a double Julia set, with chosen seeds. Just *don't* turn on Julia mode, and use as a pretransform!

#group _juliax2
// Separation
uniform float Separation; slider[-4,2,4]
// X seed (L)
uniform float X_seed_L; slider[-2,0.5,2]
// Y seed (L)
uniform float Y_seed_L; slider[-2,0.5,2]
// Z seed (L)
uniform float Z_seed_L; slider[-2,0,2]
// X seed (R)
uniform float X_seed_R; slider[-2,-1,2]
// Y seed (R)
uniform float Y_seed_R; slider[-2,0,2]
// Z seed (R)
uniform float Z_seed_R; slider[-2,0,2]
#group default

void mb3d_juliax2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = x >= 0.0;
	x = t1 ? x - Separation : x + Separation;
	it.J1 = t1 ? X_seed_R : X_seed_L;
	it.J2 = t1 ? Y_seed_R : Y_seed_L;
	it.J3 = t1 ? Z_seed_R : Z_seed_L;
}
