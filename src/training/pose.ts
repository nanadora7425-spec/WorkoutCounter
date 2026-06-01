import { Pose } from "../pose/types";
import { calculateAngle }
from "../pose/angle";

export function getKneeAngle(
  pose: Pose
) {
  return calculateAngle(
    pose.hip.x,
    pose.hip.y,

    pose.knee.x,
    pose.knee.y,

    pose.ankle.x,
    pose.ankle.y,
  );
}