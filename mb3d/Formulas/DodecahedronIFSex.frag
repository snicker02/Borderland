#donotrun
// DodecahedronIFSex
// M3Formulas/DodecahedronIFSex.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=0.2, DEOPTION=2, RSTOP=1024
// Parameters
//   Double         Scale               default 2.63
//   Double         CScale X            default 1
//   Double         CScale Y            default 1
//   Double         CScale Z            default 1
//   3singleangles  Rotation1           default 0
//   3singleangles  Rotation2           default 0
//   Double         Phi                 default 1.618
//   Integer        Rot2 style (0 - 7)  default 7
//
// This formula comes from Fragmentarium's default examples. Again thanks to Syntopia and of course Knighty.
// Btw, this is a lot more flexible, because you can choose between 8 different rotation modes (for rot2),
// and choose the offsets (CScales).
//
//  // Snippet from Frag's script with my tweaks; (z is a vector with x,y,z)
//  z *= Rot1;
//  for (n2=0; n2<7; n2++) { // this works, the original formula for some reason used 9 cycles
//  z-=2.0 * min(0.0, dot(z, n1)) * n1; // n1 = normalizedVec(phi-1,1/(phi-1), -1)
//  if style=n2 { z *= Rot2; } // Rotating before the 'fold loop' is finished can be fun!
//  flip3D(n1); // flip3d(x,y,z) = (y,z,x), easier way to cycle between the fold styles without additional vecs
//  }
//
//  z =+z*Scale - offset*(Scale-1.0);
//  if style=7 { z *= Rot2; } // This is Fragmentarium's style.

#group DodecahedronIFSex
// Scale
uniform float Scale; slider[-5.26,2.63,5.26]
// CScale X
uniform float CScale_X; slider[-2,1,2]
// CScale Y
uniform float CScale_Y; slider[-2,1,2]
// CScale Z
uniform float CScale_Z; slider[-2,1,2]
// Rotation1 X
uniform float Rotation1_X; slider[-180,0,180]
// Rotation1 Y
uniform float Rotation1_Y; slider[-180,0,180]
// Rotation1 Z
uniform float Rotation1_Z; slider[-180,0,180]
// Rotation2 X
uniform float Rotation2_X; slider[-180,0,180]
// Rotation2 Y
uniform float Rotation2_Y; slider[-180,0,180]
// Rotation2 Z
uniform float Rotation2_Z; slider[-180,0,180]
// Phi
uniform float Phi; slider[-3.236,1.618,3.236]
// Rot2 style (0 - 7)
uniform int Rot2_style_0_7; slider[0,7,14]
#group default

mat3 mb3d_dodecahedronifsex_m0;
mat3 mb3d_dodecahedronifsex_m1;

void mb3d_dodecahedronifsex_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Rot2_style_0_7 == 6;
	bool t2 = Rot2_style_0_7 == 7;
	bool t3 = !t1 && !t2;
	bool t4 = Rot2_style_0_7 == 5;
	bool t5 = Rot2_style_0_7 == 4;
	bool t6 = Rot2_style_0_7 == 3;
	bool t7 = Rot2_style_0_7 == 2;
	bool t8 = Rot2_style_0_7 == 1;
	bool t9 = Rot2_style_0_7 == 0;
	float t10 = x * mb3d_dodecahedronifsex_m0[0][0] + y * mb3d_dodecahedronifsex_m0[0][1] + z * mb3d_dodecahedronifsex_m0[0][2];
	float t11 = Phi - 1.0;
	float t12 = 1.0 / t11;
	float t13 = 1.0 / sqrt(t11 * t11 + (t12 * t12 + 1.0));
	float t14 = t11 * t13;
	float t15 = x * mb3d_dodecahedronifsex_m0[1][0] + y * mb3d_dodecahedronifsex_m0[1][1] + z * mb3d_dodecahedronifsex_m0[1][2];
	float t16 = t12 * t13;
	float t17 = x * mb3d_dodecahedronifsex_m0[2][0] + y * mb3d_dodecahedronifsex_m0[2][1] + z * mb3d_dodecahedronifsex_m0[2][2];
	float t18 = t10 * t14 + (t15 * t16 + t17 * -t13);
	bool t19 = t18 >= 0.0;
	float t20 = t18 + t18;
	float t21 = t19 ? t15 : -t20 * t16 + t15;
	float t22 = t19 ? t10 : -t20 * t14 + t10;
	float t23 = t19 ? t17 : t20 * t13 + t17;
	float t24 = t21 * mb3d_dodecahedronifsex_m1[1][0] + t22 * mb3d_dodecahedronifsex_m1[1][1] + t23 * mb3d_dodecahedronifsex_m1[1][2];
	float t25 = t21 * mb3d_dodecahedronifsex_m1[0][0] + t22 * mb3d_dodecahedronifsex_m1[0][1] + t23 * mb3d_dodecahedronifsex_m1[0][2];
	float t26 = t21 * mb3d_dodecahedronifsex_m1[2][0] + t22 * mb3d_dodecahedronifsex_m1[2][1] + t23 * mb3d_dodecahedronifsex_m1[2][2];
	float t27 = t24 * -t13 + (t25 * t14 + t26 * t16);
	bool t28 = t27 >= 0.0;
	float t29 = t27 + t27;
	float t30 = t22 * -t13 + (t21 * t14 + t23 * t16);
	bool t31 = t30 >= 0.0;
	float t32 = t30 + t30;
	float t33 = t9 ? (t28 ? t25 : -t29 * t14 + t25) : t31 ? t21 : -t32 * t14 + t21;
	float t34 = t9 ? (t28 ? t24 : t29 * t13 + t24) : t31 ? t22 : t32 * t13 + t22;
	float t35 = t9 ? (t28 ? t26 : -t29 * t16 + t26) : t31 ? t23 : -t32 * t16 + t23;
	float t36 = t33 * mb3d_dodecahedronifsex_m1[1][0] + t34 * mb3d_dodecahedronifsex_m1[1][1] + t35 * mb3d_dodecahedronifsex_m1[1][2];
	float t37 = t33 * mb3d_dodecahedronifsex_m1[0][0] + t34 * mb3d_dodecahedronifsex_m1[0][1] + t35 * mb3d_dodecahedronifsex_m1[0][2];
	float t38 = t33 * mb3d_dodecahedronifsex_m1[2][0] + t34 * mb3d_dodecahedronifsex_m1[2][1] + t35 * mb3d_dodecahedronifsex_m1[2][2];
	float t39 = t36 * t16 + (t37 * -t13 + t38 * t14);
	bool t40 = t39 >= 0.0;
	float t41 = t39 + t39;
	float t42 = t34 * t16 + (t33 * -t13 + t35 * t14);
	bool t43 = t42 >= 0.0;
	float t44 = t42 + t42;
	float t45 = t8 ? (t40 ? t37 : t41 * t13 + t37) : t43 ? t33 : t44 * t13 + t33;
	float t46 = t8 ? (t40 ? t36 : -t41 * t16 + t36) : t43 ? t34 : -t44 * t16 + t34;
	float t47 = t8 ? (t40 ? t38 : -t41 * t14 + t38) : t43 ? t35 : -t44 * t14 + t35;
	float t48 = t45 * mb3d_dodecahedronifsex_m1[1][0] + t46 * mb3d_dodecahedronifsex_m1[1][1] + t47 * mb3d_dodecahedronifsex_m1[1][2];
	float t49 = t45 * mb3d_dodecahedronifsex_m1[0][0] + t46 * mb3d_dodecahedronifsex_m1[0][1] + t47 * mb3d_dodecahedronifsex_m1[0][2];
	float t50 = t45 * mb3d_dodecahedronifsex_m1[2][0] + t46 * mb3d_dodecahedronifsex_m1[2][1] + t47 * mb3d_dodecahedronifsex_m1[2][2];
	float t51 = t48 * t14 + (t49 * t16 + t50 * -t13);
	bool t52 = t51 >= 0.0;
	float t53 = t51 + t51;
	float t54 = t46 * t14 + (t45 * t16 + t47 * -t13);
	bool t55 = t54 >= 0.0;
	float t56 = t54 + t54;
	float t57 = t7 ? (t52 ? t49 : -t53 * t16 + t49) : t55 ? t45 : -t56 * t16 + t45;
	float t58 = t7 ? (t52 ? t48 : -t53 * t14 + t48) : t55 ? t46 : -t56 * t14 + t46;
	float t59 = t7 ? (t52 ? t50 : t53 * t13 + t50) : t55 ? t47 : t56 * t13 + t47;
	float t60 = t57 * mb3d_dodecahedronifsex_m1[1][0] + t58 * mb3d_dodecahedronifsex_m1[1][1] + t59 * mb3d_dodecahedronifsex_m1[1][2];
	float t61 = t57 * mb3d_dodecahedronifsex_m1[0][0] + t58 * mb3d_dodecahedronifsex_m1[0][1] + t59 * mb3d_dodecahedronifsex_m1[0][2];
	float t62 = t57 * mb3d_dodecahedronifsex_m1[2][0] + t58 * mb3d_dodecahedronifsex_m1[2][1] + t59 * mb3d_dodecahedronifsex_m1[2][2];
	float t63 = t60 * -t13 + (t61 * t14 + t62 * t16);
	bool t64 = t63 >= 0.0;
	float t65 = t63 + t63;
	float t66 = t58 * -t13 + (t57 * t14 + t59 * t16);
	bool t67 = t66 >= 0.0;
	float t68 = t66 + t66;
	float t69 = t6 ? (t64 ? t61 : -t65 * t14 + t61) : t67 ? t57 : -t68 * t14 + t57;
	float t70 = t6 ? (t64 ? t60 : t65 * t13 + t60) : t67 ? t58 : t68 * t13 + t58;
	float t71 = t6 ? (t64 ? t62 : -t65 * t16 + t62) : t67 ? t59 : -t68 * t16 + t59;
	float t72 = t69 * mb3d_dodecahedronifsex_m1[1][0] + t70 * mb3d_dodecahedronifsex_m1[1][1] + t71 * mb3d_dodecahedronifsex_m1[1][2];
	float t73 = t69 * mb3d_dodecahedronifsex_m1[0][0] + t70 * mb3d_dodecahedronifsex_m1[0][1] + t71 * mb3d_dodecahedronifsex_m1[0][2];
	float t74 = t69 * mb3d_dodecahedronifsex_m1[2][0] + t70 * mb3d_dodecahedronifsex_m1[2][1] + t71 * mb3d_dodecahedronifsex_m1[2][2];
	float t75 = t72 * t16 + (t73 * -t13 + t74 * t14);
	bool t76 = t75 >= 0.0;
	float t77 = t75 + t75;
	float t78 = t70 * t16 + (t69 * -t13 + t71 * t14);
	bool t79 = t78 >= 0.0;
	float t80 = t78 + t78;
	float t81 = t5 ? (t76 ? t73 : t77 * t13 + t73) : t79 ? t69 : t80 * t13 + t69;
	float t82 = t5 ? (t76 ? t72 : -t77 * t16 + t72) : t79 ? t70 : -t80 * t16 + t70;
	float t83 = t5 ? (t76 ? t74 : -t77 * t14 + t74) : t79 ? t71 : -t80 * t14 + t71;
	float t84 = t81 * mb3d_dodecahedronifsex_m1[1][0] + t82 * mb3d_dodecahedronifsex_m1[1][1] + t83 * mb3d_dodecahedronifsex_m1[1][2];
	float t85 = t81 * mb3d_dodecahedronifsex_m1[0][0] + t82 * mb3d_dodecahedronifsex_m1[0][1] + t83 * mb3d_dodecahedronifsex_m1[0][2];
	float t86 = t81 * mb3d_dodecahedronifsex_m1[2][0] + t82 * mb3d_dodecahedronifsex_m1[2][1] + t83 * mb3d_dodecahedronifsex_m1[2][2];
	float t87 = t84 * t14 + (t85 * t16 + t86 * -t13);
	bool t88 = t87 >= 0.0;
	float t89 = t87 + t87;
	float t90 = t82 * t14 + (t81 * t16 + t83 * -t13);
	bool t91 = t90 >= 0.0;
	float t92 = t90 + t90;
	float t93 = t4 ? (t88 ? t84 : -t89 * t14 + t84) : t91 ? t82 : -t92 * t14 + t82;
	float t94 = Scale - 1.0;
	float t95 = t94 * CScale_Y;
	float t96 = t93 * Scale - t95;
	bool t97 = t1 && !t2;
	float t98 = t4 ? (t88 ? t85 : -t89 * t16 + t85) : t91 ? t81 : -t92 * t16 + t81;
	float t99 = t4 ? (t88 ? t86 : t89 * t13 + t86) : t91 ? t83 : t92 * t13 + t83;
	float t100 = (t98 * mb3d_dodecahedronifsex_m1[1][0] + t93 * mb3d_dodecahedronifsex_m1[1][1] + t99 * mb3d_dodecahedronifsex_m1[1][2]) * Scale - t95;
	bool t101 = !t1 && t2;
	float t102 = t94 * CScale_X;
	float t103 = t98 * Scale - t102;
	float t104 = t94 * CScale_Z;
	float t105 = t99 * Scale - t104;
	float t106 = (t98 * mb3d_dodecahedronifsex_m1[0][0] + t93 * mb3d_dodecahedronifsex_m1[0][1] + t99 * mb3d_dodecahedronifsex_m1[0][2]) * Scale - t102;
	float t107 = (t98 * mb3d_dodecahedronifsex_m1[2][0] + t93 * mb3d_dodecahedronifsex_m1[2][1] + t99 * mb3d_dodecahedronifsex_m1[2][2]) * Scale - t104;
	x = t3 ? t96 : t97 ? t100 : t101 ? t103 * mb3d_dodecahedronifsex_m1[1][0] + t96 * mb3d_dodecahedronifsex_m1[1][1] + t105 * mb3d_dodecahedronifsex_m1[1][2] : t106 * mb3d_dodecahedronifsex_m1[1][0] + t100 * mb3d_dodecahedronifsex_m1[1][1] + t107 * mb3d_dodecahedronifsex_m1[1][2];
	y = t3 ? t103 : t97 ? t106 : t101 ? t103 * mb3d_dodecahedronifsex_m1[0][0] + t96 * mb3d_dodecahedronifsex_m1[0][1] + t105 * mb3d_dodecahedronifsex_m1[0][2] : t106 * mb3d_dodecahedronifsex_m1[0][0] + t100 * mb3d_dodecahedronifsex_m1[0][1] + t107 * mb3d_dodecahedronifsex_m1[0][2];
	z = t3 ? t105 : t97 ? t107 : t101 ? t103 * mb3d_dodecahedronifsex_m1[2][0] + t96 * mb3d_dodecahedronifsex_m1[2][1] + t105 * mb3d_dodecahedronifsex_m1[2][2] : t106 * mb3d_dodecahedronifsex_m1[2][0] + t100 * mb3d_dodecahedronifsex_m1[2][1] + t107 * mb3d_dodecahedronifsex_m1[2][2];
	w = w * Scale;
}

void mb3d_dodecahedronifsex_prepare() {
	mb3d_dodecahedronifsex_m0 = m3_rot3(Rotation1_X, Rotation1_Y, Rotation1_Z);
	mb3d_dodecahedronifsex_m1 = m3_rot3(Rotation2_X, Rotation2_Y, Rotation2_Z);
}
