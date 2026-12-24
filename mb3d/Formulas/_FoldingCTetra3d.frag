#donotrun
// _FoldingCTetra3d
// M3Formulas/_FoldingCTetra3d.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1, SIPOWER=2
// Parameters
//   Integer  C-Fold 1st half  default 1
//   Integer  C-Fold 2nd half  default 1
//   Integer  Fold xyz too     default 0
//
// Description:
// Referring to C vector components (and optionally
// to xyz too, after it);
// 1st half tetrahedral symmetry planes:
//      if(x+y<0){x1=-y;y=-x;x=x1;}
//       if(x+z<0){x1=-z;z=-x;x=x1;}
//       if(y+z<0){y1=-z;z=-y;y=y1;}
// 2nd half tetrahedral symmetry planes:
//      if(x-y<0){x1=y;y=x;x=x1;}
//       if(x-z<0){x1=z;z=x;x=x1;}
//       if(y-z<0){y1=z;z=y;y=y1;}
//
// Code taken from the forums, KIFS original thread
// side note - if you disable the 1st half, 2nd half will be
// done even if you disable it... (to avoid a NOP transform)
// Coded by Luca GN 2011

#group _FoldingCTetra3d
// C-Fold 1st half
uniform int C_Fold_1st_half; slider[0,1,10]
// C-Fold 2nd half
uniform int C_Fold_2nd_half; slider[0,1,10]
// Fold xyz too
uniform int Fold_xyz_too; slider[0,0,10]
#group default

void mb3d_foldingctetra3d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Fold_xyz_too == 0;
	bool t2 = C_Fold_1st_half == 0;
	bool t3 = C_Fold_2nd_half == 0;
	bool t4 = !t2 && t3;
	bool t5 = x + y <= 0.0;
	float t6 = t5 ? -y : x;
	bool t7 = t6 + z <= 0.0;
	float t8 = t7 ? -z : t6;
	float t9 = t2 ? x : t8;
	float t10 = t7 ? -t6 : z;
	float t11 = t5 ? -x : y;
	bool t12 = t10 + t11 <= 0.0;
	float t13 = t12 ? -t10 : t11;
	float t14 = t2 ? y : t13;
	bool t15 = t9 - t14 <= 0.0;
	float t16 = t15 ? t14 : t9;
	float t17 = t12 ? -t11 : t10;
	float t18 = t2 ? z : t17;
	bool t19 = t16 - t18 <= 0.0;
	bool t20 = t2 || !t3;
	float t21 = t15 ? t9 : t14;
	float t22 = t19 ? t16 : t18;
	bool t23 = t20 && !(t21 - t22 <= 0.0);
	bool t24 = it.J1 + it.J2 <= 0.0;
	float t25 = t24 ? -it.J2 : it.J1;
	bool t26 = t25 + it.J3 <= 0.0;
	float t27 = t26 ? -it.J3 : t25;
	float t28 = t2 ? it.J1 : t27;
	float t29 = t24 ? -it.J1 : it.J2;
	float t30 = t26 ? -t25 : it.J3;
	bool t31 = t29 + t30 <= 0.0;
	float t32 = t31 ? -t30 : t29;
	float t33 = t2 ? it.J2 : t32;
	bool t34 = t28 - t33 <= 0.0;
	float t35 = t34 ? t33 : t28;
	float t36 = t31 ? -t29 : t30;
	float t37 = t2 ? it.J3 : t36;
	bool t38 = t35 - t37 <= 0.0;
	float t39 = t34 ? t28 : t33;
	float t40 = t38 ? t35 : t37;
	bool t41 = t20 && !(t39 - t40 <= 0.0);
	x = t1 ? x : t4 ? t8 : t19 ? t18 : t16;
	y = t1 ? y : t4 ? t13 : t23 ? t21 : t22;
	z = t1 ? z : t4 ? t17 : t23 ? t22 : t21;
	it.J1 = t4 ? t27 : t38 ? t37 : t35;
	it.J2 = t4 ? t32 : t41 ? t39 : t40;
	it.J3 = t4 ? t36 : t41 ? t40 : t39;
}
