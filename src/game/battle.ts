export function attackEnemy(
  enemy: Enemy,
  damage: number
): Enemy {

  return {
    ...enemy,

    hp: Math.max(
      0,
      enemy.hp - damage
    ),
  };
}

if (
  result.increment &&
  !gameOver
) {

  setCount((c) => c + 1);

  setPlayer((p) => ({
    ...p,
    gold: p.gold + 10,
  }));

  doBattle();
}