#donotrun
// _conj2D
// M3Formulas/_conj2D.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
//
// Description:
//
// Complex conjugate function
// The simplest function ever... Normal complex conjugation - affects only y!
// Warning: This function in most cases simply screws up the fractal. Transforms a Mandelbrot set in a tricorn.
// Formula by Luca GN 2011
//
// conj(S) = (x,-y,z,w)

#group _conj2D
#group default

void mb3d_conj2d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	y = -y;
}
