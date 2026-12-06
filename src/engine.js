const bayer = [
  0, 8, 2, 10,
  12, 4, 14, 6,
  3, 11, 1, 9,
  15, 7, 13, 5
];

export const defaultPalette = Object.freeze({
  background: "#ffffff",
  foreground: "#111111",
  accent: "#ff5000"
});

function rgba(hex) {
  if (hex === "transparent") {
    return [0, 0, 0, 0];
  }
  if (!/^#[0-9a-f]{6}$/i.test(hex)) {
    throw new TypeError("Use a six-digit hex color or transparent.");
  }
  const value = Number.parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255, 255];
}

export function createRasterizer(specimen, options = {}) {
  const { background, foreground, accent } = { ...defaultPalette, ...specimen.palette, ...options.palette };
  const spectrum = specimen.spectrum?.map(rgba);
  const sampler = specimen.sample;
  const state = {
    u: 0,
    v: 0,
    centeredX: 0,
    centeredY: 0,
    aspect: 1,
    time: 0,
    value: 0,
    accent: false,
    spectrumIndex: -1
  };
  let paper;
  let ink;
  let signal;

  function setSignalColor(color = accent) {
    signal = rgba(color);
    paper = rgba(background === accent ? color : background);
    ink = rgba(foreground === accent ? color : foreground);
  }

  setSignalColor(options.signalColor);

  function draw(data, width, height, time) {
    const centerX = width * 0.5;
    const centerY = height * 0.5;
    const referenceSide = Math.min(width, height);
    const inverseWidth = 1 / width;
    const inverseHeight = 1 / height;
    state.aspect = width / height;
    state.time = time;

    for (let y = 0, index = 0; y < height; y += 1) {
      state.v = (y + 0.5) * inverseHeight;
      state.centeredY = (y + 0.5 - centerY) / referenceSide;
      const matrixRow = (y & 3) << 2;

      for (let x = 0; x < width; x += 1, index += 4) {
        state.u = (x + 0.5) * inverseWidth;
        state.centeredX = (x + 0.5 - centerX) / referenceSide;
        state.spectrumIndex = -1;
        sampler(state);
        const color = state.value * 16 > bayer[matrixRow | (x & 3)]
          ? (spectrum?.[state.spectrumIndex] ?? (state.accent ? signal : ink))
          : paper;
        data[index] = color[0];
        data[index + 1] = color[1];
        data[index + 2] = color[2];
        data[index + 3] = color[3];
      }
    }
  }

  return { draw, setSignalColor };
}
