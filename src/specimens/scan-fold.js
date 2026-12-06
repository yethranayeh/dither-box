import { defineDitherElement } from "../element.js";

const folds = [
  { start: 0.075, end: 0.94, tip: 0.57, crest: 0.14, weight: 0.13 },
  { start: 0.15, end: 0.89, tip: 0.60, crest: 0.35, weight: 0.115 },
  { start: 0.25, end: 0.81, tip: 0.63, crest: 0.54, weight: 0.09 }
];

function clamp(value) {
  return Math.max(0, Math.min(1, value));
}

export const scanFold = {
  id: "scan-fold",
  title: "Scan Fold",
  caption: "A diagonal scan picks out three offset folds and leaves a fading trace behind.",
  ariaLabel: "A diagonal scan travels across three folded bands, leaving a fading dither trail.",
  label: "SCAN",
  category: "abstract",
  aspectRatio: 2,
  palette: {
    background: "#ffffff",
    foreground: "#111111",
    accent: "#ff5000"
  },
  sample(state) {
    const { u, v, time } = state;
    const progress = time / 2.8 + 0.19;
    const beam = (progress - Math.floor(progress)) * 1.88 - 0.43;
    const distanceBehind = beam - u + (v - 0.5) * 0.30;
    const beamEdge = distanceBehind >= -0.024 && distanceBehind < 0.046;
    const wake = distanceBehind >= 0 ? clamp(1 - distanceBehind / 0.35) ** 1.6 : 0;
    let form = 0;
    let shade = 0;

    for (const { start, end, tip, crest, weight } of folds) {
      const x = u - tip;
      const spine = crest + (x < 0 ? -x * 0.78 : x * 0.66);
      const depth = v - spine;
      const edge = Math.min((u - start) * 2, (end - u) * 2, depth, weight - depth);
      const coverage = clamp((edge + 0.011) / 0.026);
      if (coverage > form) {
        form = coverage;
        shade = 0.18 + 0.13 * clamp(1 - depth / weight);
      }
    }

    state.value = form * (beamEdge ? 1 : shade + wake * 0.69);
    state.accent = beamEdge;
  }
};

export function defineScanFold(tagName) {
  return defineDitherElement(scanFold, tagName);
}

export default scanFold;
