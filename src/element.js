import { mountDither } from "./mount.js";

function readOptions(element) {
  const palette = {};
  for (const role of ["background", "foreground", "accent"]) {
    const color = element.getAttribute(role);
    if (color) {
      palette[role] = color;
    }
  }
  const pixelScale = Number(element.getAttribute("pixel-scale"));
  return {
    palette,
    signalColor: element.getAttribute("signal") || undefined,
    pixelScale: Number.isFinite(pixelScale) && pixelScale > 0 ? pixelScale : undefined,
    autoplay: !element.hasAttribute("paused")
  };
}

export function defineDitherElement(specimen, tagName = `dither-${specimen.id}`) {
  const registry = globalThis.customElements;
  const existing = registry.get(tagName);
  if (existing) {
    if (existing.specimen !== specimen) {
      throw new Error(`The element name "${tagName}" already belongs to another component.`);
    }
    return existing;
  }

  class DitherElement extends HTMLElement {
    static specimen = specimen;
    static observedAttributes = ["background", "foreground", "accent", "signal", "pixel-scale", "paused"];
    #canvas;
    #control;

    constructor() {
      super();
      const root = this.attachShadow({ mode: "open" });
      const css = this.ownerDocument.createElement("style");
      css.textContent = `
        :host {
          display: block;
          position: relative;
          aspect-ratio: var(--dither-aspect-ratio, ${specimen.aspectRatio ?? 1});
        }
        :host([hidden]) { display: none; }
        canvas {
          display: block;
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          image-rendering: pixelated;
          pointer-events: none;
        }
      `;
      this.#canvas = this.ownerDocument.createElement("canvas");
      this.#canvas.setAttribute("aria-hidden", "true");
      root.append(css, this.#canvas);
    }

    connectedCallback() {
      this.#mount();
    }

    #mount() {
      this.#control?.destroy();
      this.#control = mountDither(this.#canvas, specimen, readOptions(this));
    }

    disconnectedCallback() {
      this.#control?.destroy();
      this.#control = undefined;
    }

    attributeChangedCallback(name, before, after) {
      if (!this.#control || before === after) {
        return;
      }
      if (name === "paused") {
        if (after === null) {
          this.#control.play();
        } else {
          this.#control.pause();
        }
      } else if (name === "signal") {
        this.#control.setSignalColor(after || undefined);
      } else {
        this.#mount();
      }
    }
  }

  registry.define(tagName, DitherElement);
  return DitherElement;
}
