import { View, Text } from "react-native";
import { SquatState } from "../training/squat";

type Props = {
count: number;
state: SquatState;
};

export default function CounterOverlay({
count,
state,
}: Props) {
return (
<View
style={{
alignItems: "center",
marginBottom: 20,
}}
>
<Text
style={{
color: "#ff5555",
fontSize: 32,
fontWeight: "bold",
}}
>
スクワット {count} 回 </Text>

```
  <Text
    style={{
      color: "white",
      fontSize: 18,
    }}
  >
    状態 : {state}
  </Text>
</View>


);
}
