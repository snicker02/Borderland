#donotrun
// JIT_EM_N_Domofractal
// EM_JIT_M3Formulas/JIT_EM_N_Domofractal.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs, 4 of 4 branches hit
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=0.5, SIPOW=2, VERSION=9
// Parameters
//   Double  AdditionX  default 0
//   Double  AdditionY  default 0
//   Double  AdditionZ  default 0
//   Double  DomoXY     default 0.5
//   Double  DomoXZ     default 0
//   Double  DomoYZ     default 0
//   Double  FoldX      default 0
//   Double  FoldY      default 0
//   Double  FoldZ      default 1
//   Double  Scale      default 3
//   Double  Thickness  default 0
//   Double  vMengerX   default 1
//   Double  vMengerY   default 1
//   Double  vMengerZ   default 0.5
//
// Formula version 1.3
//
// House creator based on folds and Menger Cube
// (Luca GN formula MengerSmt code).
//
// It can generate tower, a 5 - storey block house, a block of 5 houses, rectangle based Menger / JCube like, pure Menger Cube and everything in between.
//
// For more including about variables see the description.
//
// * * *
// By Edgar Malinovsky

#group JIT_EM_N_Domofractal
// AdditionX
uniform float AdditionX; slider[-2,0,2]
// AdditionY
uniform float AdditionY; slider[-2,0,2]
// AdditionZ
uniform float AdditionZ; slider[-2,0,2]
// DomoXY
uniform float DomoXY; slider[-2,0.5,2]
// DomoXZ
uniform float DomoXZ; slider[-2,0,2]
// DomoYZ
uniform float DomoYZ; slider[-2,0,2]
// FoldX
uniform float FoldX; slider[-2,0,2]
// FoldY
uniform float FoldY; slider[-2,0,2]
// FoldZ
uniform float FoldZ; slider[-2,1,2]
// Scale
uniform float Scale; slider[-6,3,6]
// Thickness
uniform float Thickness; slider[-2,0,2]
// vMengerX
uniform float vMengerX; slider[-2,1,2]
// vMengerY
uniform float vMengerY; slider[-2,1,2]
// vMengerZ
uniform float vMengerZ; slider[-2,0.5,2]
#group default

void mb3d_jit_em_n_domofractal_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float scale1, scale2, t, radius;
	x = x + abs(x - FoldX) - abs(x + FoldX);
	y = y + abs(y - FoldY) - abs(y + FoldY);
	z = z + abs(z - FoldZ) - abs(z + FoldZ);
	x = x + abs(x - FoldX) - abs(x + FoldX);
	y = y + abs(y - FoldY) - abs(y + FoldY);
	z = z + abs(z - FoldZ) - abs(z + FoldZ);
	x = abs(x + AdditionX);
	y = abs(y + AdditionY);
	z = abs(z + AdditionZ);
	scale1 = Scale - 1.0;
	scale2 = scale1 / Scale;
	t = x - y;
	t = 0.5 * (t - abs(t + DomoXY));
	x = x - t;
	y = y + t;
	t = x - z;
	t = 0.5 * (t - abs(t + DomoXZ));
	x = x - t;
	z = z + t;
	t = y - z;
	t = 0.5 * (t - abs(t + DomoYZ));
	y = y - t;
	z = z + t;
	z = z - vMengerZ * scale2;
	z = -abs(z);
	z = z + vMengerZ * scale2;
	x = Scale * x - vMengerX * scale1;
	y = Scale * y - vMengerY * scale1;
	z = Scale * z;
	if (Thickness != 0.0) {
		radius = sqrt(x * x + y * y + z * z);
		x = x - Thickness * x / radius;
		y = y - Thickness * y / radius;
		z = z - Thickness * z / radius;
	}
}
