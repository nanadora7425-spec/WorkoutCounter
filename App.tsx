import { Accelerometer } from "expo-sensors";
import {MotionState,updateSquatFromMotion,} from "./src/sensors/squatMotion";
import { useState, useEffect } from "react";
import { Player }from "./src/game/player";
import {dungeonEnemies} from "./src/game/enemy";
import TrainingScreen from "./src/screens/TrainingScreen";
import ShopScreen from "./src/screens/ShopScreen";
import DungeonScreen from "./src/screens/DungeonScreen";
import {shopItems,ShopItem,} from "./src/game/shop";

export default function App() {
  type ScreenType =
  | "TRAINING"
  | "SHOP"
  | "DUNGEON";

const [screen, setScreen] =
  useState<ScreenType>(
    "TRAINING"
  );

  // スクワット関連
const [count, setCount] = useState(0);
const [motionState, setMotionState] =
  useState<MotionState>("STANDING");

  // センサー関連
const [accX, setAccX] = useState(0);
const [accY, setAccY] = useState(0);
const [accZ, setAccZ] = useState(0);

  // ダンジョン関連


const [enemy, setEnemy] =
  useState(dungeonEnemies[0]);

  const [enemyIndex, setEnemyIndex] =
  useState(0);

  //ログ
const [logs, setLogs] =useState<string[]>([]);

  // プレイヤー
const [player, setPlayer] =
useState<Player>({
  hp: 100,
  maxHp: 100,
  attack: 5,
  gold: 0,
});


//shop
function buyItem(
  item: ShopItem
) {

   console.log(
    "購入ボタン押された"
  );

  if (
    player.gold <
    item.price
  ) {

    addLog(
      "お金が足りない"
    );

    return;
  }

  setPlayer((prev) => ({
    ...prev,

    gold:
      prev.gold -
      item.price,

    attack:
      prev.attack +
      item.attack,

       maxHp:
    prev.maxHp +
    item.hp,

  hp:
    prev.hp +
    item.hp,
  }));

  addLog(
    `${item.name}購入`
  );
}


function doBattle() {

  const enemyDamage =enemy.attack;
  const playerDamage =player.attack;

  setEnemy((prev) => {

    const next = {...prev,hp: prev.hp - playerDamage,};

    if (next.hp <= 0) {

      addLog(`${prev.name}を撃破！`);

      setPlayer((p) => ({...p,gold:p.gold +prev.reward,}));

      const nextIndex =enemyIndex + 1;

      if (nextIndex >=dungeonEnemies.length)
         {addLog("ダンジョンクリア！");
          setScreen("TRAINING");
          setEnemyIndex(0);
          return dungeonEnemies[0];}

      setEnemyIndex(nextIndex);

      return dungeonEnemies[nextIndex];
    }
      return next;});

  setPlayer((prev) => ({...prev,hp: Math.max(0,prev.hp - enemyDamage),
  }));

  addLog(`${enemy.name}の攻撃！`);
}

  // =====================
// 3. HELPER FUNCTIONS
// =====================

function addLog(message: string) {
  setLogs((prev) =>
    [message, ...prev].slice(0, 5));
}

// =====================
// 4. SENSOR
// =====================

useEffect(() => {
  Accelerometer.setUpdateInterval(100);

  const sub =
    Accelerometer.addListener(
      ({ x, y, z }) => {
        setAccX(x);
        setAccY(y);
        setAccZ(z);
      }
    );

  return () => sub.remove();
}, []);


useEffect(() => {

  if (screen !== "DUNGEON") {
    return;
  }

  const timer = setInterval(() => {

        doBattle();

  }, 1000);

  return () => clearInterval(timer);

}, [
  enemy,
  player,
  enemyIndex
]);



useEffect(() => {

  if (
    player.hp <= 0 &&
    screen === "DUNGEON"
  ) {

    setScreen("TRAINING");

    addLog("敗北！鍛え直そう");

    setPlayer((prev) => ({
      ...prev,
      hp: prev.maxHp,
    }));
  }

}, [player.hp]);

// =====================
// 5. SQUAT DETECTION
// =====================

useEffect(() => {
  const result =
    updateSquatFromMotion(motionState,accY);

  if (result.nextState !== motionState) 
    {setMotionState(result.nextState);}
  if (result.increment) {

  setCount((c) => c + 1);

  setPlayer((p) => ({
    ...p,

    gold: p.gold + 10,
  }));

  addLog("10G獲得");
}

}, [accY]);


if (screen === "TRAINING") {
return (
<TrainingScreen
count={count}
gold={player.gold}
motionState={motionState}
logs={logs}
onShop={() => setScreen("SHOP")}
onDungeon={() => setScreen("DUNGEON")}
/>
);
}

if (screen === "SHOP") {
return (
<ShopScreen
buyItem={buyItem}
onBack={() => setScreen("TRAINING")}
/>
);
}

return (
<DungeonScreen
enemy={enemy}
logs={logs}
onBack={() => setScreen("TRAINING")}
/>
);

}