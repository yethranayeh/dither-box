import assert from "node:assert/strict";
import test from "node:test";
import { createRasterizer } from "dither-box";
import { abstractSpecimens, specimens, systemDiagrams } from "dither-box/specimens";

test("the public catalog contains unique specimens grouped by category", () => {
  assert.equal(new Set(specimens.map(({ id }) => id)).size, specimens.length);
  assert.ok(abstractSpecimens.length > 0);
  assert.ok(systemDiagrams.length > 0);
  assert.ok(abstractSpecimens.every(({ category }) => category === "abstract"));
  assert.ok(systemDiagrams.every(({ category }) => category === "system-diagram"));
});

for (const specimen of specimens) {
  test(`${specimen.title} imports on its own and produces a reproducible frame`, async () => {
    const entry = await import(`dither-box/specimens/${specimen.id}`);
    const componentExports = Object.keys(entry).filter((name) => name.startsWith("define"));
    assert.equal(entry.default, specimen);
    assert.equal(componentExports.length, 1);
    assert.equal(typeof entry[componentExports[0]], "function");

    const raster = createRasterizer(specimen);
    const width = Math.round(32 * (specimen.aspectRatio ?? 1));
    const height = 32;
    const render = (time) => {
      const rgba = new Uint8ClampedArray(width * height * 4);
      raster.draw(rgba, width, height, time);
      return rgba;
    };
    const frame = render(0.8);
    const otherFrame = render(2.4);
    assert.notDeepEqual(otherFrame, frame);
    assert.deepEqual(render(0.8), frame);
  });
}
