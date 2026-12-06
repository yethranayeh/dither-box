import { defineDitherElement } from "../element.js";

export const calibrationBand = {
  id: "calibration-band",
  title: "Calibration band",
  caption: "A horizontal signal scans through a dithered band.",
  label: "GRID",
  ariaLabel: "A band of dithered color scans horizontally on black.",
  category: "abstract",
  aspectRatio: 320 / 106,
  palette: { background: "#111111", foreground: "#ff5000", accent: "#ff5000" },
  sample(state) {
    const { u, v, time } = state;
    const band = Math.sin(u * 14 - time * 1.4) * Math.cos(v * 5 + time * 0.6);
    const value = band * 0.42 + 0.42;

    state.value = value;
    state.accent = true;
  }
};

export function defineCalibrationBand(tagName) {
  return defineDitherElement(calibrationBand, tagName);
}

export default calibrationBand;
