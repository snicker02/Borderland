#donotrun
// TetraFolding Pow2
// M3Formulas/TetraFolding Pow2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Parameters
//   Double         X mul           default 1
//   Double         Y mul           default 2
//   Double         Z mul           default -2
//   Double         HRadius         default 0
//   Double         ZRadius         default 1
//   Double         Fold            default 0.8660254037844386
//   3singleangles  Fold rotation   default 45
//   Integer        Modes (0 to 3)  default 0
//   Integer        Tglad folding   default 0
//   Double         Z mul 2         default 1
//
// Description:
//
// Combination of ATetra's folding and Quadratic3D formulas. The final result is
// completely different from its "normal" counterpart though!
// f32(x) = double(float(x))

#group TetraFolding Pow2
// X mul
uniform float X_mul; slider[-2,1,2]
// Y mul
uniform float Y_mul; slider[-4,2,4]
// Z mul
uniform float Z_mul; slider[-4,-2,4]
// HRadius
uniform float HRadius; slider[-2,0,2]
// ZRadius
uniform float ZRadius; slider[-2,1,2]
// Fold
uniform float Fold; slider[-2,0.8660254037844386,2]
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
// Z mul 2
uniform float Z_mul_2; slider[-2,1,2]
#group default

mat3 mb3d_tetrafolding_pow2_m0;

void mb3d_tetrafolding_pow2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Modes_0_to_3 == 0;
	bool t2 = Modes_0_to_3 == 1;
	bool t3 = t1 || t2 || (!t1 && !t2 && Modes_0_to_3 == 2);
	bool t4 = Tglad_folding == 1;
	float t5 = x * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]) + y * m3_f32(mb3d_tetrafolding_pow2_m0[0][1]) + z * m3_f32(mb3d_tetrafolding_pow2_m0[0][2]);
	float t6 = abs(t5 - Fold);
	float t7 = (t4 ? abs(t5 + Fold) - t6 - t5 : Fold - t6) * Z_mul_2;
	float t8 = x * m3_f32(mb3d_tetrafolding_pow2_m0[1][0]) + y * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]) + z * m3_f32(mb3d_tetrafolding_pow2_m0[1][2]);
	float t9 = x * m3_f32(mb3d_tetrafolding_pow2_m0[2][0]) + y * m3_f32(mb3d_tetrafolding_pow2_m0[2][1]) + z * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t10 = t7 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]) + t8 * m3_f32(mb3d_tetrafolding_pow2_m0[1][0]) + t9 * m3_f32(mb3d_tetrafolding_pow2_m0[2][0]);
	float t11 = t10 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]);
	float t12 = t7 * m3_f32(mb3d_tetrafolding_pow2_m0[0][1]) + t8 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]) + t9 * m3_f32(mb3d_tetrafolding_pow2_m0[2][1]);
	float t13 = t7 * m3_f32(mb3d_tetrafolding_pow2_m0[0][2]) + t8 * m3_f32(mb3d_tetrafolding_pow2_m0[1][2]) + t9 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t14 = m3_f32(-m3_f32(mb3d_tetrafolding_pow2_m0[0][2]));
	float t15 = t13 * t14;
	float t16 = t11 + t12 * m3_f32(mb3d_tetrafolding_pow2_m0[0][1]) + t15;
	float t17 = abs(t16 - Fold);
	float t18 = t4 ? abs(t16 + Fold) - t17 - t16 : Fold - t17;
	float t19 = t12 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]);
	float t20 = m3_f32(-m3_f32(mb3d_tetrafolding_pow2_m0[1][2]));
	float t21 = t13 * t20;
	float t22 = t10 * m3_f32(mb3d_tetrafolding_pow2_m0[1][0]) + t19 + t21;
	float t23 = m3_f32(-m3_f32(mb3d_tetrafolding_pow2_m0[2][0]));
	float t24 = t10 * t23;
	float t25 = m3_f32(-m3_f32(mb3d_tetrafolding_pow2_m0[2][1]));
	float t26 = t12 * t25;
	float t27 = t13 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t28 = t24 + t26 + t27;
	float t29 = t18 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]) + t22 * m3_f32(mb3d_tetrafolding_pow2_m0[1][0]) + t28 * t23;
	float t30 = t18 * m3_f32(mb3d_tetrafolding_pow2_m0[0][1]) + t22 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]) + t28 * t25;
	float t31 = m3_f32(-m3_f32(mb3d_tetrafolding_pow2_m0[0][1]));
	float t32 = t18 * t14 + t22 * t20 + t28 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t33 = t29 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]) + t30 * t31 + t32 * t14;
	float t34 = abs(t33 - Fold);
	float t35 = t4 ? abs(t33 + Fold) - t34 - t33 : Fold - t34;
	float t36 = m3_f32(-m3_f32(mb3d_tetrafolding_pow2_m0[1][0]));
	float t37 = m3_f32(-t20);
	float t38 = t29 * t36 + t30 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]) + t32 * t37;
	float t39 = m3_f32(-t25);
	float t40 = t29 * t23 + t30 * t39 + t32 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t41 = t35 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]) + t38 * t36 + t40 * t23;
	float t42 = t35 * t31 + t38 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]) + t40 * t39;
	float t43 = t35 * t14 + t38 * t37 + t40 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t44 = m3_f32(-t14);
	float t45 = t41 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]) + t42 * t31 + t43 * t44;
	float t46 = abs(t45 - Fold);
	float t47 = t4 ? abs(t45 + Fold) - t46 - t45 : Fold - t46;
	float t48 = m3_f32(-t37);
	float t49 = t41 * t36 + t42 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]) + t43 * t48;
	float t50 = m3_f32(-t23);
	float t51 = m3_f32(-t39);
	float t52 = t41 * t50 + t42 * t51 + t43 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t53 = t47 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]) + t49 * t36 + t52 * t50;
	float t54 = t53 * t53;
	float t55 = t47 * t31 + t49 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]) + t52 * t51;
	float t56 = t55 * t55;
	float t57 = t54 + (t56 + HRadius);
	bool t58 = t57 > 0.0;
	float t59 = t47 * t44 + t49 * t48 + t52 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t60 = ZRadius - t59 * t59 / t57;
	bool t61 = t57 < 0.0;
	float t62 = t11 + t12 * t31;
	float t63 = t62 + t13 * m3_f32(mb3d_tetrafolding_pow2_m0[0][2]);
	float t64 = abs(t63 - Fold);
	float t65 = t4 ? abs(t63 + Fold) - t64 - t63 : Fold - t64;
	float t66 = t10 * t36 + t19;
	float t67 = t66 + t21;
	float t68 = t10 * m3_f32(mb3d_tetrafolding_pow2_m0[2][0]) + t26 + t27;
	float t69 = t65 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]) + t67 * t36 + t68 * m3_f32(mb3d_tetrafolding_pow2_m0[2][0]);
	float t70 = t69 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]);
	float t71 = t65 * t31 + t67 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]) + t68 * t25;
	float t72 = t65 * m3_f32(mb3d_tetrafolding_pow2_m0[0][2]) + t67 * t20 + t68 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t73 = t72 * t14;
	float t74 = t70 + t71 * t31 + t73;
	float t75 = abs(t74 - Fold);
	float t76 = t4 ? abs(t74 + Fold) - t75 - t74 : Fold - t75;
	float t77 = t71 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]);
	float t78 = t69 * t36 + t77 + t72 * t37;
	float t79 = t69 * t23;
	float t80 = t72 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t81 = t79 + t71 * t39 + t80;
	float t82 = t76 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]) + t78 * t36 + t81 * t23;
	float t83 = t76 * t31 + t78 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]) + t81 * t39;
	float t84 = m3_f32(-t31);
	float t85 = t76 * t14 + t78 * t37 + t81 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t86 = t82 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]) + t83 * t84 + t85 * t14;
	float t87 = abs(t86 - Fold);
	float t88 = t4 ? abs(t86 + Fold) - t87 - t86 : Fold - t87;
	float t89 = m3_f32(-t36);
	float t90 = t82 * t89 + t83 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]) + t85 * t48;
	float t91 = t82 * t23 + t83 * t51 + t85 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t92 = t88 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]) + t90 * t89 + t91 * t23;
	float t93 = t92 * t92;
	float t94 = t88 * t84 + t90 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]) + t91 * t51;
	float t95 = t94 * t94;
	float t96 = t93 + (t95 + HRadius);
	bool t97 = t96 > 0.0;
	float t98 = t88 * t14 + t90 * t48 + t91 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t99 = ZRadius - t98 * t98 / t96;
	bool t100 = t96 < 0.0;
	float t101 = t62 + t15;
	float t102 = abs(t101 - Fold);
	float t103 = t4 ? abs(t101 + Fold) - t102 - t101 : Fold - t102;
	float t104 = t66 + t13 * m3_f32(mb3d_tetrafolding_pow2_m0[1][2]);
	float t105 = t24 + t12 * m3_f32(mb3d_tetrafolding_pow2_m0[2][1]) + t27;
	float t106 = t103 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]) + t104 * t36 + t105 * t23;
	float t107 = t103 * t31 + t104 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]) + t105 * m3_f32(mb3d_tetrafolding_pow2_m0[2][1]);
	float t108 = t103 * t14 + t104 * m3_f32(mb3d_tetrafolding_pow2_m0[1][2]) + t105 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t109 = t106 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]) + t107 * t84 + t108 * t14;
	float t110 = abs(t109 - Fold);
	float t111 = t4 ? abs(t109 + Fold) - t110 - t109 : Fold - t110;
	float t112 = t106 * t89 + t107 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]) + t108 * t20;
	float t113 = t106 * t23 + t107 * t25 + t108 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t114 = t111 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]) + t112 * t89 + t113 * t23;
	float t115 = t111 * t84 + t112 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]) + t113 * t25;
	float t116 = m3_f32(-t84);
	float t117 = t111 * t14 + t112 * t20 + t113 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t118 = t114 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]) + t115 * t116 + t117 * t44;
	float t119 = abs(t118 - Fold);
	float t120 = t4 ? abs(t118 + Fold) - t119 - t118 : Fold - t119;
	float t121 = m3_f32(-t89);
	float t122 = t114 * t121 + t115 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]) + t117 * t20;
	float t123 = t114 * t50 + t115 * t25 + t117 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t124 = t120 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]) + t122 * t121 + t123 * t50;
	float t125 = t124 * t124;
	float t126 = t120 * t116 + t122 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]) + t123 * t25;
	float t127 = t126 * t126;
	float t128 = t125 + (t127 + HRadius);
	bool t129 = t128 > 0.0;
	float t130 = t120 * t44 + t122 * t20 + t123 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t131 = ZRadius - t130 * t130 / t128;
	bool t132 = t128 < 0.0;
	float t133 = t2 ? (t97 ? (t93 - t95) * X_mul * t99 + it.J1 : t100 ? 0.0 : it.J1) : t129 ? (t125 - t127) * X_mul * t131 + it.J1 : t132 ? 0.0 : it.J1;
	float t134 = t70 + t71 * t84 + t73;
	float t135 = abs(t134 - Fold);
	float t136 = t4 ? abs(t134 + Fold) - t135 - t134 : Fold - t135;
	float t137 = t69 * t89 + t77 + t72 * t20;
	float t138 = t79 + t71 * t25 + t80;
	float t139 = t136 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]) + t137 * t89 + t138 * t23;
	float t140 = t136 * t84 + t137 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]) + t138 * t25;
	float t141 = t136 * t14 + t137 * t20 + t138 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t142 = t139 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]) + t140 * t116 + t141 * t14;
	float t143 = abs(t142 - Fold);
	float t144 = t4 ? abs(t142 + Fold) - t143 - t142 : Fold - t143;
	float t145 = t139 * t121 + t140 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]) + t141 * t37;
	float t146 = t139 * t23 + t140 * t39 + t141 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t147 = t144 * m3_f32(mb3d_tetrafolding_pow2_m0[0][0]) + t145 * t121 + t146 * t23;
	float t148 = t147 * t147;
	float t149 = t144 * t116 + t145 * m3_f32(mb3d_tetrafolding_pow2_m0[1][1]) + t146 * t39;
	float t150 = t149 * t149;
	float t151 = t148 + (t150 + HRadius);
	bool t152 = t151 > 0.0;
	float t153 = t144 * t14 + t145 * t37 + t146 * m3_f32(mb3d_tetrafolding_pow2_m0[2][2]);
	float t154 = ZRadius - t153 * t153 / t151;
	bool t155 = t151 < 0.0;
	float t156 = t2 ? (t97 ? t92 * t94 * Y_mul * t99 + it.J2 : t100 ? 0.0 : it.J2) : t129 ? t124 * t126 * Y_mul * t131 + it.J2 : t132 ? 0.0 : it.J2;
	float t157 = t2 ? (t97 ? t98 * sqrt(t96) * Z_mul + it.J3 : t100 ? 0.0 : it.J3) : t129 ? t130 * sqrt(t128) * Z_mul + it.J3 : t132 ? 0.0 : it.J3;
	x = t3 ? (t1 ? (t58 ? (t54 - t56) * X_mul * t60 + it.J1 : t61 ? 0.0 : it.J1) : t133) : t152 ? (t148 - t150) * X_mul * t154 + it.J1 : t155 ? 0.0 : it.J1;
	y = t3 ? (t1 ? (t58 ? t53 * t55 * Y_mul * t60 + it.J2 : t61 ? 0.0 : it.J2) : t156) : t152 ? t147 * t149 * Y_mul * t154 + it.J2 : t155 ? 0.0 : it.J2;
	z = t3 ? (t1 ? (t58 ? t59 * sqrt(t57) * Z_mul + it.J3 : t61 ? 0.0 : it.J3) : t157) : t152 ? t153 * sqrt(t151) * Z_mul + it.J3 : t155 ? 0.0 : it.J3;
}

void mb3d_tetrafolding_pow2_prepare() {
	mb3d_tetrafolding_pow2_m0 = m3_rot3(Fold_rotation_X, Fold_rotation_Y, Fold_rotation_Z);
}
