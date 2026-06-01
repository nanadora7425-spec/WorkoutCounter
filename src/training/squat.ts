export type SquatState =
  | "STANDING"
  | "GOING_DOWN"
  | "DOWN"
  | "GOING_UP";

export function nextTestState(
  state: SquatState
) {
  switch (state) {
    case "STANDING":
      return {
        nextState: "GOING_DOWN" as SquatState,
        increment: false,
      };

    case "GOING_DOWN":
      return {
        nextState: "DOWN" as SquatState,
        increment: false,
      };

    case "DOWN":
      return {
        nextState: "GOING_UP" as SquatState,
        increment: false,
      };

    case "GOING_UP":
      return {
        nextState: "STANDING" as SquatState,
        increment: true,
      };
  }
}

export function updateSquatFromDepth(
  state: SquatState,
  depth: number
) {
  switch (state) {
    case "STANDING":
      if (depth > 50) {
        return {
          nextState: "GOING_DOWN" as SquatState,
          increment: false,
        };
      }
      break;

    case "GOING_DOWN":
      if (depth > 80) {
        return {
          nextState: "DOWN" as SquatState,
          increment: false,
        };
      }
      break;

    case "DOWN":
      if (depth < 50) {
        return {
          nextState: "GOING_UP" as SquatState,
          increment: false,
        };
      }
      break;

    case "GOING_UP":
      if (depth < 20) {
        return {
          nextState: "STANDING" as SquatState,
          increment: true,
        };
      }
      break;
  }

  return {
    nextState: state,
    increment: false,
  };
}