import {useEffect, useState } from 'react'

type Status = 'checking' | 'connected' | 'error'

const messages: Record<Status, string> = {
  checking: 'Checking the backend...',
  connected: 'Backend connected',
  error: 'Could not reach the backend. Is it running?',
}

function App() {
  const [status, setStatus] = useState<Status>('checking')

  useEffect(() => {
    async function checkBackend() {
      try {
        const response = await fetch('/api/health')

        if (!response.ok) {
          throw new Error(`Unexpected status: ${response.status}`)
        }

        setStatus('connected')
      } catch {
        setStatus('error')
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
        {messages[status]}
      </p>
    </main>
  )
}

export default App 