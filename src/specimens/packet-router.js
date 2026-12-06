import { defineDitherElement } from "../element.js";

function clamp(value, minimum, maximum) {
  return Math.max(minimum, Math.min(maximum, value));
}

function segmentDistance(x, y, startX, startY, endX, endY) {
  const vectorX = endX - startX;
  const vectorY = endY - startY;
  const lengthSquared = vectorX * vectorX + vectorY * vectorY;
  const projection = clamp(
    ((x - startX) * vectorX + (y - startY) * vectorY) / lengthSquared,
    0,
    1
  );
  return Math.hypot(
    x - (startX + vectorX * projection),
    y - (startY + vectorY * projection)
  );
}

function strokeCoverage(distance, radius) {
  return clamp(0.5 + (radius - distance) * 58, 0, 1);
}

export const packetRouter = {
  id: "packet-router",
  title: "Packet Router",
  caption: "A single pulse follows a branching circuit from inlet to output terminal.",
  label: "ROUTING",
  ariaLabel: "Black branching schematic with three output paths and a moving colored signal packet.",
  category: "system-diagram",
  palette: {
    background: "#f7f5f7",
    foreground: "#111111",
    accent: "#ff5000"
  },
  sample(state) {
    const { centeredX, centeredY, time } = state;
    const lineDistance = Math.min(
      segmentDistance(centeredX, centeredY, -0.49, 0, -0.14, 0),
      segmentDistance(centeredX, centeredY, -0.14, -0.31, -0.14, 0.31),
      segmentDistance(centeredX, centeredY, -0.14, -0.31, 0.16, -0.31),
      segmentDistance(centeredX, centeredY, 0.16, -0.31, 0.28, -0.20),
      segmentDistance(centeredX, centeredY, 0.28, -0.20, 0.46, -0.20),
      segmentDistance(centeredX, centeredY, -0.14, 0, 0.43, 0),
      segmentDistance(centeredX, centeredY, -0.14, 0.31, 0.16, 0.31),
      segmentDistance(centeredX, centeredY, 0.16, 0.31, 0.28, 0.20),
      segmentDistance(centeredX, centeredY, 0.28, 0.20, 0.46, 0.20)
    );
    let value = strokeCoverage(lineDistance, 0.009);

    const hubDistance = Math.hypot(centeredX + 0.14, centeredY);
    const upperBranchDistance = Math.hypot(centeredX + 0.14, centeredY + 0.31);
    const lowerBranchDistance = Math.hypot(centeredX + 0.14, centeredY - 0.31);
    const upperBendDistance = Math.hypot(centeredX - 0.16, centeredY + 0.31);
    const lowerBendDistance = Math.hypot(centeredX - 0.16, centeredY - 0.31);
    const upperOutputDistance = Math.hypot(centeredX - 0.46, centeredY + 0.20);
    const centerOutputDistance = Math.hypot(centeredX - 0.43, centeredY);
    const lowerOutputDistance = Math.hypot(centeredX - 0.46, centeredY - 0.20);
    const nodeCoverage = Math.max(
      clamp(0.5 + (0.024 - hubDistance) * 58, 0, 1),
      clamp(0.5 + (0.014 - upperBranchDistance) * 58, 0, 1),
      clamp(0.5 + (0.014 - lowerBranchDistance) * 58, 0, 1),
      clamp(0.5 + (0.012 - upperBendDistance) * 58, 0, 1),
      clamp(0.5 + (0.012 - lowerBendDistance) * 58, 0, 1)
    );
    const terminalCoverage = Math.max(
      strokeCoverage(Math.abs(upperOutputDistance - 0.023), 0.005),
      strokeCoverage(Math.abs(centerOutputDistance - 0.023), 0.005),
      strokeCoverage(Math.abs(lowerOutputDistance - 0.023), 0.005)
    );
    value = Math.max(value, nodeCoverage, terminalCoverage);

    const routeProgress = 0.5 - 0.5 * Math.cos(time * 0.72 + 1.3);
    let routeDistance = routeProgress * 1.303;
    let packetX = -0.14;
    let packetY = 0;

    if (routeDistance < 0.35) {
      packetX = -0.49 + routeDistance;
    } else if (routeDistance < 0.66) {
      routeDistance -= 0.35;
      packetY = -routeDistance;
    } else {
      routeDistance -= 0.66;
      if (routeDistance < 0.30) {
        packetX = -0.14 + routeDistance;
        packetY = -0.31;
      } else if (routeDistance < 0.463) {
        const diagonalDistance = routeDistance - 0.30;
        packetX = 0.16 + diagonalDistance * (0.12 / 0.163);
        packetY = -0.31 + diagonalDistance * (0.11 / 0.163);
      } else {
        packetX = 0.28 + routeDistance - 0.463;
        packetY = -0.20;
      }
    }

    const packetDistance = Math.hypot(centeredX - packetX, centeredY - packetY);
    const packetCoverage = clamp(0.5 + (0.028 - packetDistance) * 42, 0, 1);
    state.value = Math.max(value, packetCoverage);
    state.accent = packetDistance < 0.034;
  }
};

export function definePacketRouter(tagName) {
  return defineDitherElement(packetRouter, tagName);
}

export default packetRouter;
