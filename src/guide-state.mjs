// GlueVR 2.0 guide state. Pure state, no scene code.
// Written fresh Dec 29, 2026 inside the SPECS Round 3 window.

export function createGuide(build) {
  return {
    buildId: build.id,
    stepIndex: 0,
    totalSteps: build.steps.length,
    placedPieceIds: [],
    finished: false,
  };
}

export function resumeLabel(state) {
  if (state.finished) return "Build complete";
  return `Resume at step ${state.stepIndex + 1} of ${state.totalSteps}`;
}

export function placePiece(state, pieceId) {
  if (state.finished) return state;
  if (state.placedPieceIds.includes(pieceId)) return state;
  const placedPieceIds = [...state.placedPieceIds, pieceId];
  const stepIndex = Math.min(state.stepIndex + 1, state.totalSteps);
  return {
    ...state,
    placedPieceIds,
    stepIndex,
    finished: stepIndex >= state.totalSteps,
  };
}

export function serializeProgress(state) {
  return JSON.stringify({ version: 1, state });
}

export function parseProgress(text) {
  try {
    const data = JSON.parse(text);
    if (data.version !== 1) return null;
    const s = data.state;
    if (!s || typeof s.buildId !== "string") return null;
    if (!Number.isInteger(s.stepIndex) || !Number.isInteger(s.totalSteps)) return null;
    if (!Array.isArray(s.placedPieceIds)) return null;
    return s;
  } catch {
    return null;
  }
}

// Step card beside the baseplate: what to place, in one glance.
// The current piece glows in the scene until Placed, so eyes go
// from card to ghost brick to real brick without hunting.
export function stepCard(build, state) {
  if (state.finished) {
    return { title: `${build.name} complete`, body: "Nice build. Pick another, or build it again.", glowPiece: null };
  }
  const s = build.steps[state.stepIndex];
  return {
    title: `Step ${state.stepIndex + 1} of ${state.totalSteps}`,
    body: `Place the ${s.color} ${s.size} ${s.piece}. ${s.mating}`,
    glowPiece: `${build.id}-${state.stepIndex + 1}`,
    fixIt: s.fixIt ?? null,
  };
}

// Fix-it flow: the wrong seat is shown first, then spotted, then
// corrected. Placed only counts after the correction, so the
// payoff moment cannot be skipped by a stray pinch.
export function fixItPhase(build, state, corrected) {
  const s = build.steps[state.stepIndex];
  if (!s || !s.fixIt) return "none";
  return corrected ? "corrected" : "wrong-seat-shown";
}

export function canPlace(build, state, corrected) {
  if (state.finished) return false;
  return fixItPhase(build, state, corrected) !== "wrong-seat-shown";
}
