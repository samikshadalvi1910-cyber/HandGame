import React from 'react'

const ScoreBoard = ({userScore , compScore}) => {
  return (
    <div className='score-board'>
      <div className='score'>
        <p id='user-score'>{userScore}</p>
        <p className='y'>You</p>
      </div>
      <div className='score'>
        <p id='comp-score'>{compScore}</p>
        <p className='y'>Comp</p>
      </div>
    </div>
  )
}

export default ScoreBoard
