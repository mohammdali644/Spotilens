import React from 'react'

function Button({text}) {
  return (
    <div>
          <button
        className="text-xs rounded-3xl"
          style={{
            margin: "5px",
            backgroundColor: timeframe === frame ? "#35cb6a" : "#1e1e1e",
            color: "white",
            padding: "8px 12px",
            border: "none",
            cursor: "pointer",
          }}
          >{text}</button>
    </div>
  )
}

export default Button
