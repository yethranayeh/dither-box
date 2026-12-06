import { defineDitherElement } from "../element.js";

export const telemetryRings = {
  id: "telemetry-rings",
  title: "Telemetry rings",
  caption: "Concentric pulses gather around a shifting mechanical core.",
  label: "RINGS",
  ariaLabel: "Dithered concentric rings pulse around a contrasting core.",
  category: "abstract",
  palette: { background: "#f7f5f7" },
  sample(state) {
    const { centeredX, centeredY, time } = state;
    const radius = Math.hypot(centeredX, centeredY);
    const angle = Math.atan2(centeredY, centeredX);
    const pulse = Math.sin(radius * 22 - time * 1.8 + Math.sin(angle * 3 + time * 0.6) * 0.6);
    const envelope = Math.max(0, 1 - radius * 1.45);
    const value = (pulse * 0.5 + 0.5) * envelope;

    state.value = value;
    state.accent = radius < 0.24 && pulse > 0.15;
  }
};

export function defineTelemetryRings(tagName) {
  return defineDitherElement(telemetryRings, tagName);
}

export default telemetryRings;
