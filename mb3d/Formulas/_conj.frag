#donotrun
// _conj
// M3Formulas/_conj.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
//
// Description:
//
// Complex conjugate function
// The simplest function ever... 3D only conjugation
// Warning: This function in most cases simply screws up the fractal. Transforms a Mandelbrot set in a tricorn.
// Formula by Luca GN 2011
//
// conj(S) = (x,-y,-z,w)

#group _conj
#group default

void mb3d_conj_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	y = -y;
	z = -z;
}
