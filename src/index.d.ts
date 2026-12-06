export interface DitherPalette {
  background: string;
  foreground: string;
  accent: string;
}

export interface DitherSample {
  readonly u: number;
  readonly v: number;
  readonly centeredX: number;
  readonly centeredY: number;
  readonly aspect: number;
  readonly time: number;
  value: number;
  accent: boolean;
  spectrumIndex: number;
}

export interface DitherPattern {
  readonly palette?: Partial<DitherPalette>;
  readonly spectrum?: readonly string[];
  sample(state: DitherSample): void;
}

export interface DitherSpecimen extends DitherPattern {
  readonly id: string;
  readonly title: string;
  readonly caption: string;
  readonly ariaLabel: string;
  readonly label: string;
  readonly category: "abstract" | "system-diagram";
  readonly aspectRatio?: number;
}

export interface RasterOptions {
  palette?: Partial<DitherPalette>;
  signalColor?: string;
}

export interface CanvasOptions extends RasterOptions {
  pixelScale?: number;
}

export interface MountOptions extends CanvasOptions {
  autoplay?: boolean;
  fps?: number;
  stillTime?: number;
  respectReducedMotion?: boolean;
}

export interface DitherRasterizer {
  draw(target: Uint8ClampedArray, width: number, height: number, time: number): void;
  setSignalColor(color?: string): void;
}

export interface DitherCanvasRenderer {
  resize(bounds?: { width: number; height: number }, pixelScale?: number): void;
  draw(time: number): void;
  setSignalColor(color?: string): void;
}

export interface DitherController {
  play(): void;
  pause(): void;
  seek(time: number): void;
  resize(): void;
  setSignalColor(color?: string): void;
  destroy(): void;
}

export type DitherElementConstructor = CustomElementConstructor & {
  readonly specimen: DitherSpecimen;
};

export const defaultPalette: Readonly<DitherPalette>;
export function createRasterizer(specimen: DitherPattern, options?: RasterOptions): DitherRasterizer;
export function createCanvasRenderer(
  canvas: HTMLCanvasElement,
  specimen: DitherPattern,
  options?: CanvasOptions
): DitherCanvasRenderer;
export function mountDither(
  canvas: HTMLCanvasElement,
  specimen: DitherPattern,
  options?: MountOptions
): DitherController;
export function defineDitherElement(specimen: DitherSpecimen, tagName?: string): DitherElementConstructor;
