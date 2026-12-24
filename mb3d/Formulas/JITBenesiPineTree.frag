#donotrun
// JITBenesiPineTree
// M3Formulas/JITBenesiPineTree.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=1, SIPOW=2, VERSION=9
// Parameters
//   Double  Offset  default 2
//   Double  Scale   default 2
// Constants: double sqrt_1_2 = 0.707106781186548, double sqrt_1_3 = 0.577350269189626, double sqrt_2_3 = 0.816496580927726
//
// Description:

#group JITBenesiPineTree
// Offset
uniform float Offset; slider[-4,2,4]
// Scale
uniform float Scale; slider[-4,2,4]
#group default

const float mb3d_jitbenesipinetree_sqrt_1_2 = 0.707106781186548;
const float mb3d_jitbenesipinetree_sqrt_1_3 = 0.577350269189626;
const float mb3d_jitbenesipinetree_sqrt_2_3 = 0.816496580927726;

void mb3d_jitbenesipinetree_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float temp_x, temp, new_x, new_y, new_z, x_temp, y_temp, z_temp;
	temp_x = x * mb3d_jitbenesipinetree_sqrt_2_3 - z * mb3d_jitbenesipinetree_sqrt_1_3;
	new_z = x * mb3d_jitbenesipinetree_sqrt_1_3 + z * mb3d_jitbenesipinetree_sqrt_2_3;
	new_x = (temp_x - y) * mb3d_jitbenesipinetree_sqrt_1_2;
	new_y = (temp_x + y) * mb3d_jitbenesipinetree_sqrt_1_2;
	new_x = abs(new_x);
	new_y = abs(new_y);
	new_z = abs(new_z);
	temp_x = (new_x + new_y) * mb3d_jitbenesipinetree_sqrt_1_2;
	new_y = (-new_x + new_y) * mb3d_jitbenesipinetree_sqrt_1_2;
	new_x = temp_x * mb3d_jitbenesipinetree_sqrt_2_3 + new_z * mb3d_jitbenesipinetree_sqrt_1_3;
	new_z = -temp_x * mb3d_jitbenesipinetree_sqrt_1_3 + new_z * mb3d_jitbenesipinetree_sqrt_2_3;
	x = Scale * new_x - Offset;
	y = Scale * new_y;
	z = Scale * new_z;
	x_temp = x * x;
	y_temp = y * y;
	z_temp = z * z;
	temp = (x + x) / sqrt(y_temp + z_temp);
	new_x = x_temp - y_temp - z_temp;
	new_z = temp * (y_temp - z_temp);
	new_y = temp * 2.0 * y * z;
	x = new_x + it.J1;
	y = new_y;
	z = new_z;
}
