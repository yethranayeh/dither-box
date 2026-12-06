import { defineDitherElement } from "../element.js";

const spacing = 0.087;
const returns = new Set([
  "-3,-2", "-2,-2", "-2,-1",
  "0,1", "1,1", "1,2",
  "3,-1", "3,0", "4,0"
]);
const cells = Array.from({ length: 9 }, (_, row) =>
  Array.from({ length: 9 }, (_, column) => returns.has(`${column - 4},${row - 4}`))
);

function clamp(value) {
  return Math.max(0, Math.min(1, value));
}

export const gridScanner = {
  id: "grid-scanner",
  title: "Grid Scanner",
  caption: "A vertical beam sweeps across a dot matrix, briefly lighting up clusters as it passes.",
  ariaLabel: "A bright vertical scan line moves left to right across a black dot grid, leaving a fading trail and briefly highlighting clusters of dots.",
  label: "SCAN",
  category: "abstract",
  sample(state) {
    const { centeredX: x, centeredY: y, time } = state;
    const absX = Math.abs(x);
    const absY = Math.abs(y);
    state.value = 0;
    state.accent = false;
    if (absX > 0.45 || absY > 0.44) {
      return;
    }

    const phase = time / 2.6 + 0.11;
    const sweep = -0.49 + (phase - Math.floor(phase)) * 1.14;
    const behind = sweep - x;
    const field = clamp((0.407 - absX) * 55) * clamp((0.391 - absY) * 68);
    const wake = behind >= 0 ? clamp(1 - behind / 0.22) ** 1.3 : 0;
    const beam = field * clamp((0.021 - Math.abs(behind)) * 86);
    const wash = field * 0.47 * wake;

    const column = Math.round(x / spacing);
    const row = Math.round(y / spacing);
    let dot = 0;
    let lit = false;
    if (Math.abs(column) <= 4 && Math.abs(row) <= 4) {
      const nodeX = column * spacing;
      const distance = Math.max(Math.abs(x - nodeX), Math.abs(y - row * spacing));
      const isReturn = cells[row + 4][column + 4];
      const age = sweep - nodeX;
      lit = isReturn && age >= 0 && age < 0.19;
      const size = lit ? 0.025 : isReturn ? 0.019 : 0.014;
      const density = lit ? 1 - age * 1.7 : isReturn ? 0.88 : 0.64;
      dot = density * clamp((size - distance) * 103);
    }

    const verticalCorner = Math.max(Math.abs(absX - 0.424), 0.333 - absY, absY - 0.412);
    const horizontalCorner = Math.max(Math.abs(absY - 0.412), 0.345 - absX, absX - 0.424);
    const corner = 0.94 * clamp((0.013 - Math.min(verticalCorner, horizontalCorner)) * 96);

    state.value = Math.max(dot, wash, beam, corner);
    state.accent = (beam > 0 && beam >= corner) || (lit && dot > 0 && dot >= wash);
  }
};

export function defineGridScanner(tagName) {
  return defineDitherElement(gridScanner, tagName);
}

export default gridScanner;
