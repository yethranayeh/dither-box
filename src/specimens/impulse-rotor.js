import { defineDitherElement } from "../element.js";

let cachedTime = Number.NaN;
let rotationCos = 1;
let rotationSin = 0;

export const impulseRotor = {
  id: "impulse-rotor",
  title: "Impulse Rotor",
  caption: "Six curved impeller blades turn around a contrasting drive pin.",
  label: "ROTOR",
  ariaLabel: "A six-blade black impeller rotates clockwise, with colored accents on alternating vanes and an offset drive pin.",
  category: "abstract",
  palette: {
    background: "#ffffff",
    foreground: "#111111",
    accent: "#ff5000"
  },
  sample(state) {
    const { centeredX, centeredY, time } = state;
    if (time !== cachedTime) {
      cachedTime = time;
      const rotation = time * 0.72;
      rotationCos = Math.cos(rotation);
      rotationSin = Math.sin(rotation);
    }

    const localX = centeredX * rotationCos + centeredY * rotationSin;
    const localY = -centeredX * rotationSin + centeredY * rotationCos;
    const radius = Math.hypot(localX, localY);
    const angle = Math.atan2(localY, localX);
    const bladePitch = Math.PI / 3;
    const halfPitch = bladePitch * 0.5;
    const bladeAngle = ((angle + halfPitch) % bladePitch + bladePitch) % bladePitch - halfPitch;
    const radialPosition = radius * Math.cos(bladeAngle);
    const lateralPosition = radius * Math.sin(bladeAngle);
    const bladeProgress = Math.max(0, Math.min(1, (radialPosition - 0.105) / 0.29));
    const bladeCurve = bladeProgress * 0.052;
    const bladeWidth = 0.026 + bladeProgress * 0.018;
    const bladeDistance = Math.abs(lateralPosition - bladeCurve);
    const blade = radialPosition > 0.105 && radialPosition < 0.405 && bladeDistance < bladeWidth;

    const absoluteX = Math.abs(centeredX);
    const absoluteY = Math.abs(centeredY);
    const hub = Math.max(absoluteX * 0.8660254 + absoluteY * 0.5, absoluteY) < 0.078;
    const drivePin = Math.hypot(localX - 0.043, localY) < 0.016;
    const boltX = absoluteX - 0.445;
    const boltY = absoluteY - 0.405;
    const mountingBolt = Math.hypot(boltX, boltY) < 0.021;
    const bladeIndex = Math.round(angle / bladePitch);

    state.value = blade || hub || mountingBolt ? 1 : 0;
    state.accent = drivePin || (blade && (bladeIndex & 1) === 0 && lateralPosition > bladeCurve + bladeWidth * 0.48);
  }
};

export function defineImpulseRotor(tagName) {
  return defineDitherElement(impulseRotor, tagName);
}

export default impulseRotor;
