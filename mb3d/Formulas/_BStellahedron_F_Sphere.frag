#donotrun
// _BStellahedron_F_Sphere
// M3Formulas/_BStellahedron_F_Sphere.m3f from github.com/thargor6/mb3d
// Status: verified (47 parameter sets redrawn because the original code never finishes with them)
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Sides        default 4
//   Double  Sides2       default 4
//   Double  StellAngle   default 0
//   Double  StellAngle2  default 0
// Constants: double const0 = 3.1415926535898, double const1 = 0.5
// Has a loop
//
// Description:
//
// Sphere to polyhedron with Stellation angles transform.  Does not make regular polydedra, except for the cube!  If you're mixing it with a Menger, remember to put the polyhedra to sphere (polyhedra with sides=4 and sides2=4) transform after this one... this doesn't include the cube to sphere transform.
//
//
//
//  rCyz=abs(atan(z.z,z.y));   //atan is atan2
//
//  while (rCyz>pi/sides) {rCyz-=2.*pi/sides; }
//
// z.yz*= (cos(pi / sides * .5) * cos(rCyz - starangle) ) / cos( pi / (sides) * .5 - starangle);
//
// //z.yz*=whatever;  means y= y*whatever and z= z*whatever
//
//  rCxyz=abs(atan(sqrt(z.z*z.z+z.y*z.y),z.x));
//  while (rCxyz>pi/sides2) {rCxyz-=2.*pi/sides2; }  // same concept here!!!!
//   z*=(cos(pi/sides2*.5)*cos(rCxyz-starangle2))/cos(pi/(sides2)*.5-starangle2);
//
//
// :D
//
//   M Benesi

#group _BStellahedron_F_Sphere
// Sides
uniform float Sides; slider[-8,4,8]
// Sides2
uniform float Sides2; slider[-8,4,8]
// StellAngle
uniform float StellAngle; slider[-2,0,2]
// StellAngle2
uniform float StellAngle2; slider[-2,0,2]
#group default

void mb3d_bstellahedron_f_sphere_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 3.1415926535898 / Sides;
	float st0 = abs(atan(z, y));
	for (;;) {
		if (!(t1 < st0)) break;
		st0 = st0 - (t1 + t1);
	}
	float t2 = 0.5 * t1;
	float t3 = cos(abs(st0) - StellAngle) * (cos(t2) / cos(t2 - StellAngle));
	float t4 = t3 * y;
	float t5 = t3 * z;
	float t6 = 3.1415926535898 / Sides2;
	float st0_2 = abs(atan(sqrt(t4 * t4 + t5 * t5), x));
	for (;;) {
		if (!(t6 < st0_2)) break;
		st0_2 = st0_2 - (t6 + t6);
	}
	float t7 = 0.5 * t6;
	float t8 = cos(abs(st0_2) - StellAngle2) * (cos(t7) / cos(t7 - StellAngle2));
	x = t8 * x;
	y = t8 * t4;
	z = t8 * t5;
}
