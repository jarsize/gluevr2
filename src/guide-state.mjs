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

// Undo and restart: a wrong pinch or a knocked-over build should
// never end the session. Winners kept one loop forgiving.
export function undoPlace(state) {
  if (state.placedPieceIds.length === 0) return state;
  return {
    ...state,
    placedPieceIds: state.placedPieceIds.slice(0, -1),
    stepIndex: Math.max(0, state.stepIndex - 1),
    finished: false,
  };
}

export function restartGuide(build) {
  return createGuide(build);
}

// Build picker: resume badges and honest size up front, so picking
// a build is a promise the guide keeps. Saved progress per build.
export function pickerSummary(builds, savedByBuildId) {
  return builds.map((b) => {
    const saved = savedByBuildId[b.id] ?? null;
    return {
      id: b.id,
      name: b.name,
      steps: b.steps.length,
      badge: !saved
        ? "Not started"
        : saved.finished
          ? "Complete, build again"
          : resumeLabel(saved),
    };
  });
}

// Remaining pieces tray: what is left, grouped, so the builder can
// gather pieces once instead of hunting the pile every step.
export function remainingPieces(build, state) {
  const counts = new Map();
  for (const s of build.steps.slice(state.stepIndex)) {
    const key = `${s.color} ${s.size} ${s.piece}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return [...counts.entries()].map(([piece, count]) => ({ piece, count }));
}

// Accessibility: never color alone. Every piece is named by color,
// size, and shape, card text stays short, and the ghost glow is
// paired with an outline pulse the scene can render.
export function accessiblePieceName(stepData) {
  return `${stepData.color}, ${stepData.size}, ${stepData.piece}`;
}

export function progressDots(state) {
  return Array.from({ length: state.totalSteps }, (_, i) =>
    i < state.stepIndex ? "done" : i === state.stepIndex && !state.finished ? "current" : "todo",
  );
}
