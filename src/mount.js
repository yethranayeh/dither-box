import { createCanvasRenderer } from "./canvas.js";

export function mountDither(canvas, specimen, options = {}) {
  const {
    autoplay = true,
    fps = 24,
    stillTime = 0.8,
    pixelScale = 3,
    respectReducedMotion = true
  } = options;
  const document = canvas.ownerDocument;
  const view = document.defaultView;
  const motion = respectReducedMotion ? view.matchMedia("(prefers-reduced-motion: reduce)") : null;
  const renderer = createCanvasRenderer(canvas, specimen, options);
  const frameInterval = 1000 / fps;
  let desiredPlayback = autoplay;
  let visible = typeof view.IntersectionObserver !== "function";
  let destroyed = false;
  let elapsedTime = stillTime;
  let frameId;
  let lastFrame;

  function tick(now) {
    frameId = undefined;
    lastFrame ??= now;
    const delta = now - lastFrame;
    if (delta >= frameInterval) {
      elapsedTime += delta / 1000;
      lastFrame = now;
      renderer.draw(elapsedTime);
    }
    syncPlayback();
  }

  function syncPlayback() {
    const mayPlay = desiredPlayback && visible && !document.hidden && !motion?.matches && !destroyed;
    if (mayPlay) {
      frameId ??= view.requestAnimationFrame(tick);
    } else {
      if (frameId !== undefined) {
        view.cancelAnimationFrame(frameId);
        frameId = undefined;
      }
      lastFrame = undefined;
    }
  }

  function resize() {
    if (destroyed) {
      return;
    }
    const scale = view.innerWidth < 750 ? Math.max(pixelScale, 4) : pixelScale;
    renderer.resize(canvas.getBoundingClientRect(), scale);
    renderer.draw(elapsedTime);
  }

  function seek(time) {
    if (destroyed) {
      return;
    }
    elapsedTime = time;
    lastFrame = undefined;
    renderer.draw(elapsedTime);
  }

  function handleMotionChange() {
    if (motion.matches) {
      seek(stillTime);
    }
    syncPlayback();
  }

  const sizing = typeof view.ResizeObserver === "function" ? new view.ResizeObserver(resize) : null;
  const visibility = typeof view.IntersectionObserver === "function"
    ? new view.IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        syncPlayback();
      })
    : null;
  sizing?.observe(canvas);
  visibility?.observe(canvas);
  view.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", syncPlayback);
  motion?.addEventListener("change", handleMotionChange);
  resize();
  syncPlayback();

  return {
    play() {
      desiredPlayback = true;
      syncPlayback();
    },
    pause() {
      desiredPlayback = false;
      syncPlayback();
    },
    seek,
    resize,
    setSignalColor(color) {
      if (destroyed) {
        return;
      }
      renderer.setSignalColor(color);
      renderer.draw(elapsedTime);
    },
    destroy() {
      if (destroyed) {
        return;
      }
      destroyed = true;
      syncPlayback();
      sizing?.disconnect();
      visibility?.disconnect();
      view.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", syncPlayback);
      motion?.removeEventListener("change", handleMotionChange);
    }
  };
}
