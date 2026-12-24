#donotrun
// _DEComb_ISph_Plane
// M3Formulas/_DEComb_ISph_Plane.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2, RSTOP=16
// Parameters
//   Double  Inv. X center  default 0
//   Double  Inv. Y center  default 0
//   Double  Inv. Z center  default 0
//   Double  Radius         default 16
//   Double  Move X         default 0
//   Double  Move Y         default 0
//   Double  Move Z         default 0
//
// Description:
//
// As the name states, this should be used only as the 1st transform on DeCombinates.
// It's a combiantion of a _SphereInv (1st iter) and a _SquareR (all other iters).
//
// Much more flexible than the normal _SquareR to get bubbles, planes or even inverse bubbles!
//
// Use Move controls to move the position of the object and Inv Center to tweak the effect.
//
// The effect will be gorgeous (a kind of deforming mirror) if the reflections are enabled.

#group _DEComb_ISph_Plane
// Inv. X center
uniform float Inv_X_center; slider[-2,0,2]
// Inv. Y center
uniform float Inv_Y_center; slider[-2,0,2]
// Inv. Z center
uniform float Inv_Z_center; slider[-2,0,2]
// Radius
uniform float Radius; slider[-32,16,32]
// Move X
uniform float Move_X; slider[-2,0,2]
// Move Y
uniform float Move_Y; slider[-2,0,2]
// Move Z
uniform float Move_Z; slider[-2,0,2]
#group default

void mb3d_decomb_isph_plane_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = it.bFirstIt == 0;
	float t2 = x - Move_X;
	float t3 = y - Move_Y;
	float t4 = z - Move_Z;
	float t5 = Radius / (t2 * t2 + t3 * t3 + t4 * t4);
	float t6 = sqrt(it.Rout);
	x = t1 ? t2 * t5 - Inv_X_center : x * t6;
	y = t1 ? t3 * t5 - Inv_Y_center : y * t6;
	z = t1 ? t4 * t5 - Inv_Z_center : z * t6;
	it.bFirstIt = t1 ? it.bFirstIt + 1 : it.bFirstIt;
}
