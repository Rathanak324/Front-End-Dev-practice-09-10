import React from "react";
import Entity from "./Entity";
import GameOver from "./Game over";
import Log from "./Log";
import { useState } from "react";

// If you win "You win!" if lose "You lose!" if draw "It's a draw!"

// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log and need to be oposite to healing when naming
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  // ----------------------------------------------------------------------------------------------------------
  const [Logged, SetLogged] = useState([]);

  const [PlayerHP, SetPlayerHP] = useState(100);
  const [MonsterHP, SetMonsterHP] = useState(100);

  const [Round, SetRound] = useState(0);
  const [Result, SetResult] = useState("");
  
  let SpecialAttack = Round % 3 === 0 && Round !== 0;


  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------
  // Function for attack
  function AttackHandler(){
    //Monster attack

    let AttackDamageMonster = getRandomValue(5, 15);

    let newPlayerHP = PlayerHP - AttackDamageMonster;
    if (newPlayerHP < 0) {
      newPlayerHP = 0;
    }

    SetPlayerHP(newPlayerHP);

    const newEntryMonster = createLogAttack(true, AttackDamageMonster);
    SetLogged(prev =>[newEntryMonster, ...prev]);

    // Player attack

    let AttackDamage = getRandomValue(5, 12);

    //Use to check for if monster is 0
    let newMonsterHP = MonsterHP - AttackDamage;
    if (newMonsterHP < 0) {
      newMonsterHP = 0;
    }

    SetMonsterHP(newMonsterHP);

    const newEntry = createLogAttack(false, AttackDamage);
    SetLogged(prev => [newEntry, ...prev]);
    
    SetRound(Round + 1);

    CheckGameOver(newPlayerHP, newMonsterHP);
    
  }


  // Function for special
  function SpecialHandler(){
    
    //Monster attack

    let AttackDamageMonster = getRandomValue(5, 15);

    let newPlayerHP = PlayerHP - AttackDamageMonster;
    if (newPlayerHP < 0) {
      newPlayerHP = 0;
    }

    SetPlayerHP(newPlayerHP);

    const newEntryMonster = createLogAttack(true, AttackDamageMonster);
    SetLogged(prev =>[newEntryMonster, ...prev]);

    // Player attack

    let AttackDamage = getRandomValue(8, 25);


    //Use to check for if monster is 0
    let newMonsterHP = MonsterHP - AttackDamage;
    if (newMonsterHP < 0) {
      newMonsterHP = 0;
    }

    SetMonsterHP(newMonsterHP);

    const newEntry = createLogAttack(false, AttackDamage);
    SetLogged(prev => [newEntry, ...prev]);
    
    SetRound(Round + 1);
    CheckGameOver(newPlayerHP, newMonsterHP);

  }

  // Function to heal
  function HealHandler(){

    //Monster attack

    let AttackDamageMonster = getRandomValue(5, 15);

    let newPlayerHP = PlayerHP - AttackDamageMonster;
    if (newPlayerHP < 0) {
      newPlayerHP = 0;
    }


    const newEntryMonster = createLogAttack(true, AttackDamageMonster);
    SetLogged(prev =>[newEntryMonster, ...prev]);

    // Player heal

    let HealingHP = getRandomValue(8, 15);

    let newPlayerHPHeal = newPlayerHP + HealingHP;
    if (newPlayerHPHeal > 100) {
      newPlayerHPHeal = 100;
    }
    SetPlayerHP(newPlayerHPHeal);

    const newEntry = createLogHeal(HealingHP);
    SetLogged(prev => [newEntry, ...prev]);
    
    SetRound(Round + 1);
    CheckGameOver(newPlayerHPHeal, MonsterHP);
  }

  // Function to Kill yourself
  function KYSHandler(){
    SetPlayerHP(0);
    CheckGameOver(0, MonsterHP);
  }


  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------

  function restartGame(){
    SetPlayerHP(100);
    SetMonsterHP(100);
    SetRound(0);
    SetResult("");
    SetLogged([]);
  }

  function CheckGameOver(playerHP, monsterHP){
    if(playerHP > 0 && monsterHP == 0){
      SetResult("Player has won !");
    }else if(monsterHP > 0 && playerHP == 0){
      SetResult("Monster has won !");
    }else if(monsterHP == 0 && playerHP == 0){
      SetResult("It's a draw!");
    }
  }

  function CheckHP(){
    console.log(PlayerHP+"<-Player Monster-> "+ MonsterHP);
  }


  // ----------------------------------------------------------------------------------------------------------
  // MAIN  TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  return <>
    <Entity enName={ "Your" } pex={ PlayerHP }></Entity>
    <Entity enName={ "Monster" } pex={ MonsterHP }></Entity>

    <GameOver title={Result} restartKey={restartGame} OnAttack={AttackHandler} 
    OnSpecial={SpecialHandler} OnHeal={HealHandler} OnKill={KYSHandler}
    canUseSpecial={SpecialAttack}></GameOver>

    <Log listLog={Logged}></Log>

  </>;
}

export default Game;
