import CookieClicker from './components/CookieClicker'
import CatFacts from './components/CatFacts'
import Users from './components/Users'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>React Oppgave 2: useState() og useEffect()</h1>
        <p>Tre komponenter som demonstrerer bruk av React Hooks</p>
      </header>

      <main className="app-main">
        <CookieClicker />
        <CatFacts />
        <Users />
      </main>

      <footer className="app-footer">
        <p>Laget med React + Vite</p>
      </footer>
    </div>
  )
}

export default App
