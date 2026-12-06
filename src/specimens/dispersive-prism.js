import { defineDitherElement } from "../element.js";

const spectrum = ["#ff674f", "#ffae58", "#ffe473", "#7bde9a", "#78c9ff", "#ba9dff"];

function clamp(value) {
  return Math.max(0, Math.min(1, value));
}

export const dispersivePrism = {
  id: "dispersive-prism",
  title: "Dispersive Prism",
  caption: "A white beam spreads into a spectrum as it leaves the glass.",
  ariaLabel: "White light enters a triangular prism and leaves as a widening fan from red at the top to violet at the bottom.",
  label: "OPTICS",
  category: "system-diagram",
  aspectRatio: 2,
  palette: { background: "#111111", foreground: "#ffffff" },
  spectrum,
  sample(state) {
    const { u, v, time } = state;
    const x = u * 2;
    const triangle = Math.min(v - 0.12, 0.82 - v, (v - 0.12) * 0.486 - Math.abs(x - 0.96));
    const outline = clamp(1 - Math.abs(triangle) * 68) * 0.79;
    const glass = triangle > 0 ? 0.09 + 0.11 * clamp((0.96 - x) * 4) : 0;
    const cycle = time / 2.5 + 0.39;
    const pulse = 0.10 + (cycle - Math.floor(cycle)) * 2.12;
    const wake = pulse - x;
    const flare = wake > -0.035 ? clamp(1 - Math.max(wake, 0) * 3.8) : 0;
    const exit = 1.17;
    const entryY = x < 0.81 ? 0.43 : 0.43 + (x - 0.81) / 3;
    const incoming = clamp((0.027 - Math.abs(v - entryY)) * 65)
      * clamp((x - 0.09) * 24) * clamp((exit + 0.015 - x) * 64);
    state.value = Math.max(outline, glass, incoming * (0.66 + 0.34 * flare));
    state.accent = false;

    const spread = x - exit;
    if (spread > 0) {
      const upper = 0.55 + spread * 0.055;
      const width = 0.025 + spread * 0.38;
      const depth = (v - upper) / width;
      if (depth >= 0 && depth < 1) {
        const fan = clamp(Math.min(depth, 1 - depth) * width * 100)
          * clamp((1.97 - x) * 28) * (0.58 + flare * 0.42);
        if (fan > state.value) {
          state.value = fan;
          state.spectrumIndex = Math.floor(depth * spectrum.length);
        }
      }
    }
  }
};

export function defineDispersivePrism(tagName) {
  return defineDitherElement(dispersivePrism, tagName);
}

export default dispersivePrism;
