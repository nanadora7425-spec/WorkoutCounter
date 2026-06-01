import { View, Text } from "react-native";

type Props = {
  hp: number;
  maxHp: number;
  attack: number;
  gold: number;
};

export default function StatusPanel({
  hp,
  maxHp,
  attack,
  gold,
}: Props) {

  return (
    <View>

      <Text>
        HP {hp}/{maxHp}
      </Text>

      <Text>
        ATK {attack}
      </Text>

      <Text>
        GOLD {gold}
      </Text>

    </View>
  );
}