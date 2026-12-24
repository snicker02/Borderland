#donotrun
// SierpinskiFull
// M3Formulas/SierpinskiFull.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=0.2, DEOPTION=2, SIPOWER=2, RSTOP=1024
// Parameters
//   Double         Scale          default 2
//   Double         CScale X       default 1
//   Double         CScale Y       default 1
//   Double         CScale Z       default 1
//   3singleangles  Rotation1      default 0
//   3singleangles  Rotation2      default 0
//   Double         Edge1          default 0
//   Double         Edge2          default 0
//   Integer        Reversed fold  default 0
//
// A Sierpinski3 "clone" but with full tetrahedral symmetry planes.
//
// Difference is evident in all non-standard modes (example, if you change CScales or rotations).
//
// Also in combination with other formulas expect more symmetry.
//
// Very intriguing new mode is "reversed fold"! Quite different shapes are obtained.
// Ideas taken from original KIFS thread by Knighty.
// Bonus mode; Enable edges to get a "SierpHilbert" like fractal.
//
// Normal full tetra-fold;
//
//       if(x-y<0){x1=y;y=x;x=x1;}
//       if(x-z<0){x1=z;z=x;x=x1;}
//       if(y-z<0){y1=z;z=y;y=y1;}
//       if(x+y<0){x1=-y;y=-x;x=x1;}
//       if(x+z<0){x1=-z;z=-x;x=x1;}
//       if(y+z<0){y1=-z;z=-y;y=y1;}
//
// Reversed full tetra-fold;
//
//       if(x+y<0){x1=-y;y=-x;x=x1;}
//       if(x+z<0){x1=-z;z=-x;x=x1;}
//       if(y+z<0){y1=-z;z=-y;y=y1;}
//       if(x-y<0){x1=y;y=x;x=x1;}
//       if(x-z<0){x1=z;z=x;x=x1;}
//       if(y-z<0){y1=z;z=y;y=y1;}

#group SierpinskiFull
// Scale
uniform float Scale; slider[-4,2,4]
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
// Edge1
uniform float Edge1; slider[-2,0,2]
// Edge2
uniform float Edge2; slider[-2,0,2]
// Reversed fold
uniform int Reversed_fold; slider[0,0,10]
#group default

mat3 mb3d_sierpinskifull_m0;
mat3 mb3d_sierpinskifull_m1;

void mb3d_sierpinskifull_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Reversed_fold == 0;
	float t2 = x * mb3d_sierpinskifull_m0[2][0] + y * mb3d_sierpinskifull_m0[2][1] + z * mb3d_sierpinskifull_m0[2][2];
	float t3 = x * mb3d_sierpinskifull_m0[0][0] + y * mb3d_sierpinskifull_m0[0][1] + z * mb3d_sierpinskifull_m0[0][2];
	float t4 = x * mb3d_sierpinskifull_m0[1][0] + y * mb3d_sierpinskifull_m0[1][1] + z * mb3d_sierpinskifull_m0[1][2];
	bool t5 = t3 <= t4;
	float t6 = t5 ? t4 : t3;
	bool t7 = t2 <= t6;
	float t8 = t7 ? t2 : t6;
	float t9 = t5 ? t3 : t4;
	bool t10 = t8 <= t9;
	float t11 = t10 ? t8 : t9;
	float t12 = t7 ? t6 : t2;
	float t13 = -(t10 ? t9 : t8);
	bool t14 = t12 <= t13;
	float t15 = t14 ? t12 : t13;
	bool t16 = t11 <= t15;
	float t17 = t16 ? t15 : t11;
	float t18 = -(t14 ? t13 : t12);
	bool t19 = t17 <= t18;
	bool t20 = t4 <= -t3;
	float t21 = t20 ? t4 : -t3;
	bool t22 = t2 <= t21;
	float t23 = t22 ? t21 : t2;
	float t24 = -(t20 ? -t3 : t4);
	bool t25 = t23 <= t24;
	float t26 = t25 ? t24 : t23;
	float t27 = -(t25 ? t23 : t24);
	float t28 = -(t22 ? t2 : t21);
	bool t29 = t27 <= t28;
	float t30 = t29 ? t28 : t27;
	bool t31 = t26 <= t30;
	float t32 = t31 ? t26 : t30;
	float t33 = t29 ? t27 : t28;
	bool t34 = t32 <= t33;
	float t35 = t1 ? -(t19 ? t17 : t18) : t34 ? t33 : t32;
	float t36 = Edge2 <= 0.0 ? t35 : Edge2 - abs(Edge2 - t35);
	float t37 = t1 ? -(t16 ? t11 : t15) : t31 ? t30 : t26;
	float t38 = Edge1 <= 0.0 ? t37 : Edge1 - abs(Edge1 - t37);
	float t39 = t1 ? (t19 ? t18 : t17) : t34 ? t32 : t33;
	float t40 = Scale - 1.0;
	x = (t36 * mb3d_sierpinskifull_m1[0][0] + t38 * mb3d_sierpinskifull_m1[0][1] + t39 * mb3d_sierpinskifull_m1[0][2]) * Scale - t40 * CScale_X;
	y = (t36 * mb3d_sierpinskifull_m1[1][0] + t38 * mb3d_sierpinskifull_m1[1][1] + t39 * mb3d_sierpinskifull_m1[1][2]) * Scale - t40 * CScale_Y;
	z = (t36 * mb3d_sierpinskifull_m1[2][0] + t38 * mb3d_sierpinskifull_m1[2][1] + t39 * mb3d_sierpinskifull_m1[2][2]) * Scale - t40 * CScale_Z;
	w = w * Scale;
}

void mb3d_sierpinskifull_prepare() {
	mb3d_sierpinskifull_m0 = m3_rot3(Rotation1_X, Rotation1_Y, Rotation1_Z);
	mb3d_sierpinskifull_m1 = m3_rot3(Rotation2_X, Rotation2_Y, Rotation2_Z);
}
