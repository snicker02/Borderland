#donotrun
// _BPolyhedronToSphere
// M3Formulas/_BPolyhedronToSphere.m3f from github.com/thargor6/mb3d
// Status: verified (67 parameter sets redrawn because the original code never finishes with them)
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Sides   default 4
//   Double  Sides2  default 4
// Constants: double const0 = 3.1415926535898
// Has a loop
//
// Description:
//
// Polyhedron to sphere transform. You can make a cube into a sphere, and then make other things out of it.  It doesn't do regular polygons, except the cube, because, well.. it is the inverse function of the polyhedron to sphere function I wrote, which only produces cubes, of the Platonic solids.  I haven't thought of a generalized transform for the regulars yet, since they aren't as simple as this stuff.  Still thinking about a tetrahedral transform for the Sierpinski.
//
//
//  Here is the math, so it can easily be translated to other languages:
//
//  rCyz=abs(atan(z.z,z.y));   //atan is atan2  (arg!!!!)  abs is absolute value
//  while (rCyz>pi/sides) {rCyz-=2.*pi/sides; }   // if rCyz> pi/sides,  subtract 2*pi/sides from it
//  z.yz/=cos(rCyz); 				// until it isn't greater than pi/sides...
//
// //z.yz/=whatever;  means y= y/whatever and z= z/whatever
//
//  rCxyz=abs(atan(sqrt(z.z*z.z+z.y*z.y),z.x));
//  while (rCxyz>pi/sides2) {rCxyz-=2.*pi/sides2; }  // same concept here!!!!
//  z.xyz/=cos(rCxyz);
//
//
// :D
//
//   M Benesi

#group _BPolyhedronToSphere
// Sides
uniform float Sides; slider[-8,4,8]
// Sides2
uniform float Sides2; slider[-8,4,8]
#group default

void mb3d_bpolyhedrontosphere_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 3.1415926535898 / Sides2;
	float st0 = abs(atan(sqrt(z * z + y * y), x));
	for (;;) {
		if (!(t1 < st0)) break;
		st0 = st0 - (t1 + t1);
	}
	float t2 = 1.0 / cos(st0);
	float t3 = t2 * z;
	float t4 = t2 * y;
	float t5 = 3.1415926535898 / Sides;
	float st0_2 = abs(atan(t3, t4));
	for (;;) {
		if (!(t5 < st0_2)) break;
		st0_2 = st0_2 - (t5 + t5);
	}
	float t6 = 1.0 / cos(st0_2);
	x = t2 * x;
	y = t6 * t4;
	z = t6 * t3;
}
