import { View, Pressable, Text } from "react-native";
import EnemyPanel from "../components/EnemyPanel";
import LogPanel from "../components/LogPanel";
import { Enemy } from "../game/enemy";

type Props = {
enemy: Enemy;
logs: string[];
onBack: () => void;
};

export default function DungeonScreen({
enemy,
logs,
onBack,
}: Props) {
return (
<View
style={{
flex: 1,
backgroundColor: "#111",
paddingTop: 50,
}}
> <EnemyPanel enemy={enemy} />


  <LogPanel logs={logs} />

  <Pressable
    onPress={onBack}
    style={{
      backgroundColor: "#666",
      padding: 15,
      margin: 20,
    }}
  >
    <Text>戻る</Text>
  </Pressable>
</View>


);
}
