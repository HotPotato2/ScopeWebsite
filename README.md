# Oscilloscope Portfolio — first prototype

A Vite + React + React Three Fiber prototype for an engineering portfolio displayed as a real HTML interface on a 3D digital oscilloscope.

## What works in this prototype

- 3D oscilloscope scene on a black studio-style background.
- Drag to rotate around the instrument.
- Scroll to zoom.
- **Focus Screen** smoothly moves the camera to the screen-facing view.
- **Reset View** returns to the starting three-quarter view.
- A small scrollable portfolio UI is positioned in 3D on the screen.
- A built-in demo oscilloscope is included so the app runs before the Fusion model is added.
- An OBJ + MTL loader is included for the Fusion export.

## 1. Install the tools

Install Node.js (LTS) from https://nodejs.org/ and install VS Code from https://code.visualstudio.com/.

## 2. Run the project on Windows

1. Extract this ZIP somewhere easy to find, such as `Documents`.
2. Open the extracted `oscilloscope-portfolio-prototype` folder in VS Code.
3. In VS Code, choose **Terminal → New Terminal**.
4. Run:

   ```powershell
   npm install
   npm run dev
   ```

5. Vite will print a local address, usually `http://localhost:5173/`. Ctrl+click it or paste it into Chrome.
6. Keep the terminal running while you use the local website. Stop it with `Ctrl+C`.

The built-in demo scope should appear. Drag the background/model to rotate and scroll to zoom. Use **FOCUS SCREEN** and **RESET VIEW** at the top right.

## 3. Put your Fusion export into the project

The exported CAD files were not attached with the request, so this project starts with its built-in demo model.

Copy the Fusion export files into:

```text
public/models/scope/
```

You can keep the original Fusion filenames. Open `src/config.js` and update `MODEL_FILES` so the two paths match your filenames, for example:

```js
export const MODEL_FILES = {
  obj: '/models/scope/MyScope.obj',
  mtl: '/models/scope/MyScope.mtl',
};
```

If you prefer to rename them to `oscilloscope.obj` and `oscilloscope.mtl`, also open the `.obj` file in a text editor and make sure its `mtllib` line names `oscilloscope.mtl`. If Fusion exported texture images, copy those into the same folder too, preserving the file names referenced inside the `.mtl` file. The `.obj` and `.mtl` must be together.

Then open `src/config.js` and change:

```js
export const MODEL_SOURCE = 'demo';
```

to:

```js
export const MODEL_SOURCE = 'obj';
```

Save. Vite should reload the page and attempt to show your Fusion model.

### If Fusion exported OBJ but no MTL

Tell me or attach the export files. The current imported-model path expects both OBJ and MTL. We can switch to a geometry-only loader and assign web materials in code instead.

## 4. Align the model and screen

Fusion exports can use a different up axis, front direction, and origin than the demo model. All the alignment settings are in one file:

`src/config.js`

### Model orientation

```js
export const MODEL_ROTATION_DEGREES = [0, 0, 0];
```

If the instrument is on its side, try changing one angle at a time, for example `[90, 0, 0]` or `[-90, 0, 0]`. Save and inspect the result.

### Screen position

```js
export const SCREEN = {
  position: [-0.78, 0.16, 1.012],
  rotationDegrees: [0, 0, 0],
  htmlWidth: 700,
  htmlHeight: 420,
  distanceFactor: 2.05,
};
```

These are the demo model's values, not the values for your Fusion scope. After your model loads:

- `position` moves the HTML portfolio over the screen (x = left/right, y = up/down, z = toward/away from the front face, after model centering/scaling).
- `rotationDegrees` rotates the HTML screen to match a tilted display.
- `htmlWidth` and `htmlHeight` control the HTML aspect ratio.
- `distanceFactor` controls apparent size. Increase it to make the HTML overlay larger; decrease it to make it smaller.

The imported model is automatically centered and scaled so its longest dimension is 4.5 scene units. This makes camera and overlay alignment easier, but means the screen coordinates are not millimeters.

### Focus camera

`CAMERA.focusOffset` in `src/config.js` controls how far the camera sits in front of the screen when **FOCUS SCREEN** is clicked. The default points toward the model's local +Z direction. If the screen faces another direction, adjust the model rotation first.

## 5. Editing the portfolio content

Open `src/components/PortfolioScreen.jsx`.

- Change `YOUR NAME` and the intro text.
- Replace the three example project entries in the `projects` array.
- Update the About text, technical tools, email, GitHub and LinkedIn links.
- The WORK / ABOUT / CONTACT tabs already function.

The content is HTML, not a screenshot, so its text, links and scroll behavior remain real and interactive.

## 6. Create a production build

When you are ready to check the production build:

```powershell
npm run build
npm run preview
```

The production files are written to `dist/`.

## 7. Publishing with GitHub + Vercel

1. Create a new empty repository on GitHub.
2. Open a terminal in this project folder and run:

   ```powershell
   git init
   git add .
   git commit -m "Initial oscilloscope portfolio prototype"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

3. Sign in to Vercel with GitHub at https://vercel.com/.
4. Choose **Add New → Project**, import the repository, and deploy.
5. Vercel should detect Vite. Build command: `npm run build`; output directory: `dist`.

After that, pushing changes to the GitHub `main` branch will trigger a new deployment.

## Notes

- This is a learning prototype, not the finished responsive portfolio.
- The 3D overlay position needs to be calibrated against your actual Fusion model.
- If the Fusion OBJ is very dense, we may need to reduce mesh complexity before it runs smoothly in browsers.
- For a more polished final website, we can later convert the export to GLB or use a different CAD-to-web pipeline. That is optional for the first prototype.
