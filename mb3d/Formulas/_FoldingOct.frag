#donotrun
// _FoldingOct
// M3Formulas/_FoldingOct.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1, SIPOWER=2

#group _FoldingOct
#group default

void mb3d_foldingoct_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = abs(y) < abs(x);
	float t2 = t1 ? abs(x) : abs(y);
	bool t3 = abs(z) < t2;
	float t4 = t3 ? abs(z) : t2;
	float t5 = t1 ? abs(y) : abs(x);
	bool t6 = t4 < t5;
	x = t3 ? t2 : abs(z);
	y = t6 ? t5 : t4;
	z = t6 ? t4 : t5;
}
