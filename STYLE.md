# Style: the laws of physics

Every new visual obeys these, however strange its math. The values come from the live site.

## Ink and paper
- Inks: night `#141a44`, red `#d7371f`, gold `#f3bd4b`, sea `#0d4a69`. At most three of them in one piece.
- Paper: moon cream `#f6edcf` for the Mooney side, day blue `#6fbfea` for the Cloud side. White only on cloud pieces.
- On dark paper, the moon cream becomes the ink. Red marks the one thing to look at. Gold is brass, stars and dates.
- In-between tones come from hatching, dots or a second sheet of paper. No gradients, blur, glow or see-through haze.

## Light and hand
- One light, from the upper left. Shade and paper shadows fall to the lower right, 2 to 4 px, with hard edges.
- Edges look cut or carved: wobble up to 2 px. Lines are 1 to 3 px, with round ends.
- Paper grain is 4% or less, baked into one small tile at load.
- Off-kilter on purpose: tilt pictures and stamps up to 2 degrees. Text, columns, dates and type sizes never drift.

## Each era has its own grammar
| Section | Marks |
| --- | --- |
| Crossing, 1630s | storm waves, burin lines, depth soundings |
| Massachusetts, 1660 to 1675 | tense branching strokes, woodcut black |
| Pennsylvania, 1727 | wood grain, tree rings, seed heads |
| Revolution, 1775 | broadside print, worn edges, dry brush |
| 1800s and 1900s | crosshairs, rulers, contour plates, circuits |
| Moon and cloud | cut paper, orbits, stars |

## Phone budget
- One full-width shader on screen at a time, or up to three small canvases. One WebGL context for the page.
- Pixel density capped at 1.5, about 30 frames a second, stopped when off screen. `art-vault/stage.js` does all of this.
- No libraries on the live site. A finished piece is one file in `/art`, about 100 lines and under 8 KB, loaded when the reader is nearly there.
- Use `moves:false` for a drawing that only follows the scroll. It costs nothing while the page is still.
- SVG filters only on things that never move.

## Reading comes first
- Decoration has `pointer-events: none` and `aria-hidden="true"`. A swipe always scrolls.
- Nothing moves behind or within 18 px of a paragraph. Body text is at least 16 px and keeps strong contrast.
- Every drawing of something nobody recorded says so in its caption.
- With reduced motion on, show one finished still frame that looks complete. Family facts never depend on the art.
