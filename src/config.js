/**
 * OSCILLOSCOPE MODEL + SCREEN ALIGNMENT
 *
 * Start with MODEL_SOURCE = 'demo' so the app works immediately.
 * When you copy your Fusion OBJ/MTL export into public/models/scope/,
 * switch MODEL_SOURCE to 'obj' and update the paths below if needed.
 *
 * The screen position is in model-local coordinates, AFTER the imported
 * model has been centered and scaled so its longest dimension is 4.5 units.
 * For a Fusion model, you will likely need to adjust SCREEN.position,
 * SCREEN.rotation and SCREEN.distanceFactor once you see it in the browser.
 */
export const MODEL_SOURCE = 'obj'; // 'demo' or 'obj'

export const MODEL_FILES = {
  obj: '/models/scope/oscilloscope.obj',
  mtl: '/models/scope/oscilloscope.mtl',
};

// Rotation applied to the complete model, in degrees [x, y, z].
// If the Fusion export appears on its side or faces the wrong direction,
// change these values. A common first adjustment is [90, 0, 0].
export const MODEL_ROTATION_DEGREES = [270, 0, 90];

// Imported model sizing. The longest bounding-box dimension becomes 4.5 units.
export const MODEL_TARGET_SIZE = 4.5;

export const SCREEN = {
  // Demo model values. Adjust these to match the screen on your Fusion model.
  position: [-1.4, .75, -.04],
  rotationDegrees: [90, 270, 0],
  htmlWidth: 640,
  htmlHeight: 410,
  // Controls the apparent size of the HTML screen in the 3D scene.
  // Increase it to make the website larger; decrease it to make it smaller.
  distanceFactor: 1.4,
};

// Camera positions are relative to the centered model.
export const CAMERA = {
  startPosition: [5.4, 2.8, 6.4],
  startTarget: [0, 0, 0],
  focusOffset: [0, 0.12, 5.15],
  minDistance: 3.2,
  maxDistance: 11,
};
