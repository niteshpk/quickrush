import * as React from 'react'
import { Link, Outlet, useRouterState } from '@tanstack/react-router'
import { ConnectionBadge } from '@/components/connection-badge'

export function AppShell() {
  const rs = useRouterState()
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-gray-900/60 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="font-bold">QuizRush</Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link to="/" className="[&.active]:text-brand-accent">Lobby</Link>
            <Link to="/history" className="[&.active]:text-brand-accent">History</Link>
            <Link to="/profile" className="[&.active]:text-brand-accent">Profile</Link>
            <Link to="/admin" className="[&.active]:text-brand-accent">Admin</Link>
            <ConnectionBadge />
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
      <footer className="border-t border-white/10 py-6 text-center text-xs text-white/60">
        Route: <code>{rs.location.pathname}</code>
      </footer>
    </div>
  )
}
