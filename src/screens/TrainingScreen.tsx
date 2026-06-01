import { View, Text, Pressable } from "react-native";

type Props = {
count: number;
gold: number;
  logs: string[];
motionState: string;
onShop: () => void;
onDungeon: () => void;
};

export default function TrainingScreen({
count,
gold,
motionState,
logs,
onShop,
onDungeon,
}: Props) {
return (
<View
style={{
flex: 1,
backgroundColor: "#0F3B24",
justifyContent: "center",
alignItems: "center",
}}
>
<Text style={{ color: "white", fontSize: 32 }}>
スクワット {count} 回 </Text>


  <Text style={{ color: "yellow", fontSize: 24 }}>
    GOLD {gold}
  </Text>

  <Text style={{ color: "white" }}>
    状態 : {motionState}
  </Text>

  <Pressable
    onPress={onShop}
    style={{
      backgroundColor: "orange",
      padding: 15,
      marginTop: 20,
    }}
  >
    <Text>ショップへ</Text>
  </Pressable>

  <Pressable
    onPress={onDungeon}
    style={{
      backgroundColor: "green",
      padding: 15,
      marginTop: 10,
    }}
  >
    <Text>ダンジョンへ</Text>
  </Pressable>

  <View
  style={{
    marginTop: 20,
    width: "80%",
  }}
>
  <Text
    style={{
      color: "white",
      fontSize: 20,
    }}
  >
    ログ
  </Text>

  {logs.map((log, index) => (
    <Text
      key={index}
      style={{
        color: "white",
      }}
    >
      {log}
    </Text>
  ))}
</View>
</View>


);
}
