#donotrun
// _CelticMode
// M3Formulas/_CelticMode.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Good rune     default -1
//   Double  Evil rune     default 0
//   Double  Mystic rune   default 0
//   Double  Heretic rune  default 0
//
// Description:
//
// This effect works at best with every formula that at z=0 show a Mandelbrot set, and if it's at power 2.
// The M-set must be correctly oriented; I taken "Integer power" as reference.
// Most formulas have this orientation. This works perfectly with 4-D formulas as well!
// Too bad, KaliLinComb and Riemann have non-standard orientation and they will not work.
// Put this effect AFTER that formula. If done correctly, you should see a 3D Celtic set!
// You can easily obtain the "Druid set". Follow these instructions
//
// DRUID MODE 1 (normal)
// Formula1 = Int power or whatever you like, itercount = 1
// Formula2 = This transformation, itercount = 1
// Formula3 = Same as formula 1.
// DRUID MODE 1 (alternate)
// Formula1 = Int power or whatever you like, itercount = 2
// Formula2 = This transformation, itercount = 1.
//
// If you increase the power, you get higher order celtic sets, less recognizable but also interesting.
// Julia sets are also very promising. Cut also at z=0 to see very interesting things...
//
// Celtic formula was invented by Paul Carlson.
//
// Formula:
// x' = abs(x+Cx*G)-Cx*G + x*E
// if M>0
// z' = abs(z+Cz*M)-Cz*H
// endif
//
// Unlike UF Celtic set, this set is "conservative" (preserves orientation of the fractal) - so is also perfect for hybrids

#group _CelticMode
// Good rune
uniform float Good_rune; slider[-2,-1,2]
// Evil rune
uniform float Evil_rune; slider[-2,0,2]
// Mystic rune
uniform float Mystic_rune; slider[-2,0,2]
// Heretic rune
uniform float Heretic_rune; slider[-2,0,2]
#group default

void mb3d_celticmode_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = it.J1 * Good_rune;
	x = abs(x + t1) - t1 + x * Evil_rune;
	z = Mystic_rune == 0.0 ? z : abs(z + it.J3 * Mystic_rune) - it.J3 * Heretic_rune;
}
