#donotrun
// Makin3D-2
// M3Formulas/Makin3D-2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=3, DESCALE=2, SIPOWER=2
//
// Description:
//
// From WIP3D5 in MMFwip3D.ufm, by David Makin, uploaded at FractalForums.
//
// x' = +x*x + z*y*2 + Cx
// y' = -y*y - z*x*2 + Cx
// z' = -z*z + x*y*2 + Cx
//
// Luca GN 2011

#group Makin3D-2
#group default

void mb3d_makin3d_2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = z * y;
	float t2 = z * x;
	float t3 = y * x;
	x = x * x + (t1 + t1) + it.J1;
	y = it.J2 - (y * y + (t2 + t2));
	z = t3 + t3 - z * z + it.J3;
}
