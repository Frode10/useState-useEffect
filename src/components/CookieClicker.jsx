import { useState } from 'react'
import './CookieClicker.css'

function CookieClicker() {
  const [points, setPoints] = useState(0)

  const handleClick = () => {
    setPoints(points + 1)
  }

  return (
    <div className="cookie-clicker">
      <h2>Cookie Clicker</h2>
      <div className="points-display">
        <p>Poeng: <strong>{points}</strong></p>
      </div>
      <button className="cookie-button" onClick={handleClick}>
        <img
          src={`${import.meta.env.BASE_URL}cookie-1.png`}
          alt="Image of a Cookie"
        />
      </button>
    </div>
  )
}

export default CookieClicker
