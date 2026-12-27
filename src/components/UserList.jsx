import axios from 'axios'
import { useEffect, useState } from 'react'

function filterByName(users, search) {
  const query = search.trim().toLowerCase()
  return users.filter(user => user.name.toLowerCase().includes(query))
}

export default function UserList() {
  const [users, setUsers] = useState([])
  const [status, setStatus] = useState('loading')
  const [search, setSearch] = useState('')
  const [expandedId, setExpandedId] = useState(null)

  useEffect(() => {
    if (status !== 'loading') return
    const controller = new AbortController()

    async function loadUsers() {
      try {
        const { data } = await axios.get('https://jsonplaceholder.typicode.com/users', {
          signal: controller.signal,
          timeout: 10000,
        })
        if (controller.signal.aborted) return
        if (!Array.isArray(data) || !data.every(user =>
          user?.id != null && typeof user.name === 'string' && typeof user.website === 'string'
        )) {
          setStatus('error')
          return
        }
        setUsers(data)
        setStatus('ready')
      } catch {
        if (!controller.signal.aborted) setStatus('error')
      }
    }

    loadUsers()
    return () => controller.abort()
  }, [status])

  if (status === 'loading') return <p role="status">Loading users…</p>
  if (status === 'error') {
    return (
      <div>
        <p role="alert">Could not load the directory. Check your connection and try again.</p>
        <button onClick={() => setStatus('loading')}>Try again</button>
      </div>
    )
  }
  if (!users.length) return <p role="status">The directory is empty.</p>

  const matches = filterByName(users, search)
  return (
    <>
      <label>
        Search by name
        <input type="search" value={search} onChange={event => setSearch(event.target.value)} />
      </label>
      {!matches.length && <p role="status">No matching names. Try a different search.</p>}
      <ul>
        {matches.map(user => {
          const expanded = expandedId === user.id
          return (
            <li key={user.id}>
              <strong>{user.name}</strong>
              <button
                aria-expanded={expanded}
                aria-label={(expanded ? 'Hide website for ' : 'Show website for ') + user.name}
                onClick={() => setExpandedId(expanded ? null : user.id)}
              >
                {expanded ? 'Hide website' : 'Show website'}
              </button>
              {expanded && <p>Website: {user.website}</p>}
            </li>
          )
        })}
      </ul>
    </>
  )
}
