import { useState, useEffect } from 'react'
import './CatFacts.css'

function CatFacts() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [facts, setFacts] = useState([])

  useEffect(() => {
    const fetchCatFacts = async () => {
      try {
        setLoading(true)
        const response = await fetch('https://catfact.ninja/facts?limit=5')

        if (!response.ok) {
          throw new Error('Kunne ikke hente kattfakta')
        }

        const data = await response.json()
        setFacts(data.data)
        setError(null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchCatFacts()
  }, [])

  if (loading) {
    return (
      <div className="cat-facts">
        <h2>Cat Facts</h2>
        <p className="loading">Loading...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="cat-facts">
        <h2>Cat Facts</h2>
        <p className="error">Feil: {error}</p>
      </div>
    )
  }

  return (
    <div className="cat-facts">
      <h2>Cat Facts</h2>
      <ul className="facts-list">
        {facts.map((fact, index) => (
          <li key={index} className="fact-item">
            {fact.fact}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CatFacts
