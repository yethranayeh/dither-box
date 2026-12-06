import { defineDitherElement } from "../element.js";

export const topographicWave = {
  id: "topographic-wave",
  title: "Topographic wave",
  caption: "Interference contours drift across a paper-white field.",
  label: "WAVE",
  ariaLabel: "Dithered interference contours drift between pools of color on white.",
  category: "abstract",
  sample(state) {
    const { u, v, time } = state;
    const firstWave = Math.sin(u * 7.5 + time * 0.9 + Math.cos(v * 4 - time * 0.5));
    const secondWave = Math.cos(v * 6.5 - time * 0.7 + Math.sin(u * 3.5 + time * 0.4));
    const value = (firstWave * 0.5 + secondWave * 0.5) * 0.5 + 0.5;

    state.value = value;
    state.accent = value > 0.74;
  }
};

export function defineTopographicWave(tagName) {
  return defineDitherElement(topographicWave, tagName);
}

export default topographicWave;
