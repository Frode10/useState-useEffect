import { useState } from 'react'
import './Users.css'

const mockData = [
  { username: 'Ola Normann', email: 'ola.normann@norge.no' },
  { username: 'Torleif', email: 'torleif@kodehode.no' },
  { username: 'Jan Egil', email: 'jan.egil@kodehode.no' },
  { username: 'Sander', email: 'sander@kodehode.no' },
]

function Users() {
  const [users, setUsers] = useState(mockData)
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')

  const handleAddUser = (e) => {
    e.preventDefault()

    if (username.trim() === '' || email.trim() === '') {
      alert('Vennligst fyll ut både brukernavn og e-post')
      return
    }

    const newUser = {
      username: username,
      email: email,
    }

    setUsers([...users, newUser])
    setUsername('')
    setEmail('')
  }

  return (
    <div className="users">
      <h2>Users</h2>

      <form onSubmit={handleAddUser} className="user-form">
        <div className="input-group">
          <input
            type="text"
            placeholder="Brukernavn"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="email"
            placeholder="E-post"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <button type="submit">Legg til bruker</button>
      </form>

      <div className="users-list">
        <h3>Brukerliste ({users.length})</h3>
        <ul>
          {users.map((user, index) => (
            <li key={index} className="user-item">
              <div className="user-info">
                <strong>{user.username}</strong>
                <span className="user-email">{user.email}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Users
