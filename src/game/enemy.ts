export type Enemy = {
  name: string;
  hp: number;
  attack: number;
  reward: number;
};

export const dungeonEnemies: Enemy[] = [

     {
    name: "スライム",
    hp: 20,
    attack: 2,
    reward: 10,
  },
 {
    name: "ゴブリン",
    hp: 30,
    attack: 3,
    reward: 20,
  },
   {
    name: "オーク",
    hp: 50,
    attack: 5,
    reward: 30,
  },

  {
    name: "ナイト",
    hp: 80,
    attack: 8,
    reward: 50,
  },

  {
    name: "ドラゴン",
    hp: 150,
    attack: 12,
    reward: 100,
  },
];

