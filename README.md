# Fish game

Guide the fish into bubbles to score points. Click or tap a destination, or hold and drag to change it. Use the **Sound** button to turn bubble effects on or off.

## Run locally

Use Node.js 20.19+ on the 20.x line, or Node.js 22.12 or newer.

- `npm ci` installs the locked dependencies.
- `npm run dev` starts Vite's development server at http://localhost:5173.
- `npm test` runs the game logic tests.
- `npm run build` creates the production build in `dist/`.
- `npm run preview` serves the production build locally at http://localhost:4173.

To deploy to GitHub Pages, publish the contents of `dist/` to the Pages publishing branch. The build uses relative asset URLs so it works under `/canvas-game/`.
