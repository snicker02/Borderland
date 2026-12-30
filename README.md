# Borderland v1.8.1

**Live:** https://snicker02.github.io/Borderland/

Fractals whose formula changes with **where you are**. Give up to four Mandelbulb3D formulas their own territory of space and explore what grows along the borders between them. A normal hybrid switches formulas from one iteration to the next, so it is the same mix everywhere. Here each point runs the blend that belongs to its place, and the border grows shapes that neither formula makes alone.

100 formulas and 110 transforms from Mandelbulb3D are included, plus the Jesúsbrot, the Bristorbrot and their two cubes. Plain WebGL1 and ES modules: no dependencies, no build step.

## Using it

The app opens in **Simple**: presets as pictures, *More like this*, *Evolve*, *Surprise me*, *Photo* and *Save*. **Full** shows everything:

- **Territories & Borders**: how many territories (1–4), how space is divided, and what the border does.
  - *Territory Map*: Seeds (cells around points), Shells (core to crust), Layers, Gyroid marbling, or Rings. The last four can repeat.
  - *Border Width* and *Border Warp* set how wide and how wavy the border is.
  - *Inside the Border*: **Blend** melts the formulas together; **Strata** has them take turns, iteration by iteration.
  - *Fractals Sit on Their Seeds*: 0 keeps every fractal centred on the same point, 1 centres each on its own seed.
  - *Border Accuracy*: raise it if a border shows holes or cuts, lower it for speed.
  - *Bounding Radius*: nothing is drawn beyond it. 0 turns it off.
- **Territory A–D**: the formula with its own settings, the seed position (or drag the lettered dot in the view), reach, size, and a transform that runs before the formula.
- **Border Transform**: a gnarl, inversion or fold that acts only inside the borders.
- **Breeding**: keep fractals you like as parents, then breed them. A child takes whole territories from two parents, plus the layout, border and colours of one or the other. Empty and dusty children are skipped.

**If it is slow:** *Quality & Output → Lower Detail While Moving* (on by default) keeps dragging smooth. Then turn off *Soft Shadows*, lower *Live Render Scale*, or use fewer territories.

Territory colouring (*Color & Lens → Color Source*) tints each territory. *Materials → Assign Slots By → Territory* gives each its own material.

Path tracing, lights, materials, animation, MP4 / WebM video, project files and discovery strings come from the shared [Organon](https://github.com/snicker02/Organon) engine.

## Photo

Press **Photo** under the picture. It moves in on part of the fractal, lights it from the side, focuses, sets the exposure and puts a soft backdrop behind it in colors that suit the gradient. The picture clears up while you hold still.

- **Double-click** (double-tap on a phone) what should be sharp. The focus stays on it as you turn.
- Photo stays on when you pick another preset, Evolve or press Surprise me. Press it again to put your earlier view and look back.
- **Full → Render Mode → Photo Look** has the settings: light through thin parts and how deep it reaches, fine surface grain, wet sheen, background lights and colors, and film grain. Lens blur is *Color & Lens → Depth Focus*, and brightness is *Exposure*.
- Photo turns off materials, the ground and Lights 2 and 3. You can turn them back on, but with materials or a ground, light no longer passes through thin parts and the surface grain and sheen are skipped.

## Lights

Press **Lights** in the top bar. Every light gets a handle in the view:

- **Drag** it: the light follows the surface under the pointer. *Light Distance from Surface* (Atmosphere & Light) sets how far off it stays.
- **Shift + drag** keeps its distance from the camera. The **wheel** over a handle moves it nearer or further.
- **+ Light 2** or **+ Light 3**, then a click on the picture, adds a light there. The swatches set the colours, ✕ turns a light off.
- A light outside the view waits at the edge with a dashed outline: drag it in.

## Run

ES modules need a local server:

```
python3 -m http.server 8000
```

`core/` is a copy of Organon with the changes marked 1.9.0 to 1.13.0 (`lean: true` in `formula/index.js` turns them on). Until those are in the Organon repo, keep this copy: an older engine as a submodule runs, but slowly.

## How it works

For a point *p*, each territory has a weight wᵢ(p). Outside the borders one weight is 1 and only that formula runs.

```
z'  = Σ wᵢ · sᵢ·fᵢ(z / sᵢ)          sᵢ brings every formula to about the same size
M'  = Σ wᵢ · Jᵢ·M + Σ (zᵢ − z')⊗∇wᵢ     inside a border: M = dz/dp, Jᵢ = the step's 3×3 derivative
```

Inside a **Blend** border the full 3×3 derivative M is carried along, including how the weights change from place to place, and its largest stretch gives the distance. A simple bound there compounds at every iteration until rays stop on a shell that does not exist. Outside a border, steps are also capped by the distance to the nearest border, because it has geometry the local formula knows nothing about. Formulas with an analytic derivative in MB3D use it. For the rest, the local stretch is the largest singular value of a finite-difference Jacobian of that single step. In **Strata** mode the formula order flips at thin walls in space, each with different geometry behind it, so a step never passes the nearest wall, and never goes further than the weights can be trusted to stay as they are.

**Cuts.** If a distance estimate is too long, rays jump through the surface: patches vanish, and the holes slide as you turn. Three things prevent that: a measured safe step for each formula and transform (`SAFE` in `formula/names.js`), the wall limit above, and *Iteration → Prevent Cuts in Surfaces*, which fires test rays through your scene in the background, compares them with very fine ones and shortens the steps if needed (`formula/guard.js`). A ray that lands inside a surface also searches back to the exact point where it entered. If a cut still shows, lower *Step Factor*.

## Tests

```
node tests/run.mjs          # logic, every formula and transform on the CPU, breeding, ray overshoot
python3 tests/browser.py    # every shader compiled in Chrome and compared with the CPU version
```

`tools/mb3d-convert.mjs` regenerates `formula/mb3d-lib.js` from the MB3D folder of Nightkite-Frags. Formulas that need WebGL2 integer operations are not included. The conversion is checked against the GLSL sources, not against Mandelbulb3D renders.

## Credits

- **Mandelbulb3D** by Jesse, and its formula authors, among them Luca GN (DarkBeam), Matthew Benesi, Bethchen, Kali, Knighty, Msltoe, Inigo Quilez, Tom Lowe, Aexion and Trafassel. Each formula's credits and notes are at the top of its file in `mb3d/Formulas/`. Current sources: [thargor6/mb3d](https://github.com/thargor6/mb3d).
- **TheArchCoder**, who decompiled the formulas and converted them to GLSL: [Nightkite-Frags](https://github.com/thearchcoder/Nightkite-Frags).
- **Jesúsbrot** family: Alejandro Jesús Bermejo Valdés, [arXiv:2610.12483](https://arxiv.org/abs/2610.12483). **Bristorbrot**: Doug Bristor, 1995. Rules after his [jesusbrot](https://github.com/dougbristor/jesusbrot) code.

- **Krzysztof Marczak** and contributors for [Mandelbulber](https://github.com/buddhi1980/mandelbulber2): Organon, the engine Borderland runs on, follows Mandelbulber in several places, such as its `.fract` import, rotation order and fold colouring.

## Changelog

- **1.8.1** — Credits now also name **Krzysztof Marczak**, the author of [Mandelbulber](https://github.com/buddhi1980/mandelbulber2), in the app and in this README.
- **1.8.0** — Four new formulas from outside Mandelbulb3D: the three-sided **Jesúsbrot**, the **Bristorbrot** and a cube of each. A dial morphs them, Julia mode works on all four, and two new presets show them off.
- **1.7.0** — New **Photo** button: turns any fractal into a close-up photograph, with real lens blur, light glowing through thin parts and soft lights in the background. Press it again to go back to the normal view. Your existing scenes and presets look the same.
- **1.6.0** — More Mandelbulb3D: 5 new formulas, Amazing Surf among them, and 33 new transforms, such as Kamtor, Möbius and Benesi's polygon and polyhedron shapes. Three new presets show them off. Scenes and links you saved still open the same.
- **1.5.0** — Place the lights with the mouse: press **Lights** in the top bar, then drag a light over the fractal, or add Light 2 and 3 with a click where you want them. Scenes with extra lights also render and path-trace much faster.
- **1.4.4** — Path-traced exports are much faster, and a new scene starts tracing in seconds instead of nearly half a minute. Exports now show the time left.
- **1.4.3** — Fix: surfaces stay solid with strong warps and on the gyroid map, without shredded patches, rings or thin false sheets along the borders. Step Factor now stops at 1, because higher values cut holes, and changing it no longer darkens the picture.
- **1.4.2** — Fix: blended borders with a bulb no longer turn into rods and slabs with sliced-off ends, and Strata scenes no longer lose surfaces on other territory maps. Presets with a bulb or box next to another formula look smoother and more solid.
- **1.4.1** — Fix: saving a path-traced image no longer freezes the browser or turns the view dark. Offline video and frame renders get the same fix.
- **1.4.0** — Fix: blended borders now show their real surface instead of a false shell covered in lines and shreds, most visible in Cracked Geode. Presets with blended borders look different and more detailed; those frames take longer to render.
- **1.3.0** — Fix: patches of a surface no longer vanish and slide around as you turn the view, above all in Strata mode.
- **1.2.0** — Opens and switches formulas far faster on Windows: building a new combination takes about a second instead of 20 or more.
- **1.1.0** — Much faster: the view stays smooth while you drag and sharpens when you stop, and full-quality frames take about half the time.
- **1.0.0** — First release: give up to four Mandelbulb3D formulas their own territory and explore what grows along the borders, with 95 formulas, 77 transforms, draggable seeds and breeding.

## License

The app is MIT, © 2026 Brad Stefanov (snicker02): see [LICENSE](LICENSE). The converted formulas (`mb3d/` and `formula/mb3d-lib.js`) are under the GNU LGPL 2.1: see [mb3d/LICENSE.txt](mb3d/LICENSE.txt). The rules in `formula/brot-lib.js` are after Doug Bristor's code, MIT: see [LICENSE-jesusbrot.txt](LICENSE-jesusbrot.txt).

Created with help from Claude AI.
