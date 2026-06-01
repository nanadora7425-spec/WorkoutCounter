import { View, Text } from "react-native";

type Props = {
  logs: string[];
};

export default function LogPanel({
  logs,
}: Props) {

  return (
    <View>

      {logs.map(
        (log, index) => (

          <Text key={index}>
            {log}
          </Text>

        )
      )}

    </View>
  );
}