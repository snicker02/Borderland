#donotrun
// _YplusSinZ2
// M3Formulas/_YplusSinZ2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  h (phase)  default 3
//   Double  k (ampli)  default 1
// Constants: double const0 = 2, double const1 = 0.5
//
// Description:
//
// A groovy waveform function that distorts nicely your fractal;
// y = y + 0.5 ( 2 - k + k cos ( pi h z ) ) sin z
//
// h = 0 or h = 0 will revert you to the default yplusSinZ.

#group _YplusSinZ2
// h (phase)
uniform float h_phase; slider[-6,3,6]
// k (ampli)
uniform float k_ampli; slider[-2,1,2]
#group default

const float mb3d_yplussinz2_PI = 3.141592653589793;

void mb3d_yplussinz2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	y = 0.5 * (cos(mb3d_yplussinz2_PI * (z * h_phase)) * k_ampli - k_ampli + 2.0) * sin(z) + y;
}
