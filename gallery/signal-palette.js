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
    label.className = "relative";
    input.className = "peer absolute size-px opacity-0";
    input.type = "radio";
    input.name = "signal-palette";
    input.checked = index === 0;
    input.addEventListener("change", () => select(index === 0 ? undefined : palette.signal));
    option.className = "flex min-h-7 cursor-pointer items-center gap-[5px] border border-transparent px-1.5 py-1 text-[11px] tracking-normal text-ink " +
      "peer-checked:border-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink";
    swatch.className = "palette-swatch h-3 w-[21px] border border-ink";
    swatch.style.setProperty("--palette-signal", palette.signal);
    swatch.setAttribute("aria-hidden", "true");
    option.append(swatch, palette.name);
    label.append(input, option);
    field.append(label);
  }
  field.hidden = false;
}
