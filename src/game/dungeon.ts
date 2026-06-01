export type Dungeon = {
  id: number;
  name: string;

  enemyHp: number;
  enemyAttack: number;

  reward: number;
};

export const DUNGEONS: Dungeon[] = [
  {
    id: 1,
    name: "草原",

    enemyHp: 50,
    enemyAttack: 5,

    reward: 100,
  },

  {
    id: 2,
    name: "洞窟",

    enemyHp: 120,
    enemyAttack: 10,

    reward: 250,
  },

  {
    id: 3,
    name: "火山",

    enemyHp: 250,
    enemyAttack: 20,

    reward: 500,
  },
];