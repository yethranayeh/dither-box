import assert from "node:assert/strict";
import test from "node:test";
import { mountDither } from "../src/index.js";

test("the mounted canvas holds its still frame until visible and stops on teardown", () => {
  const frames = new Map();
  const document = new EventTarget();
  const view = new EventTarget();
  const motion = new EventTarget();
  let observed;
  let disconnected = false;
  let nextFrame = 1;
  let paintCount = 0;
  let sampledTime;
  view.innerWidth = 1000;
  view.matchMedia = () => motion;
  view.requestAnimationFrame = (callback) => {
    const id = nextFrame;
    nextFrame += 1;
    frames.set(id, callback);
    return id;
  };
  view.cancelAnimationFrame = (id) => frames.delete(id);
  view.IntersectionObserver = class {
    constructor(callback) {
      observed = callback;
    }
    observe() {}
    disconnect() {
      disconnected = true;
    }
  };
  document.defaultView = view;
  const canvas = {
    ownerDocument: document,
    getBoundingClientRect: () => ({ width: 18, height: 18 }),
    getContext: () => ({
      createImageData: (width, height) => ({ width, height, data: new Uint8ClampedArray(width * height * 4) }),
      putImageData() {
        paintCount += 1;
      }
    })
  };
  const control = mountDither(canvas, {
    sample(state) {
      sampledTime = state.time;
      state.value = 1;
      state.accent = false;
    }
  });
  const next = (time) => {
    const [[id, callback]] = frames;
    frames.delete(id);
    callback(time);
  };

  assert.equal(canvas.width, 6);
  assert.equal(sampledTime, 0.8);
  assert.equal(frames.size, 0);
  observed([{ isIntersecting: true }]);
  next(100);
  next(150);
  assert.equal(paintCount, 2);
  assert.ok(sampledTime > 0.8);

  motion.matches = true;
  motion.dispatchEvent(new Event("change"));
  assert.equal(frames.size, 0);
  assert.equal(sampledTime, 0.8);

  control.destroy();
  assert.equal(disconnected, true);
  view.dispatchEvent(new Event("resize"));
  assert.equal(paintCount, 3);
});
