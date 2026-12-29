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
