import * as React from 'react'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { Link } from '@tanstack/react-router'

export function HistoryPage() {
  const { data: show } = useQuery({ queryKey: ['nextShow'], queryFn: api.nextShow })
  if (!show) return <div>Loading…</div>
  return (
    <div className="rounded-2xl border border-white/10 bg-gray-900/40 p-6">
      <h3 className="text-lg font-semibold">Past Shows</h3>
      <ul className="mt-3 list-disc pl-5 text-white/70">
        <li>
          <Link to={`/show/${show.id}/results`}>Most recent — {show.title}</Link>
        </li>
      </ul>
    </div>
  )
}
