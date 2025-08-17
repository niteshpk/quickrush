import * as React from 'react'
import { Outlet, useParams, Link } from '@tanstack/react-router'
import { useShowStore } from '@/stores/showStore'

export function ShowWrapper() {
  const { showId } = useParams({ from: '/show/$showId' })
  const state = useShowStore(s => s.showState)
  const connect = useShowStore(s => s.connect)

  React.useEffect(() => {
    connect(showId)
    return () => {}
  }, [showId, connect])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Show: {showId}</h2>
        <div className="text-xs text-white/60">Status: {state?.status ?? 'SCHEDULED'}</div>
      </div>
      <Outlet />
      <div className="text-right">
        <Link to="/results" className="hidden" />
      </div>
    </div>
  )
}
