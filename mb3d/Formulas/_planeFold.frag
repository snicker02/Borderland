#donotrun
// _planeFold
// M3Formulas/_planeFold.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Normal X  default 1
//   Double  Normal Y  default 0
//   Double  Normal Z  default 0
//
// Description:
//
// A folding on a arbitrary plane with normal N:
//
// dd = 2*(x*Nx + y*Ny + z*Nz)
// x = x - Nx*dd
// y = y - Ny*dd
// z = z - Nz*dd
//
//
// The normal must be normalised to not scale the result and disturb the DE.

#group _planeFold
// Normal X
uniform float Normal_X; slider[-2,1,2]
// Normal Y
uniform float Normal_Y; slider[-2,0,2]
// Normal Z
uniform float Normal_Z; slider[-2,0,2]
#group default

void mb3d_planefold_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x * Normal_X + y * Normal_Y + z * Normal_Z;
	float t2 = t1 + t1;
	x = x - Normal_X * t2;
	y = y - Normal_Y * t2;
	z = z - Normal_Z * t2;
}
