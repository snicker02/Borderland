#donotrun
// Makin3D-1
// M3Formulas/Makin3D-1.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=3, DESCALE=1, SIPOWER=2
//
// Description:
//
// From WIP3D5 in MMFwip3D.ufm, by David Makin, uploaded at FractalForums.
//
// x' = x*x - y*y - z*z + Cx
// y' = 2xy + Cy
// z' = 2z ( x - y ) + Cz
//
// Luca GN 2011

#group Makin3D-1
#group default

void mb3d_makin3d_1_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float t1 = x0 * y0;
	x = x0 * x0 - y0 * y0 - z * z + it.J1;
	y = t1 + t1 + it.J2;
	z = (z + z) * (x0 - y0) + it.J3;
}
