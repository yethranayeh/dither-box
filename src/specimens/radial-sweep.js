import { defineDitherElement } from "../element.js";

export const radialSweep = {
  id: "radial-sweep",
  title: "Radial sweep",
  caption: "A rotating sweep reveals a compact field of telemetry rings.",
  label: "RADAR",
  ariaLabel: "A colored radar sweep rotates over concentric black rings.",
  category: "abstract",
  sample(state) {
    const { centeredX, centeredY, time } = state;
    const radius = Math.hypot(centeredX, centeredY);
    const angle = Math.atan2(centeredY, centeredX);
    const fullTurn = Math.PI * 2;
    const sweep = ((angle - time * 1.1) % fullTurn + fullTurn) % fullTurn;
    const trail = Math.max(0, 1 - sweep / 2.2) * (radius < 0.48 ? 1 : 0);
    const ring = Math.abs(Math.sin(radius * 18)) > 0.92 && radius < 0.48 ? 0.55 : 0;
    const value = Math.min(1, trail * 0.85 + ring);

    state.value = value;
    state.accent = trail > 0.52;
  }
};

export function defineRadialSweep(tagName) {
  return defineDitherElement(radialSweep, tagName);
}

export default radialSweep;
