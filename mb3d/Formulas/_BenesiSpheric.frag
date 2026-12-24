#donotrun
// _BenesiSpheric
// M3Formulas/_BenesiSpheric.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Scale  default 0.81649658092773
//
// Description:
//
// Warps a cube to a sphere; transform made by M.Benesi and Luca.
// Inverse of "_BenesiUnSpheric". Can be used in conjunction
// with it for cool effects (place some formulas in the middle
// to see what happens).
//
// / spheric  code
//  rCyz= (z.y*z.y)/(z.z*z.z);
//  rCxyz= (z.y*z.y+z.z*z.z)/(z.x*z.x);
// if (rCyz<1.) {rCyz=sqrt(rCyz+1.);} else {rCyz=sqrt(1./rCyz+1.);}
// if (rCxyz<1.) {rCxyz=sqrt(rCxyz+1.);} else {rCxyz=sqrt(1./rCxyz+1.);}
//
// z.yz*=rCyz;
// z*=rCxyz/sr32;

#group _BenesiSpheric
// Scale
uniform float Scale; slider[-2,0.81649658092773,2]
#group default

void mb3d_benesispheric_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float yy = y * y;
	float zz = z * z;
	float t1 = (yy + zz) / (x * x);
	float t2 = sqrt((t1 < 1.0 ? t1 : 1.0 / t1) + 1.0) * Scale;
	float t3 = yy / zz;
	float t4 = t2 * sqrt((t3 < 1.0 ? t3 : 1.0 / t3) + 1.0);
	x = x * t2;
	y = y * t4;
	z = z * t4;
}
