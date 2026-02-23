import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('Loading...')
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('http://localhost:8080/api/hello')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok')
        }
        return response.text()
      })
      .then(data => setMessage(data))
      .catch(error => {
        console.error('Error fetching data:', error)
        setError(error.message)
      })
  }, [])

  return (
    <div className="App">
      <h1>React + Spring Boot</h1>
      <div className="card">
        {error ? (
          <p style={{ color: 'red' }}>Error: {error}</p>
        ) : (
          <p>{message}</p>
        )}
      </div>
    </div>
  )
}

export default App
