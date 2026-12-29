// GlueVR 2.0 view state: orbit turntable and inspect joint.
// Patterns learned from studying other public SPECS entries
// (authored eye offset, one joint at a time, drag hit zone so
// button rails never start a drag), written fresh Dec 29, 2026.

export const DRAG_ZONE = { xMin: 0.27, xMax: 0.73, yMin: 0.15, yMax: 0.86 };
export const ZOOM_MIN = 0.65;
export const ZOOM_MAX = 1.3;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export function createView() {
  return { yaw: 0, pitch: 20, zoom: 1, inspecting: false, savedView: null };
}

export function inDragZone(x, y) {
  return x >= DRAG_ZONE.xMin && x <= DRAG_ZONE.xMax && y >= DRAG_ZONE.yMin && y <= DRAG_ZONE.yMax;
}

// Full-width drag turns the model a full circle. Drags that start
// on the rails (Placed, Inspect, Turn) never rotate the model.
export function dragOrbit(view, startX, startY, dx, dy) {
  if (!inDragZone(startX, startY)) return view;
  return {
    ...view,
    yaw: view.yaw + dx * 360,
    pitch: clamp(view.pitch + dy * 180, -170, 170),
  };
}

export function turn45(view) {
  return { ...view, yaw: view.yaw + 45 };
}

export function setZoom(view, zoom) {
  return { ...view, zoom: clamp(zoom, ZOOM_MIN, ZOOM_MAX) };
}

// Inspect aims at the step's authored eye offset, pitch clamped so
// the piece never hides its seat, other ghosts hidden by the scene.
export function inspectJoint(view, stepData) {
  const [ex, ey, ez] = stepData.eye;
  const yaw = Math.atan2(ex, ez) * (180 / Math.PI);
  const pitch = clamp(Math.atan2(ey, Math.hypot(ex, ez)) * (180 / Math.PI), -30, 30);
  return {
    ...view,
    inspecting: true,
    savedView: { yaw: view.yaw, pitch: view.pitch, zoom: view.zoom },
    yaw,
    pitch,
    zoom: ZOOM_MAX,
  };
}

// Return restores the exact view from before Inspect.
export function endInspect(view) {
  if (!view.inspecting || !view.savedView) return view;
  return { ...view, ...view.savedView, inspecting: false, savedView: null };
}
