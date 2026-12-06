import { defineDitherElement } from "../element.js";

function clamp(value) {
  return Math.max(0, Math.min(1, value));
}

export const polarizingPrism = {
  id: "polarizing-prism",
  title: "Polarizing Prism",
  caption: "A Wollaston prism separates two polarizations. Bars mark the in-plane component and dots mark the out-of-plane component.",
  ariaLabel: "A beam splits through two joined wedges. Perpendicular bars mark the upper ray and round dots mark the lower ray.",
  label: "OPTICS",
  category: "system-diagram",
  aspectRatio: 2,
  palette: { background: "#111111", foreground: "#ffffff", accent: "#ff5000" },
  sample(state) {
    const { u, v, time } = state;
    const x = u * 2;
    const edge = Math.min(x - 0.72, 1.20 - x, v - 0.245, 0.725 - v);
    const seam = (x + v - 1.445) * Math.SQRT1_2;
    const rim = clamp(1 - Math.abs(edge) * 61) * 0.72;
    const glass = edge > 0 ? Math.max(seam > 0 ? 0.22 : 0.10, 0.63 * clamp(1 - Math.abs(seam) * 68)) : 0;

    const fork = 0.965;
    const travel = Math.max(x - fork, 0);
    const upper = v - 0.485 + travel * 0.23;
    const lower = v - 0.485 - travel * 0.23;
    const incoming = clamp((0.027 - Math.abs(v - 0.485)) * 65)
      * clamp((x - 0.10) * 32) * clamp((fork + 0.018 - x) * 85);
    const branch = clamp((x - fork + 0.018) * 85) * clamp((1.92 - x) * 27);
    const upperRay = clamp((0.019 - Math.abs(upper)) * 70);
    const lowerRay = clamp((0.020 - Math.abs(lower)) * 63);
    const marksStart = 1.36;
    const markSpacing = 0.16;
    const tickPosition = (x - marksStart) / markSpacing;
    const tickDistance = (tickPosition - Math.round(tickPosition)) * markSpacing;
    const crossbars = clamp((0.024 - Math.abs(tickDistance + upper * 0.23)) * 76)
      * clamp((0.065 - Math.abs(upper)) * 63);
    const dots = clamp((0.045 - Math.hypot(tickDistance, lower)) * 72);
    const hasMarks = x >= marksStart;
    const markedUpper = Math.max(upperRay, hasMarks ? crossbars : 0);
    const markedLower = Math.max(lowerRay * 0.72, hasMarks ? dots : 0);
    const outgoing = Math.max(markedUpper, markedLower) * branch;
    const ray = Math.max(incoming, outgoing);

    const cycle = time / 2.65 + 0.42;
    const head = -0.04 + (cycle - Math.floor(cycle)) * 2.20;
    const behind = head - x;
    const lead = behind >= -0.032 && behind < 0.12;
    const trail = behind >= 0 ? clamp(1 - behind * 2.6) ** 1.4 : 0;
    const beam = ray * (lead ? 1 : 0.56 + 0.38 * trail);
    state.value = Math.max(rim, glass, beam);
    state.accent = lead && beam > 0 && beam >= rim;
  }
};

export function definePolarizingPrism(tagName) {
  return defineDitherElement(polarizingPrism, tagName);
}

export default polarizingPrism;
