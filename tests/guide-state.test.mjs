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
