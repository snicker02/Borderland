#donotrun
// _BPolygonFromCircle
// M3Formulas/_BPolygonFromCircle.m3f from github.com/thargor6/mb3d
// Status: verified (14 parameter sets redrawn because the original code never finishes with them)
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Sides  default 4
// Constants: double const0 = 3.1415926535898
// Has a loop
//
// Description:
//
// Circle to polygon transform centered on the x axis (transforms yz plane).  I made it for before Pine Tree Mandelbulb, after transform 1.  Use it sparingly... or a lot.  Beware of negative numbers.. might do something wacky.  Well... for anything below 2.5 sides it will be wacky.
//
//  rCyz=abs(atan(z.z,z.y));
//
// 	while (rCyz>pi/sides) {rCyz-=2.*pi/sides; }
//
// z.yz*=cos(rCyz);
//
//
// :D
//
//   M Benesi

#group _BPolygonFromCircle
// Sides
uniform float Sides; slider[-8,4,8]
#group default

void mb3d_bpolygonfromcircle_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 3.1415926535898 / Sides;
	float st0 = abs(atan(z, y));
	for (;;) {
		if (!(t1 < st0)) break;
		st0 = st0 - (t1 + t1);
	}
	float t2 = cos(st0);
	y = t2 * y;
	z = t2 * z;
}
