import { defineDitherElement } from "../element.js";

function clamp(value) {
  return Math.max(0, Math.min(1, value));
}

export const notchSweep = {
  id: "notch-sweep",
  title: "Notch Sweep",
  caption: "A scan crosses a dark oval and breaks cleanly at its cutout.",
  ariaLabel: "An oblique band crosses a solid oval, disappearing through a deep triangular notch.",
  label: "NOTCH",
  category: "abstract",
  aspectRatio: 2,
  palette: {
    background: "#ffffff",
    foreground: "#111111",
    accent: "#ff5000"
  },
  sample(state) {
    const { centeredX, centeredY, time } = state;
    const x = centeredX - 0.06;
    const y = centeredY + 0.015;
    const ovalEdge = 1 - Math.hypot(x / 0.73, y / 0.36);
    const notchAxis = -0.035 - x * 0.15;
    const notchEdge = 0.29 * (0.25 - x) - Math.abs(y - notchAxis);
    const form = clamp(0.5 + Math.min(ovalEdge * 0.37, -notchEdge) * 55);

    const cycle = time / 2.45 + 0.125;
    const beam = (cycle - Math.floor(cycle)) * 1.17 - 0.48;
    const distance = beam - (y + 0.24 * x);
    const lead = distance >= -0.031 && distance < 0.035;
    const fade = distance >= 0 ? clamp(1 - distance / 0.28) ** 1.45 : 0;
    const edgeLight = clamp(1 - ovalEdge * 3);
    state.value = form * (lead ? 1 : 0.79 - 0.65 * fade - edgeLight * 0.16);
    state.accent = lead;
  }
};

export function defineNotchSweep(tagName) {
  return defineDitherElement(notchSweep, tagName);
}

export default notchSweep;
