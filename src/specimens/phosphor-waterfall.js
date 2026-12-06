import { defineDitherElement } from "../element.js";

const rows = [
  [[0.08, 0.37, 0.98], [0.65, 0.89, 0.62]],
  [[0.09, 0.48, 0.98], [0.68, 0.78, 0.67], [0.82, 0.93, 0.49]],
  [[0.13, 0.56, 0.98], [0.72, 0.91, 0.68]],
  [[0.17, 0.62, 0.98], [0.70, 0.91, 0.73]],
  [[0.24, 0.61, 0.98], [0.70, 0.86, 0.70]],
  [[0.29, 0.54, 0.98], [0.65, 0.84, 0.63]],
  [[0.21, 0.47, 0.98], [0.63, 0.86, 0.56]],
  [[0.13, 0.45, 0.98], [0.61, 0.83, 0.59]]
];

export const phosphorWaterfall = {
  id: "phosphor-waterfall",
  title: "Phosphor Waterfall",
  caption: "Fresh traces step down in rows and lose density with each step.",
  ariaLabel: "Signal bars drop in stepped rows and fade into a pale stipple on black.",
  label: "TRACE",
  category: "abstract",
  aspectRatio: 2,
  palette: {
    background: "#111111",
    foreground: "#ffffff",
    accent: "#ff5000"
  },
  sample(state) {
    const { u, v, time } = state;
    const rowPosition = (v - 0.10) / 0.107;
    const age = Math.floor(rowPosition);
    state.value = 0;
    state.accent = false;
    if (age < 0 || age > 6) {
      return;
    }

    const distanceFromRow = Math.abs(rowPosition - age - 0.42);
    const rowCoverage = Math.max(0, Math.min(1, (0.37 - distanceFromRow) / 0.15));
    const scan = Math.floor(time / 0.24);
    const index = (scan - age) % rows.length;
    const row = rows[(index + rows.length) % rows.length];
    const fade = (1 - age / 7) ** 1.15;
    for (const [left, right, strength] of row) {
      const edge = Math.min(u - left, right - u);
      const edgeCoverage = Math.max(0, Math.min(1, (edge + 0.008) / 0.018));
      if (edgeCoverage > 0) {
        state.value = rowCoverage * edgeCoverage * strength * fade;
        state.accent = age === 0 && strength > 0.9;
        return;
      }
    }
  }
};

export function definePhosphorWaterfall(tagName) {
  return defineDitherElement(phosphorWaterfall, tagName);
}

export default phosphorWaterfall;
