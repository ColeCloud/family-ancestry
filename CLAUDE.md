# Family ancestry site

A one-page family tree, made as art and read mostly on phones. `main` is live at
https://colecloud.github.io/family-ancestry/. There is no build step and there are no libraries.

- `index.html`: the stories, the layout, and the code that places names and answers taps
- `art/`: one small file per drawing. To redraw something, change only its file
- `STYLE.md`: inks, light, eras and the phone budget. Read it before drawing anything
- `art-vault/README.md`: the list of math snippets. Read the list, then open only the 2 or 3 files you need
- `lab.html` and `lab/sketches/`: the sketchbook, which is disposable

## When someone asks for ideas
1. Make 6 to 10 sketches in `lab/sketches/`, each under 80 lines and each mixing 2 or 3 vault snippets in a different way.
   List them as a round in `ROUNDS` in `lab.html`. Do not touch the live page.
2. Look at them: `node tools/shoot.js lab.html`, then open the pictures in `shots/`. Fix what looks wrong first.
3. When a sketch wins, rewrite it as one file in `art/` with the vault lines it uses copied in, and run it through
   the `stage` function from `art-vault/stage.js`. Then delete that round's sketches.

## When someone pastes a name like `#hero-moon → art/moon.js`
They tapped it with `?inspect` on the address. Change that file only.

## Before handing back a change to the live page
- `node tools/shoot.js` and look at every picture. It also reports errors and sideways scrolling.
- `node tools/shoot.js index.html --against main` if the page is meant to look the same.
- Never change a name, date or story as part of an art change.
