#donotrun
// Mandalay-KIFS
// M3Formulas/Mandalay-KIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=0.2, DEOPTION=2, RSTOP=1024, SIPOWER=2
// Parameters
//   Double         Scale      default 2
//   Boxscale       Min R      default 0
//   Double         Fold       default 1
//   3singleangles  Rotation1  default 0
//   Double         XY Tower   default 1
//   Double         Z Tower    default 0
//   Double         RDiv       default 1
// Pops an empty x87 stack. Harmless on the CPU.
// Reads an empty x87 register. The CPU gives NaN there.
// Writes an empty x87 register
//
// Description:
//
// Attempt to recreate the Mandalex fractal invented by Hiato
// and posted at Fractal forums, but using strictly continuous
// functions. This means DE is perfect and computation is very fast.
// Lots of variations are possible of course, this is
// very versatile in particular.
// It's a midway between a Menger, an octahedron and an Amazing
// Box, with really endless possible fractals!
// This formula was born with the precious and essential
// help of Knighty, killed all discontinuities and simplified everything.
// Speedup version 11/03/2015 by Luca
//
// float DE(vec3 pos) {
// 	vec4 p = vec4(pos,1), p0 = p;  // p.w is the distance estimate
//        if(Julia) p0.xyz = JuliaC;
//
// 	for (int i=0; i<Iterations; i++) {
// 	     p.xyz*=rot;
//              vec3 n = abs(p);
//              // Kifs Octahedral fold:
// 	     if(n.y>n.x) n.xy=n.yx;if(n.z>n.y) n.yz=n.zy;if(n.y>n.x) n.xy=n.yx;
//              // ABoxKali-like abs folding:
//              float fx = -2.*fo+n.x;
//              // float fy = -2.*fo+n.y;float fz = -2.*fo+n.z; // unneeded!
//              // Edges:
//              float xf = (fo-abs(-fo+n.x));
//              float yf = (fo-abs(-fo+n.y));
//              //float zf = (ztower-abs(-fo+n.z)); // used if ztower > 0
//              float zf = ztower+n.z; // used if ztower < 0
//              float gy = g+n.y;
//              // float gx = g+n.x; float gz = g+n.z; // unneeded!
//
//                if (fx > 0 && fx > n.y ) { // && fx > n.z dropped (speedup) as z<y
//                  if (fx > gy ) { // && fx > gz dropped (speedup) as z<y
//                   // top:
//                   xf += g;
//                   yf = (fo-abs(g-fo+n.y));
//                   // zf ... unchanged
//                  } else {
//                   // edges:
//                   xf = -n.y;
//                   yf = (fo-abs(-3.*fo+n.x));
//                   // zf ... unchanged
//                  }
//  	     }
//              p.x = xf; p.y =yf; p.z = zf;
// 	     float r2 = dot(p.xyz, p.xyz);
// 	     if (i<ColorIterations) orbitTrap = min(orbitTrap, abs(vec4(p.xyz,r2)));
// 	     p *= clamp(max(MinRad2/r2, MinRad2), 0.0, 1.0);  // dp3,div,max.sat,mul
// 	     p = p*scale + p0; if ( r2>1000.0) break;
//
// 	}
// 	return ((length(p.xyz) - absScalem1) / p.w - AbsScaleRaisedTo1mIters);
// }

#group Mandalay-KIFS
// Scale
uniform float Scale; slider[-4,2,4]
// Min R
uniform float Min_R; slider[-2,0,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Rotation1 X
uniform float Rotation1_X; slider[-180,0,180]
// Rotation1 Y
uniform float Rotation1_Y; slider[-180,0,180]
// Rotation1 Z
uniform float Rotation1_Z; slider[-180,0,180]
// XY Tower
uniform float XY_Tower; slider[-2,1,2]
// Z Tower
uniform float Z_Tower; slider[-2,0,2]
// RDiv
uniform float RDiv; slider[-2,1,2]
#group default

float mb3d_mandalay_kifs_p_Scale_div_sqr_Min_R;
float mb3d_mandalay_kifs_p_sqr_Min_R;
mat3 mb3d_mandalay_kifs_m0;

void mb3d_mandalay_kifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = abs(y) <= abs(x);
	float t2 = t1 ? abs(x) : abs(y);
	bool t3 = abs(z) <= t2;
	float t4 = t3 ? abs(z) : t2;
	float t5 = t1 ? abs(y) : abs(x);
	bool t6 = t4 <= t5;
	float t7 = t6 ? t4 : t5;
	float t8 = Z_Tower <= 0.0 ? Z_Tower + t7 : Z_Tower - abs(t7 - Z_Tower);
	float t9 = t3 ? t2 : abs(z);
	float t10 = t9 - (Fold + Fold);
	bool t11 = t10 <= 0.0;
	float t12 = t6 ? t5 : t4;
	bool t13 = t10 <= t12;
	bool t14 = t11 || t13;
	bool t15 = !t11 && !t13 && !(t10 <= XY_Tower + t12);
	float t16 = t9 - Fold;
	float t17 = t14 ? Fold - abs(t12 - Fold) : t15 ? Fold - abs(XY_Tower - Fold + t12) : Fold - abs(t16 - Fold - Fold);
	float t18 = Fold - abs(t16);
	float t19 = t14 ? t18 : t15 ? t18 + XY_Tower : -t12;
	float t20 = t8 * mb3d_mandalay_kifs_m0[2][0] + t17 * mb3d_mandalay_kifs_m0[2][1] + t19 * mb3d_mandalay_kifs_m0[2][2];
	float t21 = t8 * mb3d_mandalay_kifs_m0[0][0] + t17 * mb3d_mandalay_kifs_m0[0][1] + t19 * mb3d_mandalay_kifs_m0[0][2];
	float t22 = t8 * mb3d_mandalay_kifs_m0[1][0] + t17 * mb3d_mandalay_kifs_m0[1][1] + t19 * mb3d_mandalay_kifs_m0[1][2];
	float t23 = (t21 * t21 + t22 * t22 + t20 * t20) * RDiv;
	float t24 = mb3d_mandalay_kifs_p_sqr_Min_R <= t23 ? (t23 <= 1.0 ? Scale / t23 : Scale) : mb3d_mandalay_kifs_p_Scale_div_sqr_Min_R;
	x = t20 * t24 + it.J1;
	y = t22 * t24 + it.J2;
	z = t21 * t24 + it.J3;
	w = w * t24;
}

void mb3d_mandalay_kifs_prepare() {
	mb3d_mandalay_kifs_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_mandalay_kifs_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
	mb3d_mandalay_kifs_m0 = m3_rot3(Rotation1_X, Rotation1_Y, Rotation1_Z);
}
