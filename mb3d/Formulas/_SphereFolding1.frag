#donotrun
// _SphereFolding1
// M3Formulas/_SphereFolding1.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Folding  R fold  default 2

#group _SphereFolding1
// R fold
uniform float R_fold; slider[-4,2,4]
#group default

void mb3d_spherefolding1_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = R_fold <= it.Rout;
	bool t2 = !t1 && (-R_fold) <= it.Rout;
	float t3 = (t1 ? (2.0 * R_fold) - it.Rout : (-2.0 * R_fold) - it.Rout) / it.Rout;
	x = t2 ? x : x * t3;
	y = t2 ? y : y * t3;
	z = t2 ? z : z * t3;
}
