import { mountDither } from "../src/index.js";
import { abstractSpecimens, specimens, systemDiagrams } from "../src/specimens.js";
import { mountSignalPalette } from "./signal-palette.js";

const template = document.querySelector("#specimen-card");
const controls = [];
let number = 0;

function renderGroup(grid, group) {
  const cards = group.map((specimen) => {
    const fragment = template.content.cloneNode(true);
    const element = fragment.querySelector("article");
    const canvas = element.querySelector("canvas");
    const heading = element.querySelector("h3");
    const index = String(++number).padStart(2, "0");

    heading.textContent = specimen.title;
    heading.id = specimen.id;
    element.setAttribute("aria-labelledby", heading.id);
    element.querySelector("[data-specimen-number]").textContent = index;
    element.querySelector("[data-specimen-caption]").textContent = specimen.caption;
    element.querySelector("[data-specimen-label]").textContent = `${specimen.label} / ${index}`;
    canvas.setAttribute("aria-label", specimen.ariaLabel);
    if (specimen.aspectRatio) {
      canvas.classList.add("specimen-canvas--intrinsic-ratio");
      canvas.style.setProperty("--specimen-aspect-ratio", String(specimen.aspectRatio));
    }
    return { fragment, canvas, specimen };
  });

  grid.append(...cards.map(({ fragment }) => fragment));
  grid.closest("section").hidden = false;
  for (const { canvas, specimen } of cards) {
    controls.push(mountDither(canvas, specimen));
  }
}

document.querySelector("#edition").textContent = `ORDERED DITHER · ${specimens.length} SPECIMENS`;
document.querySelector("#intro").textContent = `${specimens.length} animated fields, drawn with a 4 × 4 Bayer matrix.`;
renderGroup(document.querySelector("#abstract-studies"), abstractSpecimens);
renderGroup(document.querySelector("#system-diagrams"), systemDiagrams);
mountSignalPalette(document.querySelector(".signal-palette"), (color) => {
  for (const control of controls) {
    control.setSignalColor(color);
  }
});
