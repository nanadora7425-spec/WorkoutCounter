export type Player = {
  
   hp: number;
  maxHp: number;
  attack: number;
    gold: number;
};

export function createPlayer(): Player {
  return {
    hp: 100,
    maxHp: 100,
    attack: 5,
    gold: 0,
  };
}

