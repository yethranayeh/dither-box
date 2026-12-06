const palettes = [
  { name: "Orange", signal: "#ff5000" },
  { name: "Cobalt", signal: "#195ae0" },
  { name: "Teal", signal: "#00816e" }
];

export function mountSignalPalette(field, select) {
  for (const [index, palette] of palettes.entries()) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    const option = document.createElement("span");
    const swatch = document.createElement("span");
    input.type = "radio";
    input.name = "signal-palette";
    input.checked = index === 0;
    input.addEventListener("change", () => select(index === 0 ? undefined : palette.signal));
    option.className = "palette-option";
    swatch.className = "palette-swatch";
    swatch.style.setProperty("--palette-signal", palette.signal);
    swatch.setAttribute("aria-hidden", "true");
    option.append(swatch, palette.name);
    label.append(input, option);
    field.append(label);
  }
  field.hidden = false;
}
