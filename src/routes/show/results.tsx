import * as React from 'react'
import { useQuery } from '@tanstack/react-query'
import { useParams } from '@tanstack/react-router'
import { api } from '@/lib/api'

export function Results() {
  const { showId } = useParams({ from: '/show/$showId/results' })
  const { data } = useQuery({ queryKey: ['history', showId], queryFn: () => api.showHistory(showId) })

  if (!data) return <div>Loading results…</div>

  return (
    <div className="rounded-2xl border border-white/10 bg-gray-900/40 p-6">
      <h3 className="text-lg font-semibold">Results</h3>
      <ul className="mt-4 space-y-3">
        {data.map((row: any) => (
          <li key={row.index} className="rounded-lg border border-white/10 p-3">
            <div className="flex items-center justify-between">
              <span>Q{row.index}</span>
              <span className="text-sm text-white/70">Correct: <b>{row.correctOptionId.toUpperCase()}</b></span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
