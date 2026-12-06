import { defineDitherElement } from "../element.js";

export const emberEstuary = {
  id: "ember-estuary",
  title: "Ember Estuary",
  caption: "Colored pulses follow a quiet bend in a black ink channel.",
  label: "FLOW",
  ariaLabel: "Two colored pulses travel from left to right along a steady black ink channel on white.",
  category: "abstract",
  palette: {
    background: "#ffffff",
    foreground: "#111111",
    accent: "#ff5000"
  },
  sample(state) {
    const { u, v, time } = state;
    const x = u - 0.5;
    const centerY = 0.11 * Math.sin(x * 5 + 0.35) + 0.033 * Math.sin(x * 9.3 - 1.6);
    const distance = Math.abs(v - 0.5 - centerY);
    const eddy = (u - 0.35) / 0.24;
    const halfWidth = 0.09 + 0.05 * Math.exp(-eddy * eddy);
    const pulsePosition = u - time * 0.19;
    const pulsePhase = pulsePosition - Math.floor(pulsePosition);
    const leadingPulse = pulsePhase >= 0.04 && pulsePhase <= 0.33;
    const trailingPulse = pulsePhase >= 0.81 && pulsePhase <= 0.92;

    state.value = Math.max(0, Math.min(1, (halfWidth + 0.024 - distance) / 0.07));
    state.accent = distance < 0.025 && (leadingPulse || trailingPulse);
  }
};

export function defineEmberEstuary(tagName) {
  return defineDitherElement(emberEstuary, tagName);
}

export default emberEstuary;
