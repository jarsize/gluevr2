// GlueVR 2.0 build data. Authored fresh Dec 29, 2026.
// Each step: one piece, where it seats on the stud grid, a mating
// sentence for Inspect, and an authored eye offset so the joint
// never hides its own seat. One step per build is the fix-it step:
// a wrong seat is shown, spotted, and corrected.

function step(piece, color, size, grid, mating, eye, extra = {}) {
  return { piece, color, size, grid, mating, eye, ...extra };
}

export const BUILDS = [
  {
    id: "rocket",
    name: "Rocket",
    steps: [
      step("base plate", "gray", "6x6", [0, 0, 0], "The base plate sits flat, studs up.", [0.4, 0.5, 0.9]),
      step("body block", "white", "2x4", [2, 1, 2], "The body block centers on the base, long side front to back.", [0.7, 0.4, 0.8]),
      step("body block", "white", "2x4", [2, 2, 2], "Stack flush on the block below, no overhang.", [0.7, 0.5, 0.8]),
      step("fin", "red", "1x3", [1, 1, 3], "The fin seats on the left edge, slope facing out.", [-0.8, 0.3, 0.6], {
        fixIt: {
          wrong: "The fin is one stud too far back. It would wobble and point the rocket crooked.",
          fix: "Lift it and move it one stud forward, flush with the body.",
        },
      }),
      step("fin", "red", "1x3", [4, 1, 3], "Mirror the left fin on the right edge.", [0.8, 0.3, 0.6]),
      step("nose cone", "red", "2x2", [2, 3, 2], "The cone caps the body, point straight up.", [0.5, 0.8, 0.7]),
    ],
  },
  {
    id: "house",
    name: "House",
    steps: [
      step("base plate", "green", "6x6", [0, 0, 0], "The base plate sits flat, studs up.", [0.4, 0.5, 0.9]),
      step("wall block", "tan", "2x6", [0, 1, 4], "The back wall runs along the rear edge.", [0.2, 0.4, 0.9]),
      step("wall block", "tan", "2x4", [0, 1, 0], "The left wall meets the back wall at the corner.", [-0.8, 0.4, 0.5]),
      step("wall block", "tan", "2x4", [4, 1, 0], "The right wall mirrors the left, door gap in front.", [0.8, 0.4, 0.5], {
        fixIt: {
          wrong: "This wall closes the door gap. Nobody gets in.",
          fix: "Slide it back two studs so the doorway stays open.",
        },
      }),
      step("roof block", "brown", "4x6", [0, 2, 0], "The roof covers all three walls, edges flush.", [0.5, 0.9, 0.6]),
      step("chimney", "gray", "1x1", [4, 3, 4], "The chimney sits on the roof corner.", [0.7, 0.8, 0.5]),
    ],
  },
  {
    id: "car",
    name: "Car",
    steps: [
      step("chassis", "black", "2x6", [0, 1, 0], "The chassis floats one plate high, wheels go under.", [0.6, 0.3, 0.8]),
      step("wheel", "black", "1x1", [0, 0, 0], "Front left wheel under the chassis corner.", [-0.7, 0.2, 0.6]),
      step("wheel", "black", "1x1", [0, 0, 5], "Rear left wheel, same line as the front.", [-0.7, 0.2, -0.6]),
      step("wheel", "black", "1x1", [1, 0, 0], "Front right wheel mirrors the left.", [0.7, 0.2, 0.6], {
        fixIt: {
          wrong: "This wheel sits one stud inboard. The car would tip.",
          fix: "Move it out to the corner so all four wheels square up.",
        },
      }),
      step("wheel", "black", "1x1", [1, 0, 5], "Rear right wheel completes the square.", [0.7, 0.2, -0.6]),
      step("cabin", "blue", "2x3", [0, 2, 2], "The cabin centers on the chassis, windshield forward.", [0.6, 0.6, 0.7]),
    ],
  },
  {
    id: "bridge",
    name: "Bridge",
    steps: [
      step("bank block", "gray", "2x4", [0, 0, 0], "The left bank anchors the span.", [-0.8, 0.4, 0.6]),
      step("bank block", "gray", "2x4", [6, 0, 0], "The right bank mirrors the left, gap between.", [0.8, 0.4, 0.6]),
      step("pier", "tan", "2x2", [3, 0, 1], "The pier stands mid-gap, under where the deck will rest.", [0.3, 0.4, 0.9]),
      step("deck plate", "brown", "2x8", [0, 2, 1], "The deck spans bank to bank, resting on the pier.", [0.5, 0.8, 0.7], {
        fixIt: {
          wrong: "The deck ends one stud short of the right bank. It would drop.",
          fix: "Shift it one stud right so both ends rest on solid bank.",
        },
      }),
      step("rail block", "red", "1x8", [0, 3, 1], "The rail runs the deck edge, posts up.", [0.4, 0.7, 0.8]),
      step("rail block", "red", "1x8", [0, 3, 2], "The far rail mirrors the near one.", [0.4, 0.7, -0.8]),
    ],
  },
];

export function getBuild(id) {
  return BUILDS.find((b) => b.id === id) ?? null;
}
