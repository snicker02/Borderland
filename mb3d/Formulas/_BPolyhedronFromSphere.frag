#donotrun
// _BPolyhedronFromSphere
// M3Formulas/_BPolyhedronFromSphere.m3f from github.com/thargor6/mb3d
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
// Sphere to polyhedron transform.  Does not make regular polydedra, except for the cube!  I'm probably going to make a single regular tetrahedron/sphere and a sphere/tetrahedron transform, so we can do stuff with the Sierpinski tetrahedron (combine it with the Pine Tree, by sphering it first!).
//
//   We can already make a Menger a sphere, do the Pine Tree thing, and square it up, do the Menger since we have the cube to sphere and sphere to cube transforms.... ;)
//
//  Here is the math, so it can easily be translated to other languages:
//
//  rCyz=abs(atan(z.z,z.y));   //atan is atan2  (arg!!!!)  abs is absolute value
//  while (rCyz>pi/sides) {rCyz-=2.*pi/sides; }   // if rCyz> pi/sides,  subtract 2*pi/sides from it
//  z.yz*=cos(rCyz); 				// until it isn't greater than pi/sides...
//
// //z.yz*=whatever;  means y= y*whatever and z= z*whatever
//
//  rCxyz=abs(atan(sqrt(z.z*z.z+z.y*z.y),z.x));
//  while (rCxyz>pi/sides2) {rCxyz-=2.*pi/sides2; }  // same concept here!!!!
//  z.xyz*=cos(rCxyz);
//
//
// :D
//
//   M Benesi

#group _BPolyhedronFromSphere
// Sides
uniform float Sides; slider[-8,4,8]
// Sides2
uniform float Sides2; slider[-8,4,8]
#group default

void mb3d_bpolyhedronfromsphere_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 3.1415926535898 / Sides;
	float st0 = abs(atan(z, y));
	for (;;) {
		if (!(t1 < st0)) break;
		st0 = st0 - (t1 + t1);
	}
	float t2 = cos(st0);
	float t3 = t2 * y;
	float t4 = t2 * z;
	float t5 = 3.1415926535898 / Sides2;
	float st0_2 = abs(atan(sqrt(t3 * t3 + t4 * t4), x));
	for (;;) {
		if (!(t5 < st0_2)) break;
		st0_2 = st0_2 - (t5 + t5);
	}
	float t6 = cos(st0_2);
	x = t6 * x;
	y = t6 * t3;
	z = t6 * t4;
}
