#donotrun
// ATetraVS
// M3Formulas/ATetraVS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=4, DESCALE=0.2, DEOPTION=11, RSTOP=1024, SIPOWER=2
// Parameters
//   Double         Scale           default 1.7320508075688772
//   Boxscale       Min R           default 0.6666666666666666
//   Double         Fold            default 0.8660254037844386
//   Double         Scale vary      default 0
//   3singleangles  Fold rotation   default 45
//   Integer        Modes (0 to 3)  default 0
//   Integer        Tglad folding   default 0
//
// Variation of the Amazing Box Vary Scale, based on some
// inclined folding planes. The shapes rensemble a tetra/octahedral
// geometry. Formula (when Tglad folding is ON); See the ABVS,
// replacing folding part with;
//
//  // note; RFolding seems to ignore x angle completely
//  RotatedFolding(+45,+45,+45,Fold)
//  // This is accurate only for the default angles, I don't know
//  // what happens with random angles. Btw, it seems nice anyway...
//  if (New_mode != 1)
//  RotatedFolding(-45,-45,+45,Fold)
//  RotatedFolding(-45,+45,-45,Fold)
//  RotatedFolding(+45,-45,-45,Fold)
//  // New mode (different shapes - only different folding order);
//  else
//  RotatedFolding(+45,-45,-45,Fold)
//  RotatedFolding(-45,+45,-45,Fold)
//  RotatedFolding(-45,-45,+45,Fold)
//  endif
//  // With default angles modes 2 & 3 aren't that interesting
//  // I obtained them changing other signs from the matrix, don't
//  // exactly know which angles are involved sorry
//
// The non-Tglad folding rule is the following (modifying the
// RotFolding axiom);
//  x'=1-abs(x-1) // folds only the positive side
// Generates tetrahedral shapes (rather than octahedral)
//
// Thanks a lot to Aexion for his precious innovative ideas ...
// He inspired me a lot for this!
// Luca GN '11
// f32(x) = double(float(x))

#group ATetraVS
// Scale
uniform float Scale; slider[-3.4641016151377544,1.7320508075688772,3.4641016151377544]
// Min R
uniform float Min_R; slider[-2,0.6666666666666666,2]
// Fold
uniform float Fold; slider[-2,0.8660254037844386,2]
// Scale vary
uniform float Scale_vary; slider[-2,0,2]
// Fold rotation X
uniform float Fold_rotation_X; slider[-180,45,180]
// Fold rotation Y
uniform float Fold_rotation_Y; slider[-180,45,180]
// Fold rotation Z
uniform float Fold_rotation_Z; slider[-180,45,180]
// Modes (0 to 3)
uniform int Modes_0_to_3; slider[0,0,10]
// Tglad folding
uniform int Tglad_folding; slider[0,0,10]
#group default

float mb3d_atetravs_p_Scale_div_sqr_Min_R;
float mb3d_atetravs_p_sqr_Min_R;
mat3 mb3d_atetravs_m0;

void mb3d_atetravs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Modes_0_to_3 == 0;
	bool t2 = Tglad_folding == 1;
	float t3 = x * m3_f32(mb3d_atetravs_m0[0][0]) + y * m3_f32(mb3d_atetravs_m0[0][1]) + z * m3_f32(mb3d_atetravs_m0[0][2]);
	float t4 = abs(t3 - Fold);
	float t5 = t2 ? abs(t3 + Fold) - t4 - t3 : Fold - t4;
	float t6 = x * m3_f32(mb3d_atetravs_m0[1][0]) + y * m3_f32(mb3d_atetravs_m0[1][1]) + z * m3_f32(mb3d_atetravs_m0[1][2]);
	float t7 = x * m3_f32(mb3d_atetravs_m0[2][0]) + y * m3_f32(mb3d_atetravs_m0[2][1]) + z * m3_f32(mb3d_atetravs_m0[2][2]);
	float t8 = t5 * m3_f32(mb3d_atetravs_m0[0][0]) + t6 * m3_f32(mb3d_atetravs_m0[1][0]) + t7 * m3_f32(mb3d_atetravs_m0[2][0]);
	float t9 = t8 * m3_f32(mb3d_atetravs_m0[0][0]);
	float t10 = t5 * m3_f32(mb3d_atetravs_m0[0][1]) + t6 * m3_f32(mb3d_atetravs_m0[1][1]) + t7 * m3_f32(mb3d_atetravs_m0[2][1]);
	float t11 = t5 * m3_f32(mb3d_atetravs_m0[0][2]) + t6 * m3_f32(mb3d_atetravs_m0[1][2]) + t7 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t12 = m3_f32(-m3_f32(mb3d_atetravs_m0[0][2]));
	float t13 = t11 * t12;
	float t14 = t9 + t10 * m3_f32(mb3d_atetravs_m0[0][1]) + t13;
	float t15 = abs(t14 - Fold);
	float t16 = t2 ? abs(t14 + Fold) - t15 - t14 : Fold - t15;
	float t17 = t10 * m3_f32(mb3d_atetravs_m0[1][1]);
	float t18 = m3_f32(-m3_f32(mb3d_atetravs_m0[1][2]));
	float t19 = t11 * t18;
	float t20 = t8 * m3_f32(mb3d_atetravs_m0[1][0]) + t17 + t19;
	float t21 = m3_f32(-m3_f32(mb3d_atetravs_m0[2][0]));
	float t22 = t8 * t21;
	float t23 = m3_f32(-m3_f32(mb3d_atetravs_m0[2][1]));
	float t24 = t10 * t23;
	float t25 = t11 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t26 = t22 + t24 + t25;
	float t27 = t16 * m3_f32(mb3d_atetravs_m0[0][0]) + t20 * m3_f32(mb3d_atetravs_m0[1][0]) + t26 * t21;
	float t28 = t16 * m3_f32(mb3d_atetravs_m0[0][1]) + t20 * m3_f32(mb3d_atetravs_m0[1][1]) + t26 * t23;
	float t29 = m3_f32(-m3_f32(mb3d_atetravs_m0[0][1]));
	float t30 = t16 * t12 + t20 * t18 + t26 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t31 = t27 * m3_f32(mb3d_atetravs_m0[0][0]) + t28 * t29 + t30 * t12;
	float t32 = abs(t31 - Fold);
	float t33 = t2 ? abs(t31 + Fold) - t32 - t31 : Fold - t32;
	float t34 = m3_f32(-m3_f32(mb3d_atetravs_m0[1][0]));
	float t35 = m3_f32(-t18);
	float t36 = t27 * t34 + t28 * m3_f32(mb3d_atetravs_m0[1][1]) + t30 * t35;
	float t37 = m3_f32(-t23);
	float t38 = t27 * t21 + t28 * t37 + t30 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t39 = t33 * m3_f32(mb3d_atetravs_m0[0][0]) + t36 * t34 + t38 * t21;
	float t40 = t33 * t29 + t36 * m3_f32(mb3d_atetravs_m0[1][1]) + t38 * t37;
	float t41 = t33 * t12 + t36 * t35 + t38 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t42 = m3_f32(-t12);
	float t43 = t39 * m3_f32(mb3d_atetravs_m0[0][0]) + t40 * t29 + t41 * t42;
	float t44 = abs(t43 - Fold);
	float t45 = t2 ? abs(t43 + Fold) - t44 - t43 : Fold - t44;
	float t46 = m3_f32(-t35);
	float t47 = t39 * t34 + t40 * m3_f32(mb3d_atetravs_m0[1][1]) + t41 * t46;
	float t48 = m3_f32(-t21);
	float t49 = m3_f32(-t37);
	float t50 = t39 * t48 + t40 * t49 + t41 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t51 = t45 * m3_f32(mb3d_atetravs_m0[0][0]) + t47 * t34 + t50 * t48;
	float t52 = t45 * t29 + t47 * m3_f32(mb3d_atetravs_m0[1][1]) + t50 * t49;
	float t53 = t45 * t42 + t47 * t46 + t50 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t54 = t51 * t51 + (t52 * t52 + t53 * t53);
	bool t55 = mb3d_atetravs_p_sqr_Min_R <= t54;
	bool t56 = t54 <= 1.0;
	bool t57 = t1 && (!t55 || t56 || (t55 && !t56));
	bool t58 = Modes_0_to_3 == 1;
	float t59 = t9 + t10 * t29;
	float t60 = t59 + t11 * m3_f32(mb3d_atetravs_m0[0][2]);
	float t61 = abs(t60 - Fold);
	float t62 = t2 ? abs(t60 + Fold) - t61 - t60 : Fold - t61;
	float t63 = t8 * t34 + t17;
	float t64 = t63 + t19;
	float t65 = t8 * m3_f32(mb3d_atetravs_m0[2][0]) + t24 + t25;
	float t66 = t62 * m3_f32(mb3d_atetravs_m0[0][0]) + t64 * t34 + t65 * m3_f32(mb3d_atetravs_m0[2][0]);
	float t67 = t66 * m3_f32(mb3d_atetravs_m0[0][0]);
	float t68 = t62 * t29 + t64 * m3_f32(mb3d_atetravs_m0[1][1]) + t65 * t23;
	float t69 = t62 * m3_f32(mb3d_atetravs_m0[0][2]) + t64 * t18 + t65 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t70 = t69 * t12;
	float t71 = t67 + t68 * t29 + t70;
	float t72 = abs(t71 - Fold);
	float t73 = t2 ? abs(t71 + Fold) - t72 - t71 : Fold - t72;
	float t74 = t68 * m3_f32(mb3d_atetravs_m0[1][1]);
	float t75 = t66 * t34 + t74 + t69 * t35;
	float t76 = t66 * t21;
	float t77 = t69 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t78 = t76 + t68 * t37 + t77;
	float t79 = t73 * m3_f32(mb3d_atetravs_m0[0][0]) + t75 * t34 + t78 * t21;
	float t80 = t73 * t29 + t75 * m3_f32(mb3d_atetravs_m0[1][1]) + t78 * t37;
	float t81 = m3_f32(-t29);
	float t82 = t73 * t12 + t75 * t35 + t78 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t83 = t79 * m3_f32(mb3d_atetravs_m0[0][0]) + t80 * t81 + t82 * t12;
	float t84 = abs(t83 - Fold);
	float t85 = t2 ? abs(t83 + Fold) - t84 - t83 : Fold - t84;
	float t86 = m3_f32(-t34);
	float t87 = t79 * t86 + t80 * m3_f32(mb3d_atetravs_m0[1][1]) + t82 * t46;
	float t88 = t79 * t21 + t80 * t49 + t82 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t89 = t85 * m3_f32(mb3d_atetravs_m0[0][0]) + t87 * t86 + t88 * t21;
	float t90 = t85 * t81 + t87 * m3_f32(mb3d_atetravs_m0[1][1]) + t88 * t49;
	float t91 = t85 * t12 + t87 * t46 + t88 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t92 = t89 * t89 + (t90 * t90 + t91 * t91);
	bool t93 = mb3d_atetravs_p_sqr_Min_R <= t92;
	bool t94 = t92 <= 1.0;
	bool t95 = !t1 && t58 && (!t93 || t94 || (t93 && !t94));
	float t96 = t59 + t13;
	float t97 = abs(t96 - Fold);
	float t98 = t2 ? abs(t96 + Fold) - t97 - t96 : Fold - t97;
	float t99 = t63 + t11 * m3_f32(mb3d_atetravs_m0[1][2]);
	float t100 = t22 + t10 * m3_f32(mb3d_atetravs_m0[2][1]) + t25;
	float t101 = t98 * m3_f32(mb3d_atetravs_m0[0][0]) + t99 * t34 + t100 * t21;
	float t102 = t98 * t29 + t99 * m3_f32(mb3d_atetravs_m0[1][1]) + t100 * m3_f32(mb3d_atetravs_m0[2][1]);
	float t103 = t98 * t12 + t99 * m3_f32(mb3d_atetravs_m0[1][2]) + t100 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t104 = t101 * m3_f32(mb3d_atetravs_m0[0][0]) + t102 * t81 + t103 * t12;
	float t105 = abs(t104 - Fold);
	float t106 = t2 ? abs(t104 + Fold) - t105 - t104 : Fold - t105;
	float t107 = t101 * t86 + t102 * m3_f32(mb3d_atetravs_m0[1][1]) + t103 * t18;
	float t108 = t101 * t21 + t102 * t23 + t103 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t109 = t106 * m3_f32(mb3d_atetravs_m0[0][0]) + t107 * t86 + t108 * t21;
	float t110 = t106 * t81 + t107 * m3_f32(mb3d_atetravs_m0[1][1]) + t108 * t23;
	float t111 = m3_f32(-t81);
	float t112 = t106 * t12 + t107 * t18 + t108 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t113 = t109 * m3_f32(mb3d_atetravs_m0[0][0]) + t110 * t111 + t112 * t42;
	float t114 = abs(t113 - Fold);
	float t115 = t2 ? abs(t113 + Fold) - t114 - t113 : Fold - t114;
	float t116 = m3_f32(-t86);
	float t117 = t109 * t116 + t110 * m3_f32(mb3d_atetravs_m0[1][1]) + t112 * t18;
	float t118 = t109 * t48 + t110 * t23 + t112 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t119 = t115 * m3_f32(mb3d_atetravs_m0[0][0]) + t117 * t116 + t118 * t48;
	float t120 = t115 * t111 + t117 * m3_f32(mb3d_atetravs_m0[1][1]) + t118 * t23;
	float t121 = t115 * t42 + t117 * t18 + t118 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t122 = t119 * t119 + (t120 * t120 + t121 * t121);
	bool t123 = mb3d_atetravs_p_sqr_Min_R <= t122;
	bool t124 = t122 <= 1.0;
	bool t125 = t57 || t95 || (!t1 && !t58 && Modes_0_to_3 == 2 && (!t123 || t124 || (t123 && !t124)));
	bool t126 = it.bFirstIt <= 0;
	float t127 = t126 ? Scale : it.VaryScale;
	float t128 = t127 + (abs(t127) - 1.0) * Scale_vary;
	float t129 = t55 ? (t56 ? t128 / t54 : t128) : mb3d_atetravs_p_Scale_div_sqr_Min_R;
	float t130 = t93 ? (t94 ? t128 / t92 : t128) : mb3d_atetravs_p_Scale_div_sqr_Min_R;
	float t131 = t123 ? (t124 ? t128 / t122 : t128) : mb3d_atetravs_p_Scale_div_sqr_Min_R;
	float t132 = t67 + t68 * t81 + t70;
	float t133 = abs(t132 - Fold);
	float t134 = t2 ? abs(t132 + Fold) - t133 - t132 : Fold - t133;
	float t135 = t66 * t86 + t74 + t69 * t18;
	float t136 = t76 + t68 * t23 + t77;
	float t137 = t134 * m3_f32(mb3d_atetravs_m0[0][0]) + t135 * t86 + t136 * t21;
	float t138 = t134 * t81 + t135 * m3_f32(mb3d_atetravs_m0[1][1]) + t136 * t23;
	float t139 = t134 * t12 + t135 * t18 + t136 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t140 = t137 * m3_f32(mb3d_atetravs_m0[0][0]) + t138 * t111 + t139 * t12;
	float t141 = abs(t140 - Fold);
	float t142 = t2 ? abs(t140 + Fold) - t141 - t140 : Fold - t141;
	float t143 = t137 * t116 + t138 * m3_f32(mb3d_atetravs_m0[1][1]) + t139 * t35;
	float t144 = t137 * t21 + t138 * t37 + t139 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t145 = t142 * m3_f32(mb3d_atetravs_m0[0][0]) + t143 * t116 + t144 * t21;
	float t146 = t142 * t111 + t143 * m3_f32(mb3d_atetravs_m0[1][1]) + t144 * t37;
	float t147 = t142 * t12 + t143 * t35 + t144 * m3_f32(mb3d_atetravs_m0[2][2]);
	float t148 = t145 * t145 + (t146 * t146 + t147 * t147);
	float t149 = mb3d_atetravs_p_sqr_Min_R <= t148 ? (t148 <= 1.0 ? t128 / t148 : t128) : mb3d_atetravs_p_Scale_div_sqr_Min_R;
	x = t125 ? (t57 ? t51 * t129 + it.J1 : t95 ? t89 * t130 + it.J1 : t119 * t131 + it.J1) : t145 * t149 + it.J1;
	y = t125 ? (t57 ? t52 * t129 + it.J2 : t95 ? t90 * t130 + it.J2 : t120 * t131 + it.J2) : t146 * t149 + it.J2;
	z = t125 ? (t57 ? t53 * t129 + it.J3 : t95 ? t91 * t130 + it.J3 : t121 * t131 + it.J3) : t147 * t149 + it.J3;
	w = t125 ? (t57 ? w * t129 : t95 ? w * t130 : w * t131) : w * t149;
	it.VaryScale = t128;
	it.bFirstIt = !t126 ? it.bFirstIt : it.bFirstIt + 1;
}

void mb3d_atetravs_prepare() {
	mb3d_atetravs_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_atetravs_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
	mb3d_atetravs_m0 = m3_rot3(Fold_rotation_X, Fold_rotation_Y, Fold_rotation_Z);
}
