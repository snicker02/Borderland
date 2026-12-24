#donotrun
// _scaleC
// M3Formulas/_scaleC.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  ScaleCx  default 1
//   Double  ScaleCy  default 1
//   Double  ScaleCz  default 1
//
// A pretransform to scale C components.

#group _scaleC
// ScaleCx
uniform float ScaleCx; slider[-2,1,2]
// ScaleCy
uniform float ScaleCy; slider[-2,1,2]
// ScaleCz
uniform float ScaleCz; slider[-2,1,2]
#group default

void mb3d_scalec_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	it.J1 = it.J1 * ScaleCx;
	it.J2 = it.J2 * ScaleCy;
	it.J3 = it.J3 * ScaleCz;
}
