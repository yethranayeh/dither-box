import { defineDitherElement } from "../element.js";

const fullTurn = Math.PI * 2;
const firstGridAngle = 0.18;
const firstGridCos = Math.cos(firstGridAngle);
const firstGridSin = Math.sin(firstGridAngle);
const firstGridPeriod = 0.087;
const secondGridPeriod = 0.0895;
let cachedTime = Number.NaN;
let secondGridCos = 1;
let secondGridSin = 0;
let firstPhaseOffset = 0;
let secondPhaseOffset = 0;

function clamp(value, minimum, maximum) {
  return Math.max(minimum, Math.min(maximum, value));
}

function lineCoverage(phase) {
  const crest = 0.5 + 0.5 * Math.cos(phase);
  return clamp((crest - 0.92) * 12.5, 0, 1);
}

export const slipLattice = {
  id: "slip-lattice",
  title: "Slip Lattice",
  caption: "Two fine grids drift at different angles, sending broad moire bands through a field of colored crossings.",
  label: "OPTICS",
  ariaLabel: "Fine black square grids at close angles overlap to form shifting moire bands, with colored points at their crossings.",
  category: "abstract",
  palette: {
    background: "#f7f5f7",
    foreground: "#111111",
    accent: "#ff5000"
  },
  sample(state) {
    const { centeredX, centeredY, time } = state;
    if (time !== cachedTime) {
      cachedTime = time;
      const secondGridAngle = 0.34 + 0.025 * Math.sin(time * 0.42);
      secondGridCos = Math.cos(secondGridAngle);
      secondGridSin = Math.sin(secondGridAngle);
      firstPhaseOffset = time * 0.34;
      secondPhaseOffset = -time * 0.62;
    }

    const firstGridX = centeredX * firstGridCos + centeredY * firstGridSin;
    const firstGridY = -centeredX * firstGridSin + centeredY * firstGridCos;
    const secondGridX = centeredX * secondGridCos + centeredY * secondGridSin;
    const secondGridY = -centeredX * secondGridSin + centeredY * secondGridCos;
    const firstX = lineCoverage(fullTurn * firstGridX / firstGridPeriod + firstPhaseOffset);
    const firstY = lineCoverage(fullTurn * firstGridY / firstGridPeriod + firstPhaseOffset);
    const secondX = lineCoverage(fullTurn * secondGridX / secondGridPeriod + secondPhaseOffset);
    const secondY = lineCoverage(fullTurn * secondGridY / secondGridPeriod + secondPhaseOffset);
    const firstGrid = Math.max(firstX, firstY);
    const secondGrid = Math.max(secondX, secondY);

    state.value = Math.max(firstGrid, secondGrid);
    state.accent = firstGrid > 0.55 && secondGrid > 0.55;
  }
};

export function defineSlipLattice(tagName) {
  return defineDitherElement(slipLattice, tagName);
}

export default slipLattice;
