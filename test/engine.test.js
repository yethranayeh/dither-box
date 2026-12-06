import assert from "node:assert/strict";
import test from "node:test";
import { createRasterizer } from "../src/index.js";
import radialSweep from "../src/specimens/radial-sweep.js";

test("a half-strength field lights eight pixels of a four-by-four tile", () => {
  const raster = createRasterizer({
    sample(state) {
      state.value = 0.5;
      state.accent = false;
    }
  });
  const rgba = new Uint8ClampedArray(4 * 4 * 4);
  raster.draw(rgba, 4, 4, 0);

  const inkPixels = [];
  for (let index = 0; index < 16; index += 1) {
    if (rgba[index * 4] === 17) {
      inkPixels.push(index);
    }
  }
  assert.deepEqual(inkPixels, [0, 2, 5, 7, 8, 10, 13, 15]);
});

test("a transparent background and a fixed spectrum survive signal changes", () => {
  const raster = createRasterizer({
    palette: { background: "transparent" },
    spectrum: ["#abc123"],
    sample(state) {
      state.value = state.u < 0.2 ? 0 : 1;
      state.accent = true;
      if (state.u > 0.7) {
        state.spectrumIndex = 0;
      }
    }
  });
  const rgba = new Uint8ClampedArray(12);
  raster.setSignalColor("#0066ff");
  raster.draw(rgba, 3, 1, 0);

  assert.deepEqual([...rgba], [0, 0, 0, 0, 0, 102, 255, 255, 171, 193, 35, 255]);
});

test("the signal swatch also recolors ink when the specimen uses one color for both", () => {
  const raster = createRasterizer({
    palette: { foreground: "#ff5000", accent: "#ff5000" },
    sample(state) {
      state.value = 1;
      state.accent = false;
    }
  });
  const rgba = new Uint8ClampedArray(4);
  raster.setSignalColor("#00816e");
  raster.draw(rgba, 1, 1, 0);
  assert.deepEqual([...rgba], [0, 129, 110, 255]);
});

test("Radial sweep redraws the same frame and moves at another time", () => {
  const raster = createRasterizer(radialSweep);
  const draw = (time) => {
    const rgba = new Uint8ClampedArray(64 * 64 * 4);
    raster.draw(rgba, 64, 64, time);
    return rgba;
  };
  const still = draw(0.8);
  assert.notDeepEqual(draw(2.4), still);
  assert.deepEqual(draw(0.8), still);
});
