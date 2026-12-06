import { defineDitherElement } from "../element.js";

const gates = [
  { radius: 0.36, halfWidth: 0.042, start: -1.24, end: 0.86 },
  { radius: 0.57, halfWidth: 0.043, start: -0.84, end: 0.61 },
  { radius: 0.81, halfWidth: 0.048, start: -0.55, end: 0.44 }
];

function clamp(value) {
  return Math.max(0, Math.min(1, value));
}

export const echoGate = {
  id: "echo-gate",
  title: "Echo Gate",
  caption: "One pulse runs along three staggered arcs and fades behind them.",
  ariaLabel: "A pulse sweeps along three short arcs, leaving a stippled tail on black.",
  label: "ECHO",
  category: "abstract",
  aspectRatio: 2,
  palette: {
    background: "#111111",
    foreground: "#ffffff",
    accent: "#ff5000"
  },
  sample(state) {
    const { centeredX, centeredY, time } = state;
    const x = centeredX + 0.61;
    const y = centeredY + 0.015;
    const radius = Math.hypot(x, y);
    const angle = Math.atan2(y, x);
    let form = 0;
    for (const gate of gates) {
      const edge = Math.min(
        gate.halfWidth - Math.abs(radius - gate.radius),
        (angle - gate.start) * radius,
        (gate.end - angle) * radius
      );
      form = Math.max(form, clamp(0.5 + edge * 50));
    }

    const cycle = time / 2.65 + 0.21;
    const sweep = (cycle - Math.floor(cycle)) * 3.12 - 1.58;
    const distance = (sweep - angle - 0.25 * radius) * radius;
    const lead = distance >= -0.023 && distance < 0.052;
    const wake = distance > 0 ? clamp(1 - distance / 0.24) ** 1.4 : 0;
    state.value = form * (lead ? 1 : 0.32 + wake * 0.62);
    state.accent = lead;
  }
};

export function defineEchoGate(tagName) {
  return defineDitherElement(echoGate, tagName);
}

export default echoGate;
