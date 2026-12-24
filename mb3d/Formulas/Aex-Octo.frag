#donotrun
// Aex-Octo
// M3Formulas/Aex-Octo.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DESCALE=1, SIPOWER=2
// Parameters
//   Double  XZ mul  default 1.25
//   Double  Sq mul  default 1
// Pops an empty x87 stack. Harmless on the CPU.
// Reads an empty x87 register. The CPU gives NaN there.
// Writes an empty x87 register
//
// Description:
// The "Octopus formula" kindly suggested to me by Aexion.
// Use in Julia mode!
//
// newx= XZmul *x*z + Cx;
// newy= Sqmul *(-x*x + z*z) + Cy;
// newz = y + Cz;

#group Aex-Octo
// XZ mul
uniform float XZ_mul; slider[-2.5,1.25,2.5]
// Sq mul
uniform float Sq_mul; slider[-2,1,2]
#group default

void mb3d_aex_octo_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	x = x0 * z * XZ_mul + it.J1;
	y = (z * z - x0 * x0) * Sq_mul + it.J2;
	z = y0 + it.J3;
}
