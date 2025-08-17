import React from 'react'
import ReactDOM from 'react-dom/client'
import { AppRouter } from '@/app/router'
import '@/styles/tailwind.css'
import { startMSW } from '@/mocks/browser'

async function prepare() {
  if (import.meta.env.DEV) {
    await startMSW()
  }
}

prepare().then(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <AppRouter />
    </React.StrictMode>
  )
})
