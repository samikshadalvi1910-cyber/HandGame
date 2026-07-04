import React from 'react'

const Message = ({msg, msgClass}) => {
  return (
    <div className='msg-container'>
      <button className={msgClass}>
        {msg}
      </button>
    </div>
  )
}

export default Message
