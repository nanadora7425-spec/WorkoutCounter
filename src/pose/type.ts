export type Keypoint = {
  x: number;
  y: number;
};

export type Pose = {
  hip: Keypoint;
  knee: Keypoint;
  ankle: Keypoint;
};