import {
  View,
  Text,
  Pressable,
} from "react-native";

import {
  shopItems,
  ShopItem,
} from "../game/shop";

type Props = {
  buyItem: (
    item: ShopItem
  ) => void;
};

export default function ShopPanel({
  buyItem,
}: Props) {

  return (
    <View>

      {shopItems.map((item) => (

        <Pressable
          key={item.id}
          onPress={() =>
            buyItem(item)
          }
        >
          <Text>
            {item.name}
            {item.price}
          </Text>
        </Pressable>

      ))}

    </View>
  );
}