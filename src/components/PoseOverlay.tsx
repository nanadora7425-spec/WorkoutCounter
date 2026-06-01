import { View } from "react-native";

type Point = {
  x: number;
  y: number;
};

type Props = {
  hip: Point;
  knee: Point;
  ankle: Point;
};

export default function PoseOverlay({
  hip,
  knee,
  ankle,
}: Props) {
  return (
    <>
      {[hip, knee, ankle].map(
        (point, index) => (
          <View
            key={index}
            style={{
              position: "absolute",
              left: point.x,
              top: point.y,
              width: 20,
              height: 20,
              borderRadius: 10,
              backgroundColor: "red",
            }}
          />
        )
      )}
    </>
  );
}