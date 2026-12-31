# Art vault

Small pieces of math, one behavior per file. Read this list, then open only the 2 or 3 files you need.
See them all moving at `lab.html#vault`.

Each `.js` file adds functions to `window.VAULT`. Each `.glsl` file is a set of functions to paste above `main`.
A scene in `/art` names the files it needs, and `art/scenes.js` loads them when the reader is nearly there.

| File | What it makes |
| --- | --- |
| `noise.js` | Seeded random numbers and smooth noise. Several others need it. |
| `stage.js` | Puts a canvas on screen within the phone budget. Every moving piece uses it. |
| `shader.js` | Runs the `.glsl` files on one shared WebGL context, copied onto ordinary canvases. |
| **Growing things** | |
| `space-colonize.js` | Branches that search for light: vines, veins, roots |
| `l-system.js` | Ferns, bushes and lace from a one-line rule |
| `differential-growth.js` | Edges that buckle into ruffles and coral |
| `growth-rings.js` | Tree rings that can hold real dates |
| `phyllotaxis.js` | Sunflower seed heads and spiral arms |
| `reaction-diffusion.js` | Ink bleed, coral mazes, dividing spots |
| `voronoi-glass.js` | Cells: tissue, cracked glaze, leaded glass |
| **Circuits, waves and electrons** | |
| `circuit-route.js` | 45 degree traces, and the function that bends a vine into one |
| `orbital-lobes.js` | Electron petals as outlines |
| `orbital-contours.glsl` | Electron shells as flat steps or contour lines |
| `chladni.js` | Sand figures on a ringing plate; also depth charts |
| `harmonograph.js` | Pendulum loops and banknote rosettes |
| `clifford-dust.js` | Folded veils of dust from a chaotic map |
| **Flow and pattern** | |
| `curl-flow.js` | Lines that drift like smoke and keep an even gap |
| `domain-warp.glsl` | Marble, weather, wood grain |
| `truchet-weave.js` | Woven paths that turn from round to 45 degrees |
| `contour-march.js` | Contour lines from any field |
| **Print and paper** | |
| `hatch-strokes.js` | Pen hatching inside any outline |
| `hatch-dither.glsl` | Woodcut lines, swelling lines and dot screens |
| `ink-edge.js` | Hand-cut wobble and worn edges |
| `poisson-disc.js` | Evenly scattered dots: stipple, fog, stars, counting noise |
| `atkinson.js` | 1-bit dots for old photos, like an early Macintosh |
| `paper-grain.js` | One small repeating tile of paper |
| `scallop-cut.js` | The site's own cut paper: clouds, waves, leaves |
| `papercut-sdf.glsl` | Cut paper and melting shapes in a shader |
| **Solid forms and page furniture** | |
| `moon-raymarch.glsl` | A solid turning moon with phases and mist |
| `seismograph.js` | Trembling needle and brass ruler for dividers |
| `seal.js` | One seal for each ancestor, made from their number in the tree |
| `plate-frame.js` | Numbered plate frames, `PLATE IV — 1635` |

**Adding one:** keep it under 150 lines, draw nothing until asked, and copy the header style: tags, what it needs,
how to call it. Then add a row here and a demo in `lab/vault-demos.js`.

**Where these came from:** all were written for this project from published math, not copied from anyone's sketch.
Code on Shadertoy, CodePen and OpenProcessing belongs to its author. Shadertoy's default license forbids
commercial use and must be passed on, which does not suit an open template. Bring in the idea, or code whose
license allows reuse, with the author, link and license in the header.
