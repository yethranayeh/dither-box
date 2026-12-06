import topographicWave from "./specimens/topographic-wave.js";
import telemetryRings from "./specimens/telemetry-rings.js";
import calibrationBand from "./specimens/calibration-band.js";
import radialSweep from "./specimens/radial-sweep.js";
import emberEstuary from "./specimens/ember-estuary.js";
import impulseRotor from "./specimens/impulse-rotor.js";
import slipLattice from "./specimens/slip-lattice.js";
import phosphorWaterfall from "./specimens/phosphor-waterfall.js";
import scanFold from "./specimens/scan-fold.js";
import notchSweep from "./specimens/notch-sweep.js";
import gridScanner from "./specimens/grid-scanner.js";
import echoGate from "./specimens/echo-gate.js";
import packetRouter from "./specimens/packet-router.js";
import writeQuorum from "./specimens/write-quorum.js";
import dispersivePrism from "./specimens/dispersive-prism.js";
import polarizingPrism from "./specimens/polarizing-prism.js";
import cubeBeamSplitter from "./specimens/cube-beam-splitter.js";

export const abstractSpecimens = Object.freeze([
  topographicWave,
  telemetryRings,
  calibrationBand,
  radialSweep,
  emberEstuary,
  impulseRotor,
  slipLattice,
  phosphorWaterfall,
  scanFold,
  notchSweep,
  gridScanner,
  echoGate,
]);

export const systemDiagrams = Object.freeze([
  packetRouter,
  writeQuorum,
  dispersivePrism,
  polarizingPrism,
  cubeBeamSplitter,
]);

export const specimens = Object.freeze([...abstractSpecimens, ...systemDiagrams]);
