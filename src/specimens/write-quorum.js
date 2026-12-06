import { defineDitherElement } from "../element.js";

const replicaCount = 5;
const replicaWidth = 0.14;
const replicaHeight = 0.17;
const replicaGap = 0.035;
const replicaTop = 0.27;
const replicaBottom = replicaTop - replicaHeight;
const firstAcknowledgement = 0.16;
const acknowledgementInterval = 0.28;
const acknowledgementFlash = 0.42;
const cycleDuration = 7;
const quorum = 3;

function clamp(value, minimum, maximum) {
  return Math.max(minimum, Math.min(maximum, value));
}

function rectangleFill(x, y, left, right, bottom, top) {
  const edgeDistance = Math.min(x - left, right - x, y - bottom, top - y);
  return clamp(0.5 + edgeDistance * 70, 0, 1);
}

function rectangleOutline(x, y, left, right, bottom, top, width) {
  const horizontalEdge = Math.min(Math.abs(y - bottom), Math.abs(y - top));
  const verticalEdge = Math.min(Math.abs(x - left), Math.abs(x - right));
  const inside = x >= left && x <= right && y >= bottom && y <= top;
  const distance = inside ? Math.min(horizontalEdge, verticalEdge) : Math.hypot(
    Math.max(left - x, 0, x - right),
    Math.max(bottom - y, 0, y - top)
  );

  return clamp(0.5 + (width / 2 - distance) * 70, 0, 1);
}

function lineCoverage(distance, width) {
  return clamp(0.5 + (width / 2 - distance) * 70, 0, 1);
}

export const writeQuorum = {
  id: "write-quorum",
  title: "Write Quorum",
  caption: "Five illustrative replicas acknowledge a write; the commit block fills at three.",
  label: "SYSTEM",
  ariaLabel: "Illustrative write quorum with five replica tiles filling in sequence and a separate commit block becoming solid after the third acknowledgement.",
  category: "system-diagram",
  palette: {
    background: "#f5f2eb",
    foreground: "#272522",
    accent: "#e65b2f"
  },
  sample(state) {
    const { centeredX, centeredY, time } = state;
    const cycleTime = ((time % cycleDuration) + cycleDuration) % cycleDuration;
    const acknowledgements = clamp(
      Math.floor((cycleTime - firstAcknowledgement) / acknowledgementInterval) + 1,
      0,
      replicaCount
    );
    const newestAcknowledgement = acknowledgements - 1;
    const newestAcknowledgementTime = firstAcknowledgement + newestAcknowledgement * acknowledgementInterval;
    let value = 0;
    let accent = false;

    for (let replica = 0; replica < replicaCount; replica += 1) {
      const centerX = (replica - (replicaCount - 1) / 2) * (replicaWidth + replicaGap);
      const left = centerX - replicaWidth / 2;
      const right = centerX + replicaWidth / 2;
      const fill = rectangleFill(centeredX, centeredY, left + 0.012, right - 0.012, replicaBottom + 0.012, replicaTop - 0.012);
      const outline = rectangleOutline(centeredX, centeredY, left, right, replicaBottom, replicaTop, 0.018);
      const connector = lineCoverage(Math.abs(centeredX - centerX), 0.014)
        * (centeredY >= 0.045 && centeredY <= replicaBottom ? 1 : 0);

      value = Math.max(value, outline, connector);
      if (replica < acknowledgements) {
        value = Math.max(value, fill);
      }

      if (replica === newestAcknowledgement
        && cycleTime >= newestAcknowledgementTime
        && cycleTime - newestAcknowledgementTime < acknowledgementFlash
        && fill > 0) {
        accent = true;
      }
    }

    const commitBottom = -0.29;
    const commitTop = -0.12;
    const commitLeft = -0.15;
    const commitRight = 0.15;
    const trunk = lineCoverage(Math.abs(centeredX), 0.014)
      * (centeredY >= commitTop && centeredY <= 0.045 ? 1 : 0);
    const branch = lineCoverage(Math.abs(centeredY - 0.045), 0.014)
      * (Math.abs(centeredX) <= 0.42 ? 1 : 0);
    const commitOutline = rectangleOutline(centeredX, centeredY, commitLeft, commitRight, commitBottom, commitTop, 0.02);
    const commitFill = rectangleFill(centeredX, centeredY, commitLeft + 0.013, commitRight - 0.013, commitBottom + 0.013, commitTop - 0.013);

    value = Math.max(value, trunk, branch, commitOutline);
    if (acknowledgements >= quorum) {
      value = Math.max(value, commitFill);
    }

    state.value = value;
    state.accent = Boolean(accent);
  }
};

export function defineWriteQuorum(tagName) {
  return defineDitherElement(writeQuorum, tagName);
}

export default writeQuorum;
