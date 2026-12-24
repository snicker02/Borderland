#donotrun
// _FoldingTetra3d
// M3Formulas/_FoldingTetra3d.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1, SIPOWER=2
// Parameters
//   Integer  Fold 1st half  default 1
//   Integer  Fold 2nd half  default 1
//
// Description:
// Note that this code does NOT affect the Menger-type formulas.
//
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

#group _FoldingTetra3d
// Fold 1st half
uniform int Fold_1st_half; slider[0,1,10]
// Fold 2nd half
uniform int Fold_2nd_half; slider[0,1,10]
#group default

void mb3d_foldingtetra3d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Fold_1st_half == 0;
	bool t2 = Fold_2nd_half == 0;
	bool t3 = !t1 && t2;
	bool t4 = x + y <= 0.0;
	float t5 = t4 ? -y : x;
	bool t6 = t5 + z <= 0.0;
	float t7 = t6 ? -z : t5;
	float t8 = t1 ? x : t7;
	float t9 = t6 ? -t5 : z;
	float t10 = t4 ? -x : y;
	bool t11 = t9 + t10 <= 0.0;
	float t12 = t11 ? -t9 : t10;
	float t13 = t1 ? y : t12;
	bool t14 = t8 - t13 <= 0.0;
	float t15 = t14 ? t13 : t8;
	float t16 = t11 ? -t10 : t9;
	float t17 = t1 ? z : t16;
	bool t18 = t15 - t17 <= 0.0;
	float t19 = t14 ? t8 : t13;
	float t20 = t18 ? t15 : t17;
	bool t21 = (t1 || !t2) && !(t19 - t20 <= 0.0);
	x = t3 ? t7 : t18 ? t17 : t15;
	y = t3 ? t12 : t21 ? t19 : t20;
	z = t3 ? t16 : t21 ? t20 : t19;
}
