import { createRasterizer } from "./engine.js";

export function createCanvasRenderer(canvas, specimen, options = {}) {
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Dither Box needs a 2D canvas context.");
  }
  const raster = createRasterizer(specimen, options);
  const pixelScale = options.pixelScale ?? 3;
  let image;

  function resize({ width, height } = canvas.getBoundingClientRect(), scale = pixelScale) {
    const columns = Math.max(1, Math.floor(width / scale));
    const rows = Math.max(1, Math.floor(height / scale));
    if (image?.width === columns && image.height === rows) {
      return;
    }
    canvas.width = columns;
    canvas.height = rows;
    image = context.createImageData(columns, rows);
  }

  function draw(time) {
    if (!image) {
      resize();
    }
    raster.draw(image.data, image.width, image.height, time);
    context.putImageData(image, 0, 0);
  }

  return { resize, draw, setSignalColor: raster.setSignalColor };
}
