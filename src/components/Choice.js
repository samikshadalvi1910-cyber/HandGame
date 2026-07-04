import React from "react";
import './Choice.css';

const Choice = ({ img, type, playGame }) => {
  return (
    <div className=""> 
      <img className="img" src={img} alt={type} onClick={() => playGame(type)} />
    </div>
  );
};

export default Choice;
