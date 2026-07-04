import React, { useState } from "react";
import Choice from "../components/Choice";
import ScoreBoard from "./ScoreBoard";

import rock from "../imgs/rock.png";
import paper from "../imgs/paper.png";
import scissors from "../imgs/scissors.png";
import Message from "./Message";

const GamePage = () => {

  const [userScore, setUserScore] = useState(0);
  const [compScore, setCompScore] = useState(0);
  const [msg, setMsg] = useState ('Play Your Move');
  const [msgClass, setMsgClass] = useState('msg');


  const playGame = (userChoice) => {
  
    const options = ['rock', 'paper', 'scissors'];
  
      const compChoice = options[Math.floor(Math.random()*3)];

      if (userChoice === compChoice) {
        setMsg ("Game was Draw. Play again.");
        setMsgClass('msg draw');
      }
      else{
        if (
          (userChoice === "rock" && compChoice === "scissors") ||
          (userChoice === "paper" && compChoice === "rock") ||
          (userChoice === "scissors" && compChoice === "paper")
        ){
          setUserScore((prev) => prev + 1);
          setMsg (`You win! Your ${userChoice} beats ${compChoice}`);
          setMsgClass('msg win');
        } 
        else{
          setCompScore((prev) => prev + 1);
          setMsg (`You lost. ${compChoice} beats your ${userChoice}`);
          setMsgClass('msg loss');
        }
      }
  };
  return (
    <div>
      <div className="choices">
        <Choice className='choice' type="rock" img={rock} playGame={playGame} />
        <Choice className='choice' type="paper" img={paper} playGame={playGame} />
        <Choice className='choice' type="scissors" img={scissors} playGame={playGame} />
      </div>
      <ScoreBoard userScore={userScore} compScore={compScore}/>
      <Message msg={msg} msgClass={msgClass}/>
    </div>
  );
};

export default GamePage;
  