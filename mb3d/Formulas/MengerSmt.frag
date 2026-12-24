#donotrun
// MengerSmt
// M3Formulas/MengerSmt.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=0.2, DEOPTION=2, RSTOP=1024
// Parameters
//   Double         Scale            default 3
//   Double         CScale X         default 1
//   Double         CScale Y         default 1
//   Double         CScale Z         default 0.5
//   3singleangles  Rotation         default 0
//   Double         LSmoothing (+-)  default 0.005
//   Double         ESmoothing (+-)  default 0.005
// Constants: double const0 = 0.5
//
// Description:
//
// A 3d menger sponge with rounded edges and organic look.
// Downsides; details get (very!) quickly lost.
// edit 27 october; added a different smoothing type
// (visible when smoothing is less than 0) and differentiated
// edge smoothing from linear (lots of effects possible now!).
// Luca GN 2015
//
// -------------------
//
// procedure MengerIFSsmooth(var x, y, z, w: Double; PIteration3D: TPIteration3D);
// var
//   t: Double;
//   sc, sc1, sc2: Double;
//   Cx, Cy, Cz: Double;
//   s: Double;
//
// begin
//   sc := 3.0;
//   sc1 := sc-1.0;
//   sc2 := sc1/sc;
//   Cx := 1.0; Cy := 1.0; Cz := 0.5;
//   t := 9999999.0;
//   s := 0.005;
//
//   x := sqrt(x*x+s); y := sqrt(y*y+s); z := sqrt(z*z+s);
//
//   t:=x-y; t:= 0.5*(t-sqrt(t*t+s));
//   x:=x-t; y:= y+t;
//
//   t:=x-z; t:= 0.5*(t-sqrt(t*t+s));
//   x:=x-t; z:= z+t;
//
//   t:=y-z; t:= 0.5*(t-sqrt(t*t+s));
//   y:=y-t; z:= z+t;
//
//   z := z - Cz*sc2;
//   z := - sqrt(z*z+s);
//   z := z + Cz*sc2;
//
//   x := sc*x-Cx*sc1;
//   y := sc*y-Cy*sc1;
//   z := sc*z;
//   w := sc*w;
// end;

#group MengerSmt
// Scale
uniform float Scale; slider[-6,3,6]
// CScale X
uniform float CScale_X; slider[-2,1,2]
// CScale Y
uniform float CScale_Y; slider[-2,1,2]
// CScale Z
uniform float CScale_Z; slider[-2,0.5,2]
// Rotation X
uniform float Rotation_X; slider[-180,0,180]
// Rotation Y
uniform float Rotation_Y; slider[-180,0,180]
// Rotation Z
uniform float Rotation_Z; slider[-180,0,180]
// LSmoothing (+-)
uniform float LSmoothing; slider[-2,0.005,2]
// ESmoothing (+-)
uniform float ESmoothing; slider[-2,0.005,2]
#group default

mat3 mb3d_mengersmt_m0;

void mb3d_mengersmt_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = ESmoothing < 0.0;
	bool t2 = LSmoothing < 0.0;
	float t3 = abs(x) * abs(x);
	float t4 = t2 ? abs(x) * t3 / (t3 + abs(LSmoothing)) : sqrt(x * x + abs(LSmoothing));
	float t5 = abs(y) * abs(y);
	float t6 = t2 ? abs(y) * t5 / (t5 + abs(LSmoothing)) : sqrt(y * y + abs(LSmoothing));
	float t7 = t4 - t6;
	float t8 = abs(t7) * abs(t7);
	float t9 = 0.5 * (t7 - abs(t7) * t8 / (t8 + abs(ESmoothing)));
	float t10 = t4 - t9;
	float t11 = abs(z) * abs(z);
	float t12 = t2 ? abs(z) * t11 / (t11 + abs(LSmoothing)) : sqrt(z * z + abs(LSmoothing));
	float t13 = t10 - t12;
	float t14 = abs(t13) * abs(t13);
	float t15 = 0.5 * (t13 - abs(t13) * t14 / (t14 + abs(ESmoothing)));
	float t16 = 0.5 * (t7 - sqrt(t7 * t7 + abs(ESmoothing)));
	float t17 = t4 - t16;
	float t18 = t17 - t12;
	float t19 = 0.5 * (t18 - sqrt(t18 * t18 + abs(ESmoothing)));
	float t20 = t1 ? t10 - t15 : t17 - t19;
	float t21 = t6 + t9;
	float t22 = t12 + t15;
	float t23 = t21 - t22;
	float t24 = abs(t23) * abs(t23);
	float t25 = 0.5 * (t23 - abs(t23) * t24 / (t24 + abs(ESmoothing)));
	float t26 = t6 + t16;
	float t27 = t12 + t19;
	float t28 = t26 - t27;
	float t29 = 0.5 * (t28 - sqrt(t28 * t28 + abs(ESmoothing)));
	float t30 = t1 ? t21 - t25 : t26 - t29;
	float t31 = t1 ? t22 + t25 : t27 + t29;
	float t32 = Scale - 1.0;
	float t33 = t32 / Scale * CScale_Z;
	float t34 = t20 * mb3d_mengersmt_m0[2][0] + t30 * mb3d_mengersmt_m0[2][1] + t31 * mb3d_mengersmt_m0[2][2] - t33;
	float t35 = abs(t34) * abs(t34);
	x = (t20 * mb3d_mengersmt_m0[0][0] + t30 * mb3d_mengersmt_m0[0][1] + t31 * mb3d_mengersmt_m0[0][2]) * Scale - t32 * CScale_X;
	y = (t20 * mb3d_mengersmt_m0[1][0] + t30 * mb3d_mengersmt_m0[1][1] + t31 * mb3d_mengersmt_m0[1][2]) * Scale - t32 * CScale_Y;
	z = (t33 - (t2 ? abs(t34) * t35 / (t35 + abs(LSmoothing)) : sqrt(t34 * t34 + abs(LSmoothing)))) * Scale;
	w = w * Scale;
}

void mb3d_mengersmt_prepare() {
	mb3d_mengersmt_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
