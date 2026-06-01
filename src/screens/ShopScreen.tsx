import { View, Pressable, Text } from "react-native";
import ShopPanel from "../components/ShopPanel";
import { ShopItem } from "../game/shop";

type Props = {
buyItem: (item: ShopItem) => void;
onBack: () => void;
};

export default function ShopScreen({
buyItem,
onBack,
}: Props) {
return (
<View
style={{
flex: 1,
backgroundColor: "#4A3215",
paddingTop: 50,
}}
> <ShopPanel buyItem={buyItem} />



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
