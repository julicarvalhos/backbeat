import {useEffect, useState } from 'react'

type Status = 'checking' | 'connected'

function App() {
  const [status, setStatus] = useState<Status>('checking')

  useEffect(() => {
    async function checkBackend() {
      const response = await fetch('/api/health')
      const data = await response.json()

      if (data.status === 'ok') {
        setStatus('connected')
      }
    }

    checkBackend()
  }, [])

  return (
    <main>
      <h1>
        Backbeat
      </h1>
      <p>
        Backend: {status}
      </p>
    </main>
  )
}

export default App 