export type ShopItem = {
  id: string;
  name: string;

  price: number;

  attack: number;
  defense: number;
  hp: number;
};


export const shopItems: ShopItem[] = [
  {
    id: "woodSword",
    name: "木の剣",

    price: 100,

    attack: 3,
    defense: 0,
    hp: 0,
  },

  {
    id: "ironSword",
    name: "鉄の剣",

    price: 300,

    attack: 8,
    defense: 0,
    hp: 0,
  },

  {
    id: "armor",

    name: "革鎧",

    price: 200,

    attack: 0,
    defense: 3,
    hp: 20,
  },
];