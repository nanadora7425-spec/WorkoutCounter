export type MotionState =
  | "STANDING"
  | "DOWN";

export function updateSquatFromMotion(
  state: MotionState,
  z: number,
) {
  // しゃがむ
  if (
    state === "STANDING" &&
    z > 0.9
  ) {
    return {
      nextState: "DOWN" as MotionState,
      increment: false,
    };
  }

  // 立つ
  if (
    state === "DOWN" &&
    z < 0.6
  ) {
    return {
      nextState: "STANDING" as MotionState,
      increment: true,
    };
  }

  return {
    nextState: state,
    increment: false,
  };
}