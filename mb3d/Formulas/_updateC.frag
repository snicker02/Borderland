#donotrun
// _updateC
// M3Formulas/_updateC.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  xyz mul    default 1
//   Double  C-xyz mul  default 0
//
// Description:
//
// Moves x, y, z values to Cx, Cy, Cz or linear-combines C and xyz values, like this
//
// Cx = 1*x + .5*Cx (Spider's variation)
// Use as an iterated transform to see Spider version of Mandelbulb (if Integer Power
// is the first formula, or any other you like). Spider works in Julia mode too.
//
// Another usage of this is a pretransform.
// This allows you to calculate any Mandelbrot-like set in warped coordinates.
// Remember that all transforms MUST be used as pretransforms, put this AFTER all of them,
// then put the set (or the sets). Check repeat from here in the first M-set.

#group _updateC
// xyz mul
uniform float xyz_mul; slider[-2,1,2]
// C-xyz mul
uniform float C_xyz_mul; slider[-2,0,2]
#group default

void mb3d_updatec_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	it.J1 = x * xyz_mul + it.J1 * C_xyz_mul;
	it.J2 = y * xyz_mul + it.J2 * C_xyz_mul;
	it.J3 = z * xyz_mul + it.J3 * C_xyz_mul;
}
