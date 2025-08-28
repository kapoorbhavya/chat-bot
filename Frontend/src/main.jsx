import React, { createContext, useContext, useMemo } from 'react'
import ReactDOM from 'react-dom/client'
import App from './app.jsx'
import './index.css'

const ApiContext = createContext(null)

function ApiProvider ({ children }) {
  const api = useMemo(() => ({
    async generateText (prompt, sessionId) {
      const res = await fetch('http://localhost:5000/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, sessionId })
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      return data.text
    },
    async generateImage (prompt) {
      const res = await fetch('http://localhost:5000/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      return data.image
    }
  }), [])

  return (
    <ApiContext.Provider value={api}>
      {children}
    </ApiContext.Provider>
  )
}

export function useApi () {
  const ctx = useContext(ApiContext)
  if (!ctx) throw new Error('useApi must be used within ApiProvider')
  return ctx
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ApiProvider>
      <App />
    </ApiProvider>
  </React.StrictMode>,
)
