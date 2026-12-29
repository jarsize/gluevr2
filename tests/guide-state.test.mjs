import { test } from "node:test";
import assert from "node:assert/strict";
import {
  createGuide,
  placePiece,
  resumeLabel,
  serializeProgress,
  parseProgress,
} from "../src/guide-state.mjs";

const rocket = { id: "rocket", steps: [{}, {}, {}, {}, {}, {}] };

test("resume label names the next step", () => {
  let s = createGuide(rocket);
  s = placePiece(s, "rocket-1");
  s = placePiece(s, "rocket-2");
  assert.equal(resumeLabel(s), "Resume at step 3 of 6");
});

test("double pinch cannot double-count a piece", () => {
  let s = createGuide(rocket);
  s = placePiece(s, "rocket-1");
  s = placePiece(s, "rocket-1");
  assert.equal(s.stepIndex, 1);
});

test("progress round-trips and corrupt saves load as null", () => {
  const s = placePiece(createGuide(rocket), "rocket-1");
  assert.deepEqual(parseProgress(serializeProgress(s)), s);
  assert.equal(parseProgress("not json"), null);
  assert.equal(parseProgress('{"version":99,"state":{}}'), null);
});

test("finishing the last step completes the build", () => {
  let s = createGuide({ id: "tiny", steps: [{}] });
  s = placePiece(s, "tiny-1");
  assert.equal(s.finished, true);
  assert.equal(resumeLabel(s), "Build complete");
});

import { BUILDS, getBuild } from "../src/builds.mjs";
import { stepCard, canPlace, fixItPhase } from "../src/guide-state.mjs";
import {
  createView, dragOrbit, turn45, setZoom, inspectJoint, endInspect,
} from "../src/view-state.mjs";

test("all four builds have six authored steps and one fix-it step", () => {
  assert.equal(BUILDS.length, 4);
  for (const b of BUILDS) {
    assert.equal(b.steps.length, 6, b.id);
    assert.equal(b.steps.filter((s) => s.fixIt).length, 1, b.id);
    for (const s of b.steps) {
      assert.ok(s.mating.length > 10, `${b.id} mating sentence`);
      assert.equal(s.eye.length, 3, `${b.id} eye offset`);
    }
  }
});

test("step card names the piece and glows the current ghost", () => {
  const rocket = getBuild("rocket");
  const card = stepCard(rocket, createGuide(rocket));
  assert.match(card.body, /gray 6x6 base plate/);
  assert.equal(card.glowPiece, "rocket-1");
});

test("fix-it step blocks Placed until corrected", () => {
  const rocket = getBuild("rocket");
  let s = createGuide(rocket);
  s = placePiece(s, "rocket-1");
  s = placePiece(s, "rocket-2");
  s = placePiece(s, "rocket-3");
  assert.equal(fixItPhase(rocket, s, false), "wrong-seat-shown");
  assert.equal(canPlace(rocket, s, false), false);
  assert.equal(canPlace(rocket, s, true), true);
});

test("orbit drag only starts in the central zone, rails are safe", () => {
  const v = createView();
  assert.equal(dragOrbit(v, 0.05, 0.5, 0.5, 0).yaw, 0);
  assert.equal(dragOrbit(v, 0.5, 0.5, 0.25, 0).yaw, 90);
  assert.equal(turn45(v).yaw, 45);
  assert.equal(setZoom(v, 5).zoom, 1.3);
  assert.equal(setZoom(v, 0.1).zoom, 0.65);
});

test("inspect aims at the authored joint and restores the exact view", () => {
  const rocket = getBuild("rocket");
  const before = { ...createView(), yaw: 33, pitch: 12, zoom: 0.9 };
  const during = inspectJoint(before, rocket.steps[3]);
  assert.equal(during.inspecting, true);
  assert.equal(during.zoom, 1.3);
  assert.ok(Math.abs(during.pitch) <= 30);
  const after = endInspect(during);
  assert.deepEqual(
    { yaw: after.yaw, pitch: after.pitch, zoom: after.zoom },
    { yaw: 33, pitch: 12, zoom: 0.9 },
  );
});

import {
  undoPlace, restartGuide, pickerSummary, remainingPieces,
  accessiblePieceName, progressDots,
} from "../src/guide-state.mjs";

test("undo and restart forgive a wrong pinch", () => {
  const rocket = getBuild("rocket");
  let s = placePiece(createGuide(rocket), "rocket-1");
  s = undoPlace(s);
  assert.equal(s.stepIndex, 0);
  assert.equal(restartGuide(rocket).placedPieceIds.length, 0);
});

test("picker shows resume badges from saved progress", () => {
  const rocket = getBuild("rocket");
  let s = createGuide(rocket);
  s = placePiece(s, "rocket-1");
  s = placePiece(s, "rocket-2");
  const picker = pickerSummary(BUILDS, { rocket: s });
  assert.equal(picker.find((p) => p.id === "rocket").badge, "Resume at step 3 of 6");
  assert.equal(picker.find((p) => p.id === "house").badge, "Not started");
});

test("remaining tray groups pieces and names never rely on color alone", () => {
  const car = getBuild("car");
  const tray = remainingPieces(car, createGuide(car));
  assert.equal(tray.find((t) => t.piece === "black 1x1 wheel").count, 4);
  assert.equal(accessiblePieceName(car.steps[5]), "blue, 2x3, cabin");
  assert.deepEqual(progressDots(createGuide(car)).slice(0, 2), ["current", "todo"]);
});
