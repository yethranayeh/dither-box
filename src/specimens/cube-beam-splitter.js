import { defineDitherElement } from "../element.js";

function clamp(value) {
  return Math.max(0, Math.min(1, value));
}

export const cubeBeamSplitter = {
  id: "cube-beam-splitter",
  title: "Cube Beam Splitter",
  caption: "At the diagonal interface, one part of the beam continues straight and the other turns down.",
  ariaLabel: "A beam enters a square cube cross section and divides at its diagonal seam into a straight ray and a downward ray.",
  label: "OPTICS",
  category: "system-diagram",
  aspectRatio: 2,
  sample(state) {
    const { u, v, time } = state;
    const x = u * 2;
    const edge = Math.min(x - 0.76, 1.24 - x, v - 0.245, 0.725 - v);
    const diagonal = (v - x + 0.515) * Math.SQRT1_2;
    const rim = 0.88 * clamp((0.026 - Math.abs(edge)) * 62);
    const glass = edge > 0 ? Math.max(diagonal > 0 ? 0.14 : 0.24, 0.78 * clamp(1 - Math.abs(diagonal) * 64)) : 0;
    const splitX = 1;
    const splitY = 0.485;
    const straight = clamp((0.026 - Math.abs(v - splitY)) * 67)
      * clamp((x - 0.095) * 30) * clamp((1.92 - x) * 30);
    const reflecting = clamp((0.026 - Math.abs(x - splitX)) * 67)
      * clamp((v - splitY + 0.020) * 75) * clamp((0.95 - v) * 36);
    const ray = Math.max(straight, reflecting);
    const distance = reflecting > straight ? splitX + v - splitY : x;
    const cycle = time / 2.65 + 0.26;
    const head = 0.055 + (cycle - Math.floor(cycle)) * 2.10;
    const behind = head - distance;
    const lead = behind >= -0.035 && behind < 0.13;
    const trail = behind >= 0 ? clamp(1 - behind * 2.5) ** 1.45 : 0;
    const beam = ray * (lead ? 1 : 0.44 + 0.55 * trail);
    state.value = Math.max(rim, glass, beam);
    state.accent = lead && beam > 0 && beam >= rim;
  }
};

export function defineCubeBeamSplitter(tagName) {
  return defineDitherElement(cubeBeamSplitter, tagName);
}

export default cubeBeamSplitter;
