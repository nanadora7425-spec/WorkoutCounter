export type GameEvent =
  | "NONE"
  | "SLIME"
  | "TREASURE"
  | "HEAL"
  | "POWERUP";

export function rollEvent(): GameEvent {
  const r = Math.random();

  if (r < 0.7) {
    return "SLIME";
  }

  return "TREASURE";
}

export function rollReward() {
  const r = Math.random();

  if (r < 0.3) {
    return "HEAL";
  }

  if (r < 0.5) {
    return "POWERUP";
  }

  return "NONE";
}