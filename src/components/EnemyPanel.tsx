import { View, Text } from "react-native";
import { Enemy } from "../game/enemy";

type Props = {
  enemy: Enemy;
};

export default function EnemyPanel({
  enemy,
}: Props) {

  return (
    <View>

      <Text>
        {enemy.name}
      </Text>

      <Text>
        HP {enemy.hp}
      </Text>

    </View>
  );
}